# Roarpal #8: Quiz before the lesson? It helps, with one catch

| | |
|---|---|
| Status | v3 (review fixes + hook v2 + retention pass), waiting for the owner's check |
| Series | Learning science |
| Video | `production/renders/roarpal-08_pretesting_v3_puck.mp4` |
| Composition | `video/src/roarpal/eps/pretesting.ts` on the episode engine (`video/src/roarpal/Engine.tsx`), id `roarpal-pretesting-puck` |
| Source | Yu, Heng, Arden-Gardner, Ding & Pan (2025), Learning and Instruction |

## 台灣繁中版

[錄音稿](zh-recording-script.md)共九段。[暫用配音預覽](../../production/renders/roarpal-08_pretesting_zh_placeholder-voice.mp4)可用來對照畫面與語速。正式版等 Carlin 錄音。

從專案根目錄分段並輸出正式版。把第一行的檔名換成這集實際的錄音檔。

```bash
python -I tools/split_recording.py recording.m4a --lines video/src/roarpal/pt-zh-lines.json --out-audio video/public/vo/pt-zh --out-json video/src/roarpal/pt-zh.json
tools/render.sh roarpal-pretesting-zh production/renders/roarpal-08_pretesting_zh_v1.mp4
```

## Files
- `script.md`: verified facts with quotes, caveats, script draft.
- `voiceover.md`: TTS input, captions, regenerate command.
- `post-copy.md`: YouTube, IG copy.
- `reviews/`: v1 reviews (A, B) and the synthesis; v2 applies the fixes.
