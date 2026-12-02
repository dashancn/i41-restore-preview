# Moebius V2 provenance and limitations

This page uses the pinned `simonw/Moebius-ONNX` conversion at revision `5bf1ef5d2861ec01a727183a3f95dc64f352120e`, with browser pipeline behavior compared against `simonw/moebius-web` commit `080be6e737ec976130e260d34707d7d9b7f63d5b`.

The reviewed ONNX model repository, the upstream Moebius GitHub repository, and the PixelHacker GitHub repository provide Apache License 2.0 files. The Moebius and PixelHacker Hugging Face model cards declare MIT. Both sets of evidence are preserved separately because code, checkpoints, VAE weights, converted ONNX artifacts, training data and redistribution rights are distinct questions.

The converted UNet is attributed to `hustvl/Moebius` revision `0fc199d0b8f75f7ac6752fe947b0c72d90c3285f`, path `ft_places2/diffusion_pytorch_model.bin`, LFS SHA-256 `6525afb888e55f9b5c74fa0a5d19ca0762d720d6c716fb0f8422fbeb6868a09a`. The VAE is attributed to `hustvl/PixelHacker` revision `e62bf3d9f45843f8ea5e79638eb74b5b270da2fd`, path `vae/diffusion_pytorch_model.bin`, LFS SHA-256 `a59d7ea697f2942d22002dc3469e8c53db807a6b78f7f5ec03bd4c1f70f98efe`.

The official Places2 image-data terms limit dataset use to non-commercial research and education and prohibit redistribution of the images. This release does not distribute Places2 images. It also does not claim that the relationship between those dataset terms and separately released trained weights has received a legal opinion; see `PLACES2_TERMS_DISCLOSURE.md`.

The model has no face identity condition. It can invent plausible details and must not be described as archival, forensic, or identity-faithful reconstruction. It is limited here to user-painted local masks with center-face protection enabled by default.

The application does not bundle the model files in GitHub Pages. It requests versioned files from `models.i41.cn`, verifies decoded byte length and SHA-256, and only caches verified bytes.
