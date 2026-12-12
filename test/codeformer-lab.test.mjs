import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import {
  canonicalLandmarks,
  decodeYuNet,
  assertYuNetHeads,
  applySimilarity,
  fitSimilarity,
  invertSimilarity,
  selectNonOverlappingFaces,
  shouldRestoreFace,
} from '../codeformer-lab/src/face-geometry.js';
import {
  CODEFORMER_PROBE_REFERENCE,
  assertCodeformerProbe,
  assertCodeformerTensorSummary,
  makeCodeformerProbeInput,
} from '../codeformer-lab/src/runtime-diagnostics.js';
import { codeformerAssets, totalModelBytes } from '../codeformer-lab/src/model-config.js';

const TEMPLATE = [
  [192.98138, 239.94708],
  [318.90277, 240.1936],
  [256.63416, 314.01935],
  [201.26117, 371.41043],
  [313.08905, 371.15118],
];

test('CodeFormer lab pins exact non-commercial browser assets', () => {
  assert.deepEqual(codeformerAssets, {
    detector: {
      file: 'face_detection_yunet_2023mar.onnx',
      bytes: 232589,
      sha256: '8f2383e4dd3cfbb4553ea8718107fc0423210dc964f9f4280604804ed2552fa4',
      url: 'https://huggingface.co/openpixels-app/browser-models/resolve/ec1d34d7c217d83d825ccaa653a17d6c0dd8339b/face_detection_yunet_2023mar.onnx',
      license: 'MIT',
    },
    restorer: {
      file: 'codeformer-w16.onnx',
      bytes: 188663351,
      sha256: 'babc4ca2c193af4507497eb512cca5a5365285203b0c197def8b8eb7a42293ef',
      url: 'https://huggingface.co/levxme/deblur-models/resolve/dadc8b85e79a4a4cbc4ca589390fece5f7787ac7/codeformer-w16.onnx',
      license: 'S-Lab License 1.0 — non-commercial only',
      fidelity: 0.7,
    },
  });
  assert.equal(totalModelBytes, 188895940);
});

test('similarity alignment maps arbitrary face landmarks onto the 512 template', () => {
  const truth = { a: 1.3, b: 0.4, tx: 20, ty: -7 };
  const source = TEMPLATE.map(([u, v]) => invertSimilarity(truth, u, v));
  const fit = fitSimilarity(source, TEMPLATE);
  assert.ok(Math.abs(fit.a - truth.a) < 1e-5);
  assert.ok(Math.abs(fit.b - truth.b) < 1e-5);
  assert.ok(Math.abs(fit.tx - truth.tx) < 1e-4);
  assert.ok(Math.abs(fit.ty - truth.ty) < 1e-4);
});

test('similarity alignment survives deterministic geometry fuzz without drift', () => {
  let state = 0x5eed1234;
  const random = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x1_0000_0000;
  };
  for (let iteration = 0; iteration < 200; iteration += 1) {
    const angle = (random() - 0.5) * 1.2;
    const scale = 0.25 + random() * 2.5;
    const known = {
      a: Math.cos(angle) * scale,
      b: Math.sin(angle) * scale,
      tx: (random() - 0.5) * 1000,
      ty: (random() - 0.5) * 1000,
    };
    const source = TEMPLATE.map(([u, v]) => invertSimilarity(known, u, v));
    const fitted = fitSimilarity(source, TEMPLATE);
    TEMPLATE.forEach((expected, index) => {
      const actual = applySimilarity(fitted, source[index][0], source[index][1]);
      assert.ok(Math.abs(actual[0] - expected[0]) < 1e-5);
      assert.ok(Math.abs(actual[1] - expected[1]) < 1e-5);
      const roundTrip = invertSimilarity(fitted, actual[0], actual[1]);
      assert.ok(Math.abs(roundTrip[0] - source[index][0]) < 1e-5);
      assert.ok(Math.abs(roundTrip[1] - source[index][1]) < 1e-5);
    });
  }
});

test('degenerate or non-finite landmarks fail closed before alignment', () => {
  assert.throws(() => fitSimilarity([[1, 1], [1, 1]], [[2, 2], [3, 3]]), /退化|控制点/);
  assert.throws(() => fitSimilarity([[1, 1], [Number.NaN, 2]], [[2, 2], [3, 3]]), /有限/);
  const repeated = Array.from({ length: 5 }, () => [20, 20]);
  assert.equal(shouldRestoreFace({ score: 0.99, bbox: [0, 0, 100, 100], landmarks: repeated }), false);
  assert.equal(shouldRestoreFace({ score: 0.99, bbox: [0, 0, Infinity, 100], landmarks: TEMPLATE }), false);
  assert.equal(shouldRestoreFace({ score: 0.99, bbox: [0, 0, 100, 100], landmarks: TEMPLATE }, { sourceWidth: 90, sourceHeight: 90 }), false);
});

