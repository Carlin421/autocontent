# Project State

_Last updated: 2026-11-30_

## Growth stance (owner, 2026-11-30)
- Early goal: **maximum exposure and traffic**. Post often, on every short-video platform, and test fast.
- **Chinese version** (Taiwan): separate account; the owner records the Chinese narration; captions in the jf open 粉圓 font (`video/public/fonts/huninn.ttf`, OFL). Recording script for #1: `episodes/roarpal-01_testing-effect/zh-recording-script.md`.

## Update 2026-12-01 (afternoon)
- #1 was posted by the owner (old template); reach was weak ("沒有抓到眼球"). Decision: leave #1 as is, improve from #2 on.
- New hook + mid-video retention pass applied to #2 (v5), #3 (v4), #5–#8, #10, #11 (v3). Rules and sources: `knowledge/hooks/hook-playbook.md`.
- Owner's verdict on the new visuals: "有比較好一些". Next: compare skip rate / viewed-vs-swiped against #1 once posted.

## Handoff (2026-12-01)
- `AGENTS.md` at the repo root is the handoff for any agent taking over: rules, status table, next tasks, how to build an episode, setup.

## Status (2026-11-30)
- **Video #1 final:** `production/renders/roarpal-01_testing-effect_v8_puck.mp4` (Puck voice, faster pacing, all mascot poses model B). Title, description and sources: `episodes/roarpal-01_testing-effect/script.md`. Heart version is the EXP-002 variant.
- **Owner to do before publishing:** USPTO + TIPO trademark checks for Roarpal / 吼伴; buy roarpal.com; reserve @roarpal on YouTube, Instagram, TikTok and Threads; publish video #1; post the Heart version as a Trial Reel.
- **Owner to do (mascot):** generate the model-B talking set, a reading pose and a peeking pose (`prompts/mascot-image-prompts.md`).
- **Video #2 v2:** `production/renders/roarpal-02_ai-six-weeks_v3_puck.mp4` (v2 + faster pacing), review fixes applied (two reviewers: publish after small fixes). Folder: `episodes/roarpal-02_ai-six-weeks/`.
- **Repo layout (owner, 2026-11-30):** shared with the team at `zanny1026/reelscontent`. Every video has its own folder in `episodes/` with script, voiceover text, post copy, Chinese recording script and reviews; reusable prompts are in `prompts/`. Commits are authored by the owner with no AI attribution.
- **Next videos (plan):** Gallup teachers-and-AI (6 weeks a year), Pew parents underestimating teen AI use, an AI hands-on test (see `strategy/content-plan.md`).

## Brand (2026-11-30)
- Leading name: **Roarpal / 吼伴**; mascot: dopey baby T-rex with tiny arms and a giant pencil. Details: `strategy/brand-and-audience.md`.

## Strategy update (2026-11-30, supersedes the generic "Fact Gap" niche)
- The content serves the owner's AI educational game platform for elementary school (in development).
- Market: US, English. Taiwan is handled separately by the owner on Threads.
- Topics: education plus AI. Goal: pre-launch audience, then waitlist sign-ups.
- Plan: `strategy/content-plan.md`. The receipt-lottery video is now a pipeline pilot, not on-strategy content.

## Confirmed decisions
- Pacing (owner, 2026-11-30): faster narration for every video. Kokoro speed 1.25 (was 1.08), 0.15 s between lines (was 0.3). #1 re-rendered as v8, #2 as v3.
- Market: English-language, global audience.
- Positioning (X): "Data proves what you didn't know" — every video is built on one surprising, sourced number or fact.
- No face on camera. Voice cloning of the owner's voice is acceptable later (not set up yet).
- Avoid or stay neutral on sensitive topics (politics / cross-strait, medical advice, investment advice).
- Primary platform: YouTube Shorts; cross-post to Instagram Reels (use Trial Reels for A/B tests). TikTok depends on account-region reach.
- No automatic public publishing. The owner publishes manually.

## Experiment arms (pending first production run)
1. Fresh data: newly released reports and studies.
2. Asia information gap: facts that are well known in Chinese, Japanese, or Korean sources but rarely covered in English.
3. AI hands-on tests: real experiments, not AI news.

## Owner feedback (2026-11-30)
- Prefers tone C (playful); wants question hooks such as "Do you know why?".
- Likes the current visual style (dark background, yellow accents, bold condensed type); wants more signature animation.
- Wants an AI review step: done with an independent subagent and `prompts/review-rubric.md`.

## Progress
- Remotion pipeline works in the cloud container (`video/`).
- Tone samples rendered: `production/renders/receipt-lottery_{neutral,bold,playful}.mp4` plus `tone-comparison.mp4`.
  Same facts, visuals, and timing; only the copy differs.
- Playful v3 (`production/renders/receipt-lottery_playful_v3.mp4`): question hook, placeholder SFX and beat, richer motion, revised after one independent review.
  Notes and a draft description: `episodes/00_receipt-lottery-test/script.md`.
- Review workflow: `prompts/review-rubric.md` plus one reviews/ folder per episode in `episodes/`. Limit: two revision rounds.
  The owner chose a single-provider review (no Codex / OpenAI key). Current setup: two independent reviewers on different
  AI models (Sonnet and Fable), then a synthesis that separates consensus, single-reviewer points, and disagreements.
- Motion standards: `knowledge/motion/video-motion-standards.md`, adapted from Emil Kowalski's skills
  (vendored, MIT, `tools/vendor/emil-skills/`). Rubric dimension 12 = motion craft.
- Playful v4 (`production/renders/receipt-lottery_playful_v4.mp4`, 22 s, -14.6 LUFS): review synthesis plus motion pass.
- Question-ending variant rendered for an A/B test: `episodes/00_receipt-lottery-test/EXP-001_ending-joke-vs-question.md`.
- Render with `tools/render.sh <composition> <out.mp4>` (Remotion render plus loudness normalisation).

## Open questions for the owner
- Voice: pick one of the Kokoro samples in `production/assets/voice-samples/` (owner approved running Kokoro locally on 2026-11-30).
- Monetization goal: drive traffic to the owner's own product or service? What is it? (This shapes the niche and the channel name.)
- Visual style feedback.
- Channel and account setup (YouTube channel, Instagram professional account).
- Monthly tool budget (suggested cap: US$50; ElevenLabs about US$22/month for voice cloning).

## Known limits
- The container cannot reach YouTube, TikTok, Instagram, Threads, Google Trends, or HuggingFace.
- No TTS, image-generation, or video-generation API keys.
- Local TTS works: Kokoro-82M (Apache-2.0) through `tools/tts.py` (pip `kokoro-onnx`; model files from the kokoro-onnx GitHub release, ~350 MB, kept outside the repo). It has stock voices only; no cloning.
- Audio is a synthesized placeholder (`tools/make_sfx.py`); a licensed music track and a voice are still needed.

## How to render
```bash
cd video && npm install
npx remotion render src/index.ts receipt-neutral ../production/renders/receipt-lottery_neutral.mp4 \
  --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
```
