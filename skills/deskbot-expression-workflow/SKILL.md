---
name: deskbot-expression-workflow
description: 制作、修补和交付 DeskBot 360 圆屏表情，覆盖 AFM 到 DFM1、工作台替换、语义接入、实机转场和回退。
---

# DeskBot 表情工作流

表情库资料以 Face Expression Parametric Workbench 仓库根目录为基准。固件和安装记录从 DeskBot 的活动检出读取。

1. **确认基线。** 在 DeskBot 活动固件检出查阅 `docs/baseline-status.md` 与工作台 `tmp/expression-projects/active.json`。从同一安装回执核对 App、资源和角色图，再确认表情的真实触发入口。
2. **保留完整表演。** 按 manifest 检查进入、主体和收尾。保留开心回弹、晕眩余震、瞳孔先动和疲惫的费力抬眼。打断时从当前姿态接续。共享素材沿用各自语义。
3. **适配圆屏。** 480 AFM 等比派生 360 DFM1。全脸素材保留自带左右关系，单眼 EAF 按布局镜像。检查圆周、字幕及透明聆听条，逐眼裁切瞳孔。
4. **预览与打包。** 整套 AFM 固定 AFM 与 manifest 双哈希，单项 GIF/EAF/PNG 在表情工作台绑定。预览读取将交付的 DFM 与角色图，检查原速、半速、快速切换与取消。素材更新沿用已验证 App。
5. **安装与验收。** 走当前配套安装和回退流程，核对 App、资源、NVS 与启动身份。从实际入口复验高反差回绿、聆听、回答和菜单往返。底座相关改动另查重连后完整播放及再次触发。
6. **优化时固定对照。** 同素材、同序列，每轮验证一个改动。分别记合成、画面交接和末块送屏，再记录实屏观感。

| 任务 | 入口 |
| --- | --- |
| 圆屏构建、工作台安装、回退 | [交接与实装验证](references/device-handoff.md) |
| 转场、掉帧、聆听与 DMA | [圆屏渲染诊断](references/rendering-performance.md) |
| r8 表演与资源实例 | [圆屏接入案例](../../docs/device-integration-deskbot.md) · [原速与慢放预览](../../docs/product/expression-contour-review.html) |

r8 使用 480×480、25 fps 的 contour AFM，27 段表演对应 29 个语义。DeskBot 以 360 ms RGB 渐变衔接当前姿态，待机循环为 6.4 秒。镜像、别名和事件入口以当前配套为准。
