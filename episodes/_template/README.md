# <Roarpal #N: title>

| | |
|---|---|
| Status | idea / script / voiceover / rendered / reviewed / posted |
| Linear | ZAN-xx |
| Final video | `production/renders/roarpal-0N_<slug>_v<k>_puck.mp4` |
| Composition | `video/src/roarpal/<Name>.tsx` (id `roarpal-<slug>-puck` in `video/src/Root.tsx`) |

## Files in this folder
- `script.md`: verified facts with quotes and source links, then the script table (voiceover + on-screen).
- `voiceover.md`: the exact TTS input, captions and the command to regenerate the audio.
- `post-copy.md`: YouTube title/description/pinned comment, IG caption, Threads post.
- `zh-recording-script.md`: Chinese lines for the owner to record.
- `reviews/`: independent reviews and the synthesis (prompt: `prompts/review-prompt.md`).

## Steps
1. Research: find one surprising fact; read the original source; quote it in `script.md`.
2. Script: 8–10 lines, hook in line 1, a try-this action near the end, "Follow Roarpal" last.
3. Voiceover: write `<prefix>-lines.json` (captions) and `<prefix>-texts.json` (spoken text), run `tools/make_vo.py` with `--voice am_puck --speed 1.25` (fast pacing is the house style).
4. Build: copy the latest composition in `video/src/roarpal/`, change CFG (layout per scene), Headline and Visual.
5. Render: `tools/render.sh <composition-id> production/renders/<file>.mp4` (normalizes to -14 LUFS).
6. Review with two models, synthesize, fix (max two rounds).
7. Copy: write `post-copy.md` and `zh-recording-script.md`.
