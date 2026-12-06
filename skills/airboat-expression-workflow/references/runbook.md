# 可执行步骤、验证和交接

从 `expression-library/` 执行命令。

## 1. 固定要修的版本

选择目标资源。Mosaico 的 Square Pop 使用 `assets/square-pop/square-pop.afm` 与同目录 `manifest.json`。维护先前的 contour 母版时选择 `assets/contour-review/`。确认工作树中的改动属于哪些任务。

```powershell
git status --short
python skills/airboat-expression-workflow/scripts/inspect_pack.py --pack-directory assets/square-pop --output '<本轮 research 路径>/pack-before.json'
```

检查工具核验 AFM 头、目录大小、载荷与精灵哈希、RLE 解码及引用范围，报告表演、兼容语义、帧数与包大小。通过时打印 `status: passed`，退出码 0。保存 AFM 与 manifest 或记录可恢复提交。

## 2. 选择生成入口

| 本次目的 | 入口 | 动作 |
| --- | --- | --- |
| Mosaico Square Pop 动作／轮廓修补 | `scripts/build-square-pop-pack.py` | 重建 AFM、manifest 和工作台内嵌数据，另由 `scripts/render-square-pop-review.cjs` 生成评审预览 |
| contour 母版修补 | `scripts/build-contour-review.py` | 改源稿处理或动作谱，重建 AFM、JSON 和网页内嵌数据 |
| 原动作/大小眼/瞳孔归属 | `scripts/expression_source_repair.py` + `expression_repertoire.py` | 保留源图和 SCORES，修连续采样 |
| 待机、受惊 | `build-contour-review.py` 的对应 pose 函数 | 只改目标姿态，保留共享锚点 |
| 大笑 | `expression_repertoire.py` 的 laughing/laugh_lid | 连续抬下眼睑，保留错拍回弹 |
| 连续眼睑研究 | `scripts/expression_lid_study.py` | 适合明确的重设计需求，先做单项对照 |
| 旧 240 EAF 或初始 480 分层 | 原 complete/optimized 生成器 | 维护对应历史版本 |

资源改动按表选择一个生成入口，再用 `inspect_pack.py --pack-directory <本轮资源目录>` 检查产物。只查看或统计时使用现有资源。修改别名时同步核对网页语义选择、节点图、接入文档和检查。

按参考播放器的时间映射从 `keyframes` 插值得到 `body_frames`。受惊可由 17 个姿态采样为 36 个主体帧。

## 3. 看同一份资源

Square Pop 在 `docs/product/expression-square-review.html` 看整套，也可在节点库 `docs/product/expression-workbench.html?square=funny` 从「搞怪」切换到目标表情。检查 contour 母版时打开 `docs/product/expression-contour-review.html#<语义>` 或进入 `docs/product/expression-workbench.html?micro=<语义>`。1× 看性格，0.5× 看瞳孔与眼睑，再拖进度看接缝。

按进入、动作高点、停顿和收尾对齐新旧画面，查看一整轮 GIF。以目标屏幕尺寸检查边缘和字幕留位。

## 4. 跑对应检查

准备有 Pillow/NumPy 的 Python、Playwright 模块目录及可运行的 Chromium/Edge。优先复用 Codex 提供的 workspace dependencies，确认实际路径；普通 PATH 中的 `python` 可能缺图像依赖。Node 所在目录与模块目录分开确认。

```powershell
$playwrightModule = '<Playwright 模块的绝对路径>'
$browserExe = '<Edge 或 Chromium 可执行文件绝对路径>'
node tests/contour-review.cjs $playwrightModule $browserExe '../docs/product/expression-workbench.html'
python tests/validate_release.py
git diff --check
```

第三个参数用于同时检查父 AirBoat 工作台。`contour-review.cjs` 检查哈希、引用范围、逐帧渲染、节拍、首尾、镜像、语义别名及电脑和手机离线播放，产物在 `.test-output/contour-review/`。`validate_release.py` 检查发布资源、生成一致性及本地链接。

修改 `assets/square-pop/` 时，另运行 `tests/square-pop.cjs`、`tests/square-pop-art.py` 和 `inspect_pack.py --pack-directory assets/square-pop`。浏览器测试覆盖29个语义节点及素材映射；艺术测试比较俏皮修改前后的眼白/瞳孔每帧，并确认无背景碎片。重建预览后，确认 `preview-manifest.json` 绑定新 AFM 哈希。

若修改的是波形合成，补跑 `tests/listen-overlay.c` 的原生 C 检查和 `tests/listen-overlay-browser.cjs`。只有接入实际 AirBoat 播放器时，按 `integrations/listen-overlay/README.zh-CN.md` 执行实际源码副本回归。按改动范围运行对应检查。

## 5. 接入 AirBoat / Mosaico

按活动架构核对 `app_response → app_expression_view / app_expression_player → GSP`。合成一次 480 全脸画面，按 AFM 区间播放进入、主体、循环和收尾。语音与身体动作由事件触发，字幕和逐帧绘制沿用当前状态。

交接卡填写 AFM 与 manifest 路径及哈希、语义映射、播放区间、资源和内存变化、构建目标、安装回执、实时设备身份和实屏检查结果。设备操作遵循 `firmware/mosaico-vibe/AGENTS.md` 和当前项目的设备工具链。

针对渲染提速或疑似掉帧的任务，按同一素材和动作序列采样。[GSP 渲染诊断](rendering-performance.md)

## 6. 验收记录

| 环节 | 记录 |
| --- | --- |
| 素材与预览 | 配对哈希、字节数、语义、镜像、进入、主体和收尾 |
| 构建 | 目标、产物摘要、资源区余量与缓冲配置 |
| 安装 | 安装回执、设备和开机身份、运行版本 |
| 实屏 | 触发动作、转场观感、语音与触摸反馈 |

## 7. 发布与清理

用户要求发布时，先跑上述检查，确认提交范围和 `.secrets` 等配置的排除规则，再通过当前 Clash 代理执行：

```powershell
git -c http.proxy=http://127.0.0.1:7897 push origin HEAD:main
git -c http.proxy=http://127.0.0.1:7897 ls-remote origin refs/heads/main
```

按仓库当前目标分支发布，核对远端提交和本次 CI。GitHub description 使用英文，README 保留中英切换。

用户要求清理时，列出本轮可清理的临时产物，确认实际路径并测量大小。保留源稿、提示词、配对资源、回执、验证证据和主线安装包。记录本轮释放量。

## 阶段记录模板

```text
任务：修哪项表情/哪种缺陷；用户授权的变化范围
基线：源稿、资源对、哈希或提交；保留哪些节拍
方法：改哪一层，为什么能消除现象
产物：配对资源、工作台入口、GIF/同帧对照
验证：实际运行命令、结果文件、软件/构建/安装/实屏分别状态
交接：AirBoat / Mosaico 下一步与完成信号
```
