# DeskBot · Micro-motion adaptation

[English README](../README.md) · [中文 README](../README.zh-CN.md) · [DeskBot skill](../skills/deskbot-expression-workflow/SKILL.md)

## Character and display

DeskBot uses the Micro-motion edition that preceded Mosaico's Square Pop. Curved eye shapes, flowing pupils and asymmetric performances fit its 360×360 circular screen. The shared green idle includes glances, slow blinks, double blinks and breathing; each emotion preserves its own anticipation, pause, rebound and settling.

![DeskBot circular motion previews](images/contour-motion.gif)

## Resource pair

| Item | Value |
| --- | --- |
| Master | [assets/contour-review/](../assets/contour-review/) |
| Files | `contour-review.afm` + `manifest.json` |
| Artwork | 480×480 full face, 25 fps |
| Performances / semantics | 27 / 29 |
| Entry / return | 9 frames each |
| Combined size | 1,884,289 B |
| AFM SHA-256 | `f97deb06407f1549c142e81da1455a9380c9649f7fda74eff31ac21ea565aa7e` |
| Manifest SHA-256 | `1289d30cd40fcdd03ac22bcb9f359fb8187df2e082968a1b783bb43af71b3fde` |

## Integration

1. **Display.** Derive the 360×360 DFM1 resource from the 480×480 AFM master. Connect the player to DeskBot's active display path and existing Emote/GFX owner. Retain per-eye pupil clipping and antialiased coverage.
2. **Timing:** play idle → entry → complete performance → return. Use manifest frame ranges and a monotonic clock; preserve the 6.4-second idle loop and interruption from the visible pose.
3. **Semantics:** resolve `neutral → idle` and `sleepy → tried`. Sleepy and tired events share the Tired animation, with one Tired entry in the expression menu. Retain Xiaozhi synonym mapping and event priorities.
4. **Overlay:** blend grayscale `listen.eaf` coverage over the current RGB565 face. Compose subtitles and a single listening indicator above the animation.
5. **Body.** Keep the existing emotion-to-C61 calls at the event entry. Frame rendering and subtitle updates preserve the current playback and body-event generation.

## Dock reconnection

The first r8 build exposed two paths to `insert`. The workbench preview played the new artwork. Reconnecting the base still opened the old `insert.eaf` dialog. The fix routes the first valid heartbeat after disconnection to `ReplayEmotion("insert")`. Each reconnection starts one complete performance and returns to idle. An explicit replay lets a second reconnection play the same clip after the first has finished. [Preview the insert animation](product/expression-contour-review.html#insert)

- **Recorded on the device.** The fix was installed. Readback and boot checks passed, and the boot log recorded the base connection event followed by the `insert` request.
- **Automated coverage.** The production player test completes entry, body and return, then triggers `insert` again. The source test checks that the original offline-to-online condition still controls the request.
- **Screen check pending.** Leave the main unit on and at idle. Disconnect the base until the device registers it as offline, then reconnect and watch the performance finish. Repeat once and leave the base connected to check that normal heartbeats cause no further playback.

Use the current installed App and resource pair as the starting point for the next delivery. A replacement for an existing binding can use the paired App. Changes to the trigger or display path require a firmware build. [Handoff and rollback checklist](../skills/deskbot-expression-workflow/references/device-handoff.md)

## 底座重连

r8 初版在工作台能选播新「插入」，实际接回底座时仍弹出旧 `insert.eaf`。修复把离线后的首次有效心跳接到 `ReplayEmotion("insert")`，每次重连完整播放一次并回到待机。实机已完成安装回读和启动核对，日志记录了连接事件及播放请求。主机回归已覆盖完整收尾后再次触发，圆屏的两次实际重连仍待观察。

验收时让本体保持开机并回到主页，断开底座至系统识别为离线，再接回。等动画播完并回到待机后重复一次。保持连接，观察普通心跳是否会引起多余重播。[复用交接表](../skills/deskbot-expression-workflow/references/device-handoff.md)

## DeskBot playback and packaging

DeskBot and its 360 preview share a 360 ms RGB transition. A background task renders each pose into a complete frame, and the display sends changed regions from that frame. Two controlled runs with the r8 assets averaged 61.23 and 64.80 ms between complete display updates. The owner reported smoother transitions. Full AFM packs and individual edits share the workbench preview, installation, and rollback flow. [Build and handoff](../skills/deskbot-expression-workflow/references/device-handoff.md) · [Rendering checks](../skills/deskbot-expression-workflow/references/rendering-performance.md)

## Review

Start with [Thinking](product/expression-contour-review.html#thinking), [Curious](product/expression-contour-review.html#question), [Goofy](product/expression-contour-review.html#funny) and [Tired](product/expression-contour-review.html#tried). Review full-speed and half-speed playback, circular edges, continuous emotion changes, voice/subtitle alignment, touch, sleep recovery and C61 coordination.

The DeskBot project records its adopted resource hashes, derived assets, build, memory, frame timing, installation and screen review alongside its current firmware version.

## 本机交接索引

对应交接卡：`ESP AirBoat/research/experience/20261123-expression-continuity/DESKBOT.md`。该卡固定本版 AFM，并规定圆屏适配、完整表演、小智映射、透明聆听条和 C61 联动。当前可复用入口为[独立 DeskBot 技能](../skills/deskbot-expression-workflow/SKILL.md)。
