import * as ort from 'onnxruntime-web-codeformer/webgpu';
import { codeformerAssets } from './model-config.js';
import {
  DETECT_INPUT,
  FACE_SIZE,
  PASTE_CENTRE,
  PASTE_SEMI,
  alignmentFor,
  applySimilarity,
  assertYuNetHeads,
  decodeYuNet,
  invertSimilarity,
  selectNonOverlappingFaces,
  shouldRestoreFace,
} from './face-geometry.js';
import {
  assertCodeformerProbe,
  assertCodeformerTensorSummary,
  makeCodeformerProbeInput,
  summarizeCodeformerTensor,
} from './runtime-diagnostics.js';

ort.env.logLevel = 'warning';

function report(message, percent) {
  postMessage({ type: 'progress', message, percent });
}

function hex(buffer) {
  return [...new Uint8Array(buffer)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}

async function fetchVerified(asset, start, span) {
  report(`正在下载 ${asset.file}…`, start);
  const response = await fetch(asset.url, { cache: 'force-cache', credentials: 'omit', referrerPolicy: 'no-referrer' });
  if (!response.ok || !response.body) throw new Error(`${asset.file} 下载失败：HTTP ${response.status}`);
  const bytes = new Uint8Array(asset.bytes);
  const reader = response.body.getReader();
  let offset = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (offset + value.byteLength > bytes.byteLength) throw new Error(`${asset.file} 长度超过固定值。`);
    bytes.set(value, offset);
    offset += value.byteLength;
    report(`正在下载 ${asset.file}：${(offset / asset.bytes * 100).toFixed(1)}%`, start + span * offset / asset.bytes);
  }
  if (offset !== asset.bytes) throw new Error(`${asset.file} 长度不符：${offset} / ${asset.bytes}`);
  report(`正在校验 ${asset.file}…`, start + span);
  const digest = hex(await crypto.subtle.digest('SHA-256', bytes));
  if (digest !== asset.sha256) throw new Error(`${asset.file} SHA-256 校验失败。`);
  return bytes;
}

function sampleRgba(rgba, width, height, x, y, fallback = [135, 133, 132]) {
  if (x < -0.5 || y < -0.5 || x > width - 0.5 || y > height - 0.5) return fallback;
  const px = Math.max(0, Math.min(width - 1, x));
  const py = Math.max(0, Math.min(height - 1, y));
  const x0 = Math.floor(px);
  const y0 = Math.floor(py);
  const x1 = Math.min(width - 1, x0 + 1);
  const y1 = Math.min(height - 1, y0 + 1);
  const tx = px - x0;
  const ty = py - y0;
  const at = (xx, yy, channel) => rgba[(yy * width + xx) * 4 + channel];
  return [0, 1, 2].map(channel => {
    const top = at(x0, y0, channel) * (1 - tx) + at(x1, y0, channel) * tx;
    const bottom = at(x0, y1, channel) * (1 - tx) + at(x1, y1, channel) * tx;
    return top * (1 - ty) + bottom * ty;
  });
}

function detectorInput(rgba, width, height) {
  const scale = DETECT_INPUT / Math.max(width, height, 1);
  const resizedWidth = Math.max(1, Math.min(DETECT_INPUT, Math.round(width * scale)));
  const resizedHeight = Math.max(1, Math.min(DETECT_INPUT, Math.round(height * scale)));
  const plane = DETECT_INPUT * DETECT_INPUT;
  const input = new Float32Array(plane * 3);
  for (let y = 0; y < resizedHeight; y += 1) {
    const sourceY = (y + 0.5) / scale - 0.5;
    for (let x = 0; x < resizedWidth; x += 1) {
      const sourceX = (x + 0.5) / scale - 0.5;
      const [red, green, blue] = sampleRgba(rgba, width, height, sourceX, sourceY, [0, 0, 0]);
      const index = y * DETECT_INPUT + x;
      input[index] = blue;
      input[plane + index] = green;
      input[plane * 2 + index] = red;
    }
  }
  return { input, scale };
}

function faceInput(rgba, width, height, landmarks) {
  const transform = alignmentFor(landmarks);
  const plane = FACE_SIZE * FACE_SIZE;
  const input = new Float32Array(plane * 3);
  for (let v = 0; v < FACE_SIZE; v += 1) {
    for (let u = 0; u < FACE_SIZE; u += 1) {
      const [x, y] = invertSimilarity(transform, u, v);
      const pixel = sampleRgba(rgba, width, height, x, y);
      const index = v * FACE_SIZE + u;
      for (let channel = 0; channel < 3; channel += 1) input[channel * plane + index] = pixel[channel] / 127.5 - 1;
    }
  }
  return { input, transform };
}

