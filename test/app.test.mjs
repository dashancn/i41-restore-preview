import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { blendImageData, suppressPhotoDamage, validateImageDimensions, selectProvider } from '../src/engine.js';
import { modelConfig } from '../src/model-delivery.js';

test('model config pins the reviewed INT8 artifact', () => {
  assert.equal(modelConfig.bytes, 74375477);
  assert.equal(modelConfig.sha256, '4b3983dba15b8dd26db1bc94be57558ca4d783424ca6f3715676ab53450bcb6c');
  assert.match(modelConfig.url, /restoreformer-pp-int8-v1\.onnx$/);
});

test('image dimensions reject unsafe inputs', () => {
  assert.deepEqual(validateImageDimensions(512, 512), { width: 512, height: 512 });
  assert.throws(() => validateImageDimensions(0, 512));
  assert.throws(() => validateImageDimensions(12001, 100));
  assert.throws(() => validateImageDimensions(5000, 5000));
});

test('provider selection can choose explicit CPU fallback', () => {
  assert.equal(selectProvider({ webgpu: true, requested: 'webgpu' }), 'webgpu');
  assert.equal(selectProvider({ webgpu: false, requested: 'webgpu' }), null);
  assert.equal(selectProvider({ webgpu: false, requested: 'wasm' }), 'wasm');
});

test('identity-preserving blend keeps the original at zero and uses a conservative default mix', () => {
  const original = new Uint8ClampedArray([10, 20, 30, 255, 200, 150, 100, 255]);
  const restored = new Uint8ClampedArray([110, 120, 130, 255, 100, 50, 0, 255]);
  assert.deepEqual([...blendImageData(original, restored, 0)], [...original]);
  assert.deepEqual([...blendImageData(original, restored, 0.35)], [45, 55, 65, 255, 165, 115, 65, 255]);
  assert.deepEqual([...blendImageData(original, restored, 1)], [...restored]);
  assert.deepEqual([...blendImageData(new Uint8ClampedArray([10, 20, 30, 0]), new Uint8ClampedArray([110, 120, 130, 255]), 0)], [10, 20, 30, 0]);
  assert.deepEqual([...blendImageData(new Uint8ClampedArray([255, 0, 0, 0]), new Uint8ClampedArray([0, 0, 255, 255]), 0.35)], [0, 0, 255, 89]);
  assert.deepEqual([...blendImageData(new Uint8ClampedArray([255, 0, 0, 64]), new Uint8ClampedArray([0, 0, 255, 255]), 0.35)], [81, 0, 174, 131]);
  assert.throws(() => blendImageData(original, restored.subarray(0, 4), 0.35), /像素长度/);
  assert.throws(() => blendImageData(original, restored, 1.1), /修复强度/);
});

test('conservative damage suppression removes a supported impulse and preserves a real edge', () => {
  const width = 9;
  const height = 9;
  const flat = new Uint8ClampedArray(width * height * 4);
  for (let index = 0; index < width * height; index += 1) flat.set([100, 100, 100, 255], index * 4);
  flat.set([170, 170, 170, 255], (4 * width + 4) * 4);
  const cleaned = suppressPhotoDamage(flat, width, height);
  assert.ok(cleaned[(4 * width + 4) * 4] < 170);
  assert.equal(cleaned[(4 * width + 4) * 4 + 3], 255);

  const edge = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) {
    const value = x < 4 ? 40 : 210;
    edge.set([value, value, value, 255], (y * width + x) * 4);
  }
  assert.deepEqual([...suppressPhotoDamage(edge, width, height)], [...edge]);

  const corner = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) {
    const value = x >= 4 && y >= 4 ? 210 : 40;
    corner.set([value, value, value, 255], (y * width + x) * 4);
  }
  assert.deepEqual([...suppressPhotoDamage(corner, width, height)], [...corner]);

  const rotatedWidth = 65;
  const rotatedCorner = new Uint8ClampedArray(rotatedWidth * rotatedWidth * 4);
  const angle = 10 * Math.PI / 180;
  for (let y = 0; y < rotatedWidth; y += 1) for (let x = 0; x < rotatedWidth; x += 1) {
    const dx = x - 32;
    const dy = y - 32;
    const rotatedX = dx * Math.cos(angle) + dy * Math.sin(angle);
    const rotatedY = -dx * Math.sin(angle) + dy * Math.cos(angle);
    const value = rotatedX >= 0 && rotatedY >= 0 ? 210 : 40;
    rotatedCorner.set([value, value, value, 255], (y * rotatedWidth + x) * 4);
  }
  assert.deepEqual([...suppressPhotoDamage(rotatedCorner, rotatedWidth, rotatedWidth)], [...rotatedCorner]);
  assert.deepEqual([...suppressPhotoDamage(flat, width, height, { enabled: false })], [...flat]);
  assert.throws(() => suppressPhotoDamage(flat.subarray(0, 20), width, height), /像素长度/);
});

test('page exposes a visible CPU fallback when WebGPU is unavailable', async () => {
  const source = await readFile(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.match(source, /crossOriginIsolated[\s\S]*\? Math\.min\(4/);
  assert.match(source, /: 1;/);
  assert.match(source, /ort\.env\.wasm\.proxy = false/);
  assert.match(source, /requestAdapter\(\)/);
  assert.match(source, /featureLevel: 'compatibility'/);
  assert.match(source, /chrome:\/\/gpu/);
  assert.match(source, /图形加速/);
  assert.match(source, /\$\('provider'\)\.value = 'wasm'/);
  assert.match(source, /已切换 CPU 模式/);
});

test('page discloses preview limits, model size and local processing', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /电脑端技术预览/);
  assert.match(html, /约 74 MB/);
  assert.match(html, /照片不会上传/);
  assert.match(html, /WebGPU/);
  assert.match(html, /仅支持已裁剪、已对齐的单张人脸/);
  assert.match(html, /不用于身份核验/);
  assert.match(html, /id="restore-strength"[\s\S]*value="35"/);
  assert.match(html, /保真优先/);
  assert.match(html, /id="damage-suppression"/);
  assert.match(html, /轻度去斑/);
});

test('restoration preview blends the model output and can be adjusted without another inference', async () => {
  const source = await readFile(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.match(source, /blendImageData\(inputPixels\.data, restoredRgba, restoreStrength\(\)\)/);
  assert.match(source, /\$\('restore-strength'\)\.addEventListener\('input'/);
  assert.match(source, /renderRestoredPreview\(\)/);
  assert.match(source, /suppressPhotoDamage\(blended, 512, 512/);
  assert.match(source, /\$\('damage-suppression'\)\.addEventListener\('change'/);
  assert.match(source, /const runImageVersion = imageVersion/);
  assert.match(source, /const runSessionVersion = sessionVersion/);
  assert.match(source, /if \(runImageVersion !== imageVersion \|\| runSessionVersion !== sessionVersion\) return/);
  assert.match(source, /const fileImageVersion = \+\+imageVersion[\s\S]*await image\.decode\(\)[\s\S]*if \(fileImageVersion !== imageVersion\) return/);
  assert.match(source, /\$\('file'\)\.disabled = true[\s\S]*\$\('load'\)\.disabled = true[\s\S]*await runSession\.run/);
  assert.doesNotMatch(source, /\$\('run'\)\.disabled = !selectedFile/);
  assert.match(source, /\$\('run'\)\.disabled = !inputPixels/);
});