test('landmarks outside the detection bbox fail closed', () => {
  const shifted = TEMPLATE.map(([x, y]) => [x * 0.4, y * 0.4]);
  assert.equal(shouldRestoreFace({ score: 0.99, bbox: [0, 0, 48, 48], landmarks: shifted }, { sourceWidth: 512, sourceHeight: 512 }), false);
});

test('landmark quality gate accepts a frontal five-point layout and rejects collapsed profile geometry', () => {
  const frontal = TEMPLATE.map(([x, y]) => [x * 0.4, y * 0.4]);
  assert.equal(shouldRestoreFace({ score: 0.9, bbox: [60, 60, 120, 150], landmarks: frontal }, { sourceWidth: 512, sourceHeight: 512 }), true);
  const collapsed = structuredClone(frontal);
  collapsed[1][0] = collapsed[0][0] + 4;
  assert.equal(shouldRestoreFace({ score: 0.99, bbox: [60, 60, 120, 150], landmarks: collapsed }, { sourceWidth: 512, sourceHeight: 512 }), false);
});

test('CodeFormer numerical probe is asymmetric and rejects shape, channel and spatial corruption', () => {
  const input = makeCodeformerProbeInput();
  assert.equal(input.length, 3 * 512 * 512);
  assert.notEqual(input[0], input[512 * 512]);
  assert.doesNotThrow(() => assertCodeformerProbe(structuredClone(CODEFORMER_PROBE_REFERENCE)));

  const wrongShape = structuredClone(CODEFORMER_PROBE_REFERENCE);
  wrongShape.dims = [1, 3, 256, 1024];
  assert.throws(() => assertCodeformerProbe(wrongShape), /形状/);

  const swappedChannels = structuredClone(CODEFORMER_PROBE_REFERENCE);
  [swappedChannels.channels[0], swappedChannels.channels[2]] = [swappedChannels.channels[2], swappedChannels.channels[0]];
  assert.throws(() => assertCodeformerProbe(swappedChannels), /通道/);

  const spatial = structuredClone(CODEFORMER_PROBE_REFERENCE);
  spatial.samples[3].value += 0.5;
  assert.throws(() => assertCodeformerProbe(spatial), /空间/);

  const nonFinite = structuredClone(CODEFORMER_PROBE_REFERENCE);
  nonFinite.finite -= 1;
  assert.throws(() => assertCodeformerTensorSummary(nonFinite), /无效数值/);

  const flat = structuredClone(CODEFORMER_PROBE_REFERENCE);
  flat.channels[1].std = 0;
  assert.throws(() => assertCodeformerTensorSummary(flat), /退化/);
});

test('landmark canonicalization orders eyes and mouth corners from left to right', () => {
  const swapped = structuredClone(TEMPLATE);
  [swapped[0], swapped[1]] = [swapped[1], swapped[0]];
  [swapped[3], swapped[4]] = [swapped[4], swapped[3]];
  assert.deepEqual(canonicalLandmarks(swapped), TEMPLATE);
});

test('YuNet heads reject wrong rank, shape, count and non-finite values', () => {
  const outputs = {};
  for (const stride of [8, 16, 32]) {
    const count = (640 / stride) ** 2;
    outputs[`cls_${stride}`] = { type: 'float32', dims: [1, count, 1], data: new Float32Array(count) };
    outputs[`obj_${stride}`] = { type: 'float32', dims: [1, count, 1], data: new Float32Array(count) };
    outputs[`bbox_${stride}`] = { type: 'float32', dims: [1, count, 4], data: new Float32Array(count * 4) };
    outputs[`kps_${stride}`] = { type: 'float32', dims: [1, count, 10], data: new Float32Array(count * 10) };
  }
  assert.doesNotThrow(() => assertYuNetHeads(outputs));
  const wrongRank = { ...outputs, cls_8: { ...outputs.cls_8, dims: [6400, 1] } };
  assert.throws(() => assertYuNetHeads(wrongRank), /形状/);
  const missing = { ...outputs };
  delete missing.obj_32;
  assert.throws(() => assertYuNetHeads(missing), /缺失/);
  const oversized = { ...outputs, bbox_16: { ...outputs.bbox_16, data: new Float32Array(1600 * 4 + 1) } };
  assert.throws(() => assertYuNetHeads(oversized), /元素数量/);
  const nonFinite = { ...outputs, kps_32: { ...outputs.kps_32, data: new Float32Array(outputs.kps_32.data) } };
  nonFinite.kps_32.data[0] = Number.NaN;
  assert.throws(() => assertYuNetHeads(nonFinite), /无效数值/);
});

