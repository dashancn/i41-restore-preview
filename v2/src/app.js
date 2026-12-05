import { suppressPhotoDamage, validateImageDimensions } from '../../src/engine.js';
import { loadModelBytes, openModelCache } from '../../src/model-delivery.js';
import {
  IMAGE_SIZE, applyFaceProtection, composeRoiPixels, fitPreviewRect, inwardFeatherMask, maskCanvasToBinary,
  planSourceRois, shouldProtectFace, sourceRoiToView, validateV2SourceDimensions,
} from './v2-engine.js';
import { inpaintModelBytes } from './v2-models.js';
import { describeRunProgress } from './run-progress.js';
import { v2RuntimeConfig } from './runtime-delivery.js';
import { createRetryableLoader } from './retryable-loader.js';

const $ = id => document.getElementById(id);
const inputCanvas = $('input');
const maskCanvas = $('mask');
const outputCanvas = $('output');
const inputContext = inputCanvas.getContext('2d', { willReadFrequently: true });
const maskContext = maskCanvas.getContext('2d', { willReadFrequently: true });
const outputContext = outputCanvas.getContext('2d');
const originalCanvas = document.createElement('canvas');
const originalContext = originalCanvas.getContext('2d', { willReadFrequently: true });
const fullResultCanvas = document.createElement('canvas');
const fullResultContext = fullResultCanvas.getContext('2d', { willReadFrequently: true });
const GENERATION_ENABLED = import.meta.env.VITE_V2_CANARY === '1';
const runtimeUrl = v2RuntimeConfig.url;
const totalAssetBytes = v2RuntimeConfig.bytes + inpaintModelBytes;

let selectedFile = null;
let objectUrl = null;
let viewRect = null;
let patches = [];
let outputBlob = null;
let pipeline = null;
let modelReady = false;
let painting = false;
let strokeSnapshot = null;
let undoStack = [];
let redoStack = [];
let tool = 'paint';
let previousPoint = null;
let activePointerId = null;
let imageVersion = 0;
let runGeneration = 0;
let loadGeneration = 0;
let exportGeneration = 0;
let loading = false;
let running = false;
let gpuReady = false;
let activeAbortController = null;
let runtimeBytes = null;
let ort = null;
let InpaintPipeline = null;

const mb = bytes => (bytes / 1_000_000).toFixed(1);
const hasImage = () => originalCanvas.width > 0 && originalCanvas.height > 0;
const message = (text, progress) => {
  $('message').textContent = text;
  if (progress === null) $('progress').removeAttribute('value');
  else if (progress !== undefined) $('progress').value = progress;
};

function setRunFeedback(text, isError = false) {
  $('run-feedback').textContent = text;
  $('run-feedback').classList.toggle('error', isError);
}

function allowUiPaint() {
  return new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve, 0)));
}

const ensureInferenceModules = createRetryableLoader(async () => {
  const [ortModule, pipelineModule] = await Promise.all([
    import('onnxruntime-web-v2/webgpu'),
    import('./pipeline.js'),
  ]);
  ort = ortModule;
  InpaintPipeline = pipelineModule.InpaintPipeline;
  ort.env.wasm.numThreads = globalThis.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
  ort.env.wasm.proxy = false;
  ort.env.wasm.simd = true;
  return { ort, InpaintPipeline };
});

function setCancelable(value) {
  $('cancel').disabled = !value;
  $('cancel').hidden = !value;
}

function maskSnapshot() {
  return maskContext.getImageData(0, 0, IMAGE_SIZE, IMAGE_SIZE);
}

function updateHistoryButtons() {
  $('undo-mask').disabled = running || undoStack.length === 0;
  $('redo-mask').disabled = running || redoStack.length === 0;
}

function restoreMask(snapshot, invalidate = true) {
  maskContext.putImageData(snapshot, 0, 0);
  if (invalidate) invalidateResult('蒙版历史已恢复，请重新生成。');
  updateMaskStatus();
}

function pushUndo(snapshot) {
  undoStack.push(snapshot);
  if (undoStack.length > 20) undoStack.shift();
  redoStack = [];
  updateHistoryButtons();
}

function endPointerCapture() {
  const pointerId = activePointerId;
  activePointerId = null;
  if (pointerId !== null && maskCanvas.hasPointerCapture(pointerId)) maskCanvas.releasePointerCapture(pointerId);
}

