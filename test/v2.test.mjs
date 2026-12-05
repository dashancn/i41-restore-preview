import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  applyFaceProtection,
  composeMaskedImage,
  composeRoiPixels,
  fitPreviewRect,
  inwardFeatherMask,
  makePatchRgba,
  maskCoverage,
  maskToLatent,
  planSourceRois,
  sourceRoiToView,
  shouldProtectFace,
  validateV2SourceDimensions,
  mulberry32,
  randn,
} from '../v2/src/v2-engine.js';
import { makeDDIM, ddimStep } from '../v2/src/ddim.js';
import { inpaintModelConfigs, inpaintModelBytes } from '../v2/src/v2-models.js';
import { v2RuntimeConfig } from '../v2/src/runtime-delivery.js';
import {
  UNET_PROBE_REFERENCE, assertUnetProbe, makeUnetProbeInputs, summarizeTensor, summarizeUnetProbe,
} from '../v2/src/runtime-diagnostics.js';
import { runSerialInpaint } from '../v2/src/workflow.js';

test('V2 pins the upstream-locked ORT 1.27 native WebGPU runtime independently', async () => {
  assert.deepEqual(v2RuntimeConfig, {
    version: '1.27.0',
    bytes: 24254953,
    sha256: '7e83cd6cee77e478bc96a7e91b198144fb5e4126287daf1f9b54bb195ebcd55a',
    url: 'https://models.i41.cn/runtime/ort-1.27.0-7e83cd6cee77.wasm',
    encodedTransfer: true,
    label: 'ORT 1.27 WebGPU 运行组件',
  });
  const packageJson = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  assert.equal(packageJson.dependencies['onnxruntime-web-v2'], 'npm:onnxruntime-web@1.27.0');
  assert.equal(packageJson.scripts['build:v2:canary'], 'vite build --config vite.v2-canary.config.js --mode hybrid');
  const manifest = JSON.parse(await readFile(new URL('../v2/public/notices/moebius-onnx-512-fp32-v1.manifest.json', import.meta.url), 'utf8'));
  const runtimeProvenance = await readFile(new URL('../v2/public/notices/ORT_RUNTIME_PROVENANCE.md', import.meta.url), 'utf8');
  assert.deepEqual(manifest.runtime, {
    package: 'onnxruntime-web',
    version: '1.27.0',
    npmTarball: 'https://registry.npmjs.org/onnxruntime-web/-/onnxruntime-web-1.27.0.tgz',
    npmIntegrity: 'sha512-ogDLsqIozHZwifPuN37OproAo0byX6t43/bP8GzeZWBWD6MOGExswFAx3up4NS/vvWBOg2u2PXomDt3rMmdQSg==',
    wasmUrl: v2RuntimeConfig.url,
    wasmBytes: v2RuntimeConfig.bytes,
    wasmSha256: v2RuntimeConfig.sha256,
    provenance: 'ORT_RUNTIME_PROVENANCE.md',
  });
  assert.match(runtimeProvenance, /onnxruntime-web@1\.27\.0/);
  assert.match(runtimeProvenance, /sha512-ogDLsqIozHZwifPuN37OproAo0byX6t43\/bP8GzeZWBWD6MOGExswFAx3up4NS\/vvWBOg2u2PXomDt3rMmdQSg==/);
  assert.match(runtimeProvenance, /不包含独立的 .*ThirdPartyNotices/);
});

