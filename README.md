# Face Expression · Parametric Workbench

**English** · [简体中文](README.zh-CN.md)

An expression design workflow for playful AI companions, with two screen-specific implementations: **Square Pop for Mosaico** and **Micro-motion for DeskBot**.

![Mosaico Square Pop and DeskBot Micro-motion](docs/images/expression-editions.png)

## Vision

A companion feels alive through the way it looks, pauses and responds. Pupils glance before the eyes follow; joy lands with a second, softer bounce; tired eyelids sink, tremble and struggle to rise.

This project turns those details into reusable production skills. Each implementation connects character design, screen geometry, semantic events and complete animation sequences. Mosaico and DeskBot are the two working examples of this approach.

## Start with the hardware

| | AirBoat / Mosaico | DeskBot |
| --- | --- | --- |
| Hardware | ESP32-S31 / Mosaico | ESP32-S3 main unit + C61 base |
| Display | Rounded rectangular screen | 360×360 circular screen |
| Visual approach | Soft rectangles, elastic deformation, bold color | Curved silhouettes, flowing pupils, expressive asymmetry |
| Artwork | 480×480 full-face master | 480×480 full-face master, fitted to the circular viewport |
| Implementation | **Square Pop**, the latest edition | **Micro-motion**, the preceding edition |
| Integration | Response timeline → AFM compositor → GSP | Xiaozhi and device events → 360 px DFM1 player → Emote/GFX |
| Body interaction | Response events coordinate face, voice and airship motion | Existing emotion events retain C61 base actions |

Both editions share a green idle anchor, complete performances and independent timing for eyelids, pupils and accents. Their shape language and resource mappings follow their respective screens and interactions.

## Two reusable skills

| Skill | Production focus |
| --- | --- |
| [AirBoat / Mosaico expression workflow](skills/airboat-expression-workflow/SKILL.md) | Square Pop artwork, 480 px AFM packaging, semantic sharing, GSP composition and device review |
| [DeskBot expression workflow](skills/deskbot-expression-workflow/SKILL.md) | Prompt-to-suite creation, live and layered rendering, bilingual review, round-screen validation and firmware handoff |

Each skill covers source selection, motion repair, package generation, interactive review and integration. Shared methods include frame-aligned comparisons, pupil clipping, exact sprite reuse and transparent listening overlays.

```mermaid
flowchart LR
    V[Playful companion] --> H[Screen geometry and hardware]
    H --> M[Character and motion rules]
    M --> A[AirBoat / Mosaico skill]
    M --> D[DeskBot skill]
    A --> S[Square Pop]
    D --> C[Micro-motion]
    S --> R[Interactive review and device integration]
    C --> R
```

## Implementation 01 · Mosaico / Square Pop

The latest edition develops soft rectangular eyes for Mosaico. A symmetric idle pose opens into exaggerated shapes, staggered accents and elastic rebounds, then returns to the shared green anchor.

![Square Pop: joy, curiosity and tiredness](docs/images/square-motion.gif)

**21 performances · 29 semantic entries · 480×480 · 25 fps · 5.08 MiB** for AFM + manifest. Authored entry and return sequences contain 19 frames each.

Visual sharing keeps semantic events individually addressable:

| Shared performance | Semantic entries |
| --- | --- |
| Idle | `idle`, `neutral` |
| Happy | `happy`, `laughing` |
| Sad | `sad`, `crying` |
| Playful | `silly`, `question`, `insert` |
| Goofy | `funny`, `delicious`, `eat` |
| Tired | `tried`, `sleepy` |

[Play and compare](docs/product/expression-square-review.html) · [Trace the nodes](docs/product/expression-workbench.html?square=funny) · [Integration map](docs/product/expression-square-pop.zh-CN.md) · [Resource pair](assets/square-pop/)

## Implementation 02 · DeskBot / Micro-motion

The preceding edition is the DeskBot adaptation baseline. Curved eyes retain the original performances: curious tilts, alternating eye sizes, decaying aftershocks and an exaggerated, effortful tired expression. The full-face artwork fits the circular viewport with attention to its edges, subtitles and listening indicator.

![Micro-motion in a circular viewport: joy, curiosity and tiredness](docs/images/contour-motion.gif)

**27 performances · 29 compatible semantics · 480×480 master · 25 fps · 1.80 MiB** for AFM + manifest. Entry and return sequences contain 9 frames each. Sleepy and tired events share one Tired performance; the expression menu presents a single Tired item.