test('YuNet decoder maps one valid head into source coordinates and rejects overlap', () => {
  const n = 80 * 80;
  const cls = new Float32Array(n);
  const obj = new Float32Array(n);
  const bbox = new Float32Array(n * 4);
  const kps = new Float32Array(n * 10);
  const i = 10 * 80 + 20;
  cls[i] = 0.81;
  obj[i] = 1;
  bbox.set([0.5, 0.5, Math.log(4), Math.log(5)], i * 4);
  for (let k = 0; k < 5; k += 1) kps.set([0.2 + k * 0.1, 0.3 + k * 0.1], i * 10 + k * 2);
  const faces = decodeYuNet([{ stride: 8, cls, obj, bbox, kps }], 2);
  assert.equal(faces.length, 1);
  assert.ok(Math.abs(faces[0].score - 0.9) < 1e-6);
  assert.deepEqual(faces[0].bbox.map(value => Math.round(value)), [74, 32, 16, 20]);
  assert.deepEqual(faces[0].landmarks[0].map(value => Math.round(value * 10) / 10), [80.8, 41.2]);
});

test('YuNet NMS compares against kept faces rather than already-suppressed candidates', () => {
  const n = 80 * 80;
  const cls = new Float32Array(n);
  const obj = new Float32Array(n);
  const bbox = new Float32Array(n * 4);
  const kps = new Float32Array(n * 10);
  for (const [column, score] of [[20, 0.99], [22, 0.9], [24, 0.8]]) {
    const index = 10 * 80 + column;
    cls[index] = score ** 2;
    obj[index] = 1;
    bbox.set([0.5, 0.5, Math.log(5), Math.log(5)], index * 4);
  }
  const faces = decodeYuNet([{ stride: 8, cls, obj, bbox, kps }], 1);
  assert.equal(faces.length, 2);
  assert.deepEqual(faces.map(face => Math.round(face.bbox[0])), [144, 176]);
});

test('tiny and low-confidence faces fail closed instead of being hallucinated', () => {
  assert.equal(shouldRestoreFace({ score: 0.9, bbox: [160, 180, 160, 180], landmarks: TEMPLATE }), true);
  assert.equal(shouldRestoreFace({ score: 0.59, bbox: [160, 180, 160, 180], landmarks: TEMPLATE }), false);
  assert.equal(shouldRestoreFace({ score: 0.99, bbox: [160, 180, 47, 96], landmarks: TEMPLATE }), false);
});

test('overlapping face paste regions fail closed instead of overwriting each other', () => {
  const faces = [
    { score: 0.9, bbox: [0, 0, 100, 100] },
    { score: 0.8, bbox: [90, 20, 100, 100] },
    { score: 0.7, bbox: [220, 0, 100, 100] },
  ];
  assert.deepEqual(selectNonOverlappingFaces(faces, 8), [faces[0], faces[2]]);
});

test('overlapping transformed paste masks fail closed even when detector bboxes are disjoint', () => {
  const face = (score, x) => ({
    score,
    bbox: [x, 52, 48, 48],
    landmarks: TEMPLATE.map(([u, v]) => [x + 5 + (u - TEMPLATE[0][0]) * 0.3, 57 + (v - TEMPLATE[0][1]) * 0.3]),
  });
  const left = face(0.9, 42);
  const right = face(0.8, 91);
  assert.deepEqual(selectNonOverlappingFaces([left, right], 8), [left]);
});