test('V2 runtime diagnostics reject UNet shape, channel, batch and spatial corruption', () => {
  assert.deepEqual(summarizeTensor(new Float32Array([-1, 0, 1])), {
    length: 3, finite: 3, min: -1, max: 1, mean: 0, std: Math.sqrt(2 / 3),
  });
  const inputs = makeUnetProbeInputs();
  assert.equal(inputs.latent.length, 2 * 9 * 64 * 64);
  assert.deepEqual([...inputs.timesteps], [900n, 500n]);
  assert.notEqual(inputs.latent[0], inputs.latent[9 * 64 * 64]);
  assert.doesNotThrow(() => assertUnetProbe(structuredClone(UNET_PROBE_REFERENCE)));

  const wrongShape = structuredClone(UNET_PROBE_REFERENCE);
  wrongShape.dims = [2, 8, 64, 32];
  assert.throws(() => assertUnetProbe(wrongShape), /输出形状异常/);

  const nonFinite = structuredClone(UNET_PROBE_REFERENCE);
  nonFinite.finite -= 1;
  assert.throws(() => assertUnetProbe(nonFinite), /非有限数值/);

  const channelSwap = structuredClone(UNET_PROBE_REFERENCE);
  [channelSwap.channels[0], channelSwap.channels[1]] = [channelSwap.channels[1], channelSwap.channels[0]];
  assert.throws(() => assertUnetProbe(channelSwap), /通道统计异常/);

  const spatialShuffle = structuredClone(UNET_PROBE_REFERENCE);
  spatialShuffle.signature[0] += 0.2;
  assert.throws(() => assertUnetProbe(spatialShuffle), /空间签名异常/);

  const synthetic = new Float32Array(2 * 4 * 64 * 64);
  synthetic.fill(1);
  const summary = summarizeUnetProbe(synthetic, [2, 4, 64, 64]);
  assert.equal(summary.channels.length, 8);
  assert.equal(summary.signature.length, UNET_PROBE_REFERENCE.signature.length);
});

test('V2 pins every reviewed Moebius ONNX artifact and its total cold download', () => {
  assert.deepEqual(inpaintModelConfigs.map(({ file, bytes, sha256 }) => ({ file, bytes, sha256 })), [
    { file: 'moebius-places2-unet-512-fp32-v1-e3f90f52f723.onnx', bytes: 906698976, sha256: 'e3f90f52f72378339b990459fadb29a68d3c7b5c6851545ba42774f489160b08' },
    { file: 'moebius-vae-encoder-512-fp32-v1-b8b81d41e757.onnx', bytes: 136757093, sha256: 'b8b81d41e757222a0707665ba9d826703987855e5bed056036b90b988968042f' },
    { file: 'moebius-vae-decoder-512-fp32-v1-d90ef0b7f6c8.onnx', bytes: 198078671, sha256: 'd90ef0b7f6c8c8b7234459c8b449d70be0033bf1576c842e8b9991baf3934280' },
  ]);
  assert.equal(inpaintModelBytes, 1241534740);
  for (const config of inpaintModelConfigs) assert.match(config.url, new RegExp(`https://models\\.i41\\.cn/moebius-onnx/v1/${config.file}$`));
});

test('face protection removes mask pixels from the default identity-critical ellipse', () => {
  const width = 10;
  const height = 10;
  const mask = new Float32Array(width * height).fill(1);
  const protectedMask = applyFaceProtection(mask, width, height, { enabled: true });
  assert.equal(protectedMask[5 * width + 5], 0);
  assert.equal(protectedMask[0], 1);
  assert.equal(mask[5 * width + 5], 1, 'input mask stays immutable');
  assert.deepEqual([...applyFaceProtection(mask, width, height, { enabled: false })], [...mask]);
});

test('face protection can only be disabled by the explicit high-risk opt-in', () => {
  assert.equal(shouldProtectFace(false), true);
  assert.equal(shouldProtectFace(true), false);
});

test('mask coverage validates values and reports the generated fraction', () => {
  assert.equal(maskCoverage(new Float32Array([0, 1, 0.5, 0.5])), 0.5);
  assert.throws(() => maskCoverage(new Float32Array()), /蒙版不能为空/);
  assert.throws(() => maskCoverage(new Float32Array([0, 2])), /0 到 1/);
});

test('latent mask keeps thin scratches and applies a controlled one-cell dilation', () => {
  const mask = new Float32Array(512 * 512);
  mask[3 * 512 + 3] = 1;
  const latent = maskToLatent(mask);
  assert.equal(latent[0], 1);
  assert.equal(latent[1], 1);
  assert.equal(latent[64], 1);
  assert.equal(latent[2 * 64 + 2], 0);
});

