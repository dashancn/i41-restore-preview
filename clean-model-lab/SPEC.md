# License-clean compact restoration model specification

Status: **research gate only**. This document does not claim that a trained model exists or that browser quality/performance has passed.

## 1. Product boundary

Version 1 may support:

- conservative whole-photo fading/color correction;
- denoising and mild deblurring;
- thin scratch, dust, spot, and narrow-crease suppression;
- user-masked inpainting of narrow or medium damage;
- source-resolution tiled processing and lossless PNG export.

Version 1 must not claim:

- forensic, historical, or identity accuracy;
- reliable reconstruction of large missing faces, text, hands, or scene regions;
- automatic support on every client device;
- zero total operating cost. The correct claim is **no per-image inference API fee**.

Large masks, unsupported hardware, memory pressure, device loss, non-finite output, or a failed numerical probe must fail closed with an explicit message. The client must never silently run an unbounded multi-GiB CPU fallback.

## 2. Rights and provenance gate

An image may enter training only when all of the following are true:

1. The exact media asset, not merely its catalogue metadata, is explicitly CC0 or public domain under the source institution's item-level fields.
2. The immutable source record includes institution, stable object ID, record URL, asset URL, exact rights field/value, evidence URL, retrieval time, file hash, human-review status, and any exclusion reason.
3. Human review has cleared obvious privacy/publicity, medical, crime-scene, religious, Indigenous/cultural-sensitivity, trademark, endorsement, and similar non-copyright concerns.
4. Duplicate, thumbnail, corrupt, embedded-frame, severely damaged target, and inadequate-resolution images are excluded or assigned only to a separate validation set.
5. Withdrawal/revalidation status is current at the time a training release is frozen.

Blocked inputs:

- generic web scraping;
- assets described only as “no known restrictions”;
- Places2/Places365, CelebA, FFHQ, ImageNet-derived perceptual weights, or other restricted/unclear training chains;
- third-party pretrained checkpoints whose weight authorization is not explicit;
- VGG, LPIPS, face-recognition, segmentation, or other learned loss networks unless their weights and original training chain independently pass the same gate;
- third-party scratch textures, paper scans, fonts, overlays, or masks without item-level provenance.

Every metadata release must be deterministically sorted, reject duplicate source identities, retain canonical upstream evidence, hash exact accepted/rejected/evidence bytes, publish with an atomic no-replace rename into a new immutable directory, and refuse replacement even if another process creates the target during publication. Each evidence record is an envelope containing the exact institution, stable record ID, and raw upstream object; the envelope identity must match both the raw source-specific ID and the accepted or rejected disposition. The writer re-fetches every record from the official institution API, permits only the explicitly unordered Met `measurements` array to reorder, re-runs source-specific item-rights, official record-URL, and asset-host gates, requires canonical UTC RFC 3339 timestamps, requires accepted fields to exactly equal normalization from the cited raw evidence, verifies rejection reasons, and requires accepted plus rejected records to form a complete non-overlapping partition of evidence. The current Cleveland and The Met bundles are metadata pilots with `human_review_status=pending`, not a cleared training corpus.

## 3. Procedural degradation system

All training degradations must be generated from code owned by this project or from separately cleared assets. The first implemented slice, `i41-procedural-old-photo-v1`, uses no external assets and records:

- generator version and deterministic seed;
- source mode, dimensions, and pixel hash;
- exact fading/color parameters;
- exact scratch geometry, width, and opacity;
- clean PNG, degraded PNG, mask PNG, deterministic labeled preview PNG, and recipe hashes.

The degradation publisher requires the clean source image, regenerates the recipe, degraded pixels, and mask before writing, rejects recipe/artifact substitution, and emits the complete six-file pilot bundle plus its hash summary byte-for-byte. Every recorded operation parameter is the exact value applied to pixels. Publication writes to a sibling staging directory and uses the same atomic no-replace primitive as metadata bundles, so existing, concurrently created, interrupted, or contaminated targets are never reused as a release.

Required future operations are scratches, cracks, folds, dust, stains, fading, channel shifts, vignetting, blur, grain, impulse noise, resampling, JPEG damage, border wear, and controlled combinations. Generator distributions must be reviewed against authentic damaged public-domain photographs; synthetic PSNR/SSIM alone is insufficient.

## 4. Model A — conservative restoration

Internally authored residual convolutional encoder-decoder:

