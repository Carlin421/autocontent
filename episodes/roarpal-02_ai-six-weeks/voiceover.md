# Voiceover and captions

The narrator is Kokoro-82M (local TTS, Apache-2.0) via `kokoro-onnx`.
Voice: am_puck, speed 1.08. The spoken text can differ from the caption (numbers are spelled out so the TTS reads them right).
In captions, `*` before a word highlights it.

| # | Spoken text (TTS input) | On-screen caption | Length (s) |
|---|---|---|---|
| ai-01 | What would you do with six extra weeks every school year? | What would you do with *six *extra *weeks every school year? | 2.773 |
| ai-02 | In a twenty twenty-five Gallup survey, over two thousand U.S. public school teachers told us how they use AI. | In a *2025 Gallup survey, over *2,000 U.S. public school teachers told us how they use AI. | 7.36 |
| ai-03 | Teachers who use AI every week say it saves them about six hours a week. | Teachers who use AI *every *week say it saves them about *six *hours a week. | 4.501 |
| ai-04 | Over a school year, that adds up to about six weeks. | Over a school year, that adds up to about *six *weeks. | 2.709 |
| ai-05 | Teachers who only use it once a month? About three hours. | Teachers who only use it *once *a *month? About *three *hours. | 3.093 |
| ai-06 | Where does the time go? Better feedback, lessons for each kid, and getting home to family. | Where does the time go? Better *feedback, lessons for *each *kid, and getting *home to family. | 4.821 |
| ai-07 | But only one in five teachers work at a school with an A I policy. | But only *one *in *five teachers work at a school with an *AI *policy. | 3.797 |
| ai-08 | Try this week: pick one weekly task, like a worksheet, and let A I draft it first. You stay the teacher. | Try this week: pick *one weekly task, like a worksheet, and let AI *draft it first. *You stay the teacher. | 6.037 |
| ai-09 | Follow Roar pal for more! | Follow *Roarpal for more! | 1.429 |

## Source files (used by the build)
- Captions: `video/src/roarpal/ai-lines.json`
- Spoken text: `video/src/roarpal/ai-texts.json`
- Generated durations and mouth envelopes: `video/src/roarpal/ai-puck.json`

## Regenerate
```bash
python -I tools/make_vo.py --model-dir <kokoro model dir> --voice am_puck --speed 1.08 \
  --lines video/src/roarpal/ai-lines.json --texts video/src/roarpal/ai-texts.json \
  --out-audio video/public/vo/ai-puck --out-json video/src/roarpal/ai-puck.json
```
Models: `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the GitHub release thewh1teagle/kokoro-onnx `model-files-v1.0`.
