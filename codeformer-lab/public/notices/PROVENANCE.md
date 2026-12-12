# CodeFormer 浏览器实验：模型来源与限制

本目录不内置、也不重新分发模型权重。浏览器在用户点击运行后，从以下固定提交直接下载模型，并在本机校验长度与 SHA-256。

## CodeFormer ONNX

- 文件：`codeformer-w16.onnx`
- 下载源：`levxme/deblur-models`
- 固定提交：`dadc8b85e79a4a4cbc4ca589390fece5f7787ac7`
- 大小：`188,663,351` 字节
- SHA-256：`babc4ca2c193af4507497eb512cca5a5365285203b0c197def8b8eb7a42293ef`
- 输入/输出：`float32 [1,3,512,512]`，RGB `[-1,1]`
- 转换说明：FP16 存储权重、FP32 计算；fidelity weight fixed at 0.7；codebook lookup 改写为等价的 ArgMax + Gather。
- 原始项目：`sczhou/CodeFormer`
- 许可：S-Lab License 1.0，仅允许非商业用途；商业使用需联系权利人。
- 状态：这是第三方 ONNX 转换，不是 CodeFormer 官方发布物。实验中五张官方裁剪脸与官方 PyTorch 输出的 SSIM 为 `0.99729–0.99990`；其中两张存在局部像素偏差，故仍按候选实现而非官方等价发布物处理。

## YuNet 人脸检测

- 文件：`face_detection_yunet_2023mar.onnx`
- 下载源：`openpixels-app/browser-models`
- 固定提交：`ec1d34d7c217d83d825ccaa653a17d6c0dd8339b`
- 大小：`232,589` 字节
- SHA-256：`8f2383e4dd3cfbb4553ea8718107fc0423210dc964f9f4280604804ed2552fa4`
- 上游：OpenCV Zoo / Shiqi Yu
- 许可：MIT

## ONNX Runtime Web

- npm 包：`onnxruntime-web@1.29.0`，在本项目中使用别名 `onnxruntime-web-codeformer` 并由 lockfile 固定。
- 运行后端：只请求 `executionProviders: ['webgpu']`；不为模型推理启用 CPU/WASM 回退。
- 当前构建携带的运行组件：`ort-wasm-simd-threaded.asyncify.wasm`，`25,749,873` 字节，SHA-256 `503d17cb7411b79781b9fad1cf0978f03cf06b050c7d399c730e914f473bf549`。
- 许可：MIT。完整许可见 `ONNXRUNTIME_MIT-1.29.0.txt`，完整第三方声明见 `ONNXRUNTIME_ThirdPartyNotices-1.29.0.txt`；两份文件取自 Microsoft ONNX Runtime `v1.29.0` 固定标签。

## 产品边界

- 照片只在浏览器本机处理；代码没有照片上传接口。
- 页面只做人脸检测、五点对齐、CodeFormer 生成式人脸增强、逆变换与椭圆羽化融合。
- 页面不修复背景、服装、划痕、折痕、缺损、褪色，也不承诺档案级真实复原。
- 小于约 48 像素、低置信度、关键点与检测框不一致、五点几何异常、越界、严重姿态或融合区域与更高置信度人脸重叠的人脸会跳过，最多处理 8 张脸。
- 仅运行 WebGPU，不启用可能占用约 2 GiB 以上内存且耗时较长的 CPU/WASM 回退。
- 当前仅为个人、非商业研究预览；在取得 CodeFormer 商业授权及完成真实旧照片、浏览器和设备矩阵验收前，不得转为商业正式功能。
