# Voiceover and captions

Kokoro-82M via `kokoro-onnx`. Voice: am_puck, speed 1.25. Pause between lines: 0.15 s. In captions, `*` before a word highlights it.

| # | Spoken text (TTS input) | On-screen caption | Length (s) |
|---|---|---|---|
| pt-01 | Quizzing kids on something before they've learned it? It can help, with one catch. | Quizzing kids on something *before they've learned it? It can help, with *one *catch. | 3.456 |
| pt-02 | Researchers in Singapore ran two experiments with kids ages five and six. | Researchers in Singapore ran *two experiments with kids ages *5 and *6. | 4.16 |
| pt-03 | Before a science story, kids got questions like: what's the hot liquid inside the Earth called? | Before a science story, kids got questions like: what's the hot liquid inside the *Earth called? | 4.715 |
| pt-04 | Their guesses? Basically all wrong. Then the grown-up told them the right answer: magma. | Their guesses? Basically all *wrong. Then the grown-up told them the right answer: *magma. | 4.181 |
| pt-05 | Then they heard the story and took a quiz. Guess, then answer: sixty percent correct. | Then they heard the story and took a quiz. Guess, then answer: *60% correct. | 3.989 |
| pt-06 | After free drawing instead? Thirty-six percent. | After free *drawing instead? *36%. | 2.219 |
| pt-07 | The catch: the answer had to come right away. And gains showed only on the questions asked. | The catch: the answer had to come *right *away. And gains showed only on the *questions *asked. | 4.523 |
| pt-08 | Try this: before a story, ask two or three questions. Let them guess, then tell them right away. | Try this: before a story, ask two or three questions. Let them guess, then *tell them right away. | 4.843 |
| pt-09 | Follow Roar pal for more! | Follow *Roarpal for more! | 1.237 |

## Regenerate
```bash
python -I tools/make_vo.py --model-dir <kokoro model dir> --voice am_puck --speed 1.25 \
  --lines video/src/roarpal/pt-lines.json --texts video/src/roarpal/pt-texts.json \
  --out-audio video/public/vo/pt-puck --out-json video/src/roarpal/pt-puck.json
```
