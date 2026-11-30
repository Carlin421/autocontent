# Review v1 by Reviewer A: Roarpal #5 spacing

File: `production/renders/roarpal-05_spacing_v1_puck.mp4`. Observed: 1080x1920, 30 fps, 29.2 s, integrated loudness -14.2 LUFS, true peak -1.4 dBFS.
Method: frames at 2 fps (timestamps below are +/-0.5 s), a 10 fps strip of one scene change, loudness and silence metrics. I did not listen to the audio.

## Score table (1-5)

| # | Dimension | Score | Evidence (observed) |
|---|---|---|---|
| 1 | Hook | 3 | 0.0-4.5 s: headline card "Same lessons. Same minutes. Almost 3x the words?" is readable from frame 0, a calendar fills in, a "Do you know why?" chip appears at about 2.5 s. The mascot only peeks over a tan ledge. No motion lead beyond the calendar. The question is clear, but it is a text card, not a picture of the surprise. |
| 2 | Clarity | 4 | Scenes 2-6 (4.5-19 s) each hold one idea. The captions sit at the top of the frame, so the platform UI does not cover them. A viewer with the sound off can follow the timeline strip (back to back vs one week apart) and the two bars (7.5% vs 20.8%). |
| 3 | Retention | 3 | Scene 1 (4.5 s) is static. Scene 3 (about 8.5-12.5 s) shows two word cards and little else. The bars at about 20-23 s are the payoff. The "almost 3x" sticker lands with the bars. The video has no open question after the bars. |
| 4 | Originality | 3 | The structure is the shared series template: headline card, blue "Researchers..." stat card, tinted scenes, yellow takeaway, blue end card. The word cards and the two-row day grid are specific to this topic. |
| 5 | Narrative | 4 | Setup (who), method (twice back to back vs once then one week later), delay (5 weeks), payoff (bars), action ("review next week"). Order is logical. |
| 6 | Visual quality | 4 | The type is large and the contrast is good. All content sits in the top 60% of the frame, and the bottom 40% is empty except the footnote. The footnote and the "Still, most words were forgotten." line are small (about 22 px on a 1080 px frame, estimated from the 540 px preview). |
| 7 | Audio | 3 | Metrics only: -14.2 LUFS, LRA 2.5 LU, peak -1.4 dBFS, no gaps longer than 0.3 s below -45 dB. The loudness is consistent. I cannot judge the voice, the music or the sound-to-picture sync by ear. |
| 8 | Emotional impact | 3 | The "almost 3x" sticker is the only moment of surprise. The cheerful mascot fits the tone. |
| 9 | Audience fit | 4 | "Fifth graders" and "Canadian classrooms" are in the narration and on screen. Real classroom, regular teacher. Relevant to US elementary teachers and parents, and honest that it is Canadian. |
| 10 | Factual accuracy | 4 | See the fact check. All numbers match the quotes. Two wording issues and some missing limits. |
| 11 | Brand alignment | 4 | Mascot, tone and soft sell are as briefed. The one action is clear. Length 29.2 s is just under the 30-45 s brief. |
| 12 | Motion craft | 3 | Observed at 10 fps: scene change is a circular blue wipe of about 0.3 s. The stat card fades in with a small scale-up (about 0.9 to 1). The "Ontario, Canada" chip then fades in separately inside the already-visible card (the "one entrance per container" rule is broken). Caption words fade in grey to dark with the key words in colour. Bars fill linearly and the numbers fade in. I could not measure the easing curves at this sampling rate. No `scale(0)` seen. |

## Fact check (numbers against script.md quotes)

| On screen / narration | Source | Verdict |
|---|---|---|
| 39 fifth graders, two classrooms, Ontario, Canada | Sobel et al. 2011, p. 764 (46 recruited, 39 analysed) | Correct, including the age group and country |
| Taught twice back to back vs once then one week later | Design, p. 764 (massed sessions less than 1 min apart; 1-week condition 7 days) | Correct |
| Test 5 weeks later, write the meaning of each word | Procedure, p. 764 | Correct |
| 7.5% vs 20.8% (narration "about twenty-one percent") | p. 765, M = 7.5 and M = 20.8 | Correct; the caption says "21%" and the bar says "20.8%" |
| "Almost 3x" | Authors: "almost three times as many definitions" | Correct as a ratio (20.8/7.5 = 2.8) |
| "Same lessons, same minutes" / "Same learning time" chip | p. 764: formal learning time the same in both conditions | Correct |
| "Still, most words were forgotten." | 20.8% is the best case | Correct and useful |
| Narration "almost three times more words" | Source says "three times as many" | Wording: "three times more" colloquially means four times as many. Use "as many". |
| "Hard new words ... 8 hard words in total" | 8 GRE words, four per condition | Correct |

Not stated in the video: the effect is moderate (d = 0.48), the sample is one school and 8 words, there was no immediate test, and the words were GRE vocabulary. The footnote covers "one school in Ontario, test 5 weeks later" in small print. No overstatement of age or sample. No "no difference" vs "worse" issue.

## Problems (ordered by impact)

1. Slow, static hook (0-4.5 s). The headline is a text card and the mascot is idle. Fix: open on the surprising picture (a tiny bar and a tall bar with "3x") or animate the mascot reacting. Cut the first scene to about 3 s or give it a second visual beat.
2. Narration "almost three times more words" can be read as four times as many. Fix: "almost three times as many words" in narration and caption.
3. Retention dip in scenes 3-5 (about 8.5-19 s). Two word cards and a grid are low-contrast ideas for 10 s. Fix: shorten scene 3, or show a classroom-style visual of the repeat on one day vs a week apart. Hold the "Same learning time" chip longer; it flashes by.
4. The size of the result is under-stated on screen. Fix: add "only 4 words each, 39 kids" or "about 1 in 5 definitions" next to the bars, and enlarge the "most words were forgotten" line.
5. The lower 40% of the frame is empty and the source line is tiny. Fix: move content down a little, enlarge the source line to about 32 px, and keep it above the bottom 20%.

## Verdict

Publish after small fixes (problem 2 is the one factual wording change; the rest is craft).
