# Voiceover and captions

The narrator is Kokoro-82M (local TTS, Apache-2.0) via `kokoro-onnx`.
Voice: am_puck, speed 1.25 (main). af_heart was also rendered for EXP-002. The spoken text can differ from the caption (numbers are spelled out so the TTS reads them right).
In captions, `*` before a word highlights it. Pause between lines: 0.15 s (`GAP` in the composition).
Speed history: 1.08 until 2026-11-30, then 1.25 (owner: faster pacing).

| # | Spoken text (TTS input) | On-screen caption | Length (s) |
|---|---|---|---|
| te-01 | Reading something fourteen times lost to reading it three times. Do you know why? | Reading something *14 *times lost to reading it *3 *times. Do you know *why?* | 3.904 |
| te-02 | In a study from two thousand six, college students learned a short passage. | In a *2006* study, college students learned a short passage. | 3.541 |
| te-03 | Group A just reread it. Over and over. About fourteen times. | Group A just *reread* it. Over and over. About *14 *times. | 3.179 |
| te-04 | Group B read it about three times, then wrote down everything they could remember. | Group B read it about *3 *times, then *wrote *down everything they could remember. | 3.776 |
| te-05 | Five minutes later, the rereaders were ahead. | *5 *minutes later, the rereaders were *ahead.* | 1.899 |
| te-06 | But one week later, Group B remembered sixty one percent. The rereaders? Just forty. | But *1 *week later, Group B remembered *61%.* The rereaders? Just *40%.* | 4.395 |
| te-07 | Pulling memories out of your brain is what makes them stick. It's called retrieval practice. | *Pulling *memories *out of your brain is what makes them stick. It's called *retrieval *practice. | 4.288 |
| te-08 | So next time, close the book and try to remember it. That's where the learning happens. | So next time, *close *the *book and try to *remember it. That's where the learning happens. | 3.904 |
| te-09 | Follow Roar pal for more science of learning! | Follow *Roarpal for more science of learning! | 2.027 |

## Source files (used by the build)
- Captions: `video/src/roarpal/te-lines.json`
- Spoken text: `video/src/roarpal/te-texts.json`
- Generated durations and mouth envelopes: `video/src/roarpal/te-puck.json`

## Regenerate
```bash
python -I tools/make_vo.py --model-dir <kokoro model dir> --voice am_puck --speed 1.25 \
  --lines video/src/roarpal/te-lines.json --texts video/src/roarpal/te-texts.json \
  --out-audio video/public/vo/puck --out-json video/src/roarpal/te-puck.json
```
Models: `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the GitHub release thewh1teagle/kokoro-onnx `model-files-v1.0`.