function finishStroke(event) {
  if (!painting || (event && event.pointerId !== activePointerId)) return;
  painting = false;
  endPointerCapture();
  previousPoint = null;
  if (strokeSnapshot) {
    pushUndo(strokeSnapshot);
    invalidateResult('蒙版已修改，请重新生成。');
  }
  strokeSnapshot = null;
}

function cancelStroke(event) {
  if (!painting || (event && event.pointerId !== activePointerId)) return;
  painting = false;
  endPointerCapture();
  previousPoint = null;
  if (strokeSnapshot) restoreMask(strokeSnapshot, false);
  strokeSnapshot = null;
  updateHistoryButtons();
}

function setBusy(value) {
  running = value;
  $('file').disabled = value;
  $('load').disabled = !GENERATION_ENABLED || value || loading || modelReady || !gpuReady;
  $('run').disabled = !GENERATION_ENABLED || value || !modelReady || !hasImage();
  $('clear-mask').disabled = value;
  $('paint').disabled = value;
  $('erase').disabled = value;
  $('rectangle').disabled = value;
  $('protect-face').disabled = true;
  $('allow-face-generation').disabled = value;
  $('allow-large-generation').disabled = value;
  $('brush').disabled = value;
  $('generated-strength').disabled = value;
  $('damage-suppression').disabled = value;
  $('steps').disabled = value;
  $('seed').disabled = value;
  $('download').disabled = value || !outputBlob;
  updateHistoryButtons();
}

async function detectGpu() {
  if (!GENERATION_ENABLED) {
    $('gpu-status').textContent = '生成暂停';
    $('load').disabled = true;
    $('run').disabled = true;
    setRunFeedback('V2 生成已临时暂停：正在修复无效彩色噪声输出。', true);
    message('V2 生成已临时暂停；修复并通过真实设备回归验证后才会重新开放。', 0);
    return false;
  }
  $('generation-gate').innerHTML = '<strong>V2 数值修复验证版。</strong>已切换到上游锁定的 ONNX Runtime Web 1.27.0；仍需真实 WebGPU 设备验收，测试结果不得视为正式修复完成。';
  if (!navigator.gpu) {
    $('gpu-status').textContent = '不可用';
    $('load').disabled = true;
    message('当前浏览器未启用 WebGPU；完整重制模式不能使用 CPU 回退。', 0);
    return false;
  }
  try {
    let adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
    if (!adapter) adapter = await navigator.gpu.requestAdapter();
    if (!adapter) throw new Error('浏览器没有返回适配器');
    const info = adapter.info;
    $('gpu-status').textContent = [info?.vendor, info?.architecture, info?.device].filter(Boolean).join(' · ') || '可用';
    $('load').disabled = false;
    return true;
  } catch (error) {
    $('gpu-status').textContent = `不可用：${error.message}`;
    $('load').disabled = true;
    message('请检查 Chrome / Edge 硬件加速和显卡驱动。完整重制不会回退到极慢的 CPU。', 0);
    return false;
  }
}

function fitRect(width, height) {
  return fitPreviewRect(width, height, IMAGE_SIZE);
}

function drawOriginalPreview() {
  inputContext.clearRect(0, 0, IMAGE_SIZE, IMAGE_SIZE);
  inputContext.fillStyle = '#777';
  inputContext.fillRect(0, 0, IMAGE_SIZE, IMAGE_SIZE);
  if (!hasImage()) return;
  viewRect = fitRect(originalCanvas.width, originalCanvas.height);
  inputContext.imageSmoothingEnabled = true;
  inputContext.imageSmoothingQuality = 'high';
  inputContext.drawImage(originalCanvas, viewRect.x, viewRect.y, viewRect.width, viewRect.height);
  updateFaceZoneGeometry();
}

function drawResultPreview() {
  outputContext.clearRect(0, 0, IMAGE_SIZE, IMAGE_SIZE);
  outputContext.fillStyle = '#777';
  outputContext.fillRect(0, 0, IMAGE_SIZE, IMAGE_SIZE);
  if (!hasImage() || !viewRect || patches.length === 0) return;
  outputContext.imageSmoothingEnabled = true;
  outputContext.imageSmoothingQuality = 'high';
  outputContext.drawImage(fullResultCanvas, viewRect.x, viewRect.y, viewRect.width, viewRect.height);
}

function pointerPosition(event) {
  const rect = maskCanvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / rect.width * IMAGE_SIZE,
    y: (event.clientY - rect.top) / rect.height * IMAGE_SIZE,
  };
}