- input/output: RGB, fixed training crops of 256×256 initially;
- channels: 32 → 64 → 128 → 64 → 32;
- residual blocks: 3 at 32 channels, 3 at 64, 8 at 128, 3 at 64, 3 at 32;
- each residual block: `Conv(3×3) → ReLU → Conv(3×3) → Add`;
- downsampling: stride-2 `Conv(3×3)`;
- upsampling: nearest-neighbor `Resize`, `Conv(3×3)`, skip `Concat`, `Conv(1×1)` fuse;
- output: residual RGB prediction with bounded/clipped compositing outside the ONNX graph if necessary.

Calculated parameter budget, including convolution biases:

- **3,112,163 parameters**;
- raw weights: **11.87 MiB FP32**, **5.94 MiB FP16**, or **2.97 MiB INT8** before graph/package overhead.

The architecture uses ONNX WebGPU-listed operators such as Conv, Relu, Add, Resize, and Concat. Listed support is necessary but not proof of acceptable speed or driver compatibility.

## 5. Model B — mask-conditioned narrow-damage inpainting

This model starts only after Model A passes real-photo review.

- input: RGB plus one binary/soft damage-mask channel;
- channels: 48 → 96 → 192 → 96 → 48;
- same residual-block and resize/skip pattern as Model A;
- residual blocks: 3, 3, 8, 3, 3;
- scope: thin scratches, cracks, spots, and narrow/medium folds; large unconstrained holes are blocked or labeled experimental.

Calculated parameter budget:

- **6,998,787 parameters**;
- raw FP16 weights: **13.35 MiB** before graph/package overhead.

Combined raw FP16 weights for both planned models are about **19.29 MiB**. The browser bundle target remains 16–40 MB, but must be confirmed from real exported ONNX files.

## 6. Training rules

- Initialize all shipped weights randomly; do not import third-party checkpoints.
- Train Model A first on 256-pixel crops; use mixed precision only after an FP32 reference run passes.
- Use gradient accumulation rather than assuming a specific GPU. RTX 3060 Laptop/Desktop hardware may be used as an optional training/test machine, never as the client baseline.
- Allowed losses must be locally implemented and non-pretrained: Charbonnier/L1, SSIM or multiscale SSIM, edge/gradient preservation, color consistency, and mask-weighted reconstruction.
- Freeze data manifest hash, generator code commit, generator seeds/configuration, model code commit, dependency lock, and training configuration for every checkpoint.
- Keep a clean synthetic holdout, a held-out degradation-configuration set, and an authentic damaged-photo blind set from separately cleared assets.
- Preserve originals and compare face/text/edge regions separately. Recurring eye, mouth, nose, age, text, or identity changes are release blockers.

Initial research gates:

1. deterministic restart reproduces the same first batches and reference loss within documented tolerance;
2. output contains no NaN/Infinity and does not alter dimensions;
3. the model beats classical non-learned baselines on the frozen synthetic holdout;
4. blind human review shows material improvement on authentic damage without systematic identity or text erosion;
5. failures on large masks are detected and surfaced rather than hidden.

## 7. Export and numerical qualification

For each fixed tile shape (initial candidates: 128, 256, and 512):

1. Export an FP32 ONNX reference.
2. Compare PyTorch and ONNX Runtime native outputs on deterministic fixtures.
3. Reject any graph with unsupported/custom operators or unexpected CPU partitioning.
4. Export/test FP16 only after FP32 equivalence passes.
5. Attempt INT8 only as an optional tier; image-restoration quality must be blind-reviewed.
6. Test cold download, hash verification, session creation, shader compilation, first inference, steady-state inference, cancellation, repeated runs, peak CPU/GPU memory, device loss, and resource disposal separately.
7. Store model SHA-256, training-manifest SHA-256, software/data/checkpoint BOM, notices, and numerical probe fixtures with the release.

Reference tolerances must be finalized from empirical export results. No tolerance may hide visible clipping, color drift, seams, or non-finite values.

## 8. Hardware-independent browser capability policy

Capability detection must use behavior and measured probes, not GPU brand/model strings. `navigator.deviceMemory` is optional, approximate, non-standard, and unavailable in some browsers; it may lower a tier but must never be the sole admission signal. `hardwareConcurrency` is also only a browser-reported scheduling hint.

### Tier W2 — qualified WebGPU

Entry requirements:

- secure context;
- `navigator.gpu` and a successfully requested adapter/device;
- required adapter limits;
- model download/hash/session creation success;
- deterministic numerical probe success;
- measured warm-up, tile latency, and memory below release thresholds.

Policy:

- load Model A first;
- load Model B only on demand and only after a second memory check;
- use one inference job at a time;
- prefer FP16 only when the adapter exposes the needed feature and the numerical probe passes;
- tile size is selected from measured 128/256/512 profiles, never from brand names.

