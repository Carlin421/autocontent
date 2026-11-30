# Voiceover and captions

Kokoro-82M via `kokoro-onnx`. Voice: am_puck, speed 1.25. Pause between lines: 0.15 s. In captions, `*` before a word highlights it.

| # | Spoken text (TTS input) | On-screen caption | Length (s) |
|---|---|---|---|
| lg-01 | Learning games make kids learn more. True, or hype? | Learning games make kids learn more. *True, or *hype? | 2.389 |
| lg-02 | Researchers pooled fifty-seven studies of students, from kindergarten to college. | Researchers pooled *57 studies of students, from kindergarten to college. | 4.139 |
| lg-03 | Compared with regular lessons, game groups learned a bit more. Real, but modest. | Compared with regular lessons, game groups learned *a *bit *more. Real, but *modest. | 4.181 |
| lg-04 | The catch: a single game session showed no clear benefit. | The catch: a *single game session showed *no *clear benefit. | 2.688 |
| lg-05 | Games played over several sessions beat regular lessons more clearly. | Games played over *several *sessions beat regular lessons more clearly. | 3.584 |
| lg-06 | In the strictest, randomized studies, the edge got smaller. | In the strictest, *randomized studies, the edge got *smaller. | 2.752 |
| lg-07 | For elementary math games, another review found an even smaller boost. | For *elementary *math games, another review found an even smaller boost. | 3.605 |
| lg-08 | Try this: skip the one-off game day. Use the same learning game across several sessions. | Try this: skip the one-off game day. Use the same learning game across *several *sessions. | 4.459 |
| lg-09 | Follow Roar pal for more! | Follow *Roarpal for more! | 1.237 |

## Regenerate
```bash
python -I tools/make_vo.py --model-dir <kokoro model dir> --voice am_puck --speed 1.25 \
  --lines video/src/roarpal/lg-lines.json --texts video/src/roarpal/lg-texts.json \
  --out-audio video/public/vo/lg-puck --out-json video/src/roarpal/lg-puck.json
```
