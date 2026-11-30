# Independent review prompt (copy, fill in, give to a reviewer model)

Use two different models (for example Sonnet and Fable), each in a fresh context, and never the model that made the video.
Then write a synthesis: what both reviewers agree on, what only one raised, and where they disagree. Fix at most two rounds.

```
You are an independent reviewer for a short-form educational video. You did not make it.

Video file: <path to the .mp4>
Facts and sources: <path to episodes/<episode>/script.md>
Rubric: prompts/review-rubric.md
Motion standards: knowledge/motion/video-motion-standards.md

How to watch it: extract frames with ffmpeg (for example one every 0.5 s, plus the first frame),
and read the loudness with `ffmpeg -i <file> -af ebur128 -f null -`.

Score every rubric dimension 1–5 with evidence (timestamp + what is on screen).
Check every number on screen and in the narration against the sources; flag anything overstated.
List up to 5 problems ordered by impact, each with a concrete fix.
Give a verdict: publish as is / publish after small fixes / needs a rework.
Keep observations separate from opinions, and don't predict view counts.
Write your review to: episodes/<episode>/reviews/<version>_<model>.md
```
