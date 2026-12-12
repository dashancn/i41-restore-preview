export const DETECT_INPUT = 640;
export const FACE_SIZE = 512;
export const FACE_TEMPLATE = Object.freeze([
  Object.freeze([192.98138, 239.94708]),
  Object.freeze([318.90277, 240.1936]),
  Object.freeze([256.63416, 314.01935]),
  Object.freeze([201.26117, 371.41043]),
  Object.freeze([313.08905, 371.15118]),
]);

export function canonicalLandmarks(landmarks) {
  const ordered = landmarks.map(point => [...point]);
  if (ordered[0][0] > ordered[1][0]) [ordered[0], ordered[1]] = [ordered[1], ordered[0]];
  if (ordered[3][0] > ordered[4][0]) [ordered[3], ordered[4]] = [ordered[4], ordered[3]];
  return ordered;
}

export function fitSimilarity(source, target) {
  if (source.length !== target.length || source.length < 2) throw new Error('相似变换需要至少两个数量一致的控制点。');
  if ([...source, ...target].some(point => point.length !== 2 || point.some(value => !Number.isFinite(value)))) {
    throw new Error('相似变换控制点必须是有限数值。');
  }
  const n = source.length;
  const mean = points => points.reduce((sum, [x, y]) => [sum[0] + x, sum[1] + y], [0, 0]).map(value => value / n);
  const [sx, sy] = mean(source);
  const [ux, uy] = mean(target);
  let numeratorA = 0;
  let numeratorB = 0;
  let denominator = 0;
  for (let i = 0; i < n; i += 1) {
    const x = source[i][0] - sx;
    const y = source[i][1] - sy;
    const u = target[i][0] - ux;
    const v = target[i][1] - uy;
    numeratorA += x * u + y * v;
    numeratorB += x * v - y * u;
    denominator += x * x + y * y;
  }
  if (!Number.isFinite(denominator) || denominator < 1e-6) throw new Error('相似变换控制点退化。');
  const a = numeratorA / denominator;
  const b = numeratorB / denominator;
  return { a, b, tx: ux - a * sx + b * sy, ty: uy - b * sx - a * sy };
}

export function applySimilarity(transform, x, y) {
  return [
    transform.a * x - transform.b * y + transform.tx,
    transform.b * x + transform.a * y + transform.ty,
  ];
}

export function invertSimilarity(transform, u, v) {
  if (![transform.a, transform.b, transform.tx, transform.ty, u, v].every(Number.isFinite)) {
    throw new Error('相似变换包含无效数值。');
  }
  const du = u - transform.tx;
  const dv = v - transform.ty;
  const scaleSquared = transform.a ** 2 + transform.b ** 2;
  if (!Number.isFinite(scaleSquared) || scaleSquared < 1e-12) throw new Error('相似变换不可逆。');
  return [
    (transform.a * du + transform.b * dv) / scaleSquared,
    (transform.a * dv - transform.b * du) / scaleSquared,
  ];
}

function intersectionOverUnion(a, b) {
  const x1 = Math.max(a[0], b[0]);
  const y1 = Math.max(a[1], b[1]);
  const x2 = Math.min(a[0] + a[2], b[0] + b[2]);
  const y2 = Math.min(a[1] + a[3], b[1] + b[3]);
  const overlap = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
  const union = a[2] * a[3] + b[2] * b[3] - overlap;
  return union > 0 ? overlap / union : 0;
}

export function assertYuNetHeads(outputs) {
  const heads = [];
  for (const stride of [8, 16, 32]) {
    const count = (DETECT_INPUT / stride) ** 2;
    const specs = [['cls', 1], ['obj', 1], ['bbox', 4], ['kps', 10]];
    const head = { stride };
    for (const [kind, width] of specs) {
      const name = `${kind}_${stride}`;
      const tensor = outputs?.[name];
      if (!tensor || tensor.type !== 'float32') throw new Error(`YuNet 输出 ${name} 缺失或类型异常。`);
      const expectedDims = [1, count, width];
      if (!Array.isArray(tensor.dims) || tensor.dims.length !== 3
        || tensor.dims.some((value, index) => value !== expectedDims[index])) {
        throw new Error(`YuNet 输出 ${name} 形状异常。`);
      }
      if (!(tensor.data instanceof Float32Array) || tensor.data.length !== count * width) {
        throw new Error(`YuNet 输出 ${name} 元素数量异常。`);
      }
      for (const value of tensor.data) {
        if (!Number.isFinite(value)) throw new Error(`YuNet 输出 ${name} 包含无效数值。`);
      }
      head[kind] = tensor.data;
    }
    heads.push(head);
  }
  return heads;
}

