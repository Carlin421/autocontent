# Voiceover and captions

Kokoro-82M via `kokoro-onnx`. Voice: am_puck, speed 1.25. Pause between lines: 0.15 s. In captions, `*` before a word highlights it.

| # | Spoken text (TTS input) | On-screen caption | Length (s) |
|---|---|---|---|
| gm-01 | Growth mindset lessons? The biggest studies found surprisingly small effects. | Growth mindset lessons? The biggest studies found surprisingly *small effects. | 3.819 |
| gm-02 | The idea: teach students their brain grows with effort, and grades should rise. | The idea: teach students their brain *grows with effort, and grades should rise. | 3.84 |
| gm-03 | A twenty eighteen meta-analysis pooled forty-three results, from over fifty-seven thousand students. | A *2018 meta-analysis pooled *43 results, from over *57,000 students. | 5.184 |
| gm-04 | Thirty-seven of forty-three showed no clear effect. A later review's best studies: near zero. | *37 of *43 showed no clear effect. A later review's best studies: *near *zero. | 4.885 |
| gm-05 | Then a national U.S. experiment: over twelve thousand ninth graders, under one hour online. | Then a national U.S. experiment: over *12,000 ninth graders, under one hour online. | 5.099 |
| gm-06 | Lower achievers gained a tenth of a grade point. Fewer were estimated to get D or F averages. | Lower achievers gained a *tenth of a grade point. Fewer were estimated to get *D or *F averages. | 5.525 |
| gm-07 | Gains were biggest where classmates chose harder problems. That link wasn't tested directly. | Gains were biggest where classmates chose *harder problems. That link wasn't *tested directly. | 4.843 |
| gm-08 | Try this: make choosing the hard problem normal in your class, not just a poster. | Try this: make choosing the *hard *problem normal in your class, not just a poster. | 4.032 |
| gm-09 | Follow Roar pal for more! | Follow *Roarpal for more! | 1.237 |

## Regenerate
```bash
python -I tools/make_vo.py --model-dir <kokoro model dir> --voice am_puck --speed 1.25 \
  --lines video/src/roarpal/gm-lines.json --texts video/src/roarpal/gm-texts.json \
  --out-audio video/public/vo/gm-puck --out-json video/src/roarpal/gm-puck.json
```
