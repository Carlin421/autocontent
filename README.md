# Roarpal / 吼伴: short-form video lab

Short videos (YouTube Shorts and Instagram Reels) where Roarpal, an orange baby dinosaur, explains learning science and AI-in-school research for teachers and parents.
English version for the US; a Chinese version for Taiwan uses the same visuals with a human-recorded narration.

Every video is built from one verified, sourced fact. Scripts, voiceover text, prompts, reviews and post copy are all kept in this repo so anyone on the team can see how a video was made and make the next one.

## Where things are

| Folder | What's inside |
|---|---|
| `episodes/` | **One folder per video**: `README.md` (status, files), `script.md` (facts + quotes + sources + script), `voiceover.md` (exact TTS text and captions), `post-copy.md` (YouTube / IG / Threads text), `zh-recording-script.md` (Chinese lines), `reviews/`. Start a new one from `episodes/_template/`. |
| `prompts/` | Reusable prompts: image prompts for the mascot, the review prompt and rubric, the ChatGPT image-session prompt. |
| `strategy/` | Audience, brand, content plan, video calendar. |
| `production/copy/` | Channel-level copy: IG bio, YouTube description, intro carousel caption, posting notes. |
| `production/assets/` | Brand images (avatar, banner, covers, carousel) and mascot source images. |
| `production/renders/` | Finished videos. |
| `video/` | Remotion (React) project that renders the videos. One composition per episode in `video/src/roarpal/`. |
| `tools/` | Scene preview sheets (`preview.sh`), voiceover (`make_vo.py`), owner recordings → per-line audio (`split_recording.py`), render + loudness (`render.sh`), sound effects, name checks. |
| `knowledge/` | Motion design standards used in reviews. |
| `project-state.md` | Running log of decisions, status and open questions. |

## Episodes

| # | Topic | Status |
|---|---|---|
| 01 | [Reading it 14× lost to reading it 3×](episodes/roarpal-01_testing-effect/) (retrieval practice) | final |
| 02 | [Teachers using AI weekly get ~6 weeks a year back](episodes/roarpal-02_ai-six-weeks/) (Gallup 2025) | reviewed, ready for owner check |
| 03 | [Parents think ~half of teens use AI chatbots; teens say 64%](episodes/roarpal-03_teens-ai-gap/) (Pew 2026) | reviewed, ready for owner check |
| 04 | [I asked AI to make a 3rd-grade fractions game](episodes/roarpal-04_ai-fractions-test/) (our own test) | waiting for the ChatGPT test run |
| 05 | [Spread it out: almost 3× the words](episodes/roarpal-05_spacing/) (Sobel et al. 2011, 5th graders) | EN v2, ZH preview ready |
| 06 | [Myth check: pen vs laptop notes](episodes/roarpal-06_laptop-notes-myth/) (Mueller & Oppenheimer 2014; Urry et al. 2021) | EN v2, ZH preview ready |
| 07 | [Same problems, shuffled: 38% → 61%](episodes/roarpal-07_interleaving/) (Rohrer et al. 2020, 7th grade) | EN v2, ZH preview ready |
| 08 | [Quiz before the lesson, with one catch](episodes/roarpal-08_pretesting/) (Yu et al. 2025, ages 5–6) | EN v2, ZH preview ready |
| 10 | [Most kids ask a trusted adult first; homework is the exception](episodes/roarpal-10_kids-chatbots/) (Common Sense Media 2026) | EN v2, ZH preview ready |
| 11 | [Do learning games work? The honest answer](episodes/roarpal-11_learning-games/) (Clark et al. 2016; Tokac et al. 2019) | EN v2, ZH preview ready |

Chinese previews for #1–#3, #5–#8, #10 and #11 use placeholder narration. Each episode folder contains a Taiwanese Mandarin recording script for the owner.
New episodes are built on the episode engine: `video/src/roarpal/Engine.tsx` + one config in `video/src/roarpal/eps/`.

Upcoming topics: `strategy/video-calendar.md`.

## How a video is made
1. **Research**: pick one surprising finding, read the original paper or report, and quote it in `script.md`. Never use a number you can't point to.
2. **Script**: 8–10 short lines; hook first, a "try this" near the end, "Follow Roarpal" last.
3. **Voiceover**: Kokoro-82M local TTS (Apache-2.0), voice `am_puck`, **speed 1.25**, 0.15 s between lines (the owner wants fast pacing). See any `voiceover.md` for the command.
4. **Build**: copy the previous composition, change the per-scene layout (`CFG`), headline and visuals; register it in `video/src/Root.tsx`.
5. **Render**: `tools/render.sh <composition-id> production/renders/<file>.mp4` (1080×1920, 30 fps, -14 LUFS).
6. **Review**: two different AI reviewers with `prompts/review-prompt.md`, then a synthesis; at most two fix rounds.
7. **Copy**: `post-copy.md` and the Chinese recording script.

## Setup
```bash
cd video && npm install
```
Rendering needs a Chromium headless shell (set `REMOTION_BROWSER` to its path) and `ffmpeg`.
Voiceover needs Python with `kokoro-onnx` and `soundfile`, plus the model files `kokoro-v1.0.onnx` and `voices-v1.0.bin` (GitHub release thewh1teagle/kokoro-onnx `model-files-v1.0`).

## Rules
- Nothing is published automatically; a person posts every video.
- Facts must come from the original source, quoted in the episode's `script.md`.
- Third-party assets: fonts are OFL (`video/public/fonts/`); mascot images are our own.
