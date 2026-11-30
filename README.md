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

构建会拒绝缺失、大小不符或 SHA-256 错误的模型。点击加载后，WASM 与模型并行读取，分别显示等待响应、已读取字节、校验、本地缓存或读取完成；之后单独显示推理初始化。两份资源均校验大小和 SHA-256 后才写入该站点的缓存，缓存不可用也不阻断使用。网络等待或下载连续 45 秒没有收到数据时会报错，可手动重试；有数据到达时不受这个总时长限制。WASM 进度按解压后的大小计算，不是实际传输量。

## 独立模型域名构建

`npm run build:origin`（根路径）或 `npm run build:origin -- --base=/i41-restore-preview/`（预览子路径）不会打包模型文件。点击加载时固定从 `https://models.i41.cn` 请求 `/runtime/ort-1.21.0-0663b902fb39.wasm` 和 `/restoreformer-pp-int8-v1.onnx`，不发送 Cookie 或 Referer。WASM 与锁定的 ONNX Runtime Web 1.21.0 JS 配对，升级时须同时更新版本 URL、大小和 SHA-256。模型只有在核实分发许可、配置源站并通过下载验收后才可启用此产物。构建成功不代表模型已上线。

## 混合线路验收构建

`npm run build:hybrid -- --base=/i41-restore-preview/` 不打包模型。它从 `models.i41.cn` 加载 WASM，继续从原 GitHub Pages 资源地址加载同一份模型，两个请求并行。此构建用于单独验证运行组件切换，不重新发布权重。应先在已允许的预览来源验证跨域加载，再用同一台大陆电脑、同一条网络对比冷启动与缓存命中；不以 LAN 测速代替。

## License


Preview source and RestoreFormer++ upstream source: Apache-2.0. ONNX Runtime Web: MIT. See `THIRD_PARTY_NOTICES.md` for the preview artifact and separate model-weight review.
