import { FACE_SIZE } from './face-geometry.js';

const PLANE = FACE_SIZE * FACE_SIZE;
const SAMPLE_POSITIONS = Object.freeze([
  Object.freeze([0, 0, 0]),
  Object.freeze([0, 31, 197]),
  Object.freeze([0, 255, 255]),
  Object.freeze([0, 400, 17]),
  Object.freeze([1, 0, 511]),
  Object.freeze([1, 123, 321]),
  Object.freeze([1, 256, 256]),
  Object.freeze([1, 511, 0]),
  Object.freeze([2, 11, 19]),
  Object.freeze([2, 200, 400]),
  Object.freeze([2, 377, 111]),
  Object.freeze([2, 511, 511]),
]);

export const CODEFORMER_PROBE_REFERENCE = Object.freeze({
  type: 'float32',
  dims: Object.freeze([1, 3, 512, 512]),
  length: 3 * PLANE,
  finite: 3 * PLANE,
  min: -1.4682669639587402,
  max: 3.882126808166504,
  channels: Object.freeze([
    Object.freeze({ min: -1.4682669639587402, max: 3.882126808166504, mean: 0.015819575637578964, std: 0.22589974105358124 }),
    Object.freeze({ min: -0.844338059425354, max: 3.608408212661743, mean: 0.0709516853094101, std: 0.2199908345937729 }),
    Object.freeze({ min: -0.8050472736358643, max: 3.1018199920654297, mean: 0.1577002853155136, std: 0.17660503089427948 }),
  ]),
  samples: Object.freeze([
    Object.freeze({ c: 0, y: 0, x: 0, value: 0.039109908044338226 }),
    Object.freeze({ c: 0, y: 31, x: 197, value: 0.14323024451732635 }),
    Object.freeze({ c: 0, y: 255, x: 255, value: 0.040629491209983826 }),
    Object.freeze({ c: 0, y: 400, x: 17, value: -0.6206629872322083 }),
    Object.freeze({ c: 1, y: 0, x: 511, value: 0.4930117726325989 }),
    Object.freeze({ c: 1, y: 123, x: 321, value: 0.19619719684123993 }),
    Object.freeze({ c: 1, y: 256, x: 256, value: -0.007028769701719284 }),
    Object.freeze({ c: 1, y: 511, x: 0, value: -0.30235177278518677 }),
    Object.freeze({ c: 2, y: 11, x: 19, value: -0.038024865090847015 }),
    Object.freeze({ c: 2, y: 200, x: 400, value: 0.2276940643787384 }),
    Object.freeze({ c: 2, y: 377, x: 111, value: 0.14663532376289368 }),
    Object.freeze({ c: 2, y: 511, x: 511, value: 0.10639847069978714 }),
  ]),
});

export function makeCodeformerProbeInput() {
  const data = new Float32Array(3 * PLANE);
  for (let channel = 0; channel < 3; channel += 1) {
    for (let y = 0; y < FACE_SIZE; y += 1) {
      for (let x = 0; x < FACE_SIZE; x += 1) {
        const base = ((x * 17 + y * 29 + channel * 53) % 257) / 128 - 1;
        data[channel * PLANE + y * FACE_SIZE + x] = base * (0.7 + channel * 0.1)
          + x / (FACE_SIZE - 1) * 0.1
          - y / (FACE_SIZE - 1) * 0.05;
      }
    }
  }
  return data;
}

export function summarizeCodeformerTensor(tensor) {
  const data = tensor?.data;
  if (!(data instanceof Float32Array)) throw new Error('CodeFormer 输出类型必须为 float32。');
  const channels = [];
  let finite = 0;
  let minimum = Infinity;
  let maximum = -Infinity;
  for (let channel = 0; channel < 3; channel += 1) {
    let channelMin = Infinity;
    let channelMax = -Infinity;
    let sum = 0;
    let sumSquares = 0;
    for (let index = 0; index < PLANE; index += 1) {
      const value = data[channel * PLANE + index];
      if (Number.isFinite(value)) finite += 1;
      minimum = Math.min(minimum, value);
      maximum = Math.max(maximum, value);
      channelMin = Math.min(channelMin, value);
      channelMax = Math.max(channelMax, value);
      sum += value;
      sumSquares += value * value;
    }
    const mean = sum / PLANE;
    channels.push({
      min: channelMin,
      max: channelMax,
      mean,
      std: Math.sqrt(Math.max(0, sumSquares / PLANE - mean * mean)),
    });
  }
  return {
    type: tensor.type,
    dims: [...tensor.dims],
    length: data.length,
    finite,
    min: minimum,
    max: maximum,
    channels,
    samples: SAMPLE_POSITIONS.map(([c, y, x]) => ({ c, y, x, value: data[c * PLANE + y * FACE_SIZE + x] })),
  };
}

export function assertCodeformerTensorSummary(summary) {
  if (summary.type !== 'float32') throw new Error('CodeFormer 输出类型异常。');
  if (summary.dims.length !== 4 || summary.dims.some((value, index) => value !== [1, 3, 512, 512][index])) {
    throw new Error('CodeFormer 输出形状异常。');
  }
  if (summary.length !== 3 * PLANE) throw new Error('CodeFormer 输出元素数量异常。');
  if (summary.finite !== summary.length || !Number.isFinite(summary.min) || !Number.isFinite(summary.max)) {
    throw new Error('CodeFormer 输出包含无效数值。');
  }
  if (summary.min < -8 || summary.max > 8) throw new Error('CodeFormer 输出数值范围异常。');
  if (summary.channels.length !== 3 || summary.channels.some(channel => !Number.isFinite(channel.std) || channel.std < 0.02 || channel.max - channel.min < 0.2)) {
    throw new Error('CodeFormer 输出退化。');
  }
  return summary;
}

function close(actual, expected, tolerance) {
  return Number.isFinite(actual) && Math.abs(actual - expected) <= tolerance;
}

export function assertCodeformerProbe(summary) {
  assertCodeformerTensorSummary(summary);
  const reference = CODEFORMER_PROBE_REFERENCE;
  for (let channel = 0; channel < 3; channel += 1) {
    const actual = summary.channels[channel];
    const expected = reference.channels[channel];
    if (!close(actual.mean, expected.mean, 0.03)
      || !close(actual.std, expected.std, 0.03)
      || !close(actual.min, expected.min, 0.35)
      || !close(actual.max, expected.max, 0.35)) {
      throw new Error(`CodeFormer 数值探针通道 ${channel} 异常。`);
    }
  }
  if (summary.samples.length !== reference.samples.length
    || summary.samples.some((sample, index) => sample.c !== reference.samples[index].c
      || sample.y !== reference.samples[index].y
      || sample.x !== reference.samples[index].x
      || !close(sample.value, reference.samples[index].value, 0.2))) {
    throw new Error('CodeFormer 数值探针空间签名异常。');
  }
  return summary;
}
