export const IMAGE_SIZE = 512;
export const LATENT_SIZE = 64;

export function fitPreviewRect(width, height, size = IMAGE_SIZE) {
  if (![width, height, size].every(value => Number.isFinite(value) && value > 0)) throw new Error('图片尺寸无效');
  const scale = Math.min(size / width, size / height);
  const fittedWidth = Math.max(1, Math.min(size, Math.round(width * scale)));
  const fittedHeight = Math.max(1, Math.min(size, Math.round(height * scale)));
  return {
    x: Math.floor((size - fittedWidth) / 2),
    y: Math.floor((size - fittedHeight) / 2),
    width: fittedWidth,
    height: fittedHeight,
  };
}

export function validateV2SourceDimensions(width, height) {
  if (![width, height].every(value => Number.isInteger(value) && value > 0)) throw new Error('图片尺寸无效');
  const shortest = Math.min(width, height);
  const longest = Math.max(width, height);
  if (shortest < 256) throw new Error('V2 局部生成要求图片短边至少 256 像素');
  if (longest / shortest > 20) throw new Error('V2 局部生成支持的最大长宽比为 20:1');
}

export function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function randn(length, seed) {
  if (!Number.isInteger(length) || length < 0) throw new Error('噪声长度无效');
  const random = mulberry32(seed);
  const output = new Float32Array(length);
  for (let index = 0; index < length; index += 1) {
    let u = 0;
    let v = 0;
    while (u === 0) u = random();
    while (v === 0) v = random();
    output[index] = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  return output;
}

export function maskCoverage(mask) {
  if (!mask?.length) throw new Error('蒙版不能为空');
  let sum = 0;
  for (const value of mask) {
    if (!Number.isFinite(value) || value < 0 || value > 1) throw new Error('蒙版值必须在 0 到 1 之间');
    sum += value;
  }
  return sum / mask.length;
}

export function applyFaceProtection(mask, width, height, {
  enabled = true, centerX = 0.5, centerY = 0.46, radiusX = 0.24, radiusY = 0.31,
} = {}) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0 || mask?.length !== width * height)
    throw new Error('蒙版长度与尺寸不一致');
  const output = new Float32Array(mask);
  if (!enabled) return output;
  for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) {
    const dx = (x / Math.max(1, width - 1) - centerX) / radiusX;
    const dy = (y / Math.max(1, height - 1) - centerY) / radiusY;
    if (dx * dx + dy * dy <= 1) output[y * width + x] = 0;
  }
  return output;
}

export function composeMaskedImage(original, generated, mask, strength = 1) {
  if (!original || !generated || original.length !== generated.length || original.length % 4 !== 0)
    throw new Error('原图与生成图的像素长度不一致');
  if (mask?.length !== original.length / 4) throw new Error('蒙版长度与图片像素不一致');
  if (!Number.isFinite(strength) || strength < 0 || strength > 1) throw new Error('生成融合强度必须在 0 到 1 之间');
  if (strength === 0) return new Uint8ClampedArray(original);
  const output = new Uint8ClampedArray(original.length);
  for (let pixel = 0; pixel < mask.length; pixel += 1) {
    const amount = Math.max(0, Math.min(1, mask[pixel])) * strength;
    const offset = pixel * 4;
    if (amount === 0) {
      output.set(original.subarray(offset, offset + 4), offset);
      continue;
    }
    if (amount === 1) {
      output.set(generated.subarray(offset, offset + 4), offset);
      continue;
    }
    const originalAlpha = original[offset + 3] / 255;
    const generatedAlpha = generated[offset + 3] / 255;
    const alpha = originalAlpha * (1 - amount) + generatedAlpha * amount;
    for (let channel = 0; channel < 3; channel += 1) {
      output[offset + channel] = alpha === 0 ? 0 : Math.round((
        original[offset + channel] * originalAlpha * (1 - amount)
        + generated[offset + channel] * generatedAlpha * amount
      ) / alpha);
    }
    output[offset + 3] = Math.round(alpha * 255);
  }
  return output;
}

