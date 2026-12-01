# Roarpal #10: Most kids still ask a trusted adult first. Homework is the exception.

| | |
|---|---|
| Status | v3 (review fixes + hook v2 + retention pass), waiting for the owner's check |
| Series | AI & school |
| Video | `production/renders/roarpal-10_kids-chatbots_v3_puck.mp4` |
| Composition | `video/src/roarpal/eps/kids-chatbots.ts` on the episode engine (`video/src/roarpal/Engine.tsx`), id `roarpal-kids-chatbots-puck` |
| Source | Common Sense Media (2026), AI Use by Tweens and Teens |

## 台灣繁中版

[錄音稿](zh-recording-script.md)共九段。[暫用配音預覽](../../production/renders/roarpal-10_kids-chatbots_zh_placeholder-voice.mp4)可用來對照畫面與語速。正式版等 Carlin 錄音。

從專案根目錄分段並輸出正式版。把第一行的檔名換成這集實際的錄音檔。

```bash
python -I tools/split_recording.py recording.m4a --lines video/src/roarpal/kc-zh-lines.json --out-audio video/public/vo/kc-zh --out-json video/src/roarpal/kc-zh.json
tools/render.sh roarpal-kids-chatbots-zh production/renders/roarpal-10_kids-chatbots_zh_v1.mp4
```

## Files
- `script.md`: verified facts with quotes, caveats, script draft.
- `voiceover.md`: TTS input, captions, regenerate command.
- `post-copy.md`: YouTube, IG copy.
- `reviews/`: v1 reviews (A, B) and the synthesis; v2 applies the fixes.
