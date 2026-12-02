async function runStage(role, items, { acquire, release, operate, signal }) {
  signal?.throwIfAborted();
  const session = await acquire(role);
  try {
    const output = [];
    for (let index = 0; index < items.length; index += 1) {
      signal?.throwIfAborted();
      output.push(await operate(session, items[index], index));
      signal?.throwIfAborted();
    }
    return output;
  } finally {
    await release(session);
  }
}

export async function runSerialInpaint(items, {
  acquire, release, encode, denoise, decode, signal,
} = {}) {
  if (!Array.isArray(items) || items.length === 0) throw new Error('至少需要一个局部区域');
  if (![acquire, release, encode, denoise, decode].every(value => typeof value === 'function'))
    throw new Error('串行推理阶段配置不完整');
  const encoded = await runStage('encoder', items, { acquire, release, operate: encode, signal });
  const denoised = await runStage('unet', encoded, { acquire, release, operate: denoise, signal });
  return runStage('decoder', denoised, { acquire, release, operate: decode, signal });
}