test('ROI planning keeps original resolution and maps only masked source regions', () => {
  const mask = new Float32Array(512 * 512);
  for (let y = 240; y < 250; y += 1) for (let x = 245; x < 255; x += 1) mask[y * 512 + x] = 1;
  for (let y = 240; y < 250; y += 1) for (let x = 400; x < 410; x += 1) mask[y * 512 + x] = 1;
  const viewRect = { x: 0, y: 128, width: 512, height: 256 };
  const rois = planSourceRois(mask, 512, 512, viewRect, 2000, 1000, { maxRois: 4 });
  assert.equal(rois.length, 2);
  for (const roi of rois) {
    assert.equal(roi.width, roi.height);
    assert.ok(roi.x >= 0 && roi.y >= 0);
    assert.ok(roi.x + roi.width <= 2000);
    assert.ok(roi.y + roi.height <= 1000);
    assert.ok(roi.width >= 256 && roi.width <= 1000);
    const mapped = sourceRoiToView(roi, viewRect, 2000, 1000);
    assert.ok(mapped.width > 0 && mapped.height > 0);
  }
});

test('preview fitting never collapses an accepted extreme aspect ratio to zero pixels', () => {
  for (const [width, height] of [[1, 10000], [10000, 1], [9, 10000], [10000, 9]]) {
    const rect = fitPreviewRect(width, height, 512);
    assert.ok(rect.width >= 1 && rect.height >= 1);
    assert.ok(rect.x >= 0 && rect.y >= 0);
    assert.ok(rect.x + rect.width <= 512);
    assert.ok(rect.y + rect.height <= 512);
  }
});

test('V2 rejects source dimensions that cannot support a usable masked ROI', () => {
  assert.doesNotThrow(() => validateV2SourceDimensions(256, 5120));
  assert.doesNotThrow(() => validateV2SourceDimensions(5120, 256));
  for (const [width, height] of [[1, 10000], [10000, 1], [9, 10000], [10000, 9], [255, 1024], [1024, 255], [256, 5121]])
    assert.throws(() => validateV2SourceDimensions(width, height), /至少 256|长宽比/);
});

test('ROI planning merges contextual squares that would overlap during independent generation', () => {
  const mask = new Float32Array(512 * 512);
  mask[250 * 512 + 245] = 1;
  mask[250 * 512 + 270] = 1;
  const rois = planSourceRois(mask, 512, 512, { x: 0, y: 0, width: 512, height: 512 }, 2048, 2048, { maxRois: 4, minimumSide: 256 });
  assert.equal(rois.length, 1);
  assert.equal(rois[0].width, rois[0].height);
  assert.ok(rois[0].width <= 400, 'merging must not apply context expansion twice');
});

test('ROI planning rejects regions that would downsample beyond the quality cap', () => {
  const mask = new Float32Array(512 * 512);
  for (let x = 100; x < 420; x += 1) mask[250 * 512 + x] = 1;
  assert.throws(() => planSourceRois(
    mask, 512, 512, { x: 0, y: 0, width: 512, height: 512 }, 4096, 4096,
    { maxRois: 4, maximumSide: 2048 },
  ), /拆分为多次处理/);
});

test('masked composition preserves unselected pixels byte-for-byte and blends selected pixels', () => {
  const original = new Uint8ClampedArray([10, 20, 30, 255, 100, 110, 120, 128]);
  const generated = new Uint8ClampedArray([210, 220, 230, 255, 200, 210, 220, 255]);
  assert.deepEqual([...composeMaskedImage(original, generated, new Float32Array([0, 1]), 1)], [10, 20, 30, 255, 200, 210, 220, 255]);
  assert.deepEqual([...composeMaskedImage(original, generated, new Float32Array([0, 1]), 0)], [...original]);
  assert.deepEqual([...composeMaskedImage(original, generated, new Float32Array([0, 0.5]), 0.8)], [10, 20, 30, 255, 157, 167, 177, 179]);
  assert.throws(() => composeMaskedImage(original, generated.subarray(0, 4), new Float32Array([0, 1]), 1), /像素长度/);
  assert.throws(() => composeMaskedImage(original, generated, new Float32Array([0]), 1), /蒙版长度/);
});

