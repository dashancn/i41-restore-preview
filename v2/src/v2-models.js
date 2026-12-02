const base = 'https://models.i41.cn/moebius-onnx/v1';

export const inpaintModelConfigs = Object.freeze([
  Object.freeze({ label: '生成模型', file: 'moebius-places2-unet-512-fp32-v1-e3f90f52f723.onnx', role: 'unet', url: `${base}/moebius-places2-unet-512-fp32-v1-e3f90f52f723.onnx`, bytes: 906698976, sha256: 'e3f90f52f72378339b990459fadb29a68d3c7b5c6851545ba42774f489160b08', encodedTransfer: true }),
  Object.freeze({ label: '图像编码器', file: 'moebius-vae-encoder-512-fp32-v1-b8b81d41e757.onnx', role: 'encoder', url: `${base}/moebius-vae-encoder-512-fp32-v1-b8b81d41e757.onnx`, bytes: 136757093, sha256: 'b8b81d41e757222a0707665ba9d826703987855e5bed056036b90b988968042f', encodedTransfer: true }),
  Object.freeze({ label: '图像解码器', file: 'moebius-vae-decoder-512-fp32-v1-d90ef0b7f6c8.onnx', role: 'decoder', url: `${base}/moebius-vae-decoder-512-fp32-v1-d90ef0b7f6c8.onnx`, bytes: 198078671, sha256: 'd90ef0b7f6c8c8b7234459c8b449d70be0033bf1576c842e8b9991baf3934280', encodedTransfer: true }),
]);

export const inpaintModelBytes = inpaintModelConfigs.reduce((sum, config) => sum + config.bytes, 0);
