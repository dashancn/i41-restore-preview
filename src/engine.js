
export function validateImageDimensions(width, height) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0)
    throw new Error('图片尺寸无效');
  if (width > 10_000 || height > 10_000 || width * height > 16_000_000)
    throw new Error('图片尺寸过大');
  return { width, height };
}

export function selectProvider({ webgpu, requested }) {
  if (requested === 'wasm') return 'wasm';
  if (requested === 'webgpu' && webgpu) return 'webgpu';
  return null;
}

export function imageDataToTensor(rgba, width, height) {
  const output = new Float32Array(3 * width * height);
  const plane = width * height;
  for (let index = 0; index < plane; index += 1) {
    output[index] = rgba[index * 4] / 127.5 - 1;
    output[plane + index] = rgba[index * 4 + 1] / 127.5 - 1;
    output[plane * 2 + index] = rgba[index * 4 + 2] / 127.5 - 1;
  }
  return output;
}

export function tensorToImageData(values, width, height) {
  const output = new Uint8ClampedArray(width * height * 4);
  const plane = width * height;
  for (let index = 0; index < plane; index += 1) {
    output[index * 4] = Math.max(0, Math.min(255, (values[index] + 1) * 127.5));
    output[index * 4 + 1] = Math.max(0, Math.min(255, (values[plane + index] + 1) * 127.5));
    output[index * 4 + 2] = Math.max(0, Math.min(255, (values[plane * 2 + index] + 1) * 127.5));
    output[index * 4 + 3] = 255;
  }
  return output;
}

export function blendImageData(original, restored, strength) {
  if (!original || !restored || original.length !== restored.length || original.length % 4 !== 0)
    throw new Error('原图与修复图的像素长度不一致');
  if (!Number.isFinite(strength) || strength < 0 || strength > 1)
    throw new Error('修复强度必须在 0 到 1 之间');
  if (strength === 0) return new Uint8ClampedArray(original);
  if (strength === 1) return new Uint8ClampedArray(restored);
  const output = new Uint8ClampedArray(original.length);
  const originalWeight = 1 - strength;
  for (let index = 0; index < original.length; index += 4) {
    const originalAlpha = original[index + 3] / 255;
    const restoredAlpha = restored[index + 3] / 255;
    const alpha = originalAlpha * originalWeight + restoredAlpha * strength;
    for (let channel = 0; channel < 3; channel += 1)
      output[index + channel] = alpha === 0 ? 0 : (
        original[index + channel] * originalAlpha * originalWeight
        + restored[index + channel] * restoredAlpha * strength) / alpha;
    output[index + 3] = alpha * 255;
  }
  return output;
}

const clampByte = value => Math.max(0, Math.min(255, value));
const lumaAt = (rgba, offset) => (77 * rgba[offset] + 150 * rgba[offset + 1] + 29 * rgba[offset + 2]) >> 8;
const median3 = (a, b, c) => a > b ? (b > c ? b : (a > c ? c : a)) : (a > c ? a : (b > c ? c : b));

export function suppressPhotoDamage(rgba, width, height, { enabled = true } = {}) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0 || rgba?.length !== width * height * 4)
    throw new Error('图片像素长度与尺寸不一致');
  const output = new Uint8ClampedArray(rgba);
  if (!enabled || width < 7 || height < 7) return output;
  const luma = new Uint8Array(width * height);
  for (let index = 0; index < luma.length; index += 1) luma[index] = lumaAt(rgba, index * 4);
  const neighbors = new Array(8);
  const directions = [[1, 0], [0, 1], [1, 1], [1, -1]];

  for (let y = 3; y < height - 3; y += 1) for (let x = 3; x < width - 3; x += 1) {
    let count = 0;
    let low = 255;
    let high = 0;
    let neighborLow = 255;
    let neighborHigh = 0;
    for (let dy = -1; dy <= 1; dy += 1) for (let dx = -1; dx <= 1; dx += 1) {
      const value = luma[(y + dy) * width + x + dx];
      if (value < low) low = value;
      if (value > high) high = value;
      if (dx || dy) {
        neighbors[count++] = value;
        if (value < neighborLow) neighborLow = value;
        if (value > neighborHigh) neighborHigh = value;
      }
    }
    neighbors.sort((a, b) => a - b);
    const median = neighbors[4];
    const pixel = y * width + x;
    const impulse = luma[pixel] - median;
    const impulseMagnitude = Math.abs(impulse);
    if (impulseMagnitude < 14) continue;
    if (neighborHigh - neighborLow > 48) continue;

    let bestDifference = Infinity;
    let directionalTarget = 0;
    let supportingDirections = 0;
    for (const [dx, dy] of directions) {
      const left = median3(
        luma[(y - dy) * width + x - dx],
        luma[(y - 2 * dy) * width + x - 2 * dx],
        luma[(y - 3 * dy) * width + x - 3 * dx]);
      const right = median3(
        luma[(y + dy) * width + x + dx],
        luma[(y + 2 * dy) * width + x + 2 * dx],
        luma[(y + 3 * dy) * width + x + 3 * dx]);
      const difference = Math.abs(left - right);
      const candidateTarget = (left + right) / 2;
      const candidateResidual = luma[pixel] - candidateTarget;
      const candidateThreshold = 15 + 0.35 * difference;
      if (difference <= 16 && Math.abs(candidateResidual) >= 15 && impulse * candidateResidual > 0
          && Math.min(impulseMagnitude, Math.abs(candidateResidual)) > candidateThreshold)
        supportingDirections += 1;
      if (difference < bestDifference) {
        bestDifference = difference;
        directionalTarget = candidateTarget;
      }
    }
    const directionalResidual = luma[pixel] - directionalTarget;
    const directionalMagnitude = Math.abs(directionalResidual);
    if (supportingDirections < 2 || bestDifference > 16 || directionalMagnitude < 15 || impulse * directionalResidual <= 0) continue;
    const threshold = 15 + 0.35 * bestDifference;
    const evidence = Math.min(impulseMagnitude, directionalMagnitude);
    if (evidence <= threshold || (high - low > 60 && evidence < threshold + 20)) continue;

    const confidence = Math.min(1, (evidence - threshold) / 28) * (1 - bestDifference / 28);
    const strength = Math.min(0.68, 0.18 + 0.58 * confidence);
    const consensus = 0.55 * median + 0.45 * directionalTarget;
    const target = luma[pixel] + Math.max(-32, Math.min(32, consensus - luma[pixel]));
    const delta = (target - luma[pixel]) * strength;
    const offset = pixel * 4;
    output[offset] = clampByte(Math.round(rgba[offset] + delta));
    output[offset + 1] = clampByte(Math.round(rgba[offset + 1] + delta));
    output[offset + 2] = clampByte(Math.round(rgba[offset + 2] + delta));
    output[offset + 3] = rgba[offset + 3];
  }
  return output;
}
