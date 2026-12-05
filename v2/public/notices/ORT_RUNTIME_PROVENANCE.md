# ONNX Runtime Web 1.27.0 运行时来源

V2 验证构建固定使用 npm 包 `onnxruntime-web@1.27.0`，通过别名 `onnxruntime-web-v2` 与旧页面使用的 1.21.0 隔离。

- npm tarball: `https://registry.npmjs.org/onnxruntime-web/-/onnxruntime-web-1.27.0.tgz`
- npm integrity: `sha512-ogDLsqIozHZwifPuN37OproAo0byX6t43/bP8GzeZWBWD6MOGExswFAx3up4NS/vvWBOg2u2PXomDt3rMmdQSg==`
- package metadata license: `MIT`
- WebGPU bundle entry: `dist/ort.webgpu.bundle.min.mjs`
- asyncify WASM: `dist/ort-wasm-simd-threaded.asyncify.wasm`
- published WASM bytes: `24,254,953`
- published WASM SHA-256: `7e83cd6cee77e478bc96a7e91b198144fb5e4126287daf1f9b54bb195ebcd55a`

该 npm tarball 的包元数据声明 MIT，但 tarball 不包含独立的 `LICENSE` 或 `ThirdPartyNotices` 文件，也没有提供可核对的 `gitHead`。仓库内的 `onnxruntime-LICENSE.txt` 仅保存 MIT 许可证文本；原有 `onnxruntime-ThirdPartyNotices.txt` 来自旧运行时归档，不能作为 1.27.0 二进制的版本对应证据，因此 V2 页面不再将其链接为当前运行时声明。

在取得与该 npm 二进制精确对应的上游源码修订及第三方声明前，1.27.0 的第三方许可清单状态仍记为未完成。这不影响技术 canary 验证，但不得据此宣称已完成商业发布法律审查。
