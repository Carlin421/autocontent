# Voiceover and captions

Kokoro-82M via `kokoro-onnx`. Voice: am_puck, speed 1.25. Pause between lines: 0.15 s. In captions, `*` before a word highlights it.

| # | Spoken text (TTS input) | On-screen caption | Length (s) |
|---|---|---|---|
| il-01 | Same math problems, just mixed up. Could that really raise test scores? | Same math problems, just *mixed *up. Could that really raise test scores? | 3.648 |
| il-02 | Researchers tested this in fifty-four seventh-grade math classes in Florida. | Researchers tested this in *54 seventh-grade math classes in Florida. | 4.181 |
| il-03 | Some classes practiced the usual way: one type of problem at a time. | Some classes practiced the usual way: *one *type of problem at a time. | 3.627 |
| il-04 | Other classes got the same problems, mixed so the type kept changing. | Other classes got the same problems, *mixed so the type kept changing. | 3.648 |
| il-05 | Four months of practice, a review, then a surprise test a month later. | *Four *months of practice, a review, then a *surprise *test a month later. | 3.243 |
| il-06 | One type at a time: thirty-eight percent. Mixed: sixty-one percent. | One type at a time: *38%. Mixed: *61%. | 3.456 |
| il-07 | Most teachers said mixing took longer and felt a bit harder. The idea: kids must pick a strategy. | Most teachers said mixing took *longer and felt a bit *harder. The idea: kids must *pick a strategy. | 5.44 |
| il-08 | Try this: after practicing a new skill, mix in a few older problem types. | Try this: after practicing a new skill, *mix *in a few older problem types. | 3.883 |
| il-09 | Follow Roar pal for more! | Follow *Roarpal for more! | 1.237 |

## Regenerate
```bash
python -I tools/make_vo.py --model-dir <kokoro model dir> --voice am_puck --speed 1.25 \
  --lines video/src/roarpal/il-lines.json --texts video/src/roarpal/il-texts.json \
  --out-audio video/public/vo/il-puck --out-json video/src/roarpal/il-puck.json
```
