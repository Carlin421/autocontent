# Voiceover and captions

Kokoro-82M via `kokoro-onnx`. Voice: am_puck, speed 1.25. Pause between lines: 0.15 s. In captions, `*` before a word highlights it.

| # | Spoken text (TTS input) | On-screen caption | Length (s) |
|---|---|---|---|
| sp-01 | Same lessons, same minutes. So why did kids remember almost three times as many words? | Same lessons, same minutes. So why did kids remember almost *three *times *as *many words? | 4.736 |
| sp-02 | Researchers worked with thirty-nine fifth graders in two Canadian classrooms. | Researchers worked with *39 *fifth *graders in two Canadian classrooms. | 3.925 |
| sp-03 | Their teacher taught hard new words, like gregarious, and tacit. | Their teacher taught hard new words, like *"gregarious" and *"tacit." | 2.923 |
| sp-04 | Some words were taught twice, back to back. | Some words were taught *twice, *back *to *back. | 1.749 |
| sp-05 | Other words were taught once, then again one week later. | Other words were taught once, then again *one *week *later. | 2.517 |
| sp-06 | Five weeks later, kids wrote down what each word meant. | *Five *weeks later, kids wrote down what each word meant. | 2.453 |
| sp-07 | Back to back: seven and a half percent. Spread out: about twenty-one percent. | Back to back: *7.5%. Spread out: about *21%. | 3.584 |
| sp-08 | Try this: review this week's words again next week, instead of twice today. | Try this: review this week's words again *next *week, instead of twice today. | 3.755 |
| sp-09 | Follow Roar pal for more! | Follow *Roarpal for more! | 1.237 |

## Regenerate
```bash
python -I tools/make_vo.py --model-dir <kokoro model dir> --voice am_puck --speed 1.25 \
  --lines video/src/roarpal/sp-lines.json --texts video/src/roarpal/sp-texts.json \
  --out-audio video/public/vo/sp-puck --out-json video/src/roarpal/sp-puck.json
```
