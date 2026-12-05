export function createRetryableLoader(load) {
  let promise = null;
  return async function loadOnce(signal) {
    if (!promise) promise = Promise.resolve().then(load).catch(error => {
      promise = null;
      throw error;
    });
    const value = await promise;
    signal?.throwIfAborted();
    return value;
  };
}
