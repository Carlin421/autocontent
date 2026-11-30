# Review of roarpal-02_ai-six-weeks_v1_puck.mp4 by Reviewer A

Method: ffmpeg frames at 1 fps and 2 fps, first frame, six hand-picked frames; loudness via ebur128. I did not review motion at full frame rate, so motion craft is judged from sampled frames only. File: 1080x1920, h264, 30 fps, 40.8 s. Loudness: -14.1 LUFS integrated, LRA 3.6 LU.

## Scores (1-5)
| Dimension | Score | Evidence (observed) |
|---|---|---|
| 1 Hook | 3 | 0-2.8 s: tilted card "What would you do with 6 EXTRA WEEKS? every school year" on a pale background, mascot peeking at the bottom. Strong, sourced number; but the lower ~22% of the frame is plain white (frame 0 through ~2.8 s) and the calendar and "+6 weeks" sticker arrive late. The card is the same pale/navy palette as the rest, nothing visually surprising. |
| 2 Clarity | 4 | One idea per scene, large captions that highlight keywords, simple graphics (clock, 37-cell calendar, two bars, 5 people). Works muted. The footnote is tiny. |
| 3 Retention | 3 | Scene changes every 3-7 s with a colour change (blue, pale, yellow, white, peach, pale, yellow, blue). The 2,232 sample scene (~2.8-10 s) is a static card for about 7 s and is the likely weak spot. Scene 6 gives the "where it goes" payoff only as three generic chips. |
| 4 Originality | 3 | A consistent mascot and card system. Layouts are recognisably template-like (headline over a card, mascot in a corner). The 37-cell calendar is a good custom idea. |
| 5 Narrative | 4 | Question, source, 5.9 h, calendar to 6 weeks, monthly contrast, where the time goes, gap (policy), one action, follow. Setup and payoff are clear. The policy beat (19%) feels disconnected from the action that follows. |
| 6 Visual quality | 3 | Legible and tidy overall. Problems: (a) blank white band under the hook scene; (b) at ~1.5-2.4 s the "+6 weeks" sticker is half hidden behind the headline card, and the "Teachers using AI said this" chip overlaps the card and calendar; (c) at ~17 s "≈ 6 weeks back" collides with the mascot's head; (d) the source footnote at ~y 80% of the frame is very small and sits at the edge of the bottom UI zone; (e) the mascot is in the lower-left or lower-right on most scenes, so within ~20% of the bottom UI. |
| 7 Audio | 4 | -14.1 LUFS is at the usual short-form target, LRA 3.6 LU is steady. TTS narration (am_puck) is intelligible. I did not assess music or effects; none were reviewed. |
| 8 Emotional impact | 3 | The "six weeks back" idea is naturally shareable to teachers. The mascot celebration pose at ~16-18 s fits. Little else beyond that. |
| 9 Audience fit | 4 | US teachers (public K-12, Gallup, "school year" framing) and a classroom-friendly takeaway. Parents are less directly addressed. |
| 10 Factual accuracy | 3 | Numbers match script.md (see below), but the framing of "6 extra weeks" in the hook and the calendar visual read as literal weeks, and the "own estimates" caveat is only a tiny footnote and absent from the spoken text. |
| 11 Brand alignment | 4 | Orange dino, "your learning pal" tag, one sourced fact, an action, no product promotion, no politics. The "told us" wording and the "Teachers using AI said this 👀" chip lean slightly casual/clickbait but are not hype. |
| 12 Motion craft | 3 | Sampled frames show staggered caption word reveal with colour-highlighted keys (good), bars and clock animate in sequence, scene changes by background colour cut. Observed concerns: two elements (sticker + chip) enter late on the hook and compete with the headline; the headline lead is visible at frame 0, which is fine. Could not verify easing curves or the use of scale(0) at 2 fps. |

