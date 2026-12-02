export function selectModelUrl(mode) {
  const filename = 'restoreformer-pp-int8-v1.onnx';
  return mode === 'origin' || mode === 'hybrid' ? `https://models.i41.cn/${filename}` : `./models/${filename}`;
}

export const modelConfig = Object.freeze({
  url: selectModelUrl(import.meta.env?.MODE),
  bytes: 74375477,
  sha256: '4b3983dba15b8dd26db1bc94be57558ca4d783424ca6f3715676ab53450bcb6c',
  encodedTransfer: true,
});

export async function openModelCache(config = modelConfig) {
  try { return await globalThis.caches?.open(`i41-restore-model-${config.sha256}`); }
  catch { return undefined; }
}

async function verify(response, config, subtle, { onProgress, onPhase, onReadEnd, signal } = {}) {
  signal?.throwIfAborted();
  const label = config.label ?? '模型';
  if (response.status !== 200) {
    await response.body?.cancel().catch(() => {});
    throw new Error(`请求返回 HTTP ${response.status}`);
  }
  const length = response.headers.get('Content-Length');
  const encoding = response.headers.get('Content-Encoding');
  if (!config.encodedTransfer && length !== null && (!encoding || encoding === 'identity') && Number(length) !== config.bytes) {
    await response.body?.cancel().catch(() => {});
    throw new Error('文件大小不符');
  }
  if (!response.body) throw new Error('响应没有内容');
  const data = new Uint8Array(config.bytes);
  const reader = response.body.getReader();
  let offset = 0;
  try {
    while (true) {
      signal?.throwIfAborted();
      const { done, value } = await reader.read();
      signal?.throwIfAborted();
      if (done) break;
      if (value.byteLength > data.byteLength - offset) throw new Error('文件大小超出预期');
      data.set(value, offset);
      offset += value.byteLength;
      onProgress?.(offset);
    }
  } catch (error) {
    await reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
  onReadEnd?.();
  if (offset !== config.bytes) throw new Error('文件大小不符');
  onPhase?.('verify');
  signal?.throwIfAborted();
  const hash = new Uint8Array(await subtle.digest('SHA-256', data));
  signal?.throwIfAborted();
  const hex = Array.from(hash, (byte) => byte.toString(16).padStart(2, '0')).join('');
  if (hex !== config.sha256) throw new Error(`${label} SHA-256 校验失败`);
  return data;
}

export async function loadModelBytes(url, config, {
  cache, fetchModel = globalThis.fetch, subtle = globalThis.crypto?.subtle,
  onProgress, onPhase, signal, idleTimeoutMs = 45_000, requireCache = false,
} = {}) {
  if (!subtle) throw new Error('模型校验需要 HTTPS 或本机安全环境');
  let previous;
  try { previous = await cache?.match(url); } catch { /* storage disabled */ }
  if (previous) {
    onPhase?.('cache');
    try { return { bytes: await verify(previous, config, subtle, { signal }), source: 'cache' }; }
    catch (error) {
      if (signal?.aborted) throw signal.reason ?? error;
      try { await cache.delete(url); } catch { /* a bad cache entry is not trusted */ }
    }
  }
  const request = new AbortController();
  const abort = () => request.abort(signal.reason);
  if (signal?.aborted) abort();
  else signal?.addEventListener('abort', abort, { once: true });
  let timer;
  const arm = () => {
    clearTimeout(timer);
    timer = setTimeout(() => request.abort(new Error('连接长时间没有收到数据')), idleTimeoutMs);
  };
  let bytes;
  try {
    request.signal.throwIfAborted();
    onPhase?.('connect');
    arm();
    const response = await fetchModel(url, {
      credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error',
      cache: previous ? 'reload' : 'default', signal: request.signal,
    });
    arm();
    bytes = await verify(response, config, subtle, {
      onProgress: (received) => { arm(); onProgress?.(received); },
      onPhase,
      onReadEnd: () => clearTimeout(timer),
      signal: request.signal,
    });
    request.signal.throwIfAborted();
  } catch (error) {
    throw request.signal.aborted ? request.signal.reason : error;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
  signal?.throwIfAborted();
  try {
    if (!cache) throw new Error('Cache Storage 不可用');
    await cache.put(url, new Response(bytes, { headers: { 'Content-Length': String(bytes.byteLength) } }));
  } catch (error) {
    if (signal?.aborted) throw signal.reason ?? error;
    if (requireCache) throw new Error('浏览器无法建立所需的持久缓存，请释放站点存储空间或退出隐私模式后重试', { cause: error });
  }
  signal?.throwIfAborted();
  return { bytes, source: 'download' };
}
