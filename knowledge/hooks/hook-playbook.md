# Hook playbook (first 3 seconds)

Why: video #1's opening was a static text card with a long sentence; the owner reported weak reach.
Use this checklist for every new episode, and judge it with the platform metric: **IG skip rate**, **YouTube "Viewed vs. swiped away"**.

## What the sources say
- **Instagram (official tips, Aug 2026, via Social Media Today):** the first few seconds "decide everything". Creators "open with the moment that makes someone stop scrolling. A bold statement. A surprising visual. A question that demands an answer. They build the edit around that opening, trimming anything that slows down the start." Track skip rate; "If viewers are dropping off at the 4-second mark, the hook needs work." On-screen text matters for sound-off viewing.
  https://www.socialmediatoday.com/news/instagram-shares-tips-on-video-creation/827172/
- **vidIQ hook checklist:** one idea only; a specific promise; instant context ("the viewer should know who it's for right away"). Make visual + text + voice say the same thing: text hook **3–7 words**, spoken hook **5–10 words**; "Show the payoff, not the setup."
  https://vidiq.com/blog/post/viral-video-hooks-youtube-shorts/
- Several marketing guides agree on a 1–3 s window and warn that clickbait raises swipe-away when viewers feel cheated. Specific percentage benchmarks in these blogs are unverified; don't rely on them.

## Our checklist
1. **Who it's for, on screen at frame 0** ("TEACHERS 🍎", "PARENTS 👀").
2. **One giant claim, 3–7 words**, readable at frame 0 (it's also the thumbnail). Show the payoff ("+6 WEEKS a year?") or a question with a visible gap ("Parents said 51%. Teens said ??").
3. **Spoken line ≤ 10 words** that says the same thing. No warm-up ("In a study…" comes after).
4. **Motion and sound from frame 0:** slam-in + thud, mascot already on screen and talking (never blinking at frame 0).
5. **High contrast, full frame:** bold color background, huge text, no empty half-screen.
6. **Honest:** the claim must match the source (keep qualifiers like "their own estimate" on screen). No bait the video doesn't pay off.
7. After posting, compare skip rate / viewed-vs-swiped across hooks; try a second hook as an IG Trial Reel when unsure.

Implemented first in #2 v4 and #3 v3 (`AiSixWeeks.tsx`, `TeensAiGap.tsx`: `Headline`, scene 0). Next: bring the engine's `headline` scene (`Engine.tsx`) to the same style for #5–#11.

## Middle of the video (retention)
The owner's feedback on #2/#3 v3: "中間內容都沒變化，很爛". A new hook alone isn't enough; the middle must keep moving.
- Instagram's own tips also say: cut to the rhythm, and use on-screen text and graphics to reinforce each point ("every visual element should help the viewer understand and stay with the content"); vidIQ-style guides suggest a new visual beat every few seconds.
- **A visual change every 2–3 s.** Lines longer than ~3.5 s get a second visual mid-line (`v2`, cut with a punch-in + flash and a pop).
- **One idea per screen, big.** Prefer a full-screen number (`bignum`, counts up with a tick, slams on a pop) over a small card.
- **Vary the screen type** across the video: number takeover, bars, stacked bar, VS, grid, cards, icons. Don't repeat the same type twice in a row.
- **Karaoke captions:** the word being spoken pops in the accent colour.
- **Camera never still:** slow push-in on every scene; transitions rotate (circle wipe, slide, zoom).
- **Mascot acts:** switch pose at the mid-line cut (`mascot2`), talk (lip-sync) on key lines.
Implemented in `Engine.tsx` (2026-12-01); #2 v5 and #3 v4 are the first episodes built with it.