function pointInsideImage(point) {
  return viewRect
    && point.x >= viewRect.x && point.x <= viewRect.x + viewRect.width
    && point.y >= viewRect.y && point.y <= viewRect.y + viewRect.height;
}

function clampPointToImage(point) {
  return {
    x: Math.max(viewRect.x, Math.min(viewRect.x + viewRect.width, point.x)),
    y: Math.max(viewRect.y, Math.min(viewRect.y + viewRect.height, point.y)),
  };
}

function invalidateResult(reason) {
  if (patches.length === 0 && !outputBlob) return;
  patches = [];
  outputBlob = null;
  exportGeneration += 1;
  $('download').disabled = true;
  fullResultContext.clearRect(0, 0, fullResultCanvas.width, fullResultCanvas.height);
  drawResultPreview();
  if (reason) message(reason, 0);
}

function paintLine(from, to) {
  if (!viewRect) return;
  const start = clampPointToImage(from);
  const end = clampPointToImage(to);
  maskContext.save();
  maskContext.beginPath();
  maskContext.rect(viewRect.x, viewRect.y, viewRect.width, viewRect.height);
  maskContext.clip();
  maskContext.lineCap = 'round';
  maskContext.lineJoin = 'round';
  maskContext.lineWidth = Number($('brush').value);
  maskContext.globalCompositeOperation = tool === 'erase' ? 'destination-out' : 'source-over';
  maskContext.strokeStyle = 'rgba(48,137,255,.72)';
  maskContext.beginPath();
  maskContext.moveTo(start.x, start.y);
  maskContext.lineTo(end.x, end.y);
  maskContext.stroke();
  maskContext.restore();
  updateMaskStatus();
}

function paintRectangle(from, to) {
  if (!viewRect) return;
  const start = clampPointToImage(from);
  const end = clampPointToImage(to);
  const left = Math.min(start.x, end.x);
  const top = Math.min(start.y, end.y);
  const width = Math.abs(end.x - start.x);
  const height = Math.abs(end.y - start.y);
  maskContext.save();
  maskContext.beginPath();
  maskContext.rect(viewRect.x, viewRect.y, viewRect.width, viewRect.height);
  maskContext.clip();
  maskContext.globalCompositeOperation = 'source-over';
  maskContext.fillStyle = 'rgba(48,137,255,.72)';
  maskContext.fillRect(left, top, width, height);
  maskContext.restore();
  updateMaskStatus();
}

function rawMask() {
  return maskCanvasToBinary(maskCanvas);
}

function faceProtectionOptions() {
  if (!viewRect) return { enabled: false };
  return {
    enabled: shouldProtectFace($('allow-face-generation').checked),
    centerX: (viewRect.x + viewRect.width * 0.5) / IMAGE_SIZE,
    centerY: (viewRect.y + viewRect.height * 0.46) / IMAGE_SIZE,
    radiusX: viewRect.width * 0.24 / IMAGE_SIZE,
    radiusY: viewRect.height * 0.31 / IMAGE_SIZE,
  };
}

function protectedMask() {
  return applyFaceProtection(rawMask(), IMAGE_SIZE, IMAGE_SIZE, faceProtectionOptions());
}

function updateFaceZoneGeometry() {
  if (!viewRect) return;
  const zone = $('face-zone');
  zone.style.left = `${(viewRect.x + viewRect.width * 0.26) / IMAGE_SIZE * 100}%`;
  zone.style.top = `${(viewRect.y + viewRect.height * 0.15) / IMAGE_SIZE * 100}%`;
  zone.style.width = `${viewRect.width * 0.48 / IMAGE_SIZE * 100}%`;
  zone.style.height = `${viewRect.height * 0.62 / IMAGE_SIZE * 100}%`;
}

function updateFaceZone() {
  const visible = Boolean(viewRect) && shouldProtectFace($('allow-face-generation').checked);
  $('face-zone').classList.toggle('hidden', !visible);
  updateFaceZoneGeometry();
  updateMaskStatus();
}

function photoMaskCoverage(mask) {
  if (!viewRect) return 0;
  const left = Math.max(0, Math.floor(viewRect.x));
  const top = Math.max(0, Math.floor(viewRect.y));
  const right = Math.min(IMAGE_SIZE, Math.ceil(viewRect.x + viewRect.width));
  const bottom = Math.min(IMAGE_SIZE, Math.ceil(viewRect.y + viewRect.height));
  let sum = 0;
  let pixels = 0;
  for (let y = top; y < bottom; y += 1) for (let x = left; x < right; x += 1) {
    sum += mask[y * IMAGE_SIZE + x];
    pixels += 1;
  }
  return pixels ? sum / pixels : 0;
}

