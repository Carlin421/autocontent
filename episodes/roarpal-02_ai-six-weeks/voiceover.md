# Voiceover and captions

The narrator is Kokoro-82M (local TTS, Apache-2.0) via `kokoro-onnx`.
Voice: am_puck, speed 1.25. The spoken text can differ from the caption (numbers are spelled out so the TTS reads them right).
In captions, `*` before a word highlights it. Pause between lines: 0.15 s (`GAP` in the composition).
Speed history: 1.08 until 2026-11-30, then 1.25 (owner: faster pacing).

| # | Spoken text (TTS input) | On-screen caption | Length (s) |
|---|---|---|---|
| ai-01 | What would you do with six extra weeks every school year? | What would you do with *six *extra *weeks every school year? | 2.539 |
| ai-02 | Gallup surveyed over two thousand U.S. public school teachers in twenty twenty-five. About one in three use A I every week. | Gallup surveyed over *2,000 U.S. public school teachers in *2025. About *one *in *three use AI *every *week. | 7.211 |
| ai-03 | Those weekly users say it saves them about six hours a week. | Those weekly users say it saves them about *six *hours a week. | 3.029 |
| ai-04 | Over a school year, that's about six weeks' worth of time. | Over a school year, that's about *six *weeks' worth of time. | 2.517 |
| ai-05 | Teachers who only use it once a month? About three hours a week. | Teachers who only use it *once *a *month? About *three *hours a week. | 3.115 |
| ai-06 | Where does the time go? Better feedback, lessons for each kid, and getting home to family. | Where does the time go? Better *feedback, lessons for *each *kid, and getting *home to family. | 4.373 |
| ai-07 | Only one in five teachers work at a school with an A I policy. Those schools saved more time. | Only *one *in *five teachers work at a school with an *AI *policy. Those schools saved *more time. | 5.077 |
| ai-08 | Try this week: pick one weekly task, like a worksheet, and let A I draft it first. You stay the teacher. | Try this week: pick *one weekly task, like a worksheet, and let AI *draft it first. *You stay the teacher. | 5.333 |
| ai-09 | Follow Roar pal for more! | Follow *Roarpal for more! | 1.237 |

## Source files (used by the build)
- Captions: `video/src/roarpal/ai-lines.json`
- Spoken text: `video/src/roarpal/ai-texts.json`
- Generated durations and mouth envelopes: `video/src/roarpal/ai-puck.json`

## Regenerate
```bash
python -I tools/make_vo.py --model-dir <kokoro model dir> --voice am_puck --speed 1.25 \
  --lines video/src/roarpal/ai-lines.json --texts video/src/roarpal/ai-texts.json \
  --out-audio video/public/vo/ai-puck --out-json video/src/roarpal/ai-puck.json
```
Models: `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the GitHub release thewh1teagle/kokoro-onnx `model-files-v1.0`.