## Number and claim check against script.md
| On screen / spoken | Source quote | Status |
|---|---|---|
| "2,232 U.S. public school teachers", "Gallup 2025", Walton Family Foundation badge (~3-10 s) | 2,232 U.S. teachers in public K-12, March-April 2025 | Supported. Spoken "over two thousand" and caption "2,000" are rounded but fine. "told us how they use AI": the survey was Gallup/RAND, "us" implies the channel ran it. Minor. |
| "5.9 h / week", "about six hours a week", "every week" (~10-14 s) | Weekly users estimate 5.9 h/week | Supported. Spoken text says "say it saves", which carries the self-report. "saved every week" label under the clock reads as a measured fact. |
| "one school year ≈ 37 weeks", "≈ 6 weeks back" (~14-19 s) | 37.4-week school year; "equivalent of six weeks" | Number supported. Misleading risk: the calendar shows 6 highlighted weeks out of 37 as if literal weeks off, and the narration says "adds up to about six weeks" with no "equivalent of hours" qualifier. This is the main accuracy issue. |
| Hook "6 EXTRA WEEKS ... every school year" and "+6 weeks" sticker (0-3 s) | Same as above | Overstated: "extra weeks" suggests time off. Not stated as an estimate or as a weekly-AI-user-only figure. Only 32% of teachers are weekly users; the hook implies everyone could. |
| "Weekly 5.9 h vs monthly 2.9 h" bars, spoken "About three hours" (~19-25 s) | Monthly users: 2.9 h per week | Number supported, bars labelled "hours saved per week". Narration drops "a week", so by ear it could be "three hours a month". |
| "Better feedback / Lessons for each kid / Home to family" (~25-31 s) | Qualitative data, Gallup | Supported as what teachers mention. Not quantified, and the video does not say it is qualitative. Fine. |
| "1 in 5", "19%", "AI policy" (~31-35 s) | 19% employed at schools with an AI policy | Supported. The narration "one in five teachers work at a school with an AI policy" is correct. The 26% policy dividend is not used (good: nothing invented). |
| Footnote "Teachers' own estimates - Gallup & Walton Family Foundation, 2025" | Caveat required by script | Present only on scenes 3-5 (~10-25 s), tiny, and not on the hook, which is where the six-weeks claim is first made. End card: "Source: Gallup & Walton Family Foundation (2025), Teaching for Tomorrow". Fine. |

No invented numbers found.

## Problems, ordered by impact
1. **"6 extra weeks" reads as literal time off, in the hook and calendar.** Observed: hook "6 EXTRA WEEKS?", "+6 weeks" sticker, "≈ 6 weeks back" with 6 highlighted cells; the narration never says "equivalent of hours". Fix: change the hook to e.g. "Six weeks of work hours back?" or "Teachers say AI frees up ~6 weeks of hours a year", say aloud "that adds up to the equivalent of about six weeks of work time, by their own estimate", and relabel the calendar "≈ 6 weeks' worth of hours". Also add "weekly AI users" to the hook or the first narration line so it is not read as all teachers.
2. **Caveat too small and too late.** Observed: the "own estimates" footnote is tiny, only on scenes 3-5, and at the edge of the bottom UI zone. Fix: make it a caption-sized line (at least ~36 px at 1080 wide) placed above the bottom 20%, and show it on the hook and the 6-weeks scene; add "they estimate" to the line about 5.9 h.
3. **Weak first 3 s visually.** Observed: blank white lower band for the first ~2.8 s, sticker half hidden behind the card, chip overlapping the calendar. Fix: fill the background to full height from frame 0, bring the calendar in by 0.2 s, drop or reposition one of the sticker and chip so there is one lead, and keep the headline as is.
4. **Static middle (sample-size scene, ~3-10 s) and the tail of the 5.9 h scene.** Observed: the 2,232 card sits static for ~7 s while the voice reads a long sentence. Fix: shorten the sentence (e.g. "Gallup asked 2,232 U.S. teachers") or animate the people-icon row filling to 2,232 over the line.
5. **Small layout collisions and the ending.** Observed: "≈ 6 weeks back" touches the mascot's head (~17 s); the monthly line spoken as "About three hours" with no "a week"; a black frame at the very end (~40.8 s); the policy scene lacks a link to the action. Fix: move the mascot or text, say "about three hours a week", trim the black frame, and add a bridging line such as "so ask your school about one".

## Verdict
**Publish after small fixes.** Fix 1-3 first; they change the wording and the hook layout, not the structure. Observed facts are separated above from my judgments in the score column; this review does not predict performance.