test('transparent patch keeps every pixel outside the edit mask untouched during paste-back', () => {
  const generated = new Uint8ClampedArray([10, 20, 30, 255, 40, 50, 60, 128]);
  assert.deepEqual([...makePatchRgba(generated, new Float32Array([0, 0.5]), 0.8)], [
    10, 20, 30, 0,
    40, 50, 60, 51,
  ]);
});

test('source-resolution ROI composition preserves every gated-out byte exactly', () => {
  const original = new Uint8ClampedArray([10, 20, 30, 255, 100, 110, 120, 255]);
  const generated = new Uint8ClampedArray([210, 220, 230, 255, 200, 210, 220, 255]);
  const composed = composeRoiPixels(original, generated, new Uint8Array([0, 1]), new Float32Array([1, 0.5]), 0.8);
  assert.deepEqual([...composed], [10, 20, 30, 255, 140, 150, 160, 255]);
});

test('inward feather tapers from the selection edge without touching outside pixels', () => {
  const width = 7;
  const height = 7;
  const mask = new Float32Array(width * height);
  for (let y = 1; y < 6; y += 1) {
    for (let x = 1; x < 6; x += 1) mask[y * width + x] = 1;
  }
  const feathered = inwardFeatherMask(mask, width, height, 2);
  assert.equal(feathered[0], 0);
  assert.ok(Math.abs(feathered[1 * width + 1] - 1 / 3) < 1e-6);
  assert.ok(Math.abs(feathered[2 * width + 2] - 2 / 3) < 1e-6);
  assert.equal(feathered[3 * width + 3], 1);
});

test('seeded noise and DDIM schedule are deterministic', () => {
  const a = randn(16, 42);
  const b = randn(16, 42);
  assert.deepEqual([...a], [...b]);
  assert.notDeepEqual([...a], [...randn(16, 43)]);
  assert.equal(mulberry32(1)(), mulberry32(1)());
  const schedule = makeDDIM(20);
  assert.equal(schedule.timesteps.length, 19);
  assert.equal(schedule.timesteps[0], 900);
  assert.equal(schedule.timesteps.at(-1), 0);
  const next = ddimStep(new Float32Array([0.1, -0.2]), new Float32Array([0.4, -0.5]), 900, 850, schedule);
  assert.equal(next.length, 2);
  assert.ok(next.every(Number.isFinite));
});

test('serial inpaint workflow never keeps encoder, UNet and decoder sessions resident together', async () => {
  const events = [];
  let active = 0;
  let peak = 0;
  const results = await runSerialInpaint([{ id: 1 }, { id: 2 }], {
    acquire: async role => {
      active += 1;
      peak = Math.max(peak, active);
      events.push(`acquire:${role}`);
      return { role };
    },
    release: async session => {
      events.push(`release:${session.role}`);
      active -= 1;
    },
    encode: async (_session, item) => ({ ...item, encoded: true }),
    denoise: async (_session, item) => ({ ...item, denoised: true }),
    decode: async (_session, item) => ({ ...item, decoded: true }),
  });
  assert.equal(peak, 1);
  assert.deepEqual(events, [
    'acquire:encoder', 'release:encoder',
    'acquire:unet', 'release:unet',
    'acquire:decoder', 'release:decoder',
  ]);
  assert.deepEqual(results.map(result => result.id), [1, 2]);
  assert.ok(results.every(result => result.encoded && result.denoised && result.decoded));
});

