# Voiceover and captions

Kokoro-82M via `kokoro-onnx`. Voice: am_puck, speed 1.25. Pause between lines: 0.15 s. In captions, `*` before a word highlights it.

| # | Spoken text (TTS input) | On-screen caption | Length (s) |
|---|---|---|---|
| lg-01 | Learning games make kids learn more. True, or hype? | Learning games make kids learn more. *True, or *hype? | 2.389 |
| lg-02 | Researchers pooled fifty-seven studies of students, from kindergarten to college. | Researchers pooled *57 studies of students, from kindergarten to college. | 4.139 |
| lg-03 | Compared with regular lessons, game groups learned a bit more. Real, but modest. | Compared with regular lessons, game groups learned *a *bit *more. Real, but *modest. | 4.181 |
| lg-04 | The catch: a single game session showed no clear benefit. | The catch: a *single game session showed *no *clear benefit. | 2.688 |
| lg-05 | Games played over several sessions beat regular lessons more clearly. | Games played over *several *sessions beat regular lessons more clearly. | 3.584 |
| lg-06 | In randomized studies, the edge got smaller. In the few strictest ones, it was about zero. | In randomized studies, the edge got *smaller. In the few *strictest ones, it was about *zero. | 4.693 |
| lg-07 | For elementary math games, another review found a small boost, maybe close to zero. | For *elementary *math games, another review found a small boost, maybe close to *zero. | 4.437 |
| lg-08 | Try this: treat games as a small extra. If you use one, plan more than one session. | Try this: treat games as a *small *extra. If you use one, plan *more *than *one session. | 4.309 |
| lg-09 | Follow Roar pal for more! | Follow *Roarpal for more! | 1.237 |

## Regenerate
```bash
python -I tools/make_vo.py --model-dir <kokoro model dir> --voice am_puck --speed 1.25 \
  --lines video/src/roarpal/lg-lines.json --texts video/src/roarpal/lg-texts.json \
  --out-audio video/public/vo/lg-puck --out-json video/src/roarpal/lg-puck.json
```
