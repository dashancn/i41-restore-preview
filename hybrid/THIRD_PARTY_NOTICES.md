# Third-Party Notices

## RestoreFormer++

- Upstream: https://github.com/wzhouxiff/RestoreFormerPlusPlus
- Upstream code license: Apache License 2.0
- Browser model conversion tested: https://huggingface.co/Saimon8420/restoreformer-pp-web
- The third-party model card labels the pinned INT8 ONNX export Apache-2.0. No ONNX is committed to the source branch. A same-origin build includes a separately staged copy; the `origin` build excludes it and requests the versioned model from `models.i41.cn`.
- Upstream documents FFHQ training data; see https://github.com/NVlabs/ffhq-dataset/blob/master/LICENSE.txt. Code licenses and the model card do not resolve the scope of production weight redistribution. Review this separately before a public release.

## ONNX Runtime Web

- Upstream: https://github.com/microsoft/onnxruntime
- License: MIT, Copyright (c) Microsoft Corporation. [License](https://cdn.jsdelivr.net/gh/microsoft/onnxruntime@v1.21.0/LICENSE) · [Third-party notices](https://cdn.jsdelivr.net/gh/microsoft/onnxruntime@v1.21.0/ThirdPartyNotices.txt)
- The versioned WASM served by the independent origin is the unmodified WebGPU/JSEP binary from `onnxruntime-web@1.21.0`. Its license and upstream notices are served alongside it on that origin. This runtime does not include RestoreFormer++ model weights.

This preview is an independent technical experiment and is not endorsed by the upstream authors.
