import assert from 'node:assert/strict';
import test from 'node:test';
import { createHash, webcrypto } from 'node:crypto';
import { loadModelBytes, modelConfig, selectModelUrl } from '../src/model-delivery.js';
import { loadSessionAssets, runtimeConfig, selectRuntimeUrl } from '../src/runtime-delivery.js';

const data = Uint8Array.of(1, 2, 3, 4);
const config = { bytes: data.length, sha256: createHash('sha256').update(data).digest('hex') };
const url = 'https://models.i41.cn/fixture';

test('runtime is pinned and only the independent origin build changes its source', () => {
  assert.equal(selectRuntimeUrl('production', './runtime.wasm'), './runtime.wasm');
  assert.equal(selectRuntimeUrl('origin', './runtime.wasm'), 'https://models.i41.cn/runtime/ort-1.21.0-0663b902fb39.wasm');
  assert.equal(runtimeConfig.bytes, 23914392);
  assert.equal(runtimeConfig.sha256, '0663b902fb3937883a34375926bdfe3e1c86cd4c99cbc04c06a7cdf46c78bdde');
});

test('hybrid keeps the published model URL and moves only the runtime to i41', () => {
  assert.equal(selectModelUrl('hybrid'), 'https://dashancn.github.io/i41-restore-preview/assets/restoreformer_pp_int8w-Boeqyz6d.onnx');
  assert.equal(selectRuntimeUrl('hybrid', './runtime.wasm'), selectRuntimeUrl('origin', './runtime.wasm'));
});

test('session assets start together; failure aborts the other request and names the failing resource', async () => {
  let runtimeSignal, rejectModel;
  const result = loadSessionAssets({
    loadModel: () => new Promise((_resolve, reject) => { rejectModel = reject; }),
    loadRuntime: (signal) => { runtimeSignal = signal; return new Promise(() => {}); },
  });
  assert.equal(runtimeSignal.aborted, false);
  rejectModel(new Error('HTTP 404'));
  await assert.rejects(result, /模型：HTTP 404/);
  assert.equal(runtimeSignal.aborted, true);
});

test('verified runtime and model bytes are returned together', async () => {
  const model = { bytes: data, source: 'cache' };
  const result = await loadSessionAssets({ loadModel: async () => model, loadRuntime: async () => ({ bytes: data }) });
  assert.deepEqual(result, { model, runtime: data });
});

test('compressed runtime is validated after decoding even when CORS hides Content-Encoding', async () => {
  const fetchModel = async () => new Response(data, { headers: { 'Content-Length': '3' } });
  const result = await loadModelBytes(url, { ...config, encodedTransfer: true }, { subtle: webcrypto.subtle, fetchModel });
  assert.deepEqual(result.bytes, data);
});

test('the published model also accepts decoded bytes when CORS hides its gzip encoding', async () => {
  const result = await loadModelBytes(url, { ...modelConfig, ...config }, {
    subtle: webcrypto.subtle, fetchModel: async () => new Response(data, { headers: { 'Content-Length': '3' } }),
  });
  assert.deepEqual(result.bytes, data);
});

test('idle timeout stops both header wait and a stalled body; a fresh attempt can succeed', async () => {
  for (const stage of ['headers', 'body']) {
    const fetchModel = (_url, { signal }) => {
      if (stage === 'headers') return new Promise((_resolve, reject) => {
        signal.addEventListener('abort', () => reject(signal.reason), { once: true });
      });
      return new Response(new ReadableStream({ start(controller) {
        controller.enqueue(data.slice(0, 1));
        signal.addEventListener('abort', () => controller.error(signal.reason), { once: true });
      } }));
    };
    await assert.rejects(loadModelBytes(url, config, { subtle: webcrypto.subtle, fetchModel, idleTimeoutMs: 15 }), /长时间没有收到数据/);
  }
  assert.deepEqual((await loadModelBytes(url, config, {
    subtle: webcrypto.subtle, fetchModel: async () => new Response(data), idleTimeoutMs: 1000,
  })).bytes, data);
});