function restoredRgb(chw) {
  const plane = FACE_SIZE * FACE_SIZE;
  if (chw.length < plane * 3) throw new Error('CodeFormer 输出尺寸异常。');
  const rgb = new Uint8ClampedArray(plane * 3);
  for (let index = 0; index < plane; index += 1) {
    for (let channel = 0; channel < 3; channel += 1) {
      rgb[index * 3 + channel] = Math.max(0, Math.min(255, Math.round((chw[channel * plane + index] + 1) * 127.5)));
    }
  }
  return rgb;
}

function sampleRgb(rgb, x, y) {
  const px = Math.max(0, Math.min(FACE_SIZE - 1, x));
  const py = Math.max(0, Math.min(FACE_SIZE - 1, y));
  const x0 = Math.floor(px);
  const y0 = Math.floor(py);
  const x1 = Math.min(FACE_SIZE - 1, x0 + 1);
  const y1 = Math.min(FACE_SIZE - 1, y0 + 1);
  const tx = px - x0;
  const ty = py - y0;
  const at = (xx, yy, channel) => rgb[(yy * FACE_SIZE + xx) * 3 + channel];
  return [0, 1, 2].map(channel => {
    const top = at(x0, y0, channel) * (1 - tx) + at(x1, y0, channel) * tx;
    const bottom = at(x0, y1, channel) * (1 - tx) + at(x1, y1, channel) * tx;
    return top * (1 - ty) + bottom * ty;
  });
}

function pasteFace(target, width, height, face, output, strength) {
  const transform = alignmentFor(face.landmarks);
  const restored = restoredRgb(output);
  const corners = [[0, 0], [FACE_SIZE, 0], [0, FACE_SIZE], [FACE_SIZE, FACE_SIZE]]
    .map(([u, v]) => invertSimilarity(transform, u, v));
  const x0 = Math.max(0, Math.floor(Math.min(...corners.map(point => point[0]))));
  const y0 = Math.max(0, Math.floor(Math.min(...corners.map(point => point[1]))));
  const x1 = Math.min(width, Math.ceil(Math.max(...corners.map(point => point[0]))));
  const y1 = Math.min(height, Math.ceil(Math.max(...corners.map(point => point[1]))));
  const centre = PASTE_CENTRE;
  const semi = PASTE_SEMI;
  const featherBand = Math.max(0.02, Math.min(1, 28 / semi[0]));
  const offsets = [0, 0, 0];
  let count = 0;
  for (let y = y0; y < y1; y += 1) {
    for (let x = x0; x < x1; x += 1) {
      const [u, v] = applySimilarity(transform, x + 0.5, y + 0.5);
      const radius = Math.hypot((u - centre[0]) / semi[0], (v - centre[1]) / semi[1]);
      if (radius >= 1 || u < 0 || v < 0 || u >= FACE_SIZE || v >= FACE_SIZE) continue;
      const restoredPixel = sampleRgb(restored, u, v);
      const index = (y * width + x) * 4;
      for (let channel = 0; channel < 3; channel += 1) offsets[channel] += target[index + channel] - restoredPixel[channel];
      count += 1;
    }
  }
  if (count) for (let channel = 0; channel < 3; channel += 1) offsets[channel] = Math.max(-64, Math.min(64, offsets[channel] / count));
  for (let y = y0; y < y1; y += 1) {
    for (let x = x0; x < x1; x += 1) {
      const [u, v] = applySimilarity(transform, x + 0.5, y + 0.5);
      if (u < 0 || v < 0 || u >= FACE_SIZE || v >= FACE_SIZE) continue;
      const radius = Math.hypot((u - centre[0]) / semi[0], (v - centre[1]) / semi[1]);
      const ramp = Math.max(0, Math.min(1, (1 - radius) / featherBand));
      const alpha = ramp * ramp * (3 - 2 * ramp) * strength;
      if (alpha <= 0) continue;
      const pixel = sampleRgb(restored, u, v);
      const index = (y * width + x) * 4;
      for (let channel = 0; channel < 3; channel += 1) {
        const value = Math.max(0, Math.min(255, pixel[channel] + offsets[channel]));
        target[index + channel] = Math.round(target[index + channel] + (value - target[index + channel]) * alpha);
      }
    }
  }
}