export function composeRoiPixels(original, generated, gate, feathered, strength = 1) {
  if (!original || !generated || original.length !== generated.length || original.length % 4 !== 0)
    throw new Error('原图与生成图的像素长度不一致');
  const pixels = original.length / 4;
  if (gate?.length !== pixels || feathered?.length !== pixels) throw new Error('ROI 蒙版长度与图片像素不一致');
  if (!Number.isFinite(strength) || strength < 0 || strength > 1) throw new Error('生成融合强度必须在 0 到 1 之间');
  const effectiveMask = new Float32Array(pixels);
  for (let pixel = 0; pixel < pixels; pixel += 1)
    effectiveMask[pixel] = gate[pixel] ? Math.max(0, Math.min(1, feathered[pixel])) : 0;
  return composeMaskedImage(original, generated, effectiveMask, strength);
}

export function shouldProtectFace(allowFaceGeneration) {
  return !Boolean(allowFaceGeneration);
}

export function makePatchRgba(generated, mask, strength = 1) {
  if (!generated || generated.length % 4 !== 0) throw new Error('生成图像素长度无效');
  if (mask?.length !== generated.length / 4) throw new Error('蒙版长度与图片像素不一致');
  if (!Number.isFinite(strength) || strength < 0 || strength > 1) throw new Error('生成融合强度必须在 0 到 1 之间');
  const output = new Uint8ClampedArray(generated);
  for (let pixel = 0; pixel < mask.length; pixel += 1) {
    const amount = Math.max(0, Math.min(1, mask[pixel])) * strength;
    output[pixel * 4 + 3] = Math.round(generated[pixel * 4 + 3] * amount);
  }
  return output;
}

export function canvasToChw(canvas) {
  const { data } = canvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, IMAGE_SIZE, IMAGE_SIZE);
  const plane = IMAGE_SIZE * IMAGE_SIZE;
  const output = new Float32Array(3 * plane);
  for (let pixel = 0; pixel < plane; pixel += 1) {
    output[pixel] = data[pixel * 4] / 127.5 - 1;
    output[plane + pixel] = data[pixel * 4 + 1] / 127.5 - 1;
    output[2 * plane + pixel] = data[pixel * 4 + 2] / 127.5 - 1;
  }
  return output;
}

export function maskCanvasToBinary(canvas) {
  const { data } = canvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, IMAGE_SIZE, IMAGE_SIZE);
  const output = new Float32Array(IMAGE_SIZE * IMAGE_SIZE);
  for (let pixel = 0; pixel < output.length; pixel += 1) output[pixel] = data[pixel * 4 + 3] >= 128 ? 1 : 0;
  return output;
}

export function makeMaskedChw(image, mask) {
  const plane = IMAGE_SIZE * IMAGE_SIZE;
  const output = new Float32Array(image.length);
  for (let channel = 0; channel < 3; channel += 1)
    for (let pixel = 0; pixel < plane; pixel += 1)
      output[channel * plane + pixel] = image[channel * plane + pixel] * (1 - mask[pixel]);
  return output;
}

export function maskToLatent(mask) {
  if (mask?.length !== IMAGE_SIZE * IMAGE_SIZE) throw new Error('蒙版尺寸无效');
  const pooled = new Float32Array(LATENT_SIZE * LATENT_SIZE);
  const ratio = IMAGE_SIZE / LATENT_SIZE;
  for (let y = 0; y < LATENT_SIZE; y += 1) for (let x = 0; x < LATENT_SIZE; x += 1) {
    let value = 0;
    for (let dy = 0; dy < ratio && value === 0; dy += 1)
      for (let dx = 0; dx < ratio; dx += 1)
        if (mask[(y * ratio + dy) * IMAGE_SIZE + x * ratio + dx] >= 0.5) { value = 1; break; }
    pooled[y * LATENT_SIZE + x] = value;
  }
  const output = new Float32Array(pooled);
  for (let y = 0; y < LATENT_SIZE; y += 1) for (let x = 0; x < LATENT_SIZE; x += 1) {
    if (!pooled[y * LATENT_SIZE + x]) continue;
    for (let dy = -1; dy <= 1; dy += 1) for (let dx = -1; dx <= 1; dx += 1) {
      const px = x + dx;
      const py = y + dy;
      if (px >= 0 && px < LATENT_SIZE && py >= 0 && py < LATENT_SIZE) output[py * LATENT_SIZE + px] = 1;
    }
  }
  return output;
}

