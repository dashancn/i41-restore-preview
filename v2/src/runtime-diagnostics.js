const PROBE_SIZE = 64;
const PROBE_PLANE = PROBE_SIZE * PROBE_SIZE;
const PROBE_IDS = 10;
const PROBE_POINTS = [0, 63, 1097, 2015, 3060, 4095];

export const UNET_PROBE_REFERENCE = Object.freeze({
  dims: [2, 4, 64, 64],
  length: 32768,
  finite: 32768,
  channels: [
    { min: -0.5365026593, max: 0.0067232028, mean: -0.2711693944, std: 0.0528562981 },
    { min: -0.2916148901, max: 0.0155699309, mean: -0.1781887107, std: 0.0444860192 },
    { min: -0.2124886811, max: -0.0383588225, mean: -0.1367408479, std: 0.0305679565 },
    { min: -0.2709733844, max: -0.0808723643, mean: -0.1633957923, std: 0.0294586341 },
    { min: -0.2986128330, max: 0.3945322037, mean: 0.1191930678, std: 0.0700090332 },
    { min: 0.0203747805, max: 0.2381355762, mean: 0.1496798575, std: 0.0352970656 },
    { min: 0.0628871471, max: 0.7225527167, mean: 0.2470674287, std: 0.0717338828 },
    { min: -0.0362837352, max: 0.2924237549, mean: 0.1674439049, std: 0.0580276537 },
  ],
  signature: [
    -0.3960103989, 0.0067232028, -0.3166888654, -0.2588749528, -0.2500441670, -0.1353307962,
    -0.0114267413, -0.0384131446, -0.2241023183, -0.1952607036, -0.1573956013, 0.0155699309,
    -0.1581498832, -0.2110512257, -0.1659213305, -0.1313041449, -0.1007916108, -0.0988873541,
    -0.2545495331, -0.1513221711, -0.1990182996, -0.1745767295, -0.1395037174, -0.1140312776,
    -0.2173502594, 0.3400527537, 0.0747392476, 0.1548957229, 0.1456297785, 0.2800795734,
    0.1552669704, 0.1810827851, 0.1066415533, 0.1429487020, 0.1957910061, 0.2381355762,
    0.1153759360, 0.1223870367, 0.2150483429, 0.2573051453, 0.3066493273, 0.7051513791,
    0.0014989628, 0.1475468278, 0.1382983774, 0.1800768375, 0.2105344236, 0.2202979773,
  ],
});

export function summarizeTensor(data) {
  if (!data || !Number.isInteger(data.length) || data.length === 0) throw new Error('张量为空');
  let finite = 0;
  let min = Infinity;
  let max = -Infinity;
  let sum = 0;
  let sumSquares = 0;
  for (const value of data) {
    if (!Number.isFinite(value)) continue;
    finite += 1;
    min = Math.min(min, value);
    max = Math.max(max, value);
    sum += value;
    sumSquares += value * value;
  }
  const mean = finite ? sum / finite : Number.NaN;
  return {
    length: data.length,
    finite,
    min: finite ? min : Number.NaN,
    max: finite ? max : Number.NaN,
    mean,
    std: finite ? Math.sqrt(Math.max(0, sumSquares / finite - mean * mean)) : Number.NaN,
  };
}

export function makeUnetProbeInputs() {
  const latent = new Float32Array(2 * 9 * PROBE_PLANE);
  for (let batch = 0; batch < 2; batch += 1) for (let channel = 0; channel < 9; channel += 1)
    for (let y = 0; y < PROBE_SIZE; y += 1) for (let x = 0; x < PROBE_SIZE; x += 1) {
      const pixel = y * PROBE_SIZE + x;
      const offset = batch * 9 * PROBE_PLANE + channel * PROBE_PLANE + pixel;
      if (channel < 4)
        latent[offset] = (batch ? 0.17 : -0.11) + (channel + 1) * 0.013 + (x - 31.5) * 0.0007 + (y - 31.5) * 0.0003;
      else if (channel === 4)
        latent[offset] = Number(batch ? (x >= 8 && x < 24 && y >= 36 && y < 56) : (x >= 28 && x < 52 && y >= 10 && y < 30));
      else
        latent[offset] = (batch ? 0.09 : -0.07) + (channel - 4) * 0.011 + Math.sin((pixel + 1) * (channel + 1) * 0.001) * 0.005;
    }
  const inputIds = new BigInt64Array(2 * PROBE_IDS);
  for (let index = 0; index < PROBE_IDS; index += 1) {
    inputIds[index] = BigInt(PROBE_IDS + index);
    inputIds[PROBE_IDS + index] = BigInt(index);
  }
  return { latent, timesteps: new BigInt64Array([900n, 500n]), inputIds };
}

export function summarizeUnetProbe(data, dims) {
  const overall = summarizeTensor(data);
  const channels = [];
  for (let index = 0; index < 8; index += 1)
    channels.push(summarizeTensor(data.subarray(index * PROBE_PLANE, (index + 1) * PROBE_PLANE)));
  const signature = [];
  for (let index = 0; index < 8; index += 1)
    for (const point of PROBE_POINTS) signature.push(data[index * PROBE_PLANE + point]);
  return { ...overall, dims: [...dims], channels, signature };
}

function close(actual, expected, tolerance) {
  return Number.isFinite(actual) && Math.abs(actual - expected) <= tolerance;
}

export function assertUnetProbe(stats) {
  const reference = UNET_PROBE_REFERENCE;
  if (!stats || stats.length !== reference.length || stats.dims?.length !== 4
    || stats.dims.some((value, index) => value !== reference.dims[index]))
    throw new Error('生成模型数值自检失败：输出形状异常');
  if (stats.finite !== stats.length) throw new Error('生成模型产生非有限数值，已阻止无效结果');
  if (!Array.isArray(stats.channels) || stats.channels.length !== reference.channels.length)
    throw new Error('生成模型数值自检失败：通道统计异常');
  for (let index = 0; index < reference.channels.length; index += 1) {
    const actual = stats.channels[index];
    const expected = reference.channels[index];
    if ((actual.finite !== undefined && actual.finite !== PROBE_PLANE)
      || !close(actual.min, expected.min, 0.08) || !close(actual.max, expected.max, 0.08)
      || !close(actual.mean, expected.mean, 0.025) || !close(actual.std, expected.std, 0.02))
      throw new Error(`生成模型数值自检失败：通道统计异常（通道 ${index + 1}）`);
  }
  if (!Array.isArray(stats.signature) || stats.signature.length !== reference.signature.length)
    throw new Error('生成模型数值自检失败：空间签名异常');
  for (let index = 0; index < reference.signature.length; index += 1)
    if (!close(stats.signature[index], reference.signature[index], 0.06))
      throw new Error(`生成模型数值自检失败：空间签名异常（采样 ${index + 1}）`);
  return stats;
}