test('independent lab is WebGPU-only, local-only and explicit about generated detail', async () => {
  const html = await readFile(new URL('../codeformer-lab/index.html', import.meta.url), 'utf8');
  const app = await readFile(new URL('../codeformer-lab/src/app.js', import.meta.url), 'utf8');
  const worker = await readFile(new URL('../codeformer-lab/src/worker.js', import.meta.url), 'utf8');
  const style = await readFile(new URL('../codeformer-lab/src/style.css', import.meta.url), 'utf8');
  const config = await readFile(new URL('../vite.codeformer-lab.config.js', import.meta.url), 'utf8');
  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  assert.match(html, /非商业研究预览/);
  assert.match(html, /照片不会上传/);
  assert.match(html, /生成式人脸增强/);
  assert.match(html, /模型推测/);
  assert.match(html, /不适用于身份核验、档案级复原或取证/);
  assert.match(html, /不修复背景、服装、划痕、折痕、缺损或褪色/);
  assert.match(html, /固定 fidelity 0\.7/);
  assert.match(html, /约 180\.1 MiB/);
  assert.match(html, /运行组件另约 24\.6 MiB/);
  assert.match(app, /navigator\.gpu/);
  for (const id of ['file', 'strength', 'strength-value', 'run', 'cancel', 'download', 'progress', 'message', 'compatibility', 'before', 'after', 'compare']) {
    assert.match(html, new RegExp(`id=["']${id}["']`));
    assert.match(app, new RegExp(`querySelector\\(['"]#${id}['"]\\)`));
  }
  assert.match(app, /new Worker/);
  assert.match(worker, /fetch\(asset\.url, \{ cache: 'force-cache', credentials: 'omit', referrerPolicy: 'no-referrer' \}\)/);
  assert.match(worker, /executionProviders: \['webgpu'\]/);
  assert.doesNotMatch(worker, /'wasm'/);
  assert.match(app, /active\?\.terminate\(\)/);
  assert.match(app, /loadGeneration/);
  assert.match(app, /runGeneration/);
  assert.match(app, /bitmap\?\.close\(\)/);
  assert.match(app, /MAX_SIDE = 8192/);
  assert.match(app, /MAX_PIXELS = 12_000_000/);
  assert.match(worker, /assertCodeformerProbe/);
  assert.match(worker, /assertCodeformerTensorSummary/);
  assert.match(worker, /await session\.release\(\)/);
  assert.match(app, /paintResultPlaceholder/);
  assert.match(app, /fileButton\.classList\.toggle\('disabled', running\)/);
  assert.doesNotMatch(style, /position:sticky/);
  assert.match(style, /\.file-button\.disabled/);
  assert.match(config, /root: 'codeformer-lab'/);
  assert.match(config, /outDir: '\.\.\/dist-codeformer-lab'/);
  assert.equal(pkg.dependencies['onnxruntime-web-codeformer'], 'npm:onnxruntime-web@1.29.0');
  assert.equal(pkg.scripts['build:codeformer-lab'], 'vite build --config vite.codeformer-lab.config.js');
});

test('lab publishes exact model provenance and model/runtime licences', async () => {
  const provenance = await readFile(new URL('../codeformer-lab/public/notices/PROVENANCE.md', import.meta.url), 'utf8');
  const codeformerLicense = await readFile(new URL('../codeformer-lab/public/notices/CODEFORMER_S-LAB_LICENSE-1.0.txt', import.meta.url), 'utf8');
  const yunetLicense = await readFile(new URL('../codeformer-lab/public/notices/YUNET_MIT.txt', import.meta.url), 'utf8');
  const ortLicense = await readFile(new URL('../codeformer-lab/public/notices/ONNXRUNTIME_MIT-1.29.0.txt', import.meta.url));
  const ortThirdParty = await readFile(new URL('../codeformer-lab/public/notices/ONNXRUNTIME_ThirdPartyNotices-1.29.0.txt', import.meta.url));
  assert.match(provenance, /dadc8b85e79a4a4cbc4ca589390fece5f7787ac7/);
  assert.match(provenance, /ec1d34d7c217d83d825ccaa653a17d6c0dd8339b/);
  assert.match(provenance, /onnxruntime-web@1\.29\.0/);
  assert.match(provenance, /503d17cb7411b79781b9fad1cf0978f03cf06b050c7d399c730e914f473bf549/);
  assert.match(provenance, /fidelity weight fixed at 0\.7/);
  assert.match(codeformerLicense, /non-commercial purpose/);
  assert.match(yunetLicense, /MIT License/);
  assert.match(ortLicense.toString('utf8'), /MIT License/);
  assert.equal(createHash('sha256').update(ortLicense).digest('hex'), '2f07c72751aed99790b8a4869cf2311df85a860b22ded05fa22803587a48922c');
  assert.equal(createHash('sha256').update(ortThirdParty).digest('hex'), '53d3fa5821ac016ac24dd35775c996efec86e2ae0841e9a3a5e146c0ae916845');
});