export function sourceRoiToView(roi, viewRect, sourceWidth, sourceHeight) {
  if (!roi || !viewRect || sourceWidth <= 0 || sourceHeight <= 0) throw new Error('ROI 映射参数无效');
  return {
    x: viewRect.x + roi.x / sourceWidth * viewRect.width,
    y: viewRect.y + roi.y / sourceHeight * viewRect.height,
    width: roi.width / sourceWidth * viewRect.width,
    height: roi.height / sourceHeight * viewRect.height,
  };
}

function connectedMaskBounds(mask, width, height, viewRect) {
  const visited = new Uint8Array(mask.length);
  const queue = new Int32Array(mask.length);
  const components = [];
  const minX = Math.max(0, Math.floor(viewRect.x));
  const minY = Math.max(0, Math.floor(viewRect.y));
  const maxX = Math.min(width - 1, Math.ceil(viewRect.x + viewRect.width) - 1);
  const maxY = Math.min(height - 1, Math.ceil(viewRect.y + viewRect.height) - 1);
  for (let y = minY; y <= maxY; y += 1) for (let x = minX; x <= maxX; x += 1) {
    const start = y * width + x;
    if (visited[start] || mask[start] < 0.5) continue;
    let head = 0;
    let tail = 0;
    let left = x;
    let right = x;
    let top = y;
    let bottom = y;
    let pixels = 0;
    visited[start] = 1;
    queue[tail++] = start;
    while (head < tail) {
      const index = queue[head++];
      const px = index % width;
      const py = Math.floor(index / width);
      left = Math.min(left, px);
      right = Math.max(right, px);
      top = Math.min(top, py);
      bottom = Math.max(bottom, py);
      pixels += 1;
      for (let dy = -1; dy <= 1; dy += 1) for (let dx = -1; dx <= 1; dx += 1) {
        if (dx === 0 && dy === 0) continue;
        const nx = px + dx;
        const ny = py + dy;
        if (nx < minX || nx > maxX || ny < minY || ny > maxY) continue;
        const next = ny * width + nx;
        if (!visited[next] && mask[next] >= 0.5) {
          visited[next] = 1;
          queue[tail++] = next;
        }
      }
    }
    if (pixels > 0) components.push({ left, right: right + 1, top, bottom: bottom + 1, pixels });
  }
  return components;
}

export function inwardFeatherMask(mask, width, height, radius = 8) {
  if (mask?.length !== width * height) throw new Error('蒙版长度与尺寸不一致');
  if (![width, height].every(value => Number.isInteger(value) && value > 0)) throw new Error('蒙版尺寸无效');
  if (!Number.isFinite(radius) || radius <= 0) throw new Error('羽化半径无效');
  const distance = new Uint32Array(mask.length);
  const infinite = width + height + 1;
  for (let index = 0; index < mask.length; index += 1) distance[index] = mask[index] >= 0.5 ? infinite : 0;
  for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) {
    const index = y * width + x;
    if (distance[index] === 0) continue;
    distance[index] = Math.min(distance[index], x > 0 ? distance[index - 1] + 1 : 1, y > 0 ? distance[index - width] + 1 : 1);
  }
  for (let y = height - 1; y >= 0; y -= 1) for (let x = width - 1; x >= 0; x -= 1) {
    const index = y * width + x;
    if (distance[index] === 0) continue;
    distance[index] = Math.min(distance[index], x + 1 < width ? distance[index + 1] + 1 : 1, y + 1 < height ? distance[index + width] + 1 : 1);
  }
  const output = new Float32Array(mask.length);
  const divisor = radius + 1;
  for (let index = 0; index < mask.length; index += 1) {
    if (mask[index] >= 0.5) output[index] = Math.min(1, distance[index] / divisor);
  }
  return output;
}

