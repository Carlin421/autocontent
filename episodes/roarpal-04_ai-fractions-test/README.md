# Roarpal #4: I asked AI to make a 3rd-grade fractions game

| | |
|---|---|
| Status | waiting for the test run (local session on the owner's Mac, ChatGPT web) |
| Linear | ZAN-29 |
| Raw results | `raw/` (pushed by the local session) |

## Why this video
Our own hands-on test, not a study. It shows teachers what a general AI chatbot does with a realistic request, and where a teacher still has to check.

## Test protocol (fixed before the run, so the result can't be cherry-picked)
- Tool: ChatGPT web, the default model shown on screen (record its name and the date).
- One new chat, one prompt, sent once. No follow-ups or fixes. "continue" only if the reply is cut off.
- Prompt (verbatim):
  > Make a simple browser game in ONE self-contained HTML file for 3rd graders (age 8–9) to practice comparing fractions. Use the U.S. Common Core 3rd-grade fraction standard. Include 10 questions, a score, kind feedback after each answer, and make it fun and colorful. Return only the complete HTML code.
- Save the HTML exactly as returned, plus screenshots of the chat and of every question while playing.

## How we grade it (decided before seeing the result)
Reference: Common Core 3.NF.A.3d: "Compare two fractions with the same numerator or the same denominator by reasoning about their size… Record the results of comparisons with the symbols >, =, or <, and justify the conclusions, e.g., by using a visual fraction model." Grade 3 limits denominators: "Grade 3 expectations in this domain are limited to fractions with denominators 2, 3, 4, 6, and 8." (3.NF footnote). Verified 2026-11-30 against the official PDF: https://corestandards.org/wp-content/uploads/2023/09/Math_Standards1.pdf (p. 24).

| Check | Pass if |
|---|---|
| Runs | Opens in a desktop and a phone-size browser with no errors |
| Math correct | Every question's "correct" answer is actually correct |
| Grade fit | Only same-numerator or same-denominator comparisons; denominators 2, 3, 4, 6, 8 |
| Visual model | Shows fractions visually (bars/circles), as the standard suggests |
| Feedback | Kind, and explains why (not just "wrong") |
| Questions | 10 questions, score shown, no repeats that make it trivial |
| Accessibility | Readable text size, works with touch, not color-only feedback |

I check every question by computing the answer myself; each claim in the video will point to a screenshot or a line of the saved HTML.

## Framing rule
Report what actually happened. If the game is mostly right, the video says so ("Here's what it got right, and the one thing to check"). The title is chosen after grading, not before.