function updateMaskStatus() {
  const mask = rawMask();
  const effective = applyFaceProtection(mask, IMAGE_SIZE, IMAGE_SIZE, faceProtectionOptions());
  const raw = photoMaskCoverage(mask) * 100;
  const used = photoMaskCoverage(effective) * 100;
  $('mask-status').textContent = raw === used ? `${used.toFixed(1)}%` : `${used.toFixed(1)}%（保护前 ${raw.toFixed(1)}%）`;
  if (!hasImage()) setRunFeedback('先选择照片，再用画笔涂出蓝色损伤蒙版。');
  else if (raw < 0.01) setRunFeedback('尚未绘制蓝色蒙版：请直接在照片上拖动画笔标出损伤。', true);
  else if (used < 0.01) setRunFeedback('蒙版全部位于面部保护区；请标记其他损伤，或明确开启高风险面部生成。', true);
  else if (modelReady) setRunFeedback(`已标记 ${used.toFixed(1)}%，可以点击“生成蒙版区域”。`);
  else setRunFeedback(`已标记 ${used.toFixed(1)}%；请先加载完整重制模型。`);
}

function featherMask(mask) {
  return inwardFeatherMask(mask, IMAGE_SIZE, IMAGE_SIZE, 8);
}

function maskArrayCanvas(mask) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = IMAGE_SIZE;
  const context = canvas.getContext('2d');
  const image = context.createImageData(IMAGE_SIZE, IMAGE_SIZE);
  for (let pixel = 0; pixel < mask.length; pixel += 1) {
    const value = Math.round(mask[pixel] * 255);
    image.data[pixel * 4] = 255;
    image.data[pixel * 4 + 1] = 255;
    image.data[pixel * 4 + 2] = 255;
    image.data[pixel * 4 + 3] = value;
  }
  context.putImageData(image, 0, 0);
  return canvas;
}

function roiImageCanvas(fullCanvas, roi) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = IMAGE_SIZE;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
  context.drawImage(fullCanvas, roi.x, roi.y, roi.width, roi.height, 0, 0, IMAGE_SIZE, IMAGE_SIZE);
  return canvas;
}

function roiMaskCanvas(maskViewCanvas, roi) {
  const mapped = sourceRoiToView(roi, viewRect, originalCanvas.width, originalCanvas.height);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = IMAGE_SIZE;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.imageSmoothingEnabled = false;
  context.drawImage(maskViewCanvas, mapped.x, mapped.y, mapped.width, mapped.height, 0, 0, IMAGE_SIZE, IMAGE_SIZE);
  return canvas;
}

function resizeCanvas(source, width, height, smoothing) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.imageSmoothingEnabled = smoothing;
  context.imageSmoothingQuality = smoothing ? 'high' : 'low';
  context.drawImage(source, 0, 0, width, height);
  return canvas;
}

function scaleMask(mask, width, height, smoothing, binary) {
  const scaled = resizeCanvas(maskArrayCanvas(mask), width, height, smoothing);
  const data = scaled.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, width, height).data;
  const output = binary ? new Uint8Array(width * height) : new Float32Array(width * height);
  for (let pixel = 0; pixel < output.length; pixel += 1)
    output[pixel] = binary ? Number(data[pixel * 4 + 3] >= 128) : data[pixel * 4 + 3] / 255;
  return output;
}

function applyPatchToFullCanvas(canvas, patch, strength) {
  const generatedCanvas = document.createElement('canvas');
  generatedCanvas.width = generatedCanvas.height = IMAGE_SIZE;
  const generatedContext = generatedCanvas.getContext('2d', { willReadFrequently: true });
  let candidate = patch.generated;
  if ($('damage-suppression').checked)
    candidate = suppressPhotoDamage(candidate, IMAGE_SIZE, IMAGE_SIZE, { enabled: true });
  generatedContext.putImageData(new ImageData(candidate, IMAGE_SIZE, IMAGE_SIZE), 0, 0);
  const scaledGenerated = resizeCanvas(generatedCanvas, patch.roi.width, patch.roi.height, true);
  const generated = scaledGenerated.getContext('2d', { willReadFrequently: true })
    .getImageData(0, 0, patch.roi.width, patch.roi.height).data;
  const gate = scaleMask(patch.mask, patch.roi.width, patch.roi.height, false, true);
  const feathered = scaleMask(featherMask(patch.mask), patch.roi.width, patch.roi.height, true, false);
  const context = canvas.getContext('2d', { willReadFrequently: true });
  const originalImage = context.getImageData(patch.roi.x, patch.roi.y, patch.roi.width, patch.roi.height);
  const composed = composeRoiPixels(originalImage.data, generated, gate, feathered, strength);
  context.putImageData(new ImageData(composed, patch.roi.width, patch.roi.height), patch.roi.x, patch.roi.y);
}