This tier can include Intel/AMD integrated GPUs, NVIDIA/AMD discrete GPUs, and Apple Silicon only where the browser/runtime combination actually passes. Current ONNX Runtime Web documentation lists WebGPU support for Chrome/Edge on Windows, Android, and macOS, while its support table does not list Safari/iOS/Firefox WebGPU as supported; the runtime version must be pinned and rechecked before release.

### Tier W1 — constrained WebGPU

For adapters that pass correctness but not the larger profile:

- Model A only by default;
- 128- or 256-pixel tiles;
- single concurrency;
- smaller overlap and bounded source dimensions;
- Model B disabled unless its own benchmark passes;
- explicit “limited device mode” UI.

### Tier C1 — bounded WASM/CPU

Entry requires a successful tiny reference probe plus measured time/memory under the product threshold.

- Model A only;
- fixed 128-pixel tiles initially;
- bounded source size and job duration;
- worker/thread count capped from measured performance, not equal to all reported logical processors;
- no Model B and no silent WebGPU-to-WASM retry after a large job has begun.

ONNX Runtime Web documents broad WASM browser coverage and recommends WASM for very lightweight models. This does not prove the planned 3.1M-parameter restoration graph is interactive; real devices must qualify it.

### Tier U — unsupported

Use this result when session creation, correctness, memory, cancellation, or latency gates fail. Preserve the original image and explain which feature is unavailable. Classical local adjustments may remain available, but the AI restoration controls must not pretend to have run.

## 9. Required device matrix

The release matrix must include real devices, not only emulators:

- no discrete GPU / CPU-only laptop or desktop;
- Intel integrated GPU;
- AMD integrated GPU;
- NVIDIA discrete GPU at low, mid, and high capability;
- AMD discrete GPU;
- Apple Silicon;
- representative Android low/mid/high devices;
- iPhone/iPad as WASM-only or unsupported unless the pinned runtime later officially qualifies WebGPU there.

For each device/browser/runtime combination record: tier, tile/precision, model(s), cold download, session creation, first tile, median/p95 tile time, full-image time, peak memory, cancellation time, output hash/tolerance, device loss, and repeated-run leak behavior.

## 10. Licensing/BOM gate

Current conditional training/export stack:

- PyTorch: BSD-style license in the official repository;
- ONNX: Apache-2.0;
- ONNX Runtime: MIT;
- Pillow (for current data/degradation tooling): pinned to 13.0.0; official release license is MIT-CMU. Include its license text in any distributed tooling release.

Before any checkpoint is published, generate a complete direct/transitive dependency inventory with exact versions, source URLs, license texts, notices, and commit hashes. A permissive code license must never be used as evidence for unrelated model weights or datasets.

## 11. Release decision

A browser release is allowed only if all are true:

- every training asset is in the immutable, human-reviewed rights manifest;
- no restricted data, pretrained checkpoint, or unclear learned loss entered the chain;
- real-photo blind review passes without recurring identity/text damage;
- actual ONNX files remain within the declared progressive-download budget;
- every advertised device tier passes its real-device matrix;
- unsupported devices fail clearly and safely;
- the UI labels AI repairs and preserves the original;
- legal review covers the intended jurisdictions and non-copyright risks.

Otherwise the result remains a research prototype.

## Official references

- CC0 1.0: https://creativecommons.org/publicdomain/zero/1.0/
- PyTorch license: https://github.com/pytorch/pytorch/blob/main/LICENSE
- ONNX license: https://github.com/onnx/onnx/blob/main/LICENSE
- ONNX Runtime license: https://github.com/microsoft/onnxruntime/blob/main/LICENSE
- ONNX Runtime Web browser support: https://onnxruntime.ai/docs/get-started/with-javascript/web.html
- ONNX Runtime WebGPU guide: https://onnxruntime.ai/docs/tutorials/web/ep-webgpu.html
- ONNX Runtime WebGPU operator table: https://github.com/microsoft/onnxruntime/blob/main/js/web/docs/webgpu-operators.md
- Pillow 13.0.0 license: https://github.com/python-pillow/Pillow/blob/13.0.0/LICENSE
- `navigator.deviceMemory` limitations: https://developer.mozilla.org/en-US/docs/Web/API/Navigator/deviceMemory
- `navigator.hardwareConcurrency`: https://developer.mozilla.org/en-US/docs/Web/API/Navigator/hardwareConcurrency
- WebGPU adapter limits: https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapter/limits