`SetEmotion` and `SetStatus` connect Xiaozhi to the display adapter. When the base reconnects, the first valid heartbeat after disconnection requests one complete `insert` performance through `ReplayEmotion`. The original grayscale listening animation blends over the face through a coverage mask. [Device case and acceptance steps](docs/device-integration-deskbot.md#dock-reconnection)

[Review the animations](docs/product/expression-contour-review.html#thinking) · [Trace the nodes](docs/product/expression-workbench.html?micro=thinking) · [DeskBot adaptation](docs/device-integration-deskbot.md) · [Resource pair](assets/contour-review/)

For a new resource delivery, record the actual device trigger, the display path it uses, and how to verify it on the round screen. [DeskBot handoff template](skills/deskbot-expression-workflow/references/device-handoff.md)

Explore touch-driven gaze and interruptible expression transitions in the companion [Real-time ESP Reaction Workspace](https://github.com/404-NOT-FOUND-ERROR/Real-time-ESP-reaction-workspace).

## DeskBot live rendering

One prompt, two ways to play a prank. Crimson Night releases a bat, then ducks when it doubles back. Dust Trail fumbles his cigar toss and catches it with his moustache.

[![Two DeskBot characters performing the same cues](https://raw.githubusercontent.com/404-NOT-FOUND-ERROR/Real-time-ESP-reaction-workspace/main/artifacts/round-face-v2/duet-en.gif)](https://github.com/404-NOT-FOUND-ERROR/Real-time-ESP-reaction-workspace)

[Download the bilingual demo](https://raw.githubusercontent.com/404-NOT-FOUND-ERROR/Real-time-ESP-reaction-workspace/main/artifacts/round-face-v2/characters.html) · [Compare all 27 acts](https://github.com/404-NOT-FOUND-ERROR/Real-time-ESP-reaction-workspace/blob/main/artifacts/round-face-v2/character-sheet.png) · [Device measurements](https://github.com/404-NOT-FOUND-ERROR/Real-time-ESP-reaction-workspace/blob/main/docs/characters.md)

The [DeskBot design skill](skills/deskbot-expression-workflow/SKILL.md) starts with a character trait and a small gesture that gives it away. Plan each reaction, then try the same speech rhythm on both faces. Watch the upper lip, mouth corners and whiskers move in sequence. The [firmware skill](https://github.com/404-NOT-FOUND-ERROR/DeskBot-Hardware/tree/main/.agents/skills/deskbot-firmware-face) covers partial updates, voice and round-screen checks.

![DeskBot live drawing and screen updates](docs/images/deskbot-live-rendering-en.svg)

[Acting and speech](skills/deskbot-expression-workflow/references/procedural-realtime.md) · [Round-screen review](skills/deskbot-expression-workflow/references/rendering-performance.md) · [Earlier device trials](https://github.com/404-NOT-FOUND-ERROR/Real-time-ESP-reaction-workspace/blob/main/docs/procedural-device-trial.md)

## Technical pipeline

```mermaid
flowchart LR
    S[Source artwork and motion scores] --> L[Eye / pupil / accent layers]
    L --> P[AFM1 + manifest]
    P --> W[Canvas workbench]
    P --> M[Mosaico AFM player → GSP]
    P --> D[DeskBot 360 px DFM1 player → Emote/GFX]
    E[Mosaico response] --> M
    E --> B[Voice and body orchestration]
    F[DeskBot emotion, status and dock events] --> D
```

- **Assets:** cropped sprites, 4-bit coverage, RLE encoding and exact mirrored reuse. The manifest carries hashes, drawing rectangles, timing and semantic aliases.
- **Parameters:** layer rectangles, pupil position, mirror flags, background color and keyframe timing describe each performance; aliases bind interaction semantics to shared clips.
- **Playback:** shared idle → entry → complete performance → return. Looping and interruption follow the active semantic timeline.
- **Composition:** background → accents → white eyes → clipped pupils → subtitles and listening overlay.
- **Review:** the workbench decodes the delivered resources for full-speed, half-speed, frame, mirror and source comparisons.

![Interactive expression workbench](docs/images/expression-workbench.png)

Clone the repository and open `docs/product/expression-workbench.html` locally. Select a semantic node, trace its response path, play or scrub the animation, compare editions and export a replacement draft. The review pages include their playback data for offline use.

## Production and validation

The two skills provide the detailed production commands. Start with the matching source package and keep its AFM and manifest together.

```sh
python -m pip install -r requirements.txt
python skills/airboat-expression-workflow/scripts/inspect_pack.py --pack-directory assets/square-pop
python skills/airboat-expression-workflow/scripts/inspect_pack.py --pack-directory assets/contour-review
python tests/validate_release.py
```

[GitHub Actions](https://github.com/404-NOT-FOUND-ERROR/Face_Expression_Parametric_Workbench/actions) runs asset, pixel, transition, overlay and browser checks. [Production records](output/imagegen/) retain artwork, GIFs, prompts and generation parameters; [AFM specification](docs/product/layered-expressions.en.md) describes the encoding and compositor contract.

## Projects and credits

[UNION Airship](https://github.com/404-NOT-FOUND-ERROR/ESP-UNION-Airship) · [DeskBot Hardware](https://github.com/404-NOT-FOUND-ERROR/DeskBot-Hardware)

[MIT License](LICENSE). Original Espressif EAF assets retain their [upstream license](assets/native/LICENSE.assets), source revision and hashes.