export function decodeYuNet(heads, scale, { scoreThreshold = 0.6, nmsThreshold = 0.3 } = {}) {
  if (!Number.isFinite(scale) || scale <= 0) return [];
  const faces = [];
  for (const { stride, cls, obj, bbox, kps } of heads) {
    const columns = DETECT_INPUT / stride;
    const count = columns * columns;
    if (cls.length < count || obj.length < count || bbox.length < count * 4 || kps.length < count * 10) continue;
    for (let row = 0; row < columns; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const index = row * columns + column;
        const clsValue = cls[index];
        const objValue = obj[index];
        if (!Number.isFinite(clsValue) || !Number.isFinite(objValue)) continue;
        const score = Math.sqrt(Math.min(1, Math.max(0, clsValue)) * Math.min(1, Math.max(0, objValue)));
        if (score < scoreThreshold) continue;
        const boxValues = bbox.subarray(index * 4, index * 4 + 4);
        const landmarkValues = kps.subarray(index * 10, index * 10 + 10);
        if ([...boxValues, ...landmarkValues].some(value => !Number.isFinite(value))) continue;
        const centerX = (column + boxValues[0]) * stride;
        const centerY = (row + boxValues[1]) * stride;
        const width = Math.exp(boxValues[2]) * stride;
        const height = Math.exp(boxValues[3]) * stride;
        if (![centerX, centerY, width, height].every(Number.isFinite) || width <= 0 || height <= 0) continue;
        const landmarks = Array.from({ length: 5 }, (_, point) => [
          (column + kps[index * 10 + point * 2]) * stride / scale,
          (row + kps[index * 10 + point * 2 + 1]) * stride / scale,
        ]);
        faces.push({
          score,
          bbox: [(centerX - width / 2) / scale, (centerY - height / 2) / scale, width / scale, height / scale],
          landmarks,
        });
      }
    }
  }
  faces.sort((left, right) => right.score - left.score);
  const kept = [];
  for (const face of faces) {
    if (kept.every(candidate => intersectionOverUnion(candidate.bbox, face.bbox) < nmsThreshold)) kept.push(face);
  }
  return kept;
}

export const PASTE_CENTRE = Object.freeze([256, 300]);
export const PASTE_SEMI = Object.freeze([150, 200]);

function pasteMask(face) {
  const transform = alignmentFor(face.landmarks);
  const scaleSquared = transform.a ** 2 + transform.b ** 2;
  if (!Number.isFinite(scaleSquared) || scaleSquared < 1e-12) throw new Error('人脸融合变换退化。');
  const centre = invertSimilarity(transform, PASTE_CENTRE[0], PASTE_CENTRE[1]);
  const axisU = [transform.a * PASTE_SEMI[0] / scaleSquared, -transform.b * PASTE_SEMI[0] / scaleSquared];
  const axisV = [transform.b * PASTE_SEMI[1] / scaleSquared, transform.a * PASTE_SEMI[1] / scaleSquared];
  const extentX = Math.hypot(axisU[0], axisV[0]);
  const extentY = Math.hypot(axisU[1], axisV[1]);
  return {
    transform,
    bounds: [centre[0] - extentX, centre[1] - extentY, centre[0] + extentX, centre[1] + extentY],
  };
}

function maskContains(mask, x, y) {
  const [u, v] = applySimilarity(mask.transform, x, y);
  return Math.hypot((u - PASTE_CENTRE[0]) / PASTE_SEMI[0], (v - PASTE_CENTRE[1]) / PASTE_SEMI[1]) < 1;
}

