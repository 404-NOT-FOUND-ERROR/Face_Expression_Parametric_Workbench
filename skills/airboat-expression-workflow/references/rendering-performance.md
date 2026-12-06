# Mosaico GSP 渲染诊断

1. **固定对照。** 记录 480 AFM、manifest、App 与面板配置。跑待机 → 惊讶或开心 → 待机，再测快速打断、聆听与相机或菜单往返。保留 25 fps 素材节奏。
2. **优化像素路径。** AFM 逐行缓存配合背景覆盖率查表。常规无重叠双眼直接输出 RGB565，重叠和装饰沿通用层序合成。对照正常、镜像、叠层与打断的像素。
3. **发布完整画面。** `ui_face_raster` 独占播放器和后缓冲，GSP 提升同一语义代次的完整帧。两个 480 RGB565 缓冲共 921,600 B，每轮绘制保持前缓冲只读。停止画布后再回收任务。
4. **用原生预览复验。** 通过共享 GSP 和 `app_airboat_ui/host/test_face_raster.c` 检查慢帧、快速切换、聆听、导航和回收。同步核对语音、动作与相机共存。
5. **按设备测量。** 分开记录合成、GSP 复制、完整送屏间隔及实屏观感。跨设备复用同一组动作与计量方法，按各自面板、缓冲和 DMA 配置量测。

S31 查表版待机合成约 9.7 ms。后台版另有 GSP 复制与界面间隔记录。证据见 AirBoat 父工程 `research/experience/20261124-square-pop-integration/README.md` 与 `research/experience/20261125-voice-action-coexist/README.md`。DeskBot 的圆屏参数见 [DeskBot 渲染诊断](../../deskbot-expression-workflow/references/rendering-performance.md)。
