# Third-Party Notices

## RestoreFormer++

- Upstream: https://github.com/wzhouxiff/RestoreFormerPlusPlus
- Upstream code license: Apache License 2.0
- Browser model conversion tested: https://huggingface.co/Saimon8420/restoreformer-pp-web
- The third-party model card labels the pinned INT8 ONNX export Apache-2.0. No ONNX is committed to the source branch. A same-origin build includes a separately staged copy; the `origin` build excludes it and requests the versioned model from `models.i41.cn`.
- Upstream documents FFHQ training data; see https://github.com/NVlabs/ffhq-dataset/blob/master/LICENSE.txt. Code licenses and the model card do not resolve the scope of production weight redistribution. Review this separately before a public release.

## Moebius ONNX local inpainting

- Reviewed model repository: https://huggingface.co/simonw/Moebius-ONNX
- Pinned model repository revision: `5bf1ef5d2861ec01a727183a3f95dc64f352120e`
- Browser implementation reference: https://github.com/simonw/moebius-web at commit `080be6e737ec976130e260d34707d7d9b7f63d5b`
- The reviewed ONNX repository, Moebius GitHub repository, and PixelHacker GitHub repository provide Apache License 2.0 files. Some upstream Hugging Face metadata has also been reported as MIT; the release therefore preserves each evidence file rather than collapsing code, VAE, checkpoints, converted weights, training data, and redistribution rights into one claim.
- The V2 build contains no ONNX weights. It requests three independently hosted, versioned and content-pinned files from `models.i41.cn/moebius-onnx/v1/`, verifies exact decoded byte length and SHA-256 before use, and attempts to cache only verified bytes.
- Total decoded model size is 1,241,534,740 bytes. The model has no identity embedding or provenance guarantee. It is exposed only as explicit-mask local inpainting with default center-face protection, not as archival or identity-faithful reconstruction.
- Repository license files and conflicting Hugging Face MIT metadata are preserved in `v2/public/notices/`, but code, converted weights, original checkpoints, training data and redistribution rights remain distinct review items. The Moebius `ft_places2` and PixelHacker VAE source revisions, paths and LFS digests are pinned in `SOURCE.json`. Places2 image-data terms are disclosed separately; no legal opinion is claimed about their application to released weights.

## ONNX Runtime Web

- Upstream: https://github.com/microsoft/onnxruntime
- License: MIT, Copyright (c) Microsoft Corporation. [License](https://cdn.jsdelivr.net/gh/microsoft/onnxruntime@v1.21.0/LICENSE) · [Third-party notices](https://cdn.jsdelivr.net/gh/microsoft/onnxruntime@v1.21.0/ThirdPartyNotices.txt)
- The versioned WASM served by the independent origin is the unmodified WebGPU/JSEP binary from `onnxruntime-web@1.21.0`. Its license and upstream notices are served alongside it on that origin. This runtime does not include RestoreFormer++ model weights.

This preview is an independent technical experiment and is not endorsed by the upstream authors.
