import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { deflateSync } from 'node:zlib';
import { chromium } from 'playwright-core';

const root = path.resolve('dist-codeformer-lab');
const screenshot = process.env.CODEFORMER_LIFECYCLE_SCREENSHOT || '';
const contentTypes = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm', '.md': 'text/markdown', '.txt': 'text/plain' };

const server = createServer(async (request, response) => {
  try {
    let pathname = new URL(request.url, 'http://localhost').pathname;
    if (pathname === '/') pathname = '/index.html';
    const target = path.resolve(root, `.${pathname}`);
    assert.ok(target.startsWith(`${root}${path.sep}`));
    const body = await readFile(target);
    response.writeHead(200, { 'content-type': contentTypes[path.extname(target)] || 'application/octet-stream' }).end(body);
  } catch {
    response.writeHead(404).end();
  }
});

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const name = Buffer.from(type);
  const output = Buffer.alloc(12 + data.length);
  output.writeUInt32BE(data.length, 0);
  name.copy(output, 4);
  data.copy(output, 8);
  output.writeUInt32BE(crc32(Buffer.concat([name, data])), 8 + data.length);
  return output;
}

function solidPng(red, green, blue, width = 640, height = 360) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 6;
  const rowBytes = 1 + width * 4;
  const raw = Buffer.alloc(rowBytes * height);
  for (let y = 0; y < height; y += 1) {
    const row = y * rowBytes;
    for (let x = 0; x < width; x += 1) {
      const offset = row + 1 + x * 4;
      raw[offset] = red;
      raw[offset + 1] = green;
      raw[offset + 2] = blue;
      raw[offset + 3] = 255;
    }
  }
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const browser = await chromium.launch({
  executablePath: process.env.CODEFORMER_CHROMIUM || chromium.executablePath(),
  headless: true,
  args: ['--no-sandbox'],
});
try {
  const page = await browser.newPage();
  page.on('pageerror', error => console.error(`pageerror: ${error.stack || error}`));
  page.on('console', message => {
    if (message.type() === 'error') console.error(`console: ${message.text()}`);
  });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'gpu', { value: { requestAdapter: async () => ({}) }, configurable: true });
    globalThis.requestAnimationFrame = callback => setTimeout(() => callback(performance.now()), 0);
    const nativeCreateImageBitmap = globalThis.createImageBitmap.bind(globalThis);
    globalThis.createImageBitmap = async file => {
      await new Promise(resolve => setTimeout(resolve, file.name.startsWith('slow') ? 180 : 10));
      return nativeCreateImageBitmap(file);
    };
    const nativeToBlob = HTMLCanvasElement.prototype.toBlob;
    HTMLCanvasElement.prototype.toBlob = function delayedToBlob(callback, type, quality) {
      nativeToBlob.call(this, blob => setTimeout(() => callback(blob), 180), type, quality);
    };
    let workerId = 0;
    globalThis.Worker = class FakeWorker {
      constructor() {
        this.id = ++workerId;
        globalThis.__fakeWorkerCount = workerId;
        this.listeners = new Map();
        this.terminated = false;
      }
      addEventListener(type, listener) {
        const list = this.listeners.get(type) || [];
        list.push(listener);
        this.listeners.set(type, list);
      }
      emit(type, data) {
        if (this.terminated) return;
        for (const listener of this.listeners.get(type) || []) listener({ data });
      }
      postMessage(data) {
        globalThis.__fakePostCount = (globalThis.__fakePostCount || 0) + 1;
        const id = this.id;
        setTimeout(() => {
          const rgba = new Uint8ClampedArray(data.width * data.height * 4);
          rgba.fill(id === 1 ? 80 : 160);
          for (let index = 3; index < rgba.length; index += 4) rgba[index] = 255;
          this.emit('message', { type: 'done', rgba: rgba.buffer, width: data.width, height: data.height, restored: id, skipped: 0, seconds: id });
        }, 25);
      }
      terminate() {
        this.terminated = true;
      }
    };
  });
  await page.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: 'networkidle' });

  await page.setInputFiles('#file', { name: 'slow-red.png', mimeType: 'image/png', buffer: solidPng(255, 0, 0) });
  await page.setInputFiles('#file', { name: 'fast-blue.png', mimeType: 'image/png', buffer: solidPng(0, 0, 255) });
  await page.waitForFunction(() => document.querySelector('#message').textContent.startsWith('已载入'));
  await page.waitForTimeout(250);
  const pixel = await page.evaluate(() => [...document.querySelector('#before').getContext('2d').getImageData(0, 0, 1, 1).data]);
  assert.deepEqual(pixel, [0, 0, 255, 255], '较慢的旧文件解码不得覆盖较新的选择');
  if (screenshot) await page.screenshot({ path: screenshot, fullPage: true });

  await page.click('#run');
  await page.waitForTimeout(70);
  assert.equal(await page.locator('#cancel').isEnabled(), true, 'PNG 编码阶段仍应可取消');
  await page.click('#cancel');
  assert.match(await page.locator('#message').textContent(), /已取消/);

  await page.click('#run');
  await page.waitForTimeout(700);
  const final = await page.evaluate(() => ({
    message: document.querySelector('#message').textContent,
    progress: document.querySelector('#progress').value,
    runDisabled: document.querySelector('#run').disabled,
    cancelDisabled: document.querySelector('#cancel').disabled,
    downloadDisabled: document.querySelector('#download').disabled,
    fakeWorkerCount: globalThis.__fakeWorkerCount || 0,
    fakePostCount: globalThis.__fakePostCount || 0,
  }));
  console.log(JSON.stringify(final));
  assert.match(final.message, /增强 2 张脸/);
  assert.equal(final.progress, 100);
  assert.equal(final.runDisabled, false);
  assert.equal(final.cancelDisabled, true);
  assert.equal(final.downloadDisabled, false);
  assert.equal(final.fakeWorkerCount, 2);
  assert.equal(final.fakePostCount, 2);
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
