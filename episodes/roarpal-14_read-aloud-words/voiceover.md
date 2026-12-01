# Voiceover and captions

Kokoro-82M via `kokoro-onnx`. Voice: am_puck, speed 1.25. Pause between lines: 0.15 s. In captions, `*` before a word highlights it.

| # | Spoken text (TTS input) | On-screen caption | Length (s) |
|---|---|---|---|
| ra-01 | One book daily: nearly three hundred thousand words before kindergarten. | One book daily: nearly *300,000 words before kindergarten. | 3.627 |
| ra-02 | You may have heard, one point four million words. Here's where that number comes from. | You may have heard *"1.4 *million *words." Here's where that number comes from. | 3.904 |
| ra-03 | Ohio State researchers counted every word in sixty popular children's books. | Ohio State researchers counted every word in *60 popular children's books. | 4.331 |
| ra-04 | Then they did the math: words per book, times books per week, birth to five. | Then they did the math: words per book, times books per week, *birth *to *five. | 3.648 |
| ra-05 | Never read to: about forty-six hundred words. One book a day: about two hundred ninety-seven thousand. | Never read to: about *4,600 words. One book a day: about *297,000. | 5.355 |
| ra-06 | The one point four million? That's five books a day, compared with never. | The *1.4 *million? That's *five *books *a *day, compared with never. | 3.392 |
| ra-07 | These are estimates of words heard, not vocabulary tests. Talking about pictures wasn't even counted. | These are *estimates of words heard, not vocabulary tests. Talking about pictures wasn't even counted. | 5.397 |
| ra-08 | Try this: one picture book a day, then chat about the pictures together. | Try this: *one picture book a day, then *chat about the pictures together. | 3.477 |
| ra-09 | Follow Roar pal for more! | Follow *Roarpal for more! | 1.237 |

## Regenerate
```bash
python -I tools/make_vo.py --model-dir <kokoro model dir> --voice am_puck --speed 1.25 \
  --lines video/src/roarpal/ra-lines.json --texts video/src/roarpal/ra-texts.json \
  --out-audio video/public/vo/ra-puck --out-json video/src/roarpal/ra-puck.json
```