export function planSourceRois(mask, maskWidth, maskHeight, viewRect, sourceWidth, sourceHeight, {
  maxRois = 4, context = 2.5, minimumSide = 256, maximumSide = 2048,
} = {}) {
  if (mask?.length !== maskWidth * maskHeight) throw new Error('蒙版长度与视图尺寸不一致');
  if (![maskWidth, maskHeight, sourceWidth, sourceHeight].every(value => Number.isInteger(value) && value > 0)) throw new Error('图片尺寸无效');
  if (!viewRect || viewRect.width <= 0 || viewRect.height <= 0) throw new Error('图片显示区域无效');
  if (!Number.isFinite(maximumSide) || maximumSide < minimumSide) throw new Error('ROI 最大边长配置无效');
  const components = connectedMaskBounds(mask, maskWidth, maskHeight, viewRect);
  const qualityMaximumSide = Math.min(sourceWidth, sourceHeight, Math.floor(maximumSide));
  const makeSquare = ({ left, right, top, bottom, pixels }, expandContext = true) => {
    const span = Math.max(right - left, bottom - top);
    if (span > qualityMaximumSide) throw new Error('单个损伤区域跨越范围过大，请拆分为多次处理');
    const expandedSpan = expandContext ? span * context : span;
    if (expandedSpan > qualityMaximumSide) throw new Error('损伤区域需要的上下文过大，请拆分为多次处理');
    const side = Math.min(qualityMaximumSide, Math.max(minimumSide, Math.ceil(expandedSpan)));
    const centerX = (left + right) / 2;
    const centerY = (top + bottom) / 2;
    const x = Math.round(Math.max(0, Math.min(sourceWidth - side, centerX - side / 2)));
    const y = Math.round(Math.max(0, Math.min(sourceHeight - side, centerY - side / 2)));
    return { x, y, width: side, height: side, pixels };
  };
  const rois = components.map(component => makeSquare({
    left: (component.left - viewRect.x) / viewRect.width * sourceWidth,
    right: (component.right - viewRect.x) / viewRect.width * sourceWidth,
    top: (component.top - viewRect.y) / viewRect.height * sourceHeight,
    bottom: (component.bottom - viewRect.y) / viewRect.height * sourceHeight,
    pixels: component.pixels,
  }));
  let merged = true;
  while (merged) {
    merged = false;
    outer: for (let first = 0; first < rois.length; first += 1) for (let second = first + 1; second < rois.length; second += 1) {
      const a = rois[first];
      const b = rois[second];
      const overlap = a.x <= b.x + b.width && b.x <= a.x + a.width
        && a.y <= b.y + b.height && b.y <= a.y + a.height;
      if (!overlap) continue;
      const combined = makeSquare({
        left: Math.min(a.x, b.x), right: Math.max(a.x + a.width, b.x + b.width),
        top: Math.min(a.y, b.y), bottom: Math.max(a.y + a.height, b.y + b.height),
        pixels: a.pixels + b.pixels,
      }, false);
      rois.splice(second, 1);
      rois[first] = combined;
      merged = true;
      break outer;
    }
  }
  if (rois.length > maxRois) throw new Error(`蒙版分成 ${rois.length} 个区域，请合并或分批处理（每次最多 ${maxRois} 个）`);
  return rois;
}

export function chwToRgba(chw) {
  const plane = IMAGE_SIZE * IMAGE_SIZE;
  const output = new Uint8ClampedArray(plane * 4);
  for (let pixel = 0; pixel < plane; pixel += 1) {
    for (let channel = 0; channel < 3; channel += 1) {
      const value = Math.max(0, Math.min(1, (chw[channel * plane + pixel] + 1) / 2));
      output[pixel * 4 + channel] = Math.round(value * 255);
    }
    output[pixel * 4 + 3] = 255;
  }
  return output;
}
