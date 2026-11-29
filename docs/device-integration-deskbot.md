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

## Integration

1. **Display:** connect the AFM compositor to DeskBot's active `SetEmotion` / `SetStatus` display path and existing Emote/GFX owner. Fit the full-face master to the circular viewport; retain per-eye pupil clipping and antialiased coverage.
2. **Timing:** play idle → entry → complete performance → return. Use manifest frame ranges and a monotonic clock; preserve the 6.4-second idle loop and interruption from the visible pose.
3. **Semantics:** resolve `neutral → idle` and `sleepy → tried`. Sleepy and tired events share the Tired animation, with one Tired entry in the expression menu. Retain Xiaozhi synonym mapping and event priorities.
4. **Overlay:** blend grayscale `listen.eaf` coverage over the current RGB565 face. Compose subtitles and a single listening indicator above the animation.
5. **Body:** keep the existing emotion-to-C61 calls at the event entry. Frame rendering and subtitle updates preserve the current playback and body-event generation.

## Review

Start with [Thinking](product/expression-contour-review.html#thinking), [Curious](product/expression-contour-review.html#question), [Goofy](product/expression-contour-review.html#funny) and [Tired](product/expression-contour-review.html#tried). Review full-speed and half-speed playback, circular edges, continuous emotion changes, voice/subtitle alignment, touch, sleep recovery and C61 coordination.

The DeskBot project records its adopted resource hashes, derived assets, build, memory, frame timing, installation and screen review alongside its current firmware version.

## 本机交接索引

对应交接卡：`ESP AirBoat/research/experience/20261123-expression-continuity/DESKBOT.md`。该卡固定本版 AFM，并规定圆屏适配、完整表演、小智映射、透明聆听条和 C61 联动。当前可复用入口为[独立 DeskBot 技能](../skills/deskbot-expression-workflow/SKILL.md)。
