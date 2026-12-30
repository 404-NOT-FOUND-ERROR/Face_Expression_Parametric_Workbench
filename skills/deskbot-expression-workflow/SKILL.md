---
name: deskbot-expression-workflow
description: 根据风格提示制作 DeskBot 360 圆屏的完整动态表情套件，提供姿态或分层资源、中英预览、语义映射和固件接续依据。
---

# DeskBot 表情工作流

从当前 DeskBot 主线、`docs/baseline-status.md` 和本轮表情记录确定活动版本。核对 `assets/procedural-face/motion.json` 的版本和本轮生成器实际编译的语义、表演、别名。涉及设备时再核对当前安装身份与同版回执。

- 一条风格提示词生成全套候选，按[风格制作与预览确认](references/style-from-prompt.md)落地角色设定、轮廓、色彩、动作节拍与逐语义演绎。
- 有对白的角色先按[角色表演与说话](references/procedural-realtime.md)确定说话时哪些部位领拍、哪些跟随，再检查与表情、道具和打断的组合。
- 全实时表情沿[姿态与固件流程](references/procedural-realtime.md)编辑同一份动作源，使用 DeskBot 生产 C++ 播放器生成浏览器预览。
- 分层 DFM1 沿[素材交接流程](references/device-handoff.md)制作母版与 360 × 360 圆屏派生资源。
- 新造型在编排时标出独立活动的轮廓，按[圆屏表现与性能](references/rendering-performance.md)检查慢帧、发音叠加和动作中断。已认可的表演优先保留，用同一组输入验证渲染优化。
- 固件接入、渲染诊断和设备操作按活跃检出的 `.agents/skills/deskbot-firmware-face/SKILL.md` 执行。

## 共用工作准则

- 用小圆屏的大形状、高对比、清晰轮廓传达情绪。首帧保持角色识别度，待机首帧对称，表演可灵活偏转、挤压和回弹。
- 先写角色的性格与造型要点，再决定身份元素的出现方式。眼形、瞳孔、胡须等可以作为常驻识别特征，蝙蝠、雪茄等可以只在合适的语义中登场，也可以暂时隐藏来突出情绪。任何元素都不因“身份标签”而强行出现在每段表演里。
- 每段表演保留自己的意图、节奏、微动作和收尾。进入、主体、反应或余震、收场分别设计，不能用一套全局情绪变换替代逐语义编排。道具要有出现、跟随、离场或被接住的完整链路。
- 追视、别名、循环与单次规则从当前源数据读取。`sleepy` 可以复用 `tried` 的视觉表演，同时保留独立语义入口和播放规则。
- 预览读取实际候选，逐项检查原速、逐帧、镜像、中途切换、取消、追视和回待机。
- 按交付范围验证。素材候选跑姿态与像素检查，固件接入再做相关主机专项、构建和设备验证。

## 开源示例

从[绯夜与流金沙丘](https://github.com/404-NOT-FOUND-ERROR/Real-time-ESP-reaction-workspace)下载单文件工作台，或在该仓库运行 `python scripts/build-theme-previews.py` 重建角色预览。固件接入和目标构建见 [DeskBot 硬件技能](https://github.com/404-NOT-FOUND-ERROR/DeskBot-Hardware/tree/main/.agents/skills/deskbot-firmware-face)。
