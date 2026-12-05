import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { build } from 'vite';
import { createRetryableLoader } from '../v2/src/retryable-loader.js';

const projectRoot = resolve(new URL('..', import.meta.url).pathname);

test('retryable loader shares an in-flight import and retries after failure', async () => {
  let calls = 0;
  let rejectFirst;
  const firstFailure = new Promise((_, reject) => { rejectFirst = reject; });
  const loader = createRetryableLoader(async () => {
    calls += 1;
    if (calls === 1) return firstFailure;
    return { ort: {}, InpaintPipeline: class {} };
  });

  const first = loader();
  const shared = loader();
  await Promise.resolve();
  assert.equal(calls, 1);
  rejectFirst(new Error('chunk failed'));
  await assert.rejects(first, /chunk failed/);
  await assert.rejects(shared, /chunk failed/);

  const recovered = await loader();
  assert.equal(calls, 2);
  assert.equal(typeof recovered.InpaintPipeline, 'function');
});

test('one aborted caller does not poison the shared lazy import', async () => {
  let finish;
  let calls = 0;
  const pending = new Promise(resolvePending => { finish = resolvePending; });
  const loader = createRetryableLoader(async () => {
    calls += 1;
    return pending;
  });
  const controller = new AbortController();
  const cancelled = loader(controller.signal);
  const active = loader();
  controller.abort();
  finish({ ort: {}, InpaintPipeline: class {} });

  await assert.rejects(cancelled, error => error?.name === 'AbortError');
  assert.equal((await active).ort.constructor, Object);
  assert.equal(calls, 1);
});

test('canary build keeps ORT and its 24 MB WASM out of the initial document graph', async () => {
  const outDir = await mkdtemp(join(tmpdir(), 'i41-v2-lazy-build-'));
  try {
    await build({
      configFile: false,
      root: join(projectRoot, 'v2'),
      publicDir: false,
      base: './',
      define: { 'import.meta.env.VITE_V2_CANARY': JSON.stringify('1') },
      logLevel: 'silent',
      build: { outDir, emptyOutDir: true, assetsInlineLimit: 0, sourcemap: false },
    });
    const html = await readFile(join(outDir, 'index.html'), 'utf8');
    assert.doesNotMatch(html, /modulepreload|ort\.webgpu|ort-wasm|pipeline-/);
    const entryName = html.match(/<script type="module" crossorigin src="\.\/assets\/([^"]+\.js)"/)?.[1];
    assert.ok(entryName, 'canary entry script was not found');
    const entry = await readFile(join(outDir, 'assets', entryName), 'utf8');
    assert.doesNotMatch(entry, /ort-wasm-simd-threaded/);
    assert.match(entry, /ort\.webgpu\.bundle/);
    assert.match(entry, /pipeline-/);
    const assets = await readdir(join(outDir, 'assets'));
    assert.ok(assets.some(name => /^ort\.webgpu\.bundle.*\.js$/.test(name)));
    assert.ok(assets.some(name => /^ort-wasm-simd-threaded.*\.wasm$/.test(name)));
  } finally {
    await rm(outDir, { recursive: true, force: true });
  }
});
