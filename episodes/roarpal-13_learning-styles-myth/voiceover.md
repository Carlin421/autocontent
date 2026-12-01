# Voiceover and captions

Kokoro-82M via `kokoro-onnx`. Voice: am_puck, speed 1.25. Pause between lines: 0.15 s. In captions, `*` before a word highlights it.

| # | Spoken text (TTS input) | On-screen caption | Length (s) |
|---|---|---|---|
| ls-01 | Nearly nine in ten educators believe this. The evidence? Weak. | Nearly *nine *in *ten educators believe this. The evidence? *Weak. | 3.371 |
| ls-02 | The idea: visual learners get pictures, auditory learners get listening, and everyone learns more. | The idea: *visual learners get pictures, *auditory learners get listening, and everyone learns more. | 5.099 |
| ls-03 | Thirty-seven surveys, over fifteen thousand educators. Eighty-nine percent agreed. | *37 surveys, over *15,000 educators. *89% agreed. | 4.544 |
| ls-04 | Here's the fair part: kids really do have preferences. That's not in dispute. | Here's the fair part: kids really do have *preferences. That's not in dispute. | 3.776 |
| ls-05 | Scientists set the fair test: sort students by style, teach each way, same test. | Scientists set the *fair *test: sort students by style, teach each way, same test. | 4.331 |
| ls-06 | Each style must do best with its own method. They found virtually no such evidence. | Each style must do best with its own method. They found *virtually *no such evidence. | 4.352 |
| ls-07 | A twenty twenty-four meta-analysis: a small average edge, but only one in four results fit. | A *2024 meta-analysis: a small average edge, but only *one *in *four results fit. | 5.099 |
| ls-08 | Try this: skip the style quiz. Give every student pictures and words together. | Try this: skip the style quiz. Give every student *pictures *and *words together. | 4.117 |
| ls-09 | Follow Roar pal for more! | Follow *Roarpal for more! | 1.237 |

## Regenerate
```bash
python -I tools/make_vo.py --model-dir <kokoro model dir> --voice am_puck --speed 1.25 \
  --lines video/src/roarpal/ls-lines.json --texts video/src/roarpal/ls-texts.json \
  --out-audio video/public/vo/ls-puck --out-json video/src/roarpal/ls-puck.json
```
