export function selectModelUrl(mode) {
  const filename = 'restoreformer-pp-int8-v1.onnx';
  return mode === 'origin' ? `https://models.i41.cn/${filename}` : `./models/${filename}`;
}

export const modelConfig = Object.freeze({
  url: selectModelUrl(import.meta.env?.MODE),
  bytes: 74375477,
  sha256: '4b3983dba15b8dd26db1bc94be57558ca4d783424ca6f3715676ab53450bcb6c',
});

export async function openModelCache() {
  try { return await globalThis.caches?.open(`i41-restore-model-${modelConfig.sha256}`); }
  catch { return undefined; }
}

async function verify(response, config, subtle, onProgress) {
  if (response.status !== 200) throw new Error(`模型请求返回 HTTP ${response.status}`);
  const length = response.headers.get('Content-Length');
  const encoding = response.headers.get('Content-Encoding');
  if (length !== null && (!encoding || encoding === 'identity') && Number(length) !== config.bytes) {
    await response.body?.cancel().catch(() => {});
    throw new Error('模型文件大小不符');
  }
  if (!response.body) throw new Error('模型响应没有内容');
  const data = new Uint8Array(config.bytes);
  const reader = response.body.getReader();
  let offset = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value.byteLength > data.byteLength - offset) throw new Error('模型文件大小超出预期');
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
  if (offset !== config.bytes) throw new Error('模型文件大小不符');
  const hash = new Uint8Array(await subtle.digest('SHA-256', data));
  const hex = Array.from(hash, (byte) => byte.toString(16).padStart(2, '0')).join('');
  if (hex !== config.sha256) throw new Error('模型文件 SHA-256 校验失败');
  return data;
}

export async function loadModelBytes(url, config, {
  cache, fetchModel = globalThis.fetch, subtle = globalThis.crypto?.subtle, onProgress, signal,
} = {}) {
  if (!subtle) throw new Error('模型校验需要 HTTPS 或本机安全环境');
  let previous;
  try { previous = await cache?.match(url); } catch { /* storage disabled */ }
  if (previous) {
    try { return { bytes: await verify(previous, config, subtle), source: 'cache' }; }
    catch {
      try { await cache.delete(url); } catch { /* a bad cache entry is not trusted */ }
    }
  }
  const response = await fetchModel(url, {
    credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error',
    cache: previous ? 'reload' : 'default', signal,
  });
  const bytes = await verify(response, config, subtle, onProgress);
  try {
    await cache?.put(url, new Response(bytes, { headers: { 'Content-Length': String(bytes.byteLength) } }));
  } catch { /* cache quota/restrictions do not prevent inference */ }
  return { bytes, source: 'download' };
}
