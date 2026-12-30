# Face Expression · 参数化表情工作台

[English](README.md) · **简体中文**

面向灵动 AI 伙伴的表情设计工作流，以及两套适配屏幕的实现：**Mosaico 的方圆怪趣 Square Pop** 与 **DeskBot 的微动作表情**。

![Mosaico 方圆怪趣与 DeskBot 微动作表情](docs/images/expression-editions.png)

## 项目愿景

伙伴的生命感，藏在它看你、停顿和回应的方式里：瞳孔先看，眼形随后跟上；开心落下后再轻弹一下；疲惫时眼皮下沉、轻颤，再费力抬起。

本项目把这些细节整理成可复用的制作技能，让角色设计、屏幕形态、语义事件和完整表演形成一条清晰链路。Mosaico 与 DeskBot 是这套方法的两个落地实例。

## 从硬件条件出发

| | AirBoat / Mosaico | DeskBot |
| --- | --- | --- |
| 硬件平台 | ESP32-S31 / Mosaico | ESP32-S3 主机 + C61 底座 |
| 屏幕 | 圆角矩形屏 | 360×360 圆屏 |
| 造型方向 | 软方轮廓、弹性形变、鲜明色块 | 弧线眼形、连续瞳孔、错拍与大小眼 |
| 美术母版 | 480×480 完整双眼 | 480×480 完整双眼，适配圆形视窗 |
| 落地版本 | **Square Pop 方圆怪趣**，最新一版 | **微动作表情**，前一版 |
| 接入链路 | 回应时间轴 → AFM 合成 → GSP | 小智与设备事件 → 360 px DFM1 播放器 → Emote/GFX |
| 身体联动 | 回应事件协调表情、语音与飞艇动作 | 保留情绪事件到 C61 底座的动作映射 |

两套实现共用绿色待机锚点、完整表演和眼睑/瞳孔/装饰的独立节拍，分别根据屏幕与交互场景组织造型和资源映射。

## 两套可复用技能

| 技能 | 制作重点 |
| --- | --- |
| [AirBoat / Mosaico 表情工作流](skills/airboat-expression-workflow/SKILL.md) | Square Pop 美术、480 px AFM 打包、语义共享、GSP 合成与设备验收 |
| [DeskBot 表情工作流](skills/deskbot-expression-workflow/SKILL.md) | 全实时绘制与分层播放、双语预览、圆屏时序与主线交接 |

技能覆盖源稿选择、动作修补、资源生成、动态评审和固件接入。共通方法包括同帧对照、逐眼瞳孔裁切、精确素材复用与透明聆听条合成。

```mermaid
flowchart LR
    V[灵动伙伴的体验愿景] --> H[屏幕形态与硬件条件]
    H --> M[角色造型与动作规则]
    M --> A[AirBoat / Mosaico 技能]
    M --> D[DeskBot 技能]
    A --> S[Square Pop 方圆怪趣]
    D --> C[微动作表情]
    S --> R[动态评审与设备接入]
    C --> R
```

## 实例 01 · Mosaico / 方圆怪趣

最新一版面向 Mosaico，加入软方眼与矩形元素。安静时保持对称，表演时呈现夸张形变、错拍装饰与弹性回摆，最后回到共同的绿色待机。

![方圆怪趣：开心、张望与疲惫](docs/images/square-motion.gif)

**21 段表演 · 29 个语义入口 · 480×480 · 25 fps · 5.08 MiB**，容量为 AFM 与 manifest 合计。进入和回归各含 19 帧编排关键帧。

素材共享，语义事件分别保留：

| 共用表演 | 语义入口 |
| --- | --- |
| 待机 | `idle`、`neutral` |
| 开心 | `happy`、`laughing` |
| 难过 | `sad`、`crying` |
| 俏皮 | `silly`、`question`、`insert` |
| 搞怪 | `funny`、`delicious`、`eat` |
| 疲惫 | `tried`、`sleepy` |

[动态对比](docs/product/expression-square-review.html) · [节点链路](docs/product/expression-workbench.html?square=funny) · [接入映射](docs/product/expression-square-pop.zh-CN.md) · [配对资源](assets/square-pop/)

## 实例 02 · DeskBot / 微动作表情

前一版作为 DeskBot 的适配基础，保留弧线眼形与原动作性格：好奇歪头、大小眼交换、递减余震，以及夸张的下沉和费力抬眼。完整双眼画面等比适配圆屏，兼顾圆周边缘、字幕和聆听提示的位置。

![圆形视窗中的微动作：开心、张望与疲惫](docs/images/contour-motion.gif)

**27 段表演 · 29 个兼容语义 · 480×480 母版 · 25 fps · 1.80 MiB**，容量为 AFM 与 manifest 合计。进入和回归各 9 帧。困倦、疲惫事件共用「疲惫」表演，表情菜单显示一个「疲惫」。

