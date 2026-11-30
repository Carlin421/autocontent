# Voiceover and captions

Kokoro-82M via `kokoro-onnx`. Voice: am_puck, speed 1.25. Pause between lines: 0.15 s. In captions, `*` before a word highlights it.

| # | Spoken text (TTS input) | On-screen caption | Length (s) |
|---|---|---|---|
| kc-01 | When kids need help, who would they ask first: a grown-up, or A I? | When kids need help, who *would they ask first: a *grown-up, or *AI? | 3.179 |
| kc-02 | Common Sense Media surveyed over twelve hundred U.S. kids, ages nine to seventeen. | *Common *Sense *Media surveyed *1,204 U.S. kids, ages *9 to *17. | 5.013 |
| kc-03 | Good news first: for health questions, seventy-three percent would ask a trusted adult first. | Good news first: for *health questions, *73% would ask a trusted adult first. | 4.608 |
| kc-04 | For feelings and personal problems? Just five percent would pick a chatbot first. | For *feelings and personal problems? Just *5% would pick a chatbot first. | 3.989 |
| kc-05 | Homework is different. Twenty-three percent would ask a chatbot first. | *Homework is different. *23% would ask a chatbot first. | 3.392 |
| kc-06 | That's fourteen percent of nine-to-twelve-year-olds, and thirty-eight percent of older teens. | That's *14% of 9-to-12-year-olds, and *38% of older teens. | 4.245 |
| kc-07 | And forty-four percent of kids say no parent has talked with them about using A I safely. | And *44% of kids say no parent has talked with them about using AI *safely. | 4.608 |
| kc-08 | Try this tonight: ask your kid when they'd ask A I, and when they'd ask you. | Try this tonight: ask your kid when they'd ask *AI, and when they'd ask *you. | 3.285 |
| kc-09 | Follow Roar pal for more! | Follow *Roarpal for more! | 1.237 |

## Regenerate
```bash
python -I tools/make_vo.py --model-dir <kokoro model dir> --voice am_puck --speed 1.25 \
  --lines video/src/roarpal/kc-lines.json --texts video/src/roarpal/kc-texts.json \
  --out-audio video/public/vo/kc-puck --out-json video/src/roarpal/kc-puck.json
```
