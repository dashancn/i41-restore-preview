# 人像修复模型：私有验收与发布门槛

## 已验证的私有候选

2026-11-30，基于 `309d1f9` 的干净源码快照，在 VM103 的 loopback 独立构建中测试 RestoreFormer++ 官方 checkpoint 转换候选 `deep-decoder-int8`。该候选为 112,352,399 字节，采用 FP16/INT8 权重存储；不代表低精度 GPU 运算。候选未替换源码中固定的 74 MB 预览模型。

- Firefox 161.0（Linux）：首次从本机读取模型，长度与 SHA-256 校验后初始化成功。
- 使用降质的公开单脸测试图，单线程 CPU/WASM 推理 **38.5 秒**，页面显示修复结果。再次初始化命中模型缓存，页面显示加载 **1.7 秒**。
- 这是一次单样本验证，不是性能基准、代表性画质验收或 Windows/WebGPU 验收。测试结束后关闭了候选的临时监听。

## VM03 验收源状态及剩余门槛

上游 README 明确记录使用了 FFHQ 训练。[1] FFHQ 数据集许可写明非商用范围，部分原始图片另有各自的许可；这不等同于对模型权重适用条款的法律结论。[2] 截至本次验收，公开询问权重许可与转换后再分发的上游议题 #22 尚无回复。[3]

按用户明确要求，固定的 74,375,477 字节预览模型已部署到 VM03 的隔离模型源，并通过 VM04 的 `models.i41.cn/restoreformer-pp-int8-v1.onnx` 提供验收访问。源站文件与预览固定 SHA-256 一致，identity/gzip、CORS、Range、缓存和 VM03 直连 ACL 已验证。这项部署不代表权重许可已经澄清，也不代表中国大陆或海外公网速度已经验收。

- [ ] 按具体 checkpoint 和用途核实适用的权重许可。确认能否转换／量化后在 i41 自有域名再分发，以及是否覆盖与商业服务关联的使用。不要仅以代码许可证、下载链接或第三方模型卡放行。若权利无法澄清，评估有明确许可的替代权重或不随产品分发权重的本地方案。
- [ ] 在 Windows Chrome 或 Edge 实测实际 WebGPU 推理。若提示无适配器，先从 `chrome://gpu` 或 `edge://gpu` 记录 WebGPU 状态、Problems Detected、GPU0/GPU1、图形加速设置及是否在远程桌面中；只提供这些相关条目，无需完整诊断导出。适配器可用、模型初始化成功和成功推理是三项独立证据。
- [ ] 使用多张有明确使用权的人像比对不同降质条件下的结果，检查身份特征、眼睛、牙齿及纹理伪影。若上线整图模式，另验无脸、多脸、倾斜、小脸和贴回边缘；当前预览只支持裁剪对齐的单脸。
- [x] 将固定预览模型部署到 VM03，并验证模型源的完整下载及摘要、Range、CORS、缓存策略和浏览器首次加载/缓存复用。内网 TLS 验收不能替代真实外网验收。
- [ ] 用户验收通过后再切生产，保留旧预览和回滚入口。

## Sources

[1] https://raw.githubusercontent.com/wzhouxiff/RestoreFormerPlusPlus/59d250f45d6b11a3e620d62e6e067ca1288f93a9/README.md — RestoreFormer++ README (pinned revision)
[2] https://raw.githubusercontent.com/NVlabs/ffhq-dataset/master/LICENSE.txt — NVIDIA FFHQ dataset license
[3] https://github.com/wzhouxiff/RestoreFormerPlusPlus/issues/22 — Upstream pretrained-weight license question
