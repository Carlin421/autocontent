# Synthesis: Roarpal #1 v2 (Sonnet + Fable)
Both verdicts: **publish after small fixes**. All facts verified (Fable checked them against the PDF).

## Both reviewers (high confidence)
| Issue | Action in v3 |
|---|---|
| Mascot off-model across poses (rounded petal crest vs pointy spikes, two eye styles) | **Owner decision**: pick one canonical model and regenerate all poses from it |
| Ending overclaims ("a quiz game IS learning": the study used college students and free recall, not kids' games) | New line: "So next time, close the book and try to remember it. That's where the learning happens." |
| Chart labels (~25 px at phone scale) and the source line are too small | Labels 42→56 px, source 30→36 px |
| Middle section (study intro / groups) is slow | The 180 dots now split into the two groups (blue A / orange B) |
| Placeholder voice and music; Fable: an adult male voice for a baby dino is likely a mismatch | **Owner decision**: pick a voice (Kokoro samples in `production/assets/voice-samples/`) |

## One reviewer
- Fable: mouth stuck fully open for 12 consecutive frames → shaped envelope (gamma plus per-frame variation) so the mouth keeps moving.
- Fable: scene changes pass through near-empty frames → content now enters during the wipe.
- Fable: true peak -0.7 dBTP is hot → `render.sh` now targets -1.5 dBTP with a limiter.
- Fable: captions sit high (y≈150) under the platform top bar → captions and headline moved down ~35 px.
- Sonnet: give teachers one concrete action → covered by the new ending line.
