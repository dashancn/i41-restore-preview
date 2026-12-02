import * as ort from 'onnxruntime-web/webgpu';
import bundledRuntime from '../node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.jsep.wasm?url';
import { blendImageData, suppressPhotoDamage, validateImageDimensions, selectProvider, imageDataToTensor, tensorToImageData } from './engine.js';
import { loadModelBytes, modelConfig, openModelCache } from './model-delivery.js';
import { loadSessionAssets, runtimeConfig, selectRuntimeUrl } from './runtime-delivery.js';

const $ = id => document.getElementById(id);
const inputCanvas = $('input');
const outputCanvas = $('output');
const inputContext = inputCanvas.getContext('2d', { willReadFrequently: true });
const outputContext = outputCanvas.getContext('2d');
let session = null;
let selectedFile = null;
let objectUrl = null;
let outputBlob = null;
let modelProvider = null;
let inputPixels = null;
let restoredRgba = null;
let previewVersion = 0;
let imageVersion = 0;
let sessionVersion = 0;
let inferenceActive = false;

const runtimeUrl = selectRuntimeUrl(import.meta.env.MODE, bundledRuntime);
const seconds = ms => `${(ms / 1000).toFixed(1)} 秒`;
const mb = bytes => (bytes / 1_000_000).toFixed(1);

ort.env.wasm.numThreads = globalThis.crossOriginIsolated
  ? Math.min(4, navigator.hardwareConcurrency || 1)
  : 1;
ort.env.wasm.proxy = false;
ort.env.wasm.simd = true;

function message(text, progress) {
  $('message').textContent = text;
  if (progress !== undefined) $('progress').value = progress;
}

const restoreStrength = () => Number($('restore-strength').value) / 100;

async function renderRestoredPreview() {
  if (!inputPixels || !restoredRgba) return false;
  const version = ++previewVersion;
  const blended = blendImageData(inputPixels.data, restoredRgba, restoreStrength());
  const preview = suppressPhotoDamage(blended, 512, 512, { enabled: $('damage-suppression').checked });
  outputContext.putImageData(new ImageData(preview, 512, 512), 0, 0);
  outputBlob = null;
  $('download').disabled = true;
  const blob = await new Promise((resolve, reject) =>
    outputCanvas.toBlob(value => value ? resolve(value) : reject(new Error('导出失败')), 'image/png'));
  if (version !== previewVersion) return false;
  outputBlob = blob;
  $('download').disabled = false;
  return true;
}

async function detectGpu() {
  if (!navigator.gpu) {
    $('gpu-status').textContent = '浏览器未启用 WebGPU';
    $('provider').value = 'wasm';
    message('未检测到 WebGPU。请更新 Chrome / Edge，并检查浏览器硬件加速。已切换 CPU 模式。', 0);
    return false;
  }
  try {
    let adapter = await navigator.gpu.requestAdapter();
    if (!adapter) adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
    if (!adapter) adapter = await navigator.gpu.requestAdapter({ featureLevel: 'compatibility' });
    if (!adapter) throw new Error('浏览器没有返回 GPU 适配器');
    const info = adapter.info;
    const label = [info?.vendor, info?.architecture, info?.device].filter(Boolean).join(' · ');
    $('gpu-status').textContent = label ? `可用：${label}` : '可用';
    return true;
  } catch (error) {
    $('gpu-status').textContent = `不可用：${error.message}`;
    $('provider').value = 'wasm';
    message('WebGPU 无可用适配器。请打开 chrome://gpu 或 edge://gpu 查看原因，并确认“可用时使用图形加速”已开启、显卡驱动已更新。已切换 CPU 模式。', 0);
    return false;
  }
}

let gpuReady = false;

$('file').addEventListener('change', async () => {
  const fileImageVersion = ++imageVersion;
  selectedFile = $('file').files?.[0] || null;
  $('run').disabled = true;
  $('download').disabled = true;
  outputBlob = null;
  inputPixels = null;
  restoredRgba = null;
  previewVersion += 1;
  outputContext.clearRect(0, 0, 512, 512);
  if (!selectedFile) return;
  if (selectedFile.size > 20 * 1024 * 1024) {
    message('文件超过 20 MiB，请选择更小的图片。', 0);
    return;
  }
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = URL.createObjectURL(selectedFile);
  const image = new Image();
  image.src = objectUrl;
  try {
    await image.decode();
    if (fileImageVersion !== imageVersion) return;
    validateImageDimensions(image.naturalWidth, image.naturalHeight);
    inputContext.clearRect(0, 0, 512, 512);
    inputContext.drawImage(image, 0, 0, 512, 512);
    inputPixels = inputContext.getImageData(0, 0, 512, 512);
    $('run').disabled = !session;
    message(`图片已准备：${image.naturalWidth} × ${image.naturalHeight}，将缩放为 512 × 512。`, 0);
  } catch (error) {
    if (fileImageVersion !== imageVersion) return;
    message(`图片读取失败：${error.message}`, 0);
  }
});

$('restore-strength').addEventListener('input', async () => {
  $('restore-strength-value').textContent = `${$('restore-strength').value}%`;
  if (!restoredRgba) return;
  try {
    if (await renderRestoredPreview())
      message(`已应用 ${$('restore-strength').value}% 修复强度，无需重新推理。`, 100);
  } catch (error) {
    message(`预览更新失败：${error.message}`, 0);
  }
});

$('damage-suppression').addEventListener('change', async () => {
  if (!restoredRgba) return;
  try {
    if (await renderRestoredPreview())
      message($('damage-suppression').checked ? '已启用轻度去斑；只处理高置信度孤立损伤。' : '已关闭轻度去斑，保留原始融合结果。', 100);
  } catch (error) {
    message(`预览更新失败：${error.message}`, 0);
  }
});

