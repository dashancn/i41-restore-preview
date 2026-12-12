import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const root = path.resolve('dist-codeformer-lab');
const fixtureRoot = process.env.CODEFORMER_FIXTURE_DIR || '';
const inputImage = process.env.CODEFORMER_TEST_IMAGE || '';
const detector = fixtureRoot ? path.join(fixtureRoot, 'face_detection_yunet_2023mar.onnx') : '';
const restorer = fixtureRoot ? path.join(fixtureRoot, 'codeformer-w16.onnx') : '';
const screenshot = process.env.CODEFORMER_SCREENSHOT
  || path.join(process.env.TMPDIR || '.', 'codeformer-lab-browser.png');
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.wasm': 'application/wasm',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

if (!existsSync(root)) throw new Error('先运行 npm run build:codeformer-lab。');

const server = createServer(async (request, response) => {
  try {
    let pathname = new URL(request.url, 'http://localhost').pathname;
    if (pathname === '/__fixtures/face_detection_yunet_2023mar.onnx' && existsSync(detector)) {
      const body = await readFile(detector);
      response.writeHead(200, { 'content-type': 'application/octet-stream', 'content-length': body.length }).end(body);
      return;
    }
    if (pathname === '/__fixtures/codeformer-w16.onnx' && existsSync(restorer)) {
      const body = await readFile(restorer);
      response.writeHead(200, { 'content-type': 'application/octet-stream', 'content-length': body.length }).end(body);
      return;
    }
    if (pathname === '/') pathname = '/index.html';
    const target = path.resolve(root, `.${pathname}`);
    assert.ok(target.startsWith(`${root}${path.sep}`));
    let body = await readFile(target);
    if (path.basename(target).startsWith('worker-') && path.extname(target) === '.js') {
      const origin = `http://127.0.0.1:${server.address().port}`;
      body = Buffer.from(body.toString('utf8')
        .replace('https://huggingface.co/openpixels-app/browser-models/resolve/ec1d34d7c217d83d825ccaa653a17d6c0dd8339b/face_detection_yunet_2023mar.onnx', `${origin}/__fixtures/face_detection_yunet_2023mar.onnx`)
        .replace('https://huggingface.co/levxme/deblur-models/resolve/dadc8b85e79a4a4cbc4ca589390fece5f7787ac7/codeformer-w16.onnx', `${origin}/__fixtures/codeformer-w16.onnx`));
    }
    response.writeHead(200, { 'content-type': contentTypes[path.extname(target)] || 'application/octet-stream' }).end(body);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));

const trials = [
  { name: 'default', args: ['--no-sandbox'] },
  {
    name: 'swiftshader-webgpu',
    args: ['--no-sandbox', '--enable-unsafe-webgpu', '--use-angle=swiftshader', '--enable-features=Vulkan,UseSkiaRenderer'],
  },
];
let result = null;
try {
  for (const trial of trials) {
    const browser = await chromium.launch({
      executablePath: process.env.CODEFORMER_CHROMIUM || chromium.executablePath(),
      headless: true,
      args: trial.args,
    });
    try {
      const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
      const pageErrors = [];
      const consoleErrors = [];
      const modelRequests = [];
      page.on('pageerror', error => pageErrors.push(String(error)));
      page.on('console', message => {
        if (message.type() === 'error') consoleErrors.push(message.text());
      });
      page.on('request', request => {
        const url = request.url();
        if (url.endsWith('/__fixtures/face_detection_yunet_2023mar.onnx')) {
          modelRequests.push({ file: 'detector', headers: request.headers() });
        } else if (url.endsWith('/__fixtures/codeformer-w16.onnx')) {
          modelRequests.push({ file: 'restorer', headers: request.headers() });
        }
      });
      await page.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(500);
      const initial = await page.evaluate(() => ({
        title: document.title,
        gpu: Boolean(navigator.gpu),
        compatibility: document.querySelector('#compatibility').textContent,
        message: document.querySelector('#message').textContent,
        runDisabled: document.querySelector('#run').disabled,
        overflow: document.documentElement.scrollWidth > innerWidth,
      }));
      assert.match(initial.title, /CodeFormer/);
      assert.equal(initial.overflow, false);
      assert.deepEqual(pageErrors, []);
      assert.equal(modelRequests.length, 0, '首屏不得请求模型');

      result = { trial: trial.name, initial, pageErrors, consoleErrors, modelRequests, inference: null };
      if (!initial.gpu || !initial.compatibility.startsWith('可用')
        || !existsSync(detector) || !existsSync(restorer) || !existsSync(inputImage)) continue;

      await page.setInputFiles('#file', inputImage);
      await page.waitForFunction(() => document.querySelector('#message').textContent.startsWith('已载入'));
      assert.equal(await page.locator('#run').isEnabled(), true);
      const started = Date.now();
      await page.click('#run');
      let lastStatus = '';
      const statusTimer = setInterval(async () => {
        try {
          const status = await page.locator('#message').textContent();
          if (status && status !== lastStatus) {
            lastStatus = status;
            console.log(`[${trial.name}] ${status}`);
          }
        } catch {}
      }, 2000);
      try {
        await page.waitForFunction(() => {
          const text = document.querySelector('#message').textContent;
          return text.startsWith('完成：') || text.includes('失败') || text.includes('退化') || text.includes('异常');
        }, null, { timeout: Number(process.env.CODEFORMER_BROWSER_TIMEOUT_MS || 900_000) });
      } catch (error) {
        const diagnostic = await page.evaluate(() => ({
          message: document.querySelector('#message').textContent,
          progress: document.querySelector('#progress').value,
          runDisabled: document.querySelector('#run').disabled,
          cancelDisabled: document.querySelector('#cancel').disabled,
        })).catch(() => null);
        await page.screenshot({ path: screenshot, fullPage: true }).catch(() => {});
        throw new Error(`${error.message}; state=${JSON.stringify(diagnostic)}`);
      } finally {
        clearInterval(statusTimer);
      }
      const final = await page.evaluate(() => ({
        message: document.querySelector('#message').textContent,
        progress: document.querySelector('#progress').value,
        runDisabled: document.querySelector('#run').disabled,
        cancelDisabled: document.querySelector('#cancel').disabled,
        downloadDisabled: document.querySelector('#download').disabled,
      }));
      await page.screenshot({ path: screenshot, fullPage: true });
      result = {
        trial: trial.name,
        initial,
        final,
        elapsedSeconds: (Date.now() - started) / 1000,
        pageErrors,
        consoleErrors,
        modelRequests,
        screenshot,
        inference: final.message.startsWith('完成：') ? 'passed' : 'failed',
      };
      assert.match(final.message, /^完成：/);
      assert.equal(final.progress, 100);
      assert.equal(final.runDisabled, false);
      assert.equal(final.cancelDisabled, true);
      assert.equal(final.downloadDisabled, false);
      assert.deepEqual(pageErrors, []);
      for (const request of modelRequests) {
        assert.equal(request.headers.cookie, undefined);
        assert.ok(request.headers.referer === undefined || request.headers.referer === '');
      }
      break;
    } finally {
      await browser.close();
    }
  }
  console.log(JSON.stringify(result));
} finally {
  await new Promise(resolve => server.close(resolve));
}
