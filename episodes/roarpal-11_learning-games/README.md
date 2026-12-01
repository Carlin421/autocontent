# Roarpal #11: Do learning games actually work? The honest answer

| | |
|---|---|
| Status | v3 (review fixes + hook v2 + retention pass), waiting for the owner's check |
| Series | Myth check |
| Video | `production/renders/roarpal-11_learning-games_v3_puck.mp4` |
| Composition | `video/src/roarpal/eps/learning-games.ts` on the episode engine (`video/src/roarpal/Engine.tsx`), id `roarpal-learning-games-puck` |
| Source | Clark, Tanner-Smith & Killingsworth (2016); Tokac, Novak & Thompson (2019) |

## 台灣繁中版

[錄音稿](zh-recording-script.md)共九段。[暫用配音預覽](../../production/renders/roarpal-11_learning-games_zh_placeholder-voice.mp4)可用來對照畫面與語速。正式版等 Carlin 錄音。

從專案根目錄分段並輸出正式版。把第一行的檔名換成這集實際的錄音檔。

```bash
python -I tools/split_recording.py recording.m4a --lines video/src/roarpal/lg-zh-lines.json --out-audio video/public/vo/lg-zh --out-json video/src/roarpal/lg-zh.json
tools/render.sh roarpal-learning-games-zh production/renders/roarpal-11_learning-games_zh_v1.mp4
```

## Files
- `script.md`: verified facts with quotes, caveats, script draft.
- `voiceover.md`: TTS input, captions, regenerate command.
- `post-copy.md`: YouTube, IG copy.
- `reviews/`: v1 reviews (A, B) and the synthesis; v2 applies the fixes.
