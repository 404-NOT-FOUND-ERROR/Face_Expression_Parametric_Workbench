---
name: deskbot-expression-workflow
description: 制作、修补和接入 DeskBot 圆屏表情，以前一版微动作 AFM 为实例，适配 360 圆形视窗、小智语义、Emote/GFX 显示、透明聆听条与 C61 联动；保留完整表演及原事件链。
---

# DeskBot 表情工作流

从「灵动桌面伙伴」的体验目标和圆屏硬件条件出发，将微动作母库接入 DeskBot。Mosaico 的 Square Pop 由独立的 `$airboat-expression-workflow` 处理。

## 工程与实例

本机 DeskBot 根目录为 `D:\502 Bad Gateway\Codex Project\DeskBot`；表情库根目录为 `D:\502 Bad Gateway\Codex Project\ESP AirBoat\expression-library`。换机器时先定位两个工程根目录，再解析下列相对路径。

当前 DeskBot 实例使用表情库 `assets/contour-review/`：

- `contour-review.afm` 与 `manifest.json` 配对，480×480、25 fps、27 段表演、29 个兼容语义，合计 1,884,289 B。
- AFM SHA-256：`f97deb06407f1549c142e81da1455a9380c9649f7fda74eff31ac21ea565aa7e`。修改资源后重新记录实际哈希。
- 前一版的弧线眼形、大小眼与原动作节拍为该实例基线；按 360×360 圆形视窗等比适配。
- `neutral → idle`、`sleepy → tried` 只影响视觉查找；困倦与疲惫事件共用疲惫动画，菜单显示一个「疲惫」。

资源格式、播放、显示和事件分别核对。AFM 是该实例的彩色表演资源；官方 EAF 服务于旧表情和 `listen.eaf` 等原有链路。

## 按任务读取

以下未注明根目录的路径相对 DeskBot 工程：

| 任务 | 读取 |
| --- | --- |
| 了解本次实例 | 表情库 `docs/device-integration-deskbot.md`、`docs/product/expression-micro-motion.zh-CN.md` |
| AFM 播放与修补 | 表情库 `docs/product/layered-expressions.zh-CN.md`、`expression-optimized-player.js` 与 `expression-contour-player.js`（后两项位于 `docs/product/`） |
| 小智语义和身体动作 | 当前 `SetEmotion` / `SetStatus` 源码、`docs/expression-action-extension-contract.md` |
| 原 EAF、圆屏布局和候选映射 | `protocol/expression-master-library-v1.json`、`docs/expression-preview-workbench.md` |
| 原 EAF 发布锁 | `protocol/expression-release-lock-v1.schema.json`、`docs/expression-e1-4c-release-lock-20261021.md` |
| 新美术或原生 GIF | 当前可用的 imagegen 技能与 `docs/image-api-workflow.md`；通过 Clash，子进程只读现有配置 |

## 制作与适配

1. **固定当前链路。** 查看工程规则、源码差异、活动显示 owner、屏幕尺寸、App 与资源版本。核对使用的是 AFM 显示适配器还是官方 EAF；分别记录输入和资源位置。
2. **保留表演性格。** 先看完整动作，再定位缺陷帧。修瞳孔缺口、轮廓、裁切或闪烁时保留原造型、时长、幅度和停顿；开心的二次回弹、晕眩余震、瞳孔先动、疲惫下沉与费力抬眼各有自己的节拍。
3. **适配圆屏。** 480 母版是一整张双眼画面，按目标矩形和 `flip` 合成一次，再等比适配 360 视窗。原版窄单眼 EAF 继续按对应 `layout.json` 镜像；全脸 AFM 保留自身左右关系。检查圆周、受惊下缘、泪珠、爱心、字幕与聆听位置。
4. **保持完整时间轴。** 使用当前 manifest 的进入/主体/收尾区间；此实例进入与收尾各 9 帧。待机 6.4 秒微动作循环，中途切换从当前姿势接续；同一表情的字幕更新保持原播放进度。
5. **正确合成。** 背景、装饰、眼白、裁切瞳孔依次绘制；每只眼独立清空遮罩。旧灰度 `listen.eaf` 作为覆盖率混入当前 RGB565 画面，保留一条聆听提示。
6. **沿事件联动。** 小智语义和原 `SetEmotion` 入口保持对 C61 的动作调用；帧推进只绘制。纯视觉预览、情绪表演与底座动作分别由现有入口承担。

## 资源检查与交接

从表情库根目录运行：

```powershell
python skills/airboat-expression-workflow/scripts/inspect_pack.py --pack-directory assets/contour-review
node tests/contour-review.cjs '<Playwright 模块路径>' '<浏览器可执行路径>'
```

当前工作台 `docs/product/expression-contour-review.html` 与 `docs/product/expression-workbench.html?micro=thinking` 直接播放配对 AFM。新旧对照覆盖进入、动作高点、停顿、循环接缝、收尾和圆屏尺寸。

接入 AFM 时核对实际 compositor、缓存、分区和帧耗时；维护官方 EAF 候选时，另跑 DeskBot 的 `audit-expression-resources.py`、`audit-expression-release-lock.py` 与对应测试，其输出目录和工具版本由当前项目规则确定。发布锁的适用范围随所验证的资源格式记录。

交接卡记录：源稿与资源哈希、屏幕适配、语义和素材映射、完整播放规则、聆听条、C61 事件、内存/分区/耗时、回退文件。代码、目标构建、安装身份与用户实屏体验分别记录。实屏体验包括默认、思考、好奇、搞怪、大笑、疲惫、受惊，以及对话/字幕/触摸/休眠恢复/底座联动。
