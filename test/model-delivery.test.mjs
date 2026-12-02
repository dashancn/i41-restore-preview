import assert from 'node:assert/strict';
import { createHash, webcrypto } from 'node:crypto';
import test from 'node:test';
import { loadModelBytes, modelConfig, selectModelUrl } from '../src/model-delivery.js';

const bytes = new Uint8Array([1, 2, 3, 4]);
const model = { bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') };
const url = 'https://models.i41.cn/models/test-v1.onnx';
const cached = (body) => new Response(body, { headers: { 'Content-Length': String(body.length) } });
const load = (opts) => loadModelBytes(url, model, { subtle: webcrypto.subtle, ...opts });

test('build mode pins either the local or i41 origin model URL', () => {
  assert.equal(selectModelUrl('origin'), 'https://models.i41.cn/restoreformer-pp-int8-v1.onnx');
  assert.equal(selectModelUrl('production'), './models/restoreformer-pp-int8-v1.onnx');
  assert.equal(modelConfig.bytes, 74375477);
  assert.equal(modelConfig.sha256, '4b3983dba15b8dd26db1bc94be57558ca4d783424ca6f3715676ab53450bcb6c');
});

test('network stream is verified, reports progress, and never sends credentials or referrer', async () => {
  const progress = [];
  const result = await load({
    onProgress: (value) => progress.push(value),
    fetchModel: async (target, options) => {
      assert.equal(target, url);
      assert.equal(options.credentials, 'omit');
      assert.equal(options.referrerPolicy, 'no-referrer');
      assert.equal(options.redirect, 'error');
      return new Response(new ReadableStream({ start(c) { c.enqueue(bytes.slice(0, 2)); c.enqueue(bytes.slice(2)); c.close(); } }));
    },
  });
  assert.deepEqual(result, { bytes, source: 'download' });
  assert.deepEqual(progress, [2, 4]);
});

test('verified cache is used without a network request', async () => {
  const cache = { match: async () => cached(bytes) };
  assert.deepEqual(await load({ cache, fetchModel: () => assert.fail('network') }), { bytes, source: 'cache' });
});

test('an aborted cache verification stops before hashing or network fallback', async () => {
  const controller = new AbortController();
  controller.abort(new DOMException('cancelled', 'AbortError'));
  const cache = {
    match: async () => cached(bytes),
    delete: async () => assert.fail('valid cache must not be deleted on cancellation'),
  };
  await assert.rejects(load({ cache, signal: controller.signal, fetchModel: () => assert.fail('network') }), /cancelled/);
});

test('corrupted cache is dropped and replaced only with verified network bytes', async () => {
  let deleted, saved;
  const cache = { match: async () => cached(new Uint8Array([0, 0, 0, 0])), delete: async (key) => { deleted = key; }, put: async (key, response) => { assert.equal(key, url); saved = new Uint8Array(await response.arrayBuffer()); } };
  assert.equal((await load({ cache, fetchModel: async (_url, options) => { assert.equal(options.cache, 'reload'); return cached(bytes); } })).source, 'download');
  assert.equal(deleted, url);
  assert.deepEqual(saved, bytes);
});

test('HTTP errors, truncated responses, oversized streams and bad hashes are not used or cached', async () => {
  const cache = { match: async () => undefined, put: () => assert.fail('stored invalid bytes') };
  for (const [response, error] of [
    [new Response(null, { status: 404 }), /HTTP 404/],
    [new Response(null, { status: 206 }), /HTTP 206/],
    [new Response(bytes.slice(0, 2)), /大小/],
    [new Response(new Uint8Array(5)), /大小/],
    [cached(new Uint8Array(4)), /SHA-256/],
  ]) {
    await assert.rejects(load({ cache, fetchModel: async () => response }), error);
  }
});

test('callers can require persistent cache for assets too large to safely keep or download twice', async () => {
  const cache = { match: async () => undefined, put: async () => { throw new Error('quota'); } };
  await assert.rejects(load({ cache, fetchModel: async () => cached(bytes), requireCache: true }), /持久缓存/);
});

test('cancellation during a persistent cache write never reports a successful load', async () => {
  const controller = new AbortController();
  let beginWrite;
  const writing = new Promise(resolve => { beginWrite = resolve; });
  let finishWrite;
  const cache = {
    match: async () => undefined,
    put: async () => {
      beginWrite();
      await new Promise(resolve => { finishWrite = resolve; });
    },
  };
  const pending = load({ cache, signal: controller.signal, fetchModel: async () => cached(bytes), requireCache: true });
  await writing;
  controller.abort(new DOMException('cancelled during cache write', 'AbortError'));
  finishWrite();
  await assert.rejects(pending, /cancelled during cache write/);
});

test('cache storage failures do not prevent browser inference from verified bytes', async () => {
  const cache = { match: async () => { throw new Error('denied'); }, put: async () => { throw new Error('quota'); } };
  assert.deepEqual(await load({ cache, fetchModel: async () => cached(bytes) }), { bytes, source: 'download' });
});