`SetEmotion` 和 `SetStatus` 将小智接到显示适配层。底座断开后重新连上时，首次有效心跳通过 `ReplayEmotion` 播放一次完整的「插入」。旧灰度聆听动画通过覆盖率遮罩叠加在当前表情上。[实装案例与验收步骤](docs/device-integration-deskbot.md#底座重连)

[完整动画](docs/product/expression-contour-review.html#thinking) · [节点链路](docs/product/expression-workbench.html?micro=thinking) · [DeskBot 适配说明](docs/device-integration-deskbot.md) · [配对资源](assets/contour-review/)

每次交付表情资源时，写清设备上的真实触发、使用的播放入口和圆屏验收动作。[DeskBot 交接模板](skills/deskbot-expression-workflow/references/device-handoff.md)

触摸追视和可打断的表情转场见配套的[实时 ESP 反应工作台](https://github.com/404-NOT-FOUND-ERROR/Real-time-ESP-reaction-workspace)。

## DeskBot 全实时渲染

同一个「搞怪」，可以演成两个故事。绯夜放出一只蝙蝠，蝙蝠掉头回来，先吓到了他。流金沙丘想抛接雪茄耍帅，差点失手，最后靠胡子救场。

[![绯夜和流金沙丘在圆屏上演绎相同情绪](https://raw.githubusercontent.com/404-NOT-FOUND-ERROR/Real-time-ESP-reaction-workspace/main/artifacts/round-face-v2/duet.gif)](https://github.com/404-NOT-FOUND-ERROR/Real-time-ESP-reaction-workspace/blob/main/README.zh-CN.md)

[下载离线双语工作台](https://raw.githubusercontent.com/404-NOT-FOUND-ERROR/Real-time-ESP-reaction-workspace/main/artifacts/round-face-v2/characters.html) · [27 组定格对照](https://github.com/404-NOT-FOUND-ERROR/Real-time-ESP-reaction-workspace/blob/main/artifacts/round-face-v2/character-sheet.png) · [实机测量](https://github.com/404-NOT-FOUND-ERROR/Real-time-ESP-reaction-workspace/blob/main/docs/characters.md)

[DeskBot 创作技能](skills/deskbot-expression-workflow/SKILL.md)从一句设定开始。先挑出能泄露角色情绪的小动作，再为每个表情安排节拍。让两位角色说同一句话，检查上唇、嘴角和胡梢的先后关系。预览确认后，用[固件技能](https://github.com/404-NOT-FOUND-ERROR/DeskBot-Hardware/tree/main/.agents/skills/deskbot-firmware-face)核对局部刷新、语音和圆屏表现。

![DeskBot 的实时绘制和局部刷新](docs/images/deskbot-live-rendering-zh.svg)

[角色表演与说话](skills/deskbot-expression-workflow/references/procedural-realtime.md) · [小圆屏验收](skills/deskbot-expression-workflow/references/rendering-performance.md) · [早期实机记录](https://github.com/404-NOT-FOUND-ERROR/Real-time-ESP-reaction-workspace/blob/main/docs/procedural-device-trial.md)

## 技术链路

```mermaid
flowchart LR
    S[源画与动作谱] --> L[眼白 / 瞳孔 / 装饰拆层]
    L --> P[AFM1 + manifest]
    P --> W[Canvas 工作台]
    P --> M[Mosaico AFM 播放器 → GSP]
    P --> D[DeskBot 360 px DFM1 播放器 → Emote/GFX]
    E[Mosaico 回应事件] --> M
    E --> B[语音与身体编排]
    F[DeskBot 情绪、状态与底座事件] --> D
```

- **资源：** 局部精灵、4-bit 覆盖率、RLE 压缩与精确镜像复用；manifest 记录哈希、绘制矩形、时序和语义别名。
- **参数：** 图层矩形、瞳孔位置、镜像标记、背景颜色与关键帧时间描述每段表演，语义别名连接交互事件与共用动画。
- **播放：** 共享待机 → 进入 → 完整表演 → 回归；持续播放与中途切换按当前语义时间轴推进。
- **合成：** 背景 → 装饰 → 眼白 → 裁切瞳孔 → 字幕与聆听提示。
- **评审：** 工作台直接解码交付资源，支持原速、半速、逐帧、镜像和来源对照。

![交互式表情节点工作台](docs/images/expression-workbench.png)

克隆仓库后，本地打开 `docs/product/expression-workbench.html`。选择语义节点、追踪回应链路、播放或拖帧、比较版本，并导出替换清单。评审页面内含播放数据，可离线使用。

## 制作与验证

具体制作命令由对应技能提供。选择目标版本，保持 AFM 与 manifest 配对使用。

```sh
python -m pip install -r requirements.txt
python skills/airboat-expression-workflow/scripts/inspect_pack.py --pack-directory assets/square-pop
python skills/airboat-expression-workflow/scripts/inspect_pack.py --pack-directory assets/contour-review
python tests/validate_release.py
```

[GitHub Actions](https://github.com/404-NOT-FOUND-ERROR/Face_Expression_Parametric_Workbench/actions) 覆盖资源、像素、过渡、聆听条与浏览器检查。[制作记录](output/imagegen/) 保留源图、GIF、提示词及调用参数；[AFM 规范](docs/product/layered-expressions.zh-CN.md) 说明编码格式与合成契约。

## 项目与来源

[UNION 飞艇](https://github.com/404-NOT-FOUND-ERROR/ESP-UNION-Airship) · [DeskBot Hardware](https://github.com/404-NOT-FOUND-ERROR/DeskBot-Hardware)

[MIT 许可证](LICENSE)。Espressif 原 EAF 资源保留[上游许可](assets/native/LICENSE.assets)、源版本与文件哈希。