function pasteMasksOverlap(left, right) {
  const x0 = Math.ceil(Math.max(left.bounds[0], right.bounds[0]) - 0.5);
  const y0 = Math.ceil(Math.max(left.bounds[1], right.bounds[1]) - 0.5);
  const x1 = Math.floor(Math.min(left.bounds[2], right.bounds[2]) - 0.5);
  const y1 = Math.floor(Math.min(left.bounds[3], right.bounds[3]) - 0.5);
  if (x0 > x1 || y0 > y1) return false;
  for (let y = y0; y <= y1; y += 1) {
    for (let x = x0; x <= x1; x += 1) {
      if (maskContains(left, x + 0.5, y + 0.5) && maskContains(right, x + 0.5, y + 0.5)) return true;
    }
  }
  return false;
}

export function selectNonOverlappingFaces(faces, limit = 8) {
  const kept = [];
  for (const face of [...faces].sort((left, right) => right.score - left.score)) {
    if (kept.length >= limit) break;
    let mask = null;
    try {
      if (Array.isArray(face.landmarks) && face.landmarks.length === 5) mask = pasteMask(face);
    } catch {
      continue;
    }
    const overlaps = kept.some(candidate => {
      if (mask && candidate.mask) return pasteMasksOverlap(mask, candidate.mask);
      const [x, y, width, height] = face.bbox;
      const [otherX, otherY, otherWidth, otherHeight] = candidate.face.bbox;
      return Math.min(x + width, otherX + otherWidth) > Math.max(x, otherX)
        && Math.min(y + height, otherY + otherHeight) > Math.max(y, otherY);
    });
    if (!overlaps) kept.push({ face, mask });
  }
  return kept.map(candidate => candidate.face);
}

function distance(left, right) {
  return Math.hypot(left[0] - right[0], left[1] - right[1]);
}

export function shouldRestoreFace(face, {
  minimumScore = 0.6,
  minimumSide = 48,
  sourceWidth = null,
  sourceHeight = null,
} = {}) {
  if (!face || !Number.isFinite(face.score) || face.score < minimumScore) return false;
  if (!Array.isArray(face.bbox) || face.bbox.length !== 4 || face.bbox.some(value => !Number.isFinite(value))) return false;
  const [x, y, width, height] = face.bbox;
  if (width < minimumSide || height < minimumSide || width <= 0 || height <= 0) return false;
  if (sourceWidth !== null && sourceHeight !== null) {
    if (![sourceWidth, sourceHeight].every(value => Number.isFinite(value) && value > 0)) return false;
    if (x < 0 || y < 0 || x + width > sourceWidth || y + height > sourceHeight) return false;
  }
  if (!Array.isArray(face.landmarks) || face.landmarks.length !== 5
    || face.landmarks.some(point => !Array.isArray(point) || point.length !== 2 || point.some(value => !Number.isFinite(value)))) return false;
  const landmarks = canonicalLandmarks(face.landmarks);
  const marginX = width * 0.2;
  const marginY = height * 0.2;
  if (landmarks.some(([px, py]) => px < x - marginX || px > x + width + marginX
    || py < y - marginY || py > y + height + marginY)) return false;
  if (sourceWidth !== null && sourceHeight !== null
    && landmarks.some(([px, py]) => px < 0 || py < 0 || px >= sourceWidth || py >= sourceHeight)) return false;
  const eyeDistance = distance(landmarks[0], landmarks[1]);
  const mouthDistance = distance(landmarks[3], landmarks[4]);
  if (eyeDistance < Math.max(4, width * 0.15) || mouthDistance < eyeDistance * 0.35) return false;
  if (Math.abs(landmarks[0][1] - landmarks[1][1]) > eyeDistance * 0.4) return false;
  const eyeY = (landmarks[0][1] + landmarks[1][1]) / 2;
  const mouthY = (landmarks[3][1] + landmarks[4][1]) / 2;
  const nose = landmarks[2];
  if (nose[1] < eyeY - eyeDistance * 0.1 || mouthY < nose[1] + eyeDistance * 0.1) return false;
  if (nose[0] < landmarks[0][0] - eyeDistance * 0.3 || nose[0] > landmarks[1][0] + eyeDistance * 0.3) return false;
  try {
    const transform = alignmentFor(landmarks);
    return [transform.a, transform.b, transform.tx, transform.ty].every(Number.isFinite)
      && transform.a ** 2 + transform.b ** 2 > 1e-8;
  } catch {
    return false;
  }
}

export function alignmentFor(landmarks) {
  return fitSimilarity(canonicalLandmarks(landmarks), FACE_TEMPLATE);
}
