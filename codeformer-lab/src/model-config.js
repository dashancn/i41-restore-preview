export const codeformerAssets = Object.freeze({
  detector: Object.freeze({
    file: 'face_detection_yunet_2023mar.onnx',
    bytes: 232589,
    sha256: '8f2383e4dd3cfbb4553ea8718107fc0423210dc964f9f4280604804ed2552fa4',
    url: 'https://huggingface.co/openpixels-app/browser-models/resolve/ec1d34d7c217d83d825ccaa653a17d6c0dd8339b/face_detection_yunet_2023mar.onnx',
    license: 'MIT',
  }),
  restorer: Object.freeze({
    file: 'codeformer-w16.onnx',
    bytes: 188663351,
    sha256: 'babc4ca2c193af4507497eb512cca5a5365285203b0c197def8b8eb7a42293ef',
    url: 'https://huggingface.co/levxme/deblur-models/resolve/dadc8b85e79a4a4cbc4ca589390fece5f7787ac7/codeformer-w16.onnx',
    license: 'S-Lab License 1.0 — non-commercial only',
    fidelity: 0.7,
  }),
});

export const totalModelBytes = Object.values(codeformerAssets)
  .reduce((total, asset) => total + asset.bytes, 0);
