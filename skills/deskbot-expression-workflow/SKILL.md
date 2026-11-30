---
name: deskbot-expression-workflow
description: 制作、修补和交付 DeskBot 圆屏表情。适用于 AFM 分层表情、工作台素材替换、360 圆屏适配，以及小智、聆听或底座等实际触发事件的固件接入与验收。
---

# DeskBot 表情工作流

从「灵动桌面伙伴」的体验目标和圆屏硬件条件出发，将微动作母库接入 DeskBot。Mosaico 的 Square Pop 由独立的 `$airboat-expression-workflow` 处理。

## 工程与实例

表情库路径从本仓库根目录解析。做固件接入时，另定位 DeskBot Hardware 的活动检出和当前安装记录。历史交接卡中的 App 和命令只用于对应版本。

以 r8 的表情库 `assets/contour-review/` 为例。

- `contour-review.afm` 与 `manifest.json` 配对，480×480、25 fps、27 段表演、29 个兼容语义，合计 1,884,289 B。
- AFM SHA-256 为 `f97deb06407f1549c142e81da1455a9380c9649f7fda74eff31ac21ea565aa7e`。每次交稿记录 AFM 与 manifest 各自的实际哈希。
- 前一版的弧线眼形、大小眼与原动作节拍为该实例基线；按 360×360 圆形视窗等比适配。
- `neutral → idle`、`sleepy → tried` 只影响视觉查找；困倦与疲惫事件共用疲惫动画，菜单显示一个「疲惫」。

资源格式、播放、显示和事件分别核对。AFM 是该实例的彩色表演资源；官方 EAF 服务于旧表情和 `listen.eaf` 等原有链路。

## 按任务读取

表情库资料可直接打开下表链接。DeskBot Hardware 的相对路径从设备工程的活动检出或资料目录查找。

| 任务 | 读取 |
| --- | --- |
| 了解本次实例 | [圆屏接入案例](../../docs/device-integration-deskbot.md)、[微动作说明](../../docs/product/expression-micro-motion.zh-CN.md) |
| AFM 播放与修补 | 表情库 `docs/product/layered-expressions.zh-CN.md`、`expression-optimized-player.js` 与 `expression-contour-player.js`（后两项位于 `docs/product/`） |
| 当前固件、工作台和安装基线 | 活动检出的 `docs/baseline-status.md`、`docs/expression-pipeline.md` |
| 固件接入或交付其他开发者 | [交接卡与实装验证](references/device-handoff.md)。核对实际触发入口、显示层和目标素材 |
| 小智语义和身体动作 | 当前 `SetEmotion` / `SetStatus` 源码、工程资料 `docs/expression-action-extension-contract.md` |
| 原 EAF、圆屏布局和候选映射 | `protocol/expression-master-library-v1.json`、`docs/expression-preview-workbench.md` |
| 原 EAF 发布锁 | `protocol/expression-release-lock-v1.schema.json`、`docs/expression-e1-4c-release-lock-20261021.md` |
| 新美术或原生 GIF | 当前可用的 imagegen 技能与 `docs/image-api-workflow.md`；通过 Clash，子进程只读现有配置 |

## 制作与适配

1. **先确定交付范围。** 只换现有语义素材时复用当前配套 App。GIF、EAF 或 PNG 可走「表情制作」工作台，AFM 分层母版走当前 DFM 打包流程。涉及触发、显示层或播放逻辑时，核对实际生效的源码与构建补丁。交稿前沿「真实事件 → 固件入口 → 显示层 → 语义 → 素材」核查本轮涉及的表情，明确旧动画应由谁接管。
2. **保留表演性格。** 先看完整动作，再定位缺陷帧。修瞳孔缺口、轮廓、裁切或闪烁时保留原造型、时长、幅度和停顿；开心的二次回弹、晕眩余震、瞳孔先动、疲惫下沉与费力抬眼各有自己的节拍。
3. **适配圆屏。** 480 母版是一整张双眼画面，按目标矩形和 `flip` 合成一次，再等比适配 360 视窗。原版窄单眼 EAF 继续按对应 `layout.json` 镜像；全脸 AFM 保留自身左右关系。检查圆周、受惊下缘、泪珠、爱心、字幕与聆听位置。
4. **保持完整时间轴。** 使用当前 manifest 的进入、主体、收尾区间。r8 的进入与收尾各 9 帧，待机以 6.4 秒循环。中途切换从当前姿势接续，同一表情的字幕更新延续原进度。由真实动作触发的单次表演应验证播完后再次触发。
5. **正确合成。** 背景、装饰、眼白、裁切瞳孔依次绘制；每只眼独立清空遮罩。旧灰度 `listen.eaf` 作为覆盖率混入当前 RGB565 画面，保留一条聆听提示。
6. **沿事件联动。** 沿现有入口保留小智语义和 C61 动作。帧推进只更新画面。状态刷新沿用同名去重，底座重连等独立事件按每次实际触发播放一次。底座插入案例和例行回归见交接参考。

## 资源检查与交接

从表情库根目录运行：

```powershell
python skills/airboat-expression-workflow/scripts/inspect_pack.py --pack-directory assets/contour-review
node tests/contour-review.cjs '<Playwright 模块路径>' '<浏览器可执行路径>'
```

当前工作台 `docs/product/expression-contour-review.html` 与 `docs/product/expression-workbench.html?micro=thinking` 直接播放配对 AFM。新旧对照覆盖进入、动作高点、停顿、循环接缝、收尾和圆屏尺寸。

接入 AFM 时核对实际 compositor、缓存、分区和帧耗时；维护官方 EAF 候选时，另跑 DeskBot 的 `audit-expression-resources.py`、`audit-expression-release-lock.py` 与对应测试，其输出目录和工具版本由当前项目规则确定。发布锁的适用范围随所验证的资源格式记录。

预览与安装包核对同一份 360 派生资源和角色图。按任务范围记录素材预览、生产播放器、目标构建、安装核验和实屏结果。实屏从发生变化的真实入口开始，例如拿离并接回底座两次，再按影响范围检查对话、字幕、菜单、触摸与睡眠唤醒。