test('serial inpaint workflow releases the active session when cancelled', async () => {
  const controller = new AbortController();
  const events = [];
  await assert.rejects(() => runSerialInpaint([{ id: 1 }], {
    signal: controller.signal,
    acquire: async role => ({ role }),
    release: async session => events.push(`release:${session.role}`),
    encode: async () => {
      controller.abort(new DOMException('cancelled', 'AbortError'));
      return { id: 1 };
    },
    denoise: async () => { throw new Error('must not run'); },
    decode: async () => { throw new Error('must not run'); },
  }), /cancelled/);
  assert.deepEqual(events, ['release:encoder']);
});

test('V2 page clearly limits the generative workflow and keeps face protection enabled by default', async () => {
  const html = await readFile(new URL('../v2/index.html', import.meta.url), 'utf8');
  assert.match(html, /完整重制实验/);
  assert.match(html, /约 1\.24 GB/);
  assert.doesNotMatch(html, /RTX 3060|Laptop 6GB/);
  assert.match(html, /不同 WebGPU 设备/);
  assert.match(html, /V2 生成已临时暂停/);
  assert.match(html, /href="\.\.\/v2-canary\/"/);
  assert.match(html, /照片不会上传/);
  assert.match(html, /生成式局部补绘/);
  assert.match(html, /不是档案级真实复原/);
  assert.match(html, /id="protect-face"[^>]*checked[^>]*disabled|id="protect-face"[^>]*disabled[^>]*checked/);
  assert.match(html, /id="allow-face-generation"/);
  assert.match(html, /眼睛、鼻子、嘴和脸型可能由模型推测/);
  assert.match(html, /id="generated-strength"[^>]*value="85"/);
  assert.match(html, /id="steps"[^>]*value="20"/);
  assert.match(html, /id="run"[^>]*>生成蒙版区域<\/button>\s*<p id="run-feedback"[^>]*aria-live="assertive"/);
  assert.match(html, /id="cancel"/);
  assert.match(html, /id="undo-mask"/);
  assert.match(html, /id="redo-mask"/);
  assert.match(html, /id="paint"[^>]*aria-pressed="true"/);
  assert.match(html, /id="erase"[^>]*aria-pressed="false"/);
  assert.match(html, /id="rectangle"[^>]*aria-pressed="false"/);
  assert.match(html, /id="brush"[^>]*max="256"/);
  assert.match(html, /id="allow-large-generation"/);
  assert.match(html, /id="mask"[^>]*role="img"[^>]*aria-label=/);
  assert.match(html, /原始分辨率/);
});

test('V2 reports determinate progress before and during every heavy inference stage', async () => {
  const { describeRunProgress } = await import('../v2/src/run-progress.js');
  assert.deepEqual(describeRunProgress({ stage: 'prepare', role: 'encoder', phase: 'read', bytes: 50, config: { bytes: 100 } }), {
    percent: 5,
    text: '正在读取图像编码器缓存：50.0%',
  });
  assert.deepEqual(describeRunProgress({ stage: 'initialize', role: 'unet' }), {
    percent: 23,
    text: '正在初始化生成模型 WebGPU 会话；首次编译可能需要较长时间…',
  });
  assert.deepEqual(describeRunProgress({ stage: 'validate', role: 'unet' }), {
    percent: 23.5,
    text: '正在校验生成模型 WebGPU 数值；异常输出会被阻止…',
  });
  assert.deepEqual(describeRunProgress({ stage: 'denoise', item: 1, totalItems: 2, step: 5, total: 10 }), {
    percent: 40.5,
    text: '区域 1/2：生成 5 / 10',
  });
  assert.deepEqual(describeRunProgress({ stage: 'decode', item: 2, totalItems: 2 }), {
    percent: 99,
    text: '区域 2/2：解码生成结果…',
  });
});

