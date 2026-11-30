# Roarpal #1: Reading it 14 times lost to reading it 3 times

| | |
|---|---|
| Status | final (v8: faster pacing, all poses model B), ready to post |
| Linear | ZAN-24 (review), ZAN-28 (posting), ZAN-31 (Chinese version) |
| Final video | `production/renders/roarpal-01_testing-effect_v8_puck.mp4` (Heart voice variant: `..._v8_heart.mp4`) |
| Cover | `production/assets/brand/cover-roarpal-01.png` |
| Composition | `video/src/roarpal/TestingEffect.tsx` (ids `roarpal-testing-effect-puck` / `-heart`) |
| Source | Roediger & Karpicke (2006), Psychological Science 17(3), 249–255 |

## Files
- `script.md`: facts, quotes, script and version history (v2–v7).
- `voiceover.md`: TTS input, captions, regenerate command.
- `post-copy.md`: YouTube, IG, Threads copy.
- `zh-recording-script.md`: Chinese recording lines.
- `EXP-002_voice-puck-vs-heart.md`: voice A/B test.
- `reviews/`: Sonnet and Fable reviews of v2 and the synthesis.

## Chinese version (Taiwan)
- Composition: `roarpal-testing-effect-zh` (same file, `voice: 'zh'`): Chinese captions and on-screen text in jf open 粉圓.
- Captions: `video/src/roarpal/te-zh-lines.json` (spaces split the word-by-word reveal; they are not shown).
- **Current audio is a placeholder** (Kokoro `zm_yunxi`, mainland accent) so timing and mouth movement can be checked: `production/renders/roarpal-01_testing-effect_zh_placeholder-voice.mp4`. Do not post it.
- When the owner's recording arrives:
  `python tools/split_recording.py <recording> --lines video/src/roarpal/te-zh-lines.json --out-audio video/public/vo/zh --out-json video/src/roarpal/te-zh.json`
  then `tools/render.sh roarpal-testing-effect-zh production/renders/roarpal-01_testing-effect_zh_v1.mp4`.
