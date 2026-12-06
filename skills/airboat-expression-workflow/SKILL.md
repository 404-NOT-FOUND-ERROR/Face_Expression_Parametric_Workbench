---
name: airboat-expression-workflow
description: 制作、修补和交接 ESP AirBoat / Mosaico 的表情库，根据圆角矩形屏组织 Square Pop 造型、480 方形 AFM、绿色待机锚点、分层微动作与 GSP 显示接入。DeskBot 圆屏适配使用独立技能。
---

# AirBoat / Mosaico 表情工作流

本技能负责 AirBoat 表情资源及其 Mosaico 接入。DeskBot 使用前一版微动作 AFM 母库及独立圆屏适配流程，由 `$deskbot-expression-workflow` 处理。

表情库工程根目录为 `D:\502 Bad Gateway\Codex Project\ESP AirBoat\expression-library`。使用本机技能副本时，所有工程内资源路径都相对此目录解析；需要参考细节时，优先打开该工程内本技能目录中的对应 `references/` 文件。

## 先判断任务类型

| 任务 | 先读 | 主要结果 |
| --- | --- | --- |
| 新表情、参考图或 GIF | [美术与动作](references/art-and-motion.md)、[独立生图](references/image-api.md) | 配对源稿、提示词、调用记录与动态预览 |
| 修补已有表情 | [修补案例](references/repair-cases.md) | 保留原演绎的局部修补及同帧、动态对照 |
| 包体、清晰度、镜像或聆听条 | [修补案例](references/repair-cases.md)、[执行步骤](references/runbook.md) | 可复算的资源变化、图层合成和测试结果 |
| 实机切换掉帧、语音／动作与表情互相影响 | [GSP 渲染诊断](references/rendering-performance.md) | 同序列耗时、画面一致性和共存回归 |
| 验收或移交 Mosaico | [执行步骤](references/runbook.md) | AFM 与 manifest 配对、验证记录和 AirBoat 接入卡 |

## AirBoat 固定约定

- Mosaico 的圆角矩形屏采用绿色底色和对称软方眼。Square Pop 在演绎中使用矩形元素、夸张形变与错拍。全脸保留左右布局与时差，窄单眼素材按布局镜像配对。
- 母版为 480×480 全脸，生产资源使用 AFM1。按 manifest 串联进入、主体与收尾，首尾回到同一待机锚点。
- 保留开心的轻重回弹、晕眩的递减余震、张望时瞳孔先动、疲惫的沉降和费力抬眼。局部修补沿用原造型、幅度、时长和停顿。
- `assets/square-pop/` 以 21 段表演服务 29 个语义入口。共享素材时保留每个语义，`sleepy` 与 `tried` 分别触发同一表演。映射见 manifest。
- 分层处理背景、眼白、瞳孔和装饰。按 GIF 的 alpha 确认可见区域，逐帧核对眼白和瞳孔。接入时采用 AirBoat 的素材和语义映射。
- 交付记录包含资源检查、预览、构建、安装回执、实时身份和用户实屏反馈。

## 一轮工作的执行顺序

1. 读取当前工作区差异、`docs/development/pipeline.md`、`docs/development/architecture.md`、`docs/development/known-solutions.md`，以及固件应用规则。确定目标资源、当前 manifest 和可恢复基线。
2. 先定位问题层：源画、动作谱、图层提取、编码、AFM 播放器或 GSP UI。只改用户指出的表情/帧范围，保留其他语义及时间节奏。
3. 从源稿重建 AFM、manifest 和预览数据；确认工作台直接播放将交付的配对资源。检查进入、完整演绎、收尾、循环边界和中途切换。
4. 按改动执行资源检查、`tests/contour-review.cjs`；Square Pop 另跑 `tests/square-pop.cjs`、`tests/square-pop-art.py` 和包检查。具体命令见 [执行步骤](references/runbook.md)。
5. 接入时沿 `app_response → app_expression_view / app_expression_player → GSP` 核对真实触发。用共享 GSP 预览验证打断、切页和计时，再按 `firmware/mosaico-vibe/AGENTS.md` 完成安装、启动核验和实屏检查。性能对照见 [GSP 渲染诊断](references/rendering-performance.md)。
6. 用户要求阶段记录、发布或清理时，按 AirBoat 项目规则处理：阶段结果写入带日期的 `research/experience/` 并更新管线；GitHub 操作使用当前 Clash 代理；清理只针对明确的本任务产物。

## 项目内入口

以下路径相对 `expression-library/`：

- `assets/contour-review/manifest.json`：微动作与轮廓 AFM。
- `assets/square-pop/manifest.json`：AirBoat 专用 Square Pop manifest。
- `docs/product/expression-contour-review.html`：表情动态预览。
- `docs/product/expression-workbench.html`：节点工作台。
- `docs/product/layered-expressions.zh-CN.md`：AFM 与显示接入约定。
- `skills/airboat-expression-workflow/scripts/inspect_pack.py`：AFM 检查器。
- `skills/airboat-expression-workflow/references/runbook.md`：完整验证步骤。
