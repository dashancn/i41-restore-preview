import './style.css';

const fileInput = document.querySelector('#file');
const fileButton = document.querySelector('label[for="file"]');
const strength = document.querySelector('#strength');
const strengthValue = document.querySelector('#strength-value');
const runButton = document.querySelector('#run');
const cancelButton = document.querySelector('#cancel');
const downloadButton = document.querySelector('#download');
const progress = document.querySelector('#progress');
const message = document.querySelector('#message');
const gpuStatus = document.querySelector('#compatibility');
const sourceCanvas = document.querySelector('#before');
const resultCanvas = document.querySelector('#after');
const compare = document.querySelector('#compare');
const sourceContext = sourceCanvas.getContext('2d', { willReadFrequently: true });
const resultContext = resultCanvas.getContext('2d');

const MAX_PIXELS = 12_000_000;
const MAX_SIDE = 8192;
let selected = null;
let worker = null;
let resultUrl = null;
let isRunning = false;
let webGpuReady = false;
let loadGeneration = 0;
let runGeneration = 0;

function setMessage(text, kind = '') {
  message.textContent = text;
  message.className = kind;
}

function setRunning(running) {
  isRunning = running;
  runButton.disabled = running || !selected || !webGpuReady;
  cancelButton.disabled = !running;
  fileInput.disabled = running;
  fileButton.classList.toggle('disabled', running);
  fileButton.setAttribute('aria-disabled', String(running));
  strength.disabled = running;
}

function revokeResult() {
  if (resultUrl) URL.revokeObjectURL(resultUrl);
  resultUrl = null;
  downloadButton.disabled = true;
}

function terminateActiveRun({ invalidate = true } = {}) {
  if (invalidate) runGeneration += 1;
  const active = worker;
  worker = null;
  active?.terminate();
}

function paintResultPlaceholder(text) {
  if (!selected) {
    resultCanvas.width = 1;
    resultCanvas.height = 1;
    resultContext.clearRect(0, 0, 1, 1);
    return;
  }
  resultCanvas.width = selected.width;
  resultCanvas.height = selected.height;
  resultContext.fillStyle = '#0a0b0d';
  resultContext.fillRect(0, 0, selected.width, selected.height);
  resultContext.fillStyle = '#aab1ac';
  resultContext.font = `${Math.max(18, Math.min(42, selected.width / 18))}px Inter, system-ui, sans-serif`;
  resultContext.textAlign = 'center';
  resultContext.textBaseline = 'middle';
  resultContext.fillText(text, selected.width / 2, selected.height / 2);
}

function resetResult(text = '等待增强结果') {
  revokeResult();
  paintResultPlaceholder(text);
}

function validateDimensions(width, height) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0) {
    throw new Error('图片尺寸无效。');
  }
  if (width > MAX_SIDE || height > MAX_SIDE) throw new Error(`图片任一边不得超过 ${MAX_SIDE}px。`);
  if (width * height > MAX_PIXELS) throw new Error('为避免浏览器内存不足，原图不能超过 1200 万像素。');
}

function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    try {
      canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('浏览器无法编码 PNG 结果。')), 'image/png');
    } catch (error) {
      reject(error);
    }
  });
}

strength.addEventListener('input', () => {
  strengthValue.textContent = `${strength.value}%`;
});

async function checkWebGpu() {
  if (!navigator.gpu) {
    webGpuReady = false;
    gpuStatus.textContent = '不可用：此浏览器没有 WebGPU。';
    gpuStatus.className = 'status bad';
    runButton.disabled = true;
    return;
  }
  try {
    const adapter = await navigator.gpu.requestAdapter();
    if (!adapter) throw new Error('未找到可用适配器');
    webGpuReady = true;
    gpuStatus.textContent = '可用。模型仅在本机 WebGPU 中运行。';
    gpuStatus.className = 'status good';
    setRunning(isRunning);
  } catch (error) {
    webGpuReady = false;
    gpuStatus.textContent = `不可用：${error.message}`;
    gpuStatus.className = 'status bad';
  }
}

fileInput.addEventListener('change', async () => {
  const generation = ++loadGeneration;
  terminateActiveRun();
  setRunning(false);
  selected = null;
  sourceCanvas.width = 1;
  sourceCanvas.height = 1;
  sourceContext.clearRect(0, 0, 1, 1);
  compare.hidden = true;
  resetResult();
  runButton.disabled = true;
  const file = fileInput.files?.[0];
  if (!file) {
    setMessage('请选择一张照片。');
    return;
  }
  const allowedTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);
  if (!allowedTypes.has(file.type)) {
    setMessage('只支持 JPEG、PNG 或 WebP 图片。', 'error');
    return;
  }
  let bitmap = null;
  try {
    bitmap = await createImageBitmap(file);
    if (generation !== loadGeneration) return;
    validateDimensions(bitmap.width, bitmap.height);
    sourceCanvas.width = bitmap.width;
    sourceCanvas.height = bitmap.height;
    sourceContext.drawImage(bitmap, 0, 0);
    selected = { width: bitmap.width, height: bitmap.height };
    resetResult();
    compare.hidden = false;
    setMessage(`已载入 ${bitmap.width} × ${bitmap.height}。照片尚未离开浏览器。`, 'success');
    setRunning(false);
  } catch (error) {
    if (generation === loadGeneration) setMessage(`无法载入图片：${error.message}`, 'error');
  } finally {
    bitmap?.close();
  }
});