$('load').addEventListener('click', async () => {
  if (inferenceActive) return;
  const requested = $('provider').value;
  const provider = selectProvider({ webgpu: gpuReady, requested });
  if (!provider) {
    message('当前浏览器无法使用 WebGPU。可手动选择 CPU 兼容模式。', 0);
    return;
  }
  if (session && modelProvider === provider) {
    message('当前运行模式已就绪，无需重新下载。', 100);
    return;
  }
  $('load').disabled = true;
  $('provider').disabled = true;
  $('file').disabled = true;
  $('run').disabled = true;
  $('timing').textContent = '—';
  $('model-status').textContent = '正在读取资源';
  message('正在检查本地缓存，并准备并行读取运行组件与模型。', 0);
  const started = performance.now();
  const received = { runtime: 0, model: 0 };

  const loadAsset = (key, label, url, config) => async signal => {
    const status = $(`${key}-asset`);
    const begin = performance.now();
    status.textContent = `${label}：检查缓存`;
    const result = await loadModelBytes(new URL(url, document.baseURI).href, config, {
      cache: await openModelCache(config), signal,
      onPhase: phase => {
        if (signal.aborted) return;
        status.textContent = `${label}：${{
          cache: '校验本地缓存', connect: '等待响应', verify: '校验文件',
        }[phase]}`;
      },
      onProgress: bytes => {
        if (signal.aborted) return;
        received[key] = bytes;
        status.textContent = `${label}：已读取 ${mb(bytes)} / ${mb(config.bytes)} MB`;
        $('progress').value = (received.runtime + received.model) / (runtimeConfig.bytes + modelConfig.bytes) * 100;
      },
    });
    signal.throwIfAborted();
    received[key] = config.bytes;
    status.textContent = `${label}：${result.source === 'cache' ? '本地缓存' : '读取完成'} · ${seconds(performance.now() - begin)}`;
    return result;
  };
  let initializing = false;
  try {
    sessionVersion += 1;
    await session?.release();
    session = null;
    const { model, runtime } = await loadSessionAssets({
      loadModel: loadAsset('model', '模型', modelConfig.url, modelConfig),
      loadRuntime: loadAsset('runtime', 'WASM', runtimeUrl, runtimeConfig),
    });
    initializing = true;
    const initializingAt = performance.now();
    $('model-status').textContent = '正在初始化推理';
    message('两个文件均已校验，正在初始化推理。此阶段取决于设备性能。');
    $('progress').removeAttribute('value');
    ort.env.wasm.wasmBinary = runtime;
    session = await ort.InferenceSession.create(model.bytes, {
      executionProviders: [provider],
      graphOptimizationLevel: 'all',
      preferredOutputLocation: provider === 'webgpu' ? 'cpu' : undefined,
    });
    modelProvider = provider;
    $('model-status').textContent = `${provider.toUpperCase()} 已就绪`;
    $('timing').textContent = `总计 ${seconds(performance.now() - started)} · 初始化 ${seconds(performance.now() - initializingAt)}`;
    $('run').disabled = !inputPixels;
    message('模型已就绪。', 100);
  } catch (error) {
    session = null;
    $('model-status').textContent = '加载失败';
    const retry = initializing ? '可刷新页面重试，或改选 CPU 模式。' : '可重新点击“加载模型”再试。';
    message(`模型加载失败：${error.message}。${retry}`, 0);
  } finally {
    ort.env.wasm.wasmBinary = undefined;
    $('load').disabled = false;
    $('provider').disabled = false;
    $('file').disabled = false;
  }
});

$('run').addEventListener('click', async () => {
  if (!session || !selectedFile || !inputPixels || inferenceActive) return;
  const runImageVersion = imageVersion;
  const runSessionVersion = sessionVersion;
  const runSession = session;
  const runPixels = inputPixels;
  inferenceActive = true;
  $('run').disabled = true;
  $('download').disabled = true;
  $('file').disabled = true;
  $('load').disabled = true;
  $('provider').disabled = true;
  message(`正在使用 ${modelProvider.toUpperCase()} 修复…`, 20);
  try {
    const input = new ort.Tensor('float32', imageDataToTensor(runPixels.data, 512, 512), [1, 3, 512, 512]);
    const started = performance.now();
    const outputs = await runSession.run({ [runSession.inputNames[0]]: input }, [runSession.outputNames[0]]);
    if (runImageVersion !== imageVersion || runSessionVersion !== sessionVersion) return;
    const elapsed = performance.now() - started;
    const result = outputs[runSession.outputNames[0]];
    restoredRgba = tensorToImageData(result.data, 512, 512);
    await renderRestoredPreview();
    $('timing').textContent = `推理 ${(elapsed / 1000).toFixed(1)} 秒`;
    message(`修复完成，当前使用 ${$('restore-strength').value}% 保真融合。可直接调整强度，不会再次推理。`, 100);
  } catch (error) {
    if (runImageVersion !== imageVersion || runSessionVersion !== sessionVersion) return;
    message(`修复失败：${error.message}`, 0);
  } finally {
    inferenceActive = false;
    $('file').disabled = false;
    $('load').disabled = false;
    $('provider').disabled = false;
    $('run').disabled = !session || !inputPixels;
  }
});

$('download').addEventListener('click', () => {
  if (!outputBlob) return;
  const link = document.createElement('a');
  const url = URL.createObjectURL(outputBlob);
  link.href = url;
  link.download = `${selectedFile?.name.replace(/\.[^.]+$/, '') || 'face'}-restored.png`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
});

addEventListener('pagehide', () => {
  session?.release?.();
  if (objectUrl) URL.revokeObjectURL(objectUrl);
});

detectGpu().then(value => {
  gpuReady = value;
});
