const TRAIN_STEPS = 1000;
const BETA_START = 0.00085;
const BETA_END = 0.012;

export function makeDDIM(numSteps, strength = 0.99) {
  if (!Number.isInteger(numSteps) || numSteps < 1 || numSteps > TRAIN_STEPS) throw new Error('采样步数无效');
  const betas = new Float64Array(TRAIN_STEPS);
  const start = Math.sqrt(BETA_START);
  const end = Math.sqrt(BETA_END);
  for (let index = 0; index < TRAIN_STEPS; index += 1) {
    const value = start + (end - start) * (index / (TRAIN_STEPS - 1));
    betas[index] = value * value;
  }
  const alphasCumprod = new Float64Array(TRAIN_STEPS);
  let product = 1;
  for (let index = 0; index < TRAIN_STEPS; index += 1) {
    product *= 1 - betas[index];
    alphasCumprod[index] = product;
  }
  const ratio = Math.floor(TRAIN_STEPS / numSteps);
  const timesteps = Array.from({ length: numSteps }, (_, index) => Math.round(index * ratio)).reverse();
  const initTimestep = Math.min(Math.floor(numSteps * strength), numSteps);
  return { alphasCumprod, timesteps: timesteps.slice(Math.max(numSteps - initTimestep, 0)) };
}

export function ddimStep(epsilon, sample, timestep, previousTimestep, ddim) {
  if (epsilon.length !== sample.length) throw new Error('DDIM 张量长度不一致');
  const alpha = ddim.alphasCumprod[timestep];
  const previousAlpha = previousTimestep >= 0 ? ddim.alphasCumprod[previousTimestep] : 1;
  const sqrtAlpha = Math.sqrt(alpha);
  const sqrtBeta = Math.sqrt(1 - alpha);
  const sqrtPreviousAlpha = Math.sqrt(previousAlpha);
  const sqrtPreviousBeta = Math.sqrt(1 - previousAlpha);
  const output = new Float32Array(sample.length);
  for (let index = 0; index < sample.length; index += 1) {
    const predicted = (sample[index] - sqrtBeta * epsilon[index]) / sqrtAlpha;
    output[index] = sqrtPreviousAlpha * predicted + sqrtPreviousBeta * epsilon[index];
  }
  return output;
}