async function renderPreview() {
  if (!hasImage() || patches.length === 0) return false;
  const version = ++exportGeneration;
  fullResultCanvas.width = originalCanvas.width;
  fullResultCanvas.height = originalCanvas.height;
  fullResultContext.clearRect(0, 0, fullResultCanvas.width, fullResultCanvas.height);
  fullResultContext.drawImage(originalCanvas, 0, 0);
  const strength = Number($('generated-strength').value) / 100;
  for (const patch of patches) applyPatchToFullCanvas(fullResultCanvas, patch, strength);
  drawResultPreview();
  $('download').disabled = true;
  outputBlob = null;
  const blob = await new Promise((resolve, reject) => fullResultCanvas.toBlob(
    value => value ? resolve(value) : reject(new Error('PNG 导出失败')), 'image/png',
  ));
  if (version !== exportGeneration) return false;
  outputBlob = blob;
  $('download').disabled = false;
  return true;
}

$('file').addEventListener('change', async () => {
  const fileVersion = ++imageVersion;
  runGeneration += 1;
  activeAbortController?.abort(new DOMException('图片已更换', 'AbortError'));
  selectedFile = $('file').files?.[0] || null;
  originalCanvas.width = 0;
  originalCanvas.height = 0;
  viewRect = null;
  patches = [];
  outputBlob = null;
  exportGeneration += 1;
  $('download').disabled = true;
  $('run').disabled = true;
  maskContext.clearRect(0, 0, IMAGE_SIZE, IMAGE_SIZE);
  undoStack = [];
  redoStack = [];
  strokeSnapshot = null;
  $('allow-face-generation').checked = false;
  $('allow-large-generation').checked = false;
  $('protect-face').checked = true;
  updateHistoryButtons();
  outputContext.clearRect(0, 0, IMAGE_SIZE, IMAGE_SIZE);
  updateMaskStatus();
  if (!selectedFile) return;
  if (selectedFile.size > 30 * 1024 * 1024) {
    message('文件超过 30 MiB，请先缩小图片。', 0);
    return;
  }
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  const fileObjectUrl = URL.createObjectURL(selectedFile);
  objectUrl = fileObjectUrl;
  const image = new Image();
  image.src = fileObjectUrl;
  try {
    await image.decode();
    if (fileVersion !== imageVersion) return;
    validateImageDimensions(image.naturalWidth, image.naturalHeight);
    validateV2SourceDimensions(image.naturalWidth, image.naturalHeight);
    originalCanvas.width = image.naturalWidth;
    originalCanvas.height = image.naturalHeight;
    originalContext.clearRect(0, 0, originalCanvas.width, originalCanvas.height);
    originalContext.drawImage(image, 0, 0);
    fullResultCanvas.width = image.naturalWidth;
    fullResultCanvas.height = image.naturalHeight;
    drawOriginalPreview();
    updateFaceZone();
    drawResultPreview();
    $('run').disabled = !modelReady;
    message(`原始尺寸已保留：${image.naturalWidth} × ${image.naturalHeight}。请涂出需要生成修补的损伤区域。`, 0);
  } catch (error) {
    if (fileVersion !== imageVersion) return;
    message(`图片读取失败：${error.message}`, 0);
  } finally {
    URL.revokeObjectURL(fileObjectUrl);
    if (objectUrl === fileObjectUrl) objectUrl = null;
  }
});

