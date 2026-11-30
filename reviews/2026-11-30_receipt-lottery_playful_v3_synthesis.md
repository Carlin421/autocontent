# Review synthesis: receipt-lottery_playful_v3

Reviewers: Claude Sonnet (`..._v3_sonnet.md`) and Claude Fable (`..._v3_fable.md`), run independently with the same rubric and no access to each other's work.
Synthesis written by the producer agent. Disagreements are passed to the owner rather than decided here.

## Both reviewers agree (high confidence)
| Issue | Action in v4 |
|---|---|
| The mechanism / flowchart scene (17–21 s) is the flattest stretch | Cut from 3.5 s to 2.5 s; the boxes now enter as one group |
| Audio is quiet (-24.9 LUFS) and a placeholder | `tools/render.sh` normalises to -14 LUFS / -1 dBTP; a real track is still needed |
| The look is templated (originality 3/5) | Not fixed; logged as an open problem |
| The rice ball year and the 1951 start lack a primary source | Still open; verify on the Ministry of Finance site before publishing |

## Only one reviewer (medium confidence)
| Issue | Reviewer | Action in v4 |
|---|---|---|
| Count-up digits look glitchy mid-roll | Sonnet | Speed-based motion blur so it reads as a spin |
| The ticket scene repeats the hook | Sonnet | Shortened from 3.5 s to 2.5 s; copy carries new information |
| The key number appears only at ~1 s | Fable | Tighter word stagger: "US$300,000" at ~0.5 s; receipt enters on frame 0 |
| The lower half is empty in the prize and twist scenes | Fable | Count-up moved to the centre; a faded "1951" anchors the twist |
| "Every receipt" overstates; "Jackpot" implies one pooled prize | Fable | "Almost every store receipt"; "Top prize" |

## Disagreement (owner decides)
- **Ending.** Sonnet wants a loop or call to action ("One receipt. US$300,000." or "Would this work in your country?"). Fable notes the "you're not in Taiwan" joke excludes viewers in Taiwan. The owner chose this ending; it is kept for now.

## Score comparison
| Dimension | Sonnet | Fable |
|---|---|---|
| Hook | 4 | 3 |
| Clarity | 4 | 4 |
| Retention | 3 | 3 |
| Originality | 3 | 3 |
| Narrative | 4 | 4 |
| Visual | 4 | 3 |
| Audio | 3 | 3 |
| Emotion | 3 | 4 |
| Audience fit | 3 | 4 |
| Accuracy | 4 | 4 |
| Brand | 4 | 4 |
Both verdicts: publish after small fixes.

## Motion pass (v4) against `knowledge/motion/video-motion-standards.md`
- Strong ease-out entrances and ease-in-out moves replace the default curves.
- No more `scale(0)`: accents enter from 0.92 plus opacity, and decoration fades only.
- Bounce reduced (word highlights 0.7→0.9 start, damping 9→14).
- Non-uniform word stagger: highlighted words wait one extra beat.
- Accents synced to impact: shake and thud on the frame the stamp settles; confetti and ding on the frame the last digit settles.
- Decorative falling receipts removed from the hook (they competed with the lead).
- Shared 6-frame scene exit with a light blur instead of hard cuts.
