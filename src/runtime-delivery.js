export const runtimeConfig = Object.freeze({
  bytes: 23914392,
  sha256: '0663b902fb3937883a34375926bdfe3e1c86cd4c99cbc04c06a7cdf46c78bdde',
  encodedTransfer: true,
  label: 'WASM 运行组件',
});

export function selectRuntimeUrl(mode, localUrl) {
  return mode === 'origin' || mode === 'hybrid'
    ? 'https://models.i41.cn/runtime/ort-1.21.0-0663b902fb39.wasm'
    : localUrl;
}

export async function loadSessionAssets({ loadModel, loadRuntime }) {
  const controller = new AbortController();
  const run = async (load, label) => {
    try { return await load(controller.signal); }
    catch (error) { throw new Error(`${label}：${error.message}`, { cause: error }); }
  };
  try {
    const [model, runtime] = await Promise.all([
      run(loadModel, '模型'), run(loadRuntime, runtimeConfig.label),
    ]);
    return { model, runtime: runtime.bytes };
  } catch (error) {
    controller.abort(error);
    throw error;
  }
}
