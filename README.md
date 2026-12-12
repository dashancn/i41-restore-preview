# i41 Restore Preview

旧照片修复研究仓库。各实验保持隔离：既有浏览器模型原型只用于技术/质量验证；`clean-model-lab/` 用于验证逐资产授权、程序化损伤和从随机初始化训练紧凑模型的路线。任何实验都不自动获得生产放行。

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

`npm run build:origin`（根路径）或 `npm run build:origin -- --base=/i41-restore-preview/`（预览子路径）不会打包模型文件。点击加载时固定从 `https://models.i41.cn` 请求 `/runtime/ort-1.21.0-0663b902fb39.wasm` 和 `/restoreformer-pp-int8-v1.onnx`，不发送 Cookie 或 Referer。WASM 与锁定的 ONNX Runtime Web 1.21.0 JS 配对，升级时须同时更新版本 URL、大小和 SHA-256。VM03 验收源已经部署这两个固定资源；这项技术部署不替代模型权重许可审查。

## VM03 模型源验收构建

`npm run build:hybrid -- --base=/i41-restore-preview/` 不打包模型。它从 VM03 的 `models.i41.cn` 并行加载固定版本的 WASM 和同一份固定哈希模型。模型实际经 VM04 反向代理访问 VM03 源站；构建产物不包含权重。应先在已允许的预览来源验证跨域加载，再用大陆三网和海外网络分别验收冷启动与缓存命中；不以 LAN 测速代替。

## V2 手工蒙版局部补绘

`npm run build:v2` 生成独立的 `dist-v2/`，不改变根页面、`/hybrid/` 或 `/quality/`，也不打包 ONNX 权重。V2 仅在浏览器本地读取照片和蒙版，从 `models.i41.cn/moebius-onnx/v1/` 串行读取三份固定 Moebius ONNX：

- `moebius-places2-unet-512-fp32-v1-e3f90f52f723.onnx`: 906,698,976 bytes, SHA-256 `e3f90f52f72378339b990459fadb29a68d3c7b5c6851545ba42774f489160b08`
- `moebius-vae-encoder-512-fp32-v1-b8b81d41e757.onnx`: 136,757,093 bytes, SHA-256 `b8b81d41e757222a0707665ba9d826703987855e5bed056036b90b988968042f`
- `moebius-vae-decoder-512-fp32-v1-d90ef0b7f6c8.onnx`: 198,078,671 bytes, SHA-256 `d90ef0b7f6c8c8b7234459c8b449d70be0033bf1576c842e8b9991baf3934280`

总计 1,241,534,740 bytes。V2 独立使用与固定上游 lockfile 对齐的 ONNX Runtime Web 1.27.0；正式 `/v2/` 在真实 WebGPU 数值回归通过前保持暂停，`npm run build:v2:canary` 仅生成独立验证产物。页面保留原始分辨率真源，最多规划八个 512×512 局部 ROI，提供最大 256px 画笔和矩形选区；显式开启大范围高风险模式后，蒙版可覆盖至 80%，单个 ROI 原图边长上限可由 2048 提高至 4096，但模型输入仍固定为 512×512，范围越大细节损失越明显。输出用透明蒙版贴回原尺寸 PNG，默认保护中心面部。编码器、UNet 和解码器按阶段依次创建和释放，避免三个重型 WebGPU session 同时驻留；每次创建 UNet session 后会先执行固定数值探针，异常时阻止生成。该模型没有身份条件，结果可能改变五官、衣物和背景，不能声称为档案级真实还原。不同 WebGPU 设备的峰值显存、速度与稳定性必须分别在实际目标浏览器和硬件上验收，不以单一显卡型号作为兼容标准。固定来源、许可证快照和模型清单位于 `v2/public/notices/`。

## License-clean compact model lab

`clean_model_lab/` 和 `clean-model-lab/` 是独立的授权先行研究线：

- `manifest.py` 只接受逐项确认的摄影 CC0/公版记录，校验官方 HTTPS 记录页与资产域名，并要求 accepted/rejected 处置、evidence envelope 与原始上游对象的机构/记录 ID 精确一致；发布前从机构官方 API 逐条重新获取记录（The Met 仅将明确无序的 `measurements` 数组排序后比较），重新执行来源门禁，要求 UTC RFC 3339 时间、accepted 字段与原始 evidence 的规范化结果完全相同、rejected 原因可复现，且两者完整无重叠地覆盖全部 evidence；随后以排他锁和原子 no-replace rename 发布排序后的 canonical JSONL、原始上游 evidence、拒绝清单及三者 SHA-256；即使外部进程并发创建目标目录也不会覆盖；
- Cleveland 和 The Met 官方 API 的 100 条元数据试验分别位于 `clean-model-lab/audits/cleveland-pilot-100/` 与 `clean-model-lab/audits/met-pilot-100/`；
- `degrade.py` 生成完全程序化、可由整数种子和记录的精确操作参数复现的褪色与划痕，且不读取第三方纹理；发布器必须取得 clean 源图并在写盘前重新生成、逐像素核对 recipe、damaged 和 mask，防止将另一份有效 recipe 与图像拼接冒充；它先在同级临时目录确定性生成 `clean.png`、`damaged.png`、`damage-mask.png`、带标签的 `preview.png`、`recipe.json` 和覆盖全部文件的 `summary.json`，再以 atomic no-replace rename 发布，拒绝已有或并发创建的目标，写入失败不会留下部分 release；recipe/summary 使用严格 JSON；
- 训练架构、浏览器分级、异构终端矩阵和放行门禁见 `clean-model-lab/SPEC.md`；
- 运行 `python -m unittest discover -s test_clean_model_lab -v` 验证当前 Python 纵向切片。

当前只完成元数据清单和损伤生成小试；尚未批量下载训练图片、尚未训练模型，也未宣称 16–40 MB 目标已经通过质量或跨设备性能验证。

## License


Preview source and RestoreFormer++ upstream source: Apache-2.0. ONNX Runtime Web: MIT. See `THIRD_PARTY_NOTICES.md` for the preview artifact and separate model-weight review.