maskCanvas.addEventListener('pointerdown', event => {
  if (!hasImage() || running || activePointerId !== null) return;
  const point = pointerPosition(event);
  if (!pointInsideImage(point)) return;
  painting = true;
  activePointerId = event.pointerId;
  strokeSnapshot = maskSnapshot();
  maskCanvas.setPointerCapture(event.pointerId);
  previousPoint = point;
  if (tool !== 'rectangle') paintLine(previousPoint, previousPoint);
});
maskCanvas.addEventListener('pointermove', event => {
  if (!painting || event.pointerId !== activePointerId) return;
  const point = pointerPosition(event);
  if (tool === 'rectangle') {
    maskContext.putImageData(strokeSnapshot, 0, 0);
    paintRectangle(previousPoint, point);
  } else {
    paintLine(previousPoint, point);
    previousPoint = point;
  }
});
maskCanvas.addEventListener('pointerup', finishStroke);
maskCanvas.addEventListener('pointercancel', cancelStroke);
maskCanvas.addEventListener('lostpointercapture', finishStroke);

function selectTool(nextTool) {
  tool = nextTool;
  for (const id of ['paint', 'erase', 'rectangle']) {
    const active = id === tool;
    $(id).classList.toggle('active', active);
    $(id).setAttribute('aria-pressed', String(active));
  }
}

$('paint').addEventListener('click', () => selectTool('paint'));
$('erase').addEventListener('click', () => selectTool('erase'));
$('rectangle').addEventListener('click', () => selectTool('rectangle'));
$('clear-mask').addEventListener('click', () => {
  pushUndo(maskSnapshot());
  maskContext.clearRect(0, 0, IMAGE_SIZE, IMAGE_SIZE);
  invalidateResult('蒙版已清空，请重新绘制。');
  updateMaskStatus();
});
$('undo-mask').addEventListener('click', () => {
  if (!undoStack.length || running) return;
  redoStack.push(maskSnapshot());
  restoreMask(undoStack.pop());
  updateHistoryButtons();
});
$('redo-mask').addEventListener('click', () => {
  if (!redoStack.length || running) return;
  undoStack.push(maskSnapshot());
  restoreMask(redoStack.pop());
  updateHistoryButtons();
});
$('brush').addEventListener('input', () => $('brush-value').textContent = `${$('brush').value} px`);
$('steps').addEventListener('input', () => {
  $('steps-value').textContent = `${Math.floor(Number($('steps').value) * 0.99)} 次推理`;
  invalidateResult('采样参数已修改，请重新生成。');
});
$('seed').addEventListener('change', () => invalidateResult('随机种子已修改，请重新生成。'));
$('protect-face').addEventListener('change', () => {
  invalidateResult('面部保护已修改，请重新生成。');
  updateFaceZone();
});
$('allow-face-generation').addEventListener('change', () => {
  $('protect-face').checked = !$('allow-face-generation').checked;
  invalidateResult('面部生成权限已修改，请重新生成。');
  if ($('allow-face-generation').checked) message('高风险面部生成已开启：结果可能改变身份、年龄、表情和五官。', 0);
  updateFaceZone();
});
$('allow-large-generation').addEventListener('change', () => {
  invalidateResult('大范围生成权限已修改，请重新生成。');
  if ($('allow-large-generation').checked)
    message('高风险大范围生成已开启：模型仍固定输入 512×512，覆盖越大，原图细节损失越明显。', 0);
});
$('generated-strength').addEventListener('input', async () => {
  $('generated-strength-value').textContent = `${$('generated-strength').value}%`;
  if (patches.length) await renderPreview();
});
$('damage-suppression').addEventListener('change', async () => {
  if (patches.length) await renderPreview();
});
$('cancel').addEventListener('click', () => {
  if (!activeAbortController) return;
  activeAbortController.abort(new DOMException('用户取消', 'AbortError'));
  setRunFeedback('正在安全取消；当前 GPU 调用结束后会停止。');
  message('正在安全取消；当前 GPU 调用结束后会停止。');
});

