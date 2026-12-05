import * as ort from 'onnxruntime-web-v2/webgpu';
import { loadModelBytes, openModelCache } from '../../src/model-delivery.js';
import { makeDDIM, ddimStep } from './ddim.js';
import {
  IMAGE_SIZE, LATENT_SIZE, canvasToChw, chwToRgba, makeMaskedChw, maskToLatent, randn,
} from './v2-engine.js';
import { inpaintModelConfigs } from './v2-models.js';
import { assertUnetProbe, makeUnetProbeInputs, summarizeUnetProbe } from './runtime-diagnostics.js';
import { runSerialInpaint } from './workflow.js';

const SCALE = 0.13025;
const NOISE_OFFSET = 0.0357;
const IDS = 10;

export class InpaintPipeline {
  constructor() {
    this.ready = false;
  }

  configFor(role) {
    const config = inpaintModelConfigs.find(candidate => candidate.role === role);
    if (!config) throw new Error(`缺少 ${role} 模型配置`);
    return config;
  }

  async load({ signal, onProgress } = {}) {
    if (!navigator.gpu) throw new Error('完整重制仅支持 WebGPU，当前浏览器未提供可用接口');
    for (const config of inpaintModelConfigs) {
      signal?.throwIfAborted();
      let result = await loadModelBytes(config.url, config, {
        cache: await openModelCache(config), signal, requireCache: true,
        onPhase: phase => onProgress?.({ config, phase }),
        onProgress: bytes => onProgress?.({ config, phase: 'download', bytes }),
      });
      signal?.throwIfAborted();
      onProgress?.({ config, phase: result.source === 'cache' ? 'cached' : 'ready', bytes: config.bytes });
      result = null;
      await new Promise(resolve => setTimeout(resolve, 0));
      signal?.throwIfAborted();
    }
    signal?.throwIfAborted();
    this.ready = true;
  }

  async acquire(role, signal, onProgress) {
    if (!this.ready) throw new Error('完整重制模型尚未就绪');
    const config = this.configFor(role);
    onProgress?.({ stage: 'prepare', role, config });
    let result = await loadModelBytes(config.url, config, {
      cache: await openModelCache(config), signal, requireCache: true,
      onPhase: phase => onProgress?.({ stage: 'prepare', role, config, phase }),
      onProgress: bytes => onProgress?.({ stage: 'prepare', role, config, phase: 'read', bytes }),
    });
    signal?.throwIfAborted();
    onProgress?.({ stage: 'initialize', role, config });
    await new Promise(resolve => setTimeout(resolve, 0));
    signal?.throwIfAborted();
    const session = await ort.InferenceSession.create(result.bytes, {
      executionProviders: ['webgpu'],
      graphOptimizationLevel: 'all',
      preferredOutputLocation: 'cpu',
    });
    result = null;
    try {
      signal?.throwIfAborted();
      if (role === 'unet') {
        await this.verifyUnetSession(session, signal, onProgress);
      }
      onProgress?.({ stage: 'initialized', role, config });
      return { role, session };
    } catch (error) {
      await session.release();
      throw error;
    }
  }

  async verifyUnetSession(session, signal, onProgress) {
    signal?.throwIfAborted();
    onProgress?.({ stage: 'validate', role: 'unet' });
    const inputs = makeUnetProbeInputs();
    const probe = await session.run({
      latent: new ort.Tensor('float32', inputs.latent, [2, 9, LATENT_SIZE, LATENT_SIZE]),
      timesteps: new ort.Tensor('int64', inputs.timesteps, [2]),
      input_ids: new ort.Tensor('int64', inputs.inputIds, [2, IDS]),
    });
    signal?.throwIfAborted();
    assertUnetProbe(summarizeUnetProbe(probe.noise.data, probe.noise.dims));
  }

  async releaseSession(wrapper) {
    try { await ort.env.webgpu?.device?.queue?.onSubmittedWorkDone?.(); } catch { /* best effort */ }
    await wrapper.session.release();
    await new Promise(resolve => setTimeout(resolve, 0));
  }

  async encode(wrapper, item, index, totalItems, signal, onProgress) {
    signal?.throwIfAborted();
    onProgress?.({ stage: 'encode', item: index + 1, totalItems });
    const image = canvasToChw(item.imageCanvas);
    const output = await wrapper.session.run({ image: new ort.Tensor('float32', makeMaskedChw(image, item.mask), [1, 3, IMAGE_SIZE, IMAGE_SIZE]) });
    signal?.throwIfAborted();
    const moments = output.moments.data;
    const maskedLatent = new Float32Array(4 * LATENT_SIZE * LATENT_SIZE);
    for (let value = 0; value < maskedLatent.length; value += 1) maskedLatent[value] = moments[value] * SCALE;
    return { ...item, maskedLatent, latentMask: maskToLatent(item.mask) };
  }

