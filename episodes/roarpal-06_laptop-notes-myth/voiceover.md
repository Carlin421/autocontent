# Voiceover and captions

Kokoro-82M via `kokoro-onnx`. Voice: am_puck, speed 1.25. Pause between lines: 0.15 s. In captions, `*` before a word highlights it.

| # | Spoken text (TTS input) | On-screen caption | Length (s) |
|---|---|---|---|
| ln-01 | Handwritten notes beat laptops? You've probably heard it. Let's check the evidence. | Handwritten notes beat laptops? You've probably heard it. Let's *check the evidence. | 3.755 |
| ln-02 | In twenty fourteen, sixty-five college students watched a TED talk, taking notes on laptops or by hand. | In *2014, *65 college students watched a TED talk, taking notes on laptops or by hand. | 5.995 |
| ln-03 | Laptop notes were longer, and copied more of the speaker's exact words. | Laptop notes were *longer, and copied more of the speaker's *exact *words. | 3.733 |
| ln-04 | And on the big-idea questions, the laptop group scored lower. The headlines loved it. | And on the big-idea questions, the laptop group scored *lower. The headlines loved it. | 4.352 |
| ln-05 | In twenty twenty-one, a team at Tufts redid the study with one hundred forty-two students. | In *2021, a team at Tufts *redid the study with *142 students. | 4.672 |
| ln-06 | Laptop notes were still longer and more word-for-word. But quiz scores? No real difference. | Laptop notes were still longer and more word-for-word. But quiz scores? *No *real *difference. | 4.779 |
| ln-07 | Across eight similar studies, the gap was near zero. Not "laptops win." Just no clear winner. | Across *eight similar studies, the gap was *near *zero. Not "laptops win." Just no clear winner. | 5.12 |
| ln-08 | Try this: skip the pen-versus-laptop fight. After notes, close them and explain it from memory. | Try this: skip the pen-versus-laptop fight. After notes, *close *them and *explain it from memory. | 5.077 |
| ln-09 | Follow Roar pal for more! | Follow *Roarpal for more! | 1.237 |

## Regenerate
```bash
python -I tools/make_vo.py --model-dir <kokoro model dir> --voice am_puck --speed 1.25 \
  --lines video/src/roarpal/ln-lines.json --texts video/src/roarpal/ln-texts.json \
  --out-audio video/public/vo/ln-puck --out-json video/src/roarpal/ln-puck.json
```
