# Voiceover and captions

Kokoro-82M via `kokoro-onnx`. Voice: am_puck, speed 1.25. Pause between lines: 0.15 s.
In captions, `*` before a word highlights it.

| # | Spoken text (TTS input) | On-screen caption | Length (s) |
|---|---|---|---|
| tg-01 | Does your teen use A I chatbots? Parents and teens answered differently. | Does your teen use AI chatbots? Parents and teens *answered *differently. | 3.435 |
| tg-02 | Pew asked over fourteen hundred U.S. teens, ages thirteen to seventeen, and their parents. | *Pew asked *1,458 U.S. teens, ages *13 to *17, and their parents. | 5.141 |
| tg-03 | About half of parents said their teen uses A I chatbots. | About *half of parents said their teen uses AI chatbots. | 2.816 |
| tg-04 | Then they asked the teens. Sixty-four percent. Thirteen points higher. | Then they asked the teens. *64 *percent. *13 *points higher. | 3.243 |
| tg-05 | Almost three in ten parents weren't sure. Only eighteen percent said no. | Almost *three *in *ten parents *weren't *sure. Only *18% said no. | 3.541 |
| tg-06 | What do teens use it for? More than half have used it to find information, or for schoolwork. | What do teens use it for? *More *than *half have used it to find *information, or for *schoolwork. | 4.544 |
| tg-07 | But about four in ten parents have never talked with their teen about it. | But about *four *in *ten parents have *never talked with their teen about it. | 3.392 |
| tg-08 | Try tonight: ask your teen to show you how they use A I chatbots. Be curious, not judgy. | Try tonight: ask your teen to *show *you how they use AI chatbots. Be *curious, not judgy. | 4.757 |
| tg-09 | Follow Roar pal for more! | Follow *Roarpal for more! | 1.237 |

## Source files (used by the build)
- Captions: `video/src/roarpal/tg-lines.json`
- Spoken text: `video/src/roarpal/tg-texts.json`
- Generated durations and mouth envelopes: `video/src/roarpal/tg-puck.json`

## Regenerate
```bash
python -I tools/make_vo.py --model-dir <kokoro model dir> --voice am_puck --speed 1.25 \
  --lines video/src/roarpal/tg-lines.json --texts video/src/roarpal/tg-texts.json \
  --out-audio video/public/vo/tg-puck --out-json video/src/roarpal/tg-puck.json
```
