# Roarpal #1: Reading it 14 times lost to reading it 3 times

- Series: A (learning science). Audience: US teachers and parents. Tone: playful. Mascot: Roarpal dino.
- Render: `production/renders/roarpal-01_testing-effect_v7_{puck,heart}.mp4` (39–40 s, 1080x1920, -14 LUFS). Composition: `video/src/roarpal/TestingEffect.tsx`.
- Voice: Kokoro `am_puck`, speed 1.25 since v8 (earlier: speed 1.08; `am_michael` was the first placeholder).

## Facts (verified against the original PDF)
Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning. *Psychological Science*, 17(3), 249–255. Experiment 2:
- 180 Washington University undergraduates, ages 18–24.
- Repeated study (SSSS): four 5-minute study periods, passage read 14.2 times on average.
- Repeated test (STTT): one study period (read 3.4 times), then three free-recall tests, no feedback.
- Final test after 5 min: SSSS 83% vs STTT 71% of idea units recalled.
- Final test after 1 week: STTT 61% vs SSSS 40%.
- The participants were college students, not children; the video says "college students".

## Draft title and description
**Title:** Reading it 14 times lost to reading it 3 times 🦖

**Description:**
In a 2006 study, college students who read a passage once (about 3 times) and then practiced recalling it remembered 61% a week later. Students who just reread it (about 14 times) remembered 40%. Pulling information out of memory is what makes it stick: retrieval practice. Next time, close the book and try to remember it.

Source: Roediger & Karpicke (2006), "Test-Enhanced Learning", Psychological Science 17(3), 249–255. https://doi.org/10.1111/j.1467-9280.2006.01693.x

## Versions
- v2: first full cut (varied layouts, talking mascot, hook headline). Reviewed by Sonnet + Fable: `reviews/v2_*.md`.
- v3: fixes from `reviews/v2_synthesis.md` (new ending line, bigger labels and source, students split into groups, livelier mouth, earlier scene entrances, -1.5 dBTP limit). Open: canonical mascot model, voice choice.
- v4: model A poses only (B poses swapped out until regenerated); two voice versions, Kokoro am_puck and af_heart (`tools/make_vo.py`).
- v5: switched to mascot model B (shared folder + our B poses); white outline on all mascot images (shared README guidance for dark backgrounds); no lip-sync until a B talking set exists.
- v6: model-B talking base (`video/public/mascot/talk-base-b.png`, from the owner's front-view closed-smile image); the outro dino now lip-syncs and blinks.
- v7: hook mascot = model-B peek over a desk edge.

- v8: faster pacing (speed 1.25, 0.15 s gaps) and all mascot poses switched to model B (scientist, write, aha, grad, sit).