$('load').addEventListener('click', async () => {
  if (!GENERATION_ENABLED) {
    setRunFeedback('V2 生成已临时暂停：正在修复无效彩色噪声输出。', true);
    return;
  }
  if (loading || running || modelReady) return;
  if (!gpuReady) {
    message('没有可用 WebGPU，无法加载完整重制模型。', 0);
    return;
  }
  loading = true;
  const loadVersion = ++loadGeneration;
  const loadController = new AbortController();
  let localPipeline = null;
  activeAbortController = loadController;
  setCancelable(true);
  $('load').disabled = true;
  $('file').disabled = true;
  $('run').disabled = true;
  $('model-status').textContent = '读取运行组件';
  const received = new Map();
  const updateOverall = () => {
    const total = [...received.values()].reduce((sum, value) => sum + value, 0);
    $('progress').value = total / totalAssetBytes * 100;
  };
  try {
    $('model-status').textContent = '加载推理组件';
    $('asset-status').textContent = '正在按需加载 WebGPU 推理代码';
    await ensureInferenceModules(loadController.signal);
    localPipeline = new InpaintPipeline();
    await navigator.storage?.persist?.().catch(() => false);
    const runtime = await loadModelBytes(runtimeUrl, v2RuntimeConfig, {
      cache: await openModelCache(v2RuntimeConfig), signal: loadController.signal, requireCache: true,
      onProgress: bytes => { received.set('runtime', bytes); updateOverall(); $('asset-status').textContent = `WASM：${mb(bytes)} / ${mb(v2RuntimeConfig.bytes)} MB`; },
      onPhase: phase => { if (phase === 'verify') $('asset-status').textContent = '正在校验 WASM SHA-256'; },
    });
    received.set('runtime', v2RuntimeConfig.bytes);
    const loadedRuntimeBytes = runtime.bytes;
    ort.env.wasm.wasmBinary = loadedRuntimeBytes;
    $('model-status').textContent = '读取 3 个模型';
    await localPipeline.load({
      signal: loadController.signal,
      onProgress: ({ config, phase, bytes = 0 }) => {
        if (phase === 'download' || phase === 'cached' || phase === 'ready') received.set(config.file, bytes);
        updateOverall();
        const state = { cache: '校验缓存', connect: '等待响应', verify: '校验 SHA-256', initialize: '初始化 WebGPU', cached: '缓存就绪', ready: '读取完成' }[phase] || '读取中';
        $('asset-status').textContent = `${config.label}：${state}${bytes ? ` · ${mb(bytes)} / ${mb(config.bytes)} MB` : ''}`;
      },
    });
    loadController.signal.throwIfAborted();
    if (loadVersion !== loadGeneration) throw new DOMException('加载任务已失效', 'AbortError');
    runtimeBytes = loadedRuntimeBytes;
    pipeline = localPipeline;
    modelReady = true;
    $('model-status').textContent = '缓存已校验';
    $('run').disabled = !hasImage();
    updateMaskStatus();
    message('模型和运行组件已校验并缓存。开始生成时会逐阶段初始化 WebGPU，并在阶段间释放显存。', 100);
  } catch (error) {
    await localPipeline?.release();
    if (loadVersion !== loadGeneration) return;
    pipeline = null;
    modelReady = false;
    $('model-status').textContent = error?.name === 'AbortError' ? '已取消' : '加载失败';
    message(error?.name === 'AbortError' ? '模型加载已取消。' : `模型加载失败：${error.message}`, 0);
  } finally {
    if (loadVersion === loadGeneration) {
      if (!modelReady) {
        if (ort) ort.env.wasm.wasmBinary = undefined;
        runtimeBytes = null;
      }
      if (activeAbortController === loadController) activeAbortController = null;
      setCancelable(false);
      loading = false;
      $('load').disabled = !gpuReady || modelReady;
      $('file').disabled = false;
    }
  }
});