test('V2 app serializes heavy sessions and guards stale image and run results', async () => {
  const source = await readFile(new URL('../v2/src/app.js', import.meta.url), 'utf8');
  const pipelineSource = await readFile(new URL('../v2/src/pipeline.js', import.meta.url), 'utf8');
  assert.doesNotMatch(source, /^import .*onnxruntime-web-v2\/webgpu/m);
  assert.doesNotMatch(source, /^import .*\.\/pipeline\.js/m);
  assert.match(source, /createRetryableLoader\(async \(\) => \{[\s\S]*Promise\.all\(\[\s*import\('onnxruntime-web-v2\/webgpu'\),\s*import\('\.\/pipeline\.js'\)/);
  assert.match(source, /await ensureInferenceModules\(loadController\.signal\)[\s\S]*new InpaintPipeline\(\)/);
  assert.match(pipelineSource, /from 'onnxruntime-web-v2\/webgpu'/);
  assert.match(source, /const GENERATION_ENABLED = import\.meta\.env\.VITE_V2_CANARY === '1'/);
  assert.match(source, /v2RuntimeConfig\.url/);
  assert.match(source, /if \(!GENERATION_ENABLED\) \{[\s\S]*V2 生成已临时暂停/);
  assert.match(source, /const fileVersion = \+\+imageVersion[\s\S]*await image\.decode\(\)[\s\S]*fileVersion !== imageVersion/);
  assert.match(source, /const runVersion = \+\+runGeneration/);
  assert.match(source, /tool === 'rectangle'/);
  assert.match(source, /coverage > 0\.35 && !\$\('allow-large-generation'\)\.checked/);
  assert.match(source, /coverage > 0\.8/);
  assert.match(source, /maxRois: 8, maximumSide: \$\('allow-large-generation'\)\.checked \? 4096 : 2048,/);
  assert.match(source, /context: \$\('allow-large-generation'\)\.checked \? 1\.1 : 2\.5/);
  assert.match(source, /await runPipeline\.runBatch\(/);
  assert.match(source, /runVersion !== runGeneration \|\| runImageVersion !== imageVersion/);
  assert.match(source, /allow-face-generation/);
  assert.match(source, /protect-face/);
  assert.match(source, /planSourceRois/);
  assert.match(source, /await runPipeline\.runBatch\(/);
  assert.doesNotMatch(source, /await pipeline\.run\(/);
  assert.match(source, /originalCanvas\.width = image\.naturalWidth/);
  assert.match(source, /activeAbortController\.abort/);
  const cancelHandler = source.match(/\$\('cancel'\)\.addEventListener\('click',[\s\S]*?\n\}\);/)?.[0] || '';
  assert.match(cancelHandler, /activeAbortController\.abort/);
  assert.doesNotMatch(cancelHandler, /runGeneration/);
  assert.match(source, /signal\.throwIfAborted\(\)[\s\S]*setCancelable\(false\)[\s\S]*patches = stagedPatches/);
  assert.match(source, /finally[\s\S]*URL\.revokeObjectURL\(fileObjectUrl\)/);
  assert.match(source, /let activePointerId = null/);
  assert.match(source, /pointerdown[\s\S]*activePointerId !== null[\s\S]*activePointerId = event\.pointerId/);
  assert.match(source, /pointermove[\s\S]*event\.pointerId !== activePointerId/);
  assert.match(source, /function endPointerCapture\(\)[\s\S]*releasePointerCapture\(pointerId\)/);
  assert.match(source, /pointercancel[\s\S]*cancelStroke/);
  assert.match(source, /lostpointercapture[\s\S]*finishStroke/);
  assert.match(source, /function setBusy\(value\)[\s\S]*generated-strength'\)\.disabled = value[\s\S]*damage-suppression'\)\.disabled = value[\s\S]*download'\)\.disabled = value \|\| !outputBlob/);
  assert.match(source, /guidance: 2/);
  assert.match(source, /if \(loading \|\| running \|\| modelReady\) return/);
  assert.match(source, /addEventListener\('pageshow',[\s\S]*event\.persisted[\s\S]*modelReady = false/);
  assert.match(pipelineSource, /const session = await ort\.InferenceSession\.create\(result\.bytes,[\s\S]*?\);\s*result = null;\s*try \{[\s\S]*verifyUnetSession/);
  assert.match(pipelineSource, /const inputs = makeUnetProbeInputs\(\)/);
  assert.match(pipelineSource, /assertUnetProbe\(summarizeUnetProbe\(probe\.noise\.data, probe\.noise\.dims\)\)/);
  assert.match(pipelineSource, /await new Promise\(resolve => setTimeout\(resolve, 0\)\);\s*signal\?\.throwIfAborted\(\)/);
  assert.match(source, /await localPipeline\.load\([\s\S]*loadController\.signal\.throwIfAborted\(\)[\s\S]*modelReady = true/);
  assert.doesNotMatch(source, /remaining < totalAssetBytes/);
  assert.match(source, /function cancelStroke\(event\)[\s\S]*restoreMask\(strokeSnapshot, false\)/);
  const paintLineSource = source.match(/function paintLine\([\s\S]*?\n}\n\nfunction rawMask/)?.[0] || '';
  assert.doesNotMatch(paintLineSource, /invalidateResult/);
  assert.match(source, /function finishStroke\(event\)[\s\S]*invalidateResult\('蒙版已修改，请重新生成。'\)/);
  assert.match(source, /\$\('allow-face-generation'\)\.checked = false/);
  assert.match(source, /let loadGeneration = 0/);
  assert.match(source, /const loadVersion = \+\+loadGeneration;\s*const loadController = new AbortController\(\)/);
  assert.match(source, /await localPipeline\.load\([\s\S]*loadController\.signal\.throwIfAborted\(\);\s*if \(loadVersion !== loadGeneration\)/);
  assert.match(source, /finally \{\s*if \(loadVersion === loadGeneration\)/);
  assert.match(source, /addEventListener\('pagehide',[\s\S]*loadGeneration \+= 1/);
  assert.match(source, /const runPipeline = pipeline;\s*const runController = new AbortController\(\)/);
  assert.match(source, /setRunFeedback\('生成任务已启动[\s\S]*try \{\s*await allowUiPaint\(\);[\s\S]*await runPipeline\.runBatch\(/);
  assert.match(source, /await runPipeline\.runBatch\([\s\S]*signal: runController\.signal/);
  assert.match(source, /await renderPreview\(\);\s*if \(runVersion !== runGeneration \|\| runImageVersion !== imageVersion\) return/);
  assert.match(source, /finally \{\s*if \(runVersion === runGeneration/);
});

test('V2 has an independent no-weight nested build', async () => {
  const packageJson = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  const config = await readFile(new URL('../vite.v2.config.js', import.meta.url), 'utf8');
  const gitignore = await readFile(new URL('../.gitignore', import.meta.url), 'utf8');
  const html = await readFile(new URL('../v2/index.html', import.meta.url), 'utf8');
  assert.match(packageJson.scripts['build:v2'], /vite build --config vite\.v2\.config\.js --mode hybrid/);
  assert.match(config, /root: 'v2'/);
  assert.match(config, /publicDir: 'public'/);
  assert.match(config, /outDir: '\.\.\/dist-v2'/);
  assert.match(config, /'import\.meta\.env\.VITE_V2_CANARY': JSON\.stringify\('0'\)/);
  assert.match(gitignore, /^dist-v2-canary\/$/m);
  assert.match(html, /\.\/notices\/SOURCE\.json/);
  assert.match(html, /\.\/notices\/moebius-onnx-512-fp32-v1\.manifest\.json/);
  assert.match(html, /\.\/notices\/MOEBIUS_UPSTREAM_APACHE-2\.0\.txt/);
  assert.match(html, /\.\/notices\/PIXELHACKER_APACHE-2\.0\.txt/);
  assert.match(html, /\.\/notices\/ORT_RUNTIME_PROVENANCE\.md/);
  assert.doesNotMatch(html, /\.\/notices\/onnxruntime-ThirdPartyNotices\.txt/);
});