  async predict(session, latent, mask, maskedLatent, timestep, guidance) {
    const plane = LATENT_SIZE * LATENT_SIZE;
    const input = new Float32Array(9 * plane);
    input.set(latent, 0);
    input.set(mask, 4 * plane);
    input.set(maskedLatent, 5 * plane);
    const batch = new Float32Array(2 * input.length);
    batch.set(input, 0);
    batch.set(input, input.length);
    const ids = new BigInt64Array(2 * IDS);
    for (let index = 0; index < IDS; index += 1) {
      ids[index] = BigInt(IDS + index);
      ids[IDS + index] = BigInt(index);
    }
    const output = await session.run({
      latent: new ort.Tensor('float32', batch, [2, 9, LATENT_SIZE, LATENT_SIZE]),
      timesteps: new ort.Tensor('int64', new BigInt64Array([BigInt(timestep), BigInt(timestep)]), [2]),
      input_ids: new ort.Tensor('int64', ids, [2, IDS]),
    });
    const noise = output.noise.data;
    const prediction = new Float32Array(4 * plane);
    for (let index = 0; index < prediction.length; index += 1)
      prediction[index] = noise[index] + guidance * (noise[prediction.length + index] - noise[index]);
    return prediction;
  }

  async denoise(wrapper, item, itemIndex, { steps, guidance, seed, signal, onProgress, total }) {
    const plane = LATENT_SIZE * LATENT_SIZE;
    let latent = randn(4 * plane, seed + itemIndex);
    const offsets = randn(4, (seed + itemIndex) ^ 0x9e3779b9);
    for (let channel = 0; channel < 4; channel += 1)
      for (let pixel = 0; pixel < plane; pixel += 1)
        latent[channel * plane + pixel] += NOISE_OFFSET * offsets[channel];
    const ddim = makeDDIM(steps);
    for (let index = 0; index < ddim.timesteps.length; index += 1) {
      signal?.throwIfAborted();
      const timestep = ddim.timesteps[index];
      const previous = index + 1 < ddim.timesteps.length ? ddim.timesteps[index + 1] : -1;
      onProgress?.({ stage: 'denoise', item: itemIndex + 1, totalItems: total, step: index + 1, total: ddim.timesteps.length });
      const prediction = await this.predict(wrapper.session, latent, item.latentMask, item.maskedLatent, timestep, guidance);
      signal?.throwIfAborted();
      latent = ddimStep(prediction, latent, timestep, previous, ddim);
      await new Promise(resolve => setTimeout(resolve, 0));
    }
    return { ...item, latent, maskedLatent: undefined, latentMask: undefined };
  }

  async decode(wrapper, item, index, totalItems, signal, onProgress) {
    signal?.throwIfAborted();
    onProgress?.({ stage: 'decode', item: index + 1, totalItems });
    const values = new Float32Array(item.latent.length);
    for (let value = 0; value < item.latent.length; value += 1) values[value] = item.latent[value] / SCALE;
    const output = await wrapper.session.run({ latent: new ort.Tensor('float32', values, [1, 4, LATENT_SIZE, LATENT_SIZE]) });
    signal?.throwIfAborted();
    return { ...item, latent: undefined, generated: chwToRgba(output.image.data) };
  }

  async runBatch(items, { steps = 20, guidance = 2, seed = 41, signal, onProgress } = {}) {
    if (!this.ready) throw new Error('完整重制模型尚未就绪');
    if (!Number.isInteger(steps) || steps < 4 || steps > 30) throw new Error('采样步数无效');
    if (!Number.isFinite(guidance) || guidance < 1 || guidance > 6) throw new Error('引导强度无效');
    if (!Number.isInteger(seed) || seed < 0 || seed > 0x7fffffff) throw new Error('随机种子无效');
    return runSerialInpaint(items, {
      signal,
      acquire: role => this.acquire(role, signal, onProgress),
      release: wrapper => this.releaseSession(wrapper),
      encode: (wrapper, item, index) => this.encode(wrapper, item, index, items.length, signal, onProgress),
      denoise: (wrapper, item, index) => this.denoise(wrapper, item, index, { steps, guidance, seed, signal, onProgress, total: items.length }),
      decode: (wrapper, item, index) => this.decode(wrapper, item, index, items.length, signal, onProgress),
    });
  }

  async run(imageCanvas, mask, options = {}) {
    const [result] = await this.runBatch([{ imageCanvas, mask }], options);
    return result.generated;
  }

  async release() {
    this.ready = false;
  }
}
