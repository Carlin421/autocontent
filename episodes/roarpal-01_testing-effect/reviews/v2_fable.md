# Review: roarpal-01_testing-effect_v2 (independent, reviewer "fable")

**Verdict: publish after small fixes.** The facts hold and the story works; the layout, mascot consistency and lip-sync need another pass.

Method: 82 frames at 2 fps plus full-res stills and 30 fps crops of the mascot; ffmpeg loudness and silence detection. I could not hear the audio, so voice quality, music taste and lip-sync timing are unjudged.

## Scores

| # | Dimension | Score | Evidence (observed) |
|---|---|---|---|
| 1 | Hook | 4 | Frame 0 already shows "Reading it 14x LOST to reading it 3x"; mascot is at ~30% opacity and the stacks are empty. |
| 2 | Clarity | 3 | Followable muted, but captions are ~45 px and chart labels ("A · reread") ~25 px. |
| 3 | Retention | 4 | 5-minute result reverses at 1 week (20–26 s); weakest stretch is the static 180-dot grid (5–9 s). |
| 4 | Originality | 3 | Mascot and 14-vs-3 stacks are distinctive; karaoke captions and bar charts are stock. |
| 5 | Narrative | 4 | Setup, twist, name, takeaway, CTA in 41 s. |
| 6 | Visual quality | 3 | Bottom ~40% of nearly every scene is empty; nothing in the bottom 20% or right 15%. |
| 7 | Audio | 3 | -14.1 LUFS, LRA 2.7 LU, true peak -0.7 dBFS; gaps between lines 0.25–0.4 s. |
| 8 | Emotional impact | 3 | The 61% star is small; the sad dino on the 40% bar is ~120 px. |
| 9 | Audience fit | 4 | Plain US English; "quiz game" lands for teachers, parents get no takeaway. |
| 10 | Accuracy | 4 | All figures match the paper. |
| 11 | Brand | 4 | Value first, soft sell only implied, no sensitive topics. |
| 12 | Motion craft | 3 | Lead visible at frame 0 and bars ease; word reveals are uniform and scene changes pass through blanks. |

## Fact check
Checked against the paper's PDF text (Experiment 2): 180 Washington University undergraduates, 14.2 vs 3.4 readings, 83% vs 71% at 5 minutes, 61% vs 40% at 1 week. All correct, and "college students" is said and shown.

One overstatement: "a quiz game IS learning" stretches free recall of prose by undergraduates, with no feedback, to classroom games for children.

## Problems, by expected impact

1. **Layout is top-heavy and small.** Captions sit at y≈90–200 px, where platform top bars overlap, while the bottom 40% is blank. Fix: move the whole composition down ~150 px, scale charts and mascot ~1.4x, captions to 60 px or more.
2. **Mascot is off-model across poses.** The hook and end poses have round petal crests and white ringed eyes; the scientist, reading, writing and pointing poses have pointier spikes and large glossy eyes. It reads as two characters. Fix: regenerate all poses from one model sheet.
3. **Lip-sync is thin, and absent in the hook.** Twelve consecutive frames at 1.0 s show an identical open mouth during speech. The end card only toggles between a closed and an open mouth. No blink appeared in any sampled frame, so I can't judge blinking. Fix: add 3–4 mouth shapes driven by amplitude, including the hook pose.
4. **Scene changes pass through empty frames.** About 12.5 s, 33 s and 35.5 s show a bare background with ghost caption text. Fix: hard cut, or carry the mascot across the change.
5. **Source and audio polish.** The end-card source line is ~18 px and unreadable on a phone; the true peak of -0.7 dBFS is hot. Fix: source at 30 px or more, limit to -1 dBTP, and soften the last line to "can be learning" or add "for college students, at least".

Judgment, not observation: a placeholder adult male voice for a baby dinosaur is likely the biggest mismatch, but I could not hear it.

Sources: [paper PDF](https://www.gwern.net/docs/spaced-repetition/2006-roediger.pdf), [PubMed](https://pubmed.ncbi.nlm.nih.gov/16507066/), [WashU release](https://source.washu.edu/2006/03/repeated-testtaking-better-for-retention-than-repeated-studying-research-shows/)
