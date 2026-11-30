# i41 Restore Preview

一次性的 RestoreFormer++ 电脑端浏览器技术预览，用于验证真实桌面 WebGPU 的模型加载、推理速度和视觉效果。

## 限制

- 不是生产工具，页面设置 `noindex,nofollow`。
- 仅接受已裁剪、已对齐的单张人脸；上传后缩放到 512×512。
- 不包含自动人脸检测、关键点对齐、多人脸处理和贴回原图。
- 模型来自第三方 ONNX 转换，仅供验证。生产版必须从官方 checkpoint 可重复转换。

## 模型

- RestoreFormer++ INT8 weight ONNX
- 固定 Hugging Face revision `9e5912e04026135bc1a7c8557a2da66f521a7b8e`
- 74,375,477 bytes
- SHA-256 `4b3983dba15b8dd26db1bc94be57558ca4d783424ca6f3715676ab53450bcb6c`

## 本地预览（同源、不会自动获取模型）

从已核验的私有暂存目录取得模型。不要把模型提交到 Git 或把本地预览的 `dist/` 上传到公开站点，除非已经通过权重分发审查。

```bash
npm ci
npm test
mkdir -p public/models
cp "$VERIFIED_ONNX_PATH" public/models/restoreformer-pp-int8-v1.onnx
npm run build -- --base=/i41-restore-preview/
npm exec -- vite preview --host 127.0.0.1 --base=/i41-restore-preview/
```

构建会拒绝缺失、大小不符或 SHA-256 错误的模型。浏览器每次初始化也会校验大小和 SHA-256，校验通过后才尝试写入该站点的模型缓存。缓存不可用时，仍可使用校验通过的下载数据。

## 独立模型域名构建

`npm run build:origin`（根路径）或 `npm run build:origin -- --base=/i41-restore-preview/`（预览子路径）只打包页面和运行组件，不会打包模型文件。产物请求固定的 `https://models.i41.cn/restoreformer-pp-int8-v1.onnx`，无 Cookie 或 Referer。模型只有在核实分发许可、配置源站并通过下载验收后才可启用此产物。构建成功不代表该公开地址已可用。

## License

Preview source and RestoreFormer++ upstream source: Apache-2.0. ONNX Runtime Web: MIT. See `THIRD_PARTY_NOTICES.md` for the preview artifact and separate model-weight review.
