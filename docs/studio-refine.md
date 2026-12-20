# 深层去斑与轮廓清晰 · `/studio-refine/` 独立候选入口

默认仍是「黑白斑点与细痕」，所有整图滑块为 0。深层去斑在同力度的残斑精修结果上检查较宽的柔和明暗斑，不会自动锐化。已有画笔或橡皮选区时，快捷键不能覆盖它们；可在痕迹类型中选「人像深层去斑」后预览。排除区不限制取样，只限制局部写入。柔和斑块可能是痣、纸纹或衣纹，不能靠算法区分；请放大对比。

轮廓清晰在局部修复后、去模糊和其他整图调整前增强已有的亮度过渡。原图只用于否决可能加重修复痕迹的改动。不需要选区；整图生效，包括橡皮排除处。仅做局部修补时保持 0；不建议与锐化或去模糊叠加。预览会从原图重算，不在上次结果上叠加。整图归零、柔和增强和重新载入会关闭轮廓清晰。补痕笔最后执行。各阶段的像素数是改动量，不是找出的损伤数，不能相加。不能重建丢失的五官、衣纹或大片缺损。

沿用 Apache-2.0 许可、原工作台的能力检测、取消和 30 秒期限；不支持透明照片，仍按设备限制在 400 或 1000 万像素以内。只在本入口的 Worker 导入新增模块。原工作台和 `scripts/build-retouch.mjs` 均无需这两个文件。

```sh
umask 077
out=$(mktemp -d)
node scripts/build-refine.mjs "$out"
node scripts/build-retouch.mjs "$out"
npm test
node test/studio-browser.mjs
node test/retouch-browser.mjs "$out/studio-retouch"
STRESS=1 node test/refine-browser.mjs "$out/studio-refine"
```

浏览器测试使用已有的 Playwright Core 与 Chromium，拦截静态文件请求，不需要服务器。最后一个命令可另传私有照片路径作第二参数。测试和照片不进入静态目录；压力测试计时仅代表运行测试的本机。