runButton.addEventListener('click', async () => {
  if (!selected || isRunning) return;
  const generation = ++runGeneration;
  let imageData;
  try {
    imageData = sourceContext.getImageData(0, 0, selected.width, selected.height);
  } catch (error) {
    setMessage(`读取原图失败：${error.message}`, 'error');
    progress.value = 0;
    setRunning(false);
    return;
  }
  resetResult('正在增强人脸…');
  setRunning(true);
  progress.value = 1;
  setMessage('正在启动本地 WebGPU 管线。首次运行需下载并校验约 180.1 MiB 模型，运行组件另约 24.6 MiB。');
  await new Promise(resolve => requestAnimationFrame(() => resolve()));
  if (generation !== runGeneration) return;

  let activeWorker;
  try {
    activeWorker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
  } catch (error) {
    progress.value = 0;
    paintResultPlaceholder('Worker 启动失败，可重试');
    setMessage(`Worker 启动失败：${error.message}`, 'error');
    setRunning(false);
    return;
  }
  worker = activeWorker;
  activeWorker.addEventListener('message', async ({ data }) => {
    if (generation !== runGeneration || worker !== activeWorker) return;
    if (data.type === 'progress') {
      progress.value = data.percent;
      setMessage(data.message);
      return;
    }
    if (data.type === 'done') {
      activeWorker.terminate();
      if (worker === activeWorker) worker = null;
      try {
        const output = new ImageData(new Uint8ClampedArray(data.rgba), data.width, data.height);
        resultCanvas.width = data.width;
        resultCanvas.height = data.height;
        resultContext.putImageData(output, 0, 0);
        const blob = await canvasToBlob(resultCanvas);
        if (generation !== runGeneration || worker !== null || !isRunning) return;
        resultUrl = URL.createObjectURL(blob);
        downloadButton.disabled = false;
        progress.value = 100;
        setMessage(`完成：增强 ${data.restored} 张脸，跳过 ${data.skipped} 张低置信度、小脸、姿态异常或重叠人脸，用时 ${data.seconds.toFixed(1)} 秒。请与原图逐项核对身份和生成细节。`, 'success');
      } catch (error) {
        if (generation === runGeneration) setMessage(`生成结果失败：${error.message}`, 'error');
      } finally {
        if (generation === runGeneration) setRunning(false);
      }
      return;
    }
    if (data.type === 'error') {
      activeWorker.terminate();
      if (worker === activeWorker) worker = null;
      progress.value = 0;
      paintResultPlaceholder('运行失败，可重试');
      setMessage(`运行失败：${data.message}`, 'error');
      setRunning(false);
    }
  });
  activeWorker.addEventListener('error', event => {
    if (generation !== runGeneration || worker !== activeWorker) return;
    activeWorker.terminate();
    worker = null;
    progress.value = 0;
    paintResultPlaceholder('Worker 失败，可重试');
    setMessage(`Worker 失败：${event.message}`, 'error');
    setRunning(false);
  });
  try {
    activeWorker.postMessage({
      type: 'run',
      rgba: imageData.data.buffer,
      width: selected.width,
      height: selected.height,
      strength: Number(strength.value) / 100,
    }, [imageData.data.buffer]);
  } catch (error) {
    if (worker === activeWorker) worker = null;
    activeWorker.terminate();
    progress.value = 0;
    paintResultPlaceholder('任务提交失败，可重试');
    setMessage(`无法提交本地任务：${error.message}`, 'error');
    setRunning(false);
  }
});

downloadButton.addEventListener('click', () => {
  if (!resultUrl) return;
  const link = document.createElement('a');
  link.href = resultUrl;
  link.download = 'codeformer-face-enhancement.png';
  link.click();
});

cancelButton.addEventListener('click', () => {
  if (!isRunning) return;
  terminateActiveRun();
  progress.value = 0;
  paintResultPlaceholder('已取消，可重新运行');
  setRunning(false);
  setMessage('已取消；模型 Worker 已终止并释放。');
});

addEventListener('beforeunload', () => {
  loadGeneration += 1;
  terminateActiveRun();
  revokeResult();
});

checkWebGpu();