async function releaseSession(session) {
  if (session?.release) await session.release();
}

function disposeOutputs(outputs) {
  if (!outputs) return;
  for (const tensor of Object.values(outputs)) tensor?.dispose?.();
}

async function verifyCodeformerSession(session) {
  report('正在校验 CodeFormer WebGPU 数值…', 73);
  const inputTensor = new ort.Tensor('float32', makeCodeformerProbeInput(), [1, 3, FACE_SIZE, FACE_SIZE]);
  let outputs = null;
  try {
    outputs = await session.run({ input: inputTensor });
    const tensor = outputs.output ?? outputs[session.outputNames[0]];
    if (!tensor) throw new Error('CodeFormer 数值探针缺少输出。');
    assertCodeformerProbe(summarizeCodeformerTensor(tensor));
  } finally {
    inputTensor.dispose?.();
    disposeOutputs(outputs);
  }
}

async function run({ rgba, width, height, strength }) {
  const started = performance.now();
  const pixels = new Uint8ClampedArray(rgba);
  const sourcePixels = pixels.slice();
  let detector = null;
  let restorer = null;
  try {
    let detectorBytes = await fetchVerified(codeformerAssets.detector, 2, 3);
    report('正在初始化人脸检测 WebGPU 会话…', 6);
    detector = await ort.InferenceSession.create(detectorBytes, {
      executionProviders: ['webgpu'],
      graphOptimizationLevel: 'all',
    });
    detectorBytes = null;
    const { input, scale } = detectorInput(sourcePixels, width, height);
    report('正在检测人脸…', 9);
    const detectorTensor = new ort.Tensor('float32', input, [1, 3, DETECT_INPUT, DETECT_INPUT]);
    let detection = null;
    let faces;
    try {
      detection = await detector.run({ input: detectorTensor });
      faces = decodeYuNet(assertYuNetHeads(detection), scale);
    } finally {
      detectorTensor.dispose?.();
      disposeOutputs(detection);
      await releaseSession(detector);
      detector = null;
    }
    const candidates = faces.filter(face => shouldRestoreFace(face, { sourceWidth: width, sourceHeight: height }));
    const eligible = selectNonOverlappingFaces(candidates, 8);
    const skipped = Math.max(0, faces.length - eligible.length);
    if (!eligible.length) {
      postMessage({ type: 'done', rgba: pixels.buffer, width, height, restored: 0, skipped, seconds: (performance.now() - started) / 1000 }, [pixels.buffer]);
      return;
    }
    let restorerBytes = await fetchVerified(codeformerAssets.restorer, 10, 60);
    report('正在初始化 CodeFormer WebGPU 会话；首次编译可能较久…', 72);
    restorer = await ort.InferenceSession.create(restorerBytes, {
      executionProviders: ['webgpu'],
      graphOptimizationLevel: 'all',
    });
    restorerBytes = null;
    await verifyCodeformerSession(restorer);
    for (let index = 0; index < eligible.length; index += 1) {
      const face = eligible[index];
      const { input: crop } = faceInput(sourcePixels, width, height, face.landmarks);
      report(`正在增强人脸 ${index + 1} / ${eligible.length}…`, 75 + 23 * index / eligible.length);
      const inputTensor = new ort.Tensor('float32', crop, [1, 3, FACE_SIZE, FACE_SIZE]);
      let output = null;
      try {
        output = await restorer.run({ input: inputTensor });
        const tensor = output.output ?? output[restorer.outputNames[0]];
        if (!tensor) throw new Error('CodeFormer 缺少输出。');
        assertCodeformerTensorSummary(summarizeCodeformerTensor(tensor));
        pasteFace(pixels, width, height, face, tensor.data, strength);
      } finally {
        inputTensor.dispose?.();
        disposeOutputs(output);
      }
      await new Promise(resolve => setTimeout(resolve, 0));
    }
    await releaseSession(restorer);
    restorer = null;
    report('正在生成本地结果…', 99);
    postMessage({
      type: 'done',
      rgba: pixels.buffer,
      width,
      height,
      restored: eligible.length,
      skipped,
      seconds: (performance.now() - started) / 1000,
    }, [pixels.buffer]);
  } finally {
    await releaseSession(detector);
    await releaseSession(restorer);
  }
}

addEventListener('message', async ({ data }) => {
  if (data.type !== 'run') return;
  try {
    await run(data);
  } catch (error) {
    if (error?.name !== 'AbortError') postMessage({ type: 'error', message: error?.message || String(error) });
  }
});