$('run').addEventListener('click', async () => {
  if (!GENERATION_ENABLED) {
    setRunFeedback('V2 生成已临时暂停：正在修复无效彩色噪声输出。', true);
    return;
  }
  if (!pipeline || !modelReady || !hasImage() || running) return;
  const runVersion = ++runGeneration;
  const runImageVersion = imageVersion;
  const mask = protectedMask();
  const coverage = photoMaskCoverage(mask);
  if (coverage < 0.0001) {
    const text = '有效蒙版为空。请直接在照片上拖动画笔涂出蓝色区域；若损伤位于面部，请明确开启高风险面部生成。';
    setRunFeedback(text, true);
    message(text, 0);
    return;
  }
  if (coverage > 0.8) {
    const text = '蒙版超过照片的 80%，局部补绘已接近整图重画，无法保留原照片结构。请缩小蒙版。';
    setRunFeedback(text, true);
    message(text, 0);
    return;
  }
  if (coverage > 0.35 && !$('allow-large-generation').checked) {
    const text = '蒙版超过照片的 35%。如确需处理，请勾选“允许大范围生成（高风险）”；否则请缩小蒙版。';
    setRunFeedback(text, true);
    message(text, 0);
    return;
  }
  let rois;
  try {
    rois = planSourceRois(mask, IMAGE_SIZE, IMAGE_SIZE, viewRect, originalCanvas.width, originalCanvas.height, {
      maxRois: 8, maximumSide: $('allow-large-generation').checked ? 4096 : 2048,
      context: $('allow-large-generation').checked ? 1.1 : 2.5,
    });
  } catch (error) {
    setRunFeedback(error.message, true);
    message(error.message, 0);
    return;
  }
  if (!rois.length) {
    setRunFeedback('没有找到可处理的蒙版区域。', true);
    message('没有找到可处理的蒙版区域。', 0);
    return;
  }
  const runPipeline = pipeline;
  const runController = new AbortController();
  setBusy(true);
  ort.env.wasm.wasmBinary = runtimeBytes;
  activeAbortController = runController;
  setCancelable(true);
  $('model-status').textContent = '正在生成';
  $('run').textContent = '正在生成…';
  setRunFeedback('生成任务已启动，请等待当前阶段完成。');
  message(`已规划 ${rois.length} 个原图局部区域，正在准备图像编码器…`, 1);
  const started = performance.now();
  const stagedPatches = [];
  try {
    await allowUiPaint();
    runController.signal.throwIfAborted();
    const effectiveMaskCanvas = maskArrayCanvas(mask);
    const jobs = rois.map(roi => {
      const maskCropCanvas = roiMaskCanvas(effectiveMaskCanvas, roi);
      return { roi, imageCanvas: roiImageCanvas(originalCanvas, roi), mask: maskCanvasToBinary(maskCropCanvas) };
    });
    const results = await runPipeline.runBatch(jobs, {
      steps: Number($('steps').value), guidance: 2, seed: Number($('seed').value),
      signal: runController.signal,
      onProgress: event => {
        const state = describeRunProgress(event);
        setRunFeedback(state.text);
        message(state.text, state.percent);
      },
    });
    runController.signal.throwIfAborted();
    if (runVersion !== runGeneration || runImageVersion !== imageVersion) return;
    setCancelable(false);
    if (activeAbortController === runController) activeAbortController = null;
    for (const result of results) stagedPatches.push({ roi: result.roi, mask: result.mask, generated: result.generated });
    patches = stagedPatches;
    await renderPreview();
    if (runVersion !== runGeneration || runImageVersion !== imageVersion) return;
    const elapsed = performance.now() - started;
    $('timing').textContent = `${(elapsed / 1000).toFixed(1)} 秒`;
    setRunFeedback('局部重制完成；可调整融合强度或下载原始尺寸 PNG。');
    message(`局部重制完成：保留 ${originalCanvas.width} × ${originalCanvas.height} 原始尺寸，处理 ${rois.length} 个区域。`, 100);
  } catch (error) {
    if (runVersion !== runGeneration || runImageVersion !== imageVersion) return;
    const text = error?.name === 'AbortError' ? '生成已取消，未提交任何部分结果。' : `生成失败：${error.message}`;
    setRunFeedback(text, true);
    message(text, 0);
  } finally {
    if (runVersion === runGeneration && runImageVersion === imageVersion) {
      if (activeAbortController === runController) activeAbortController = null;
      setCancelable(false);
      $('model-status').textContent = '缓存可重用（阶段任务已结束）';
      $('run').textContent = '生成蒙版区域';
      setBusy(false);
    }
  }
});

$('download').addEventListener('click', () => {
  if (!outputBlob) return;
  const url = URL.createObjectURL(outputBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${selectedFile?.name.replace(/\.[^.]+$/, '') || 'old-photo'}-restored-v2.png`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
});

addEventListener('pagehide', () => {
  loadGeneration += 1;
  runGeneration += 1;
  activeAbortController?.abort(new DOMException('页面已关闭', 'AbortError'));
  pipeline?.release();
  if (objectUrl) URL.revokeObjectURL(objectUrl);
});

addEventListener('pageshow', event => {
  if (!event.persisted) return;
  pipeline = null;
  modelReady = false;
  runtimeBytes = null;
  if (ort) ort.env.wasm.wasmBinary = undefined;
  loading = false;
  running = false;
  activeAbortController = null;
  setBusy(false);
  setCancelable(false);
  $('model-status').textContent = '需重新加载';
  $('asset-status').textContent = '缓存仍可复用；请重新加载运行状态';
  $('load').disabled = !gpuReady;
  $('run').disabled = true;
  message('页面已从浏览器缓存恢复。为避免使用已释放的 GPU 状态，请重新加载模型。', 0);
});

detectGpu().then(value => { gpuReady = value; });
updateFaceZone();
