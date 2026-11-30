# Video Motion Standards

Adapted from Emil Kowalski's animation standards (`tools/vendor/emil-skills/`, MIT) for pre-rendered 9:16 short-form video.
Evidence strength: expert craft guidance for UI. Its transfer to short-form video retention has not been tested yet.

## What transfers
1. **Justified motion.** Every animation must explain, emphasize, show cause and effect, or carry the viewer to the next idea. Decoration that competes with the lead is a finding.
2. **One lead per scene.** Cast each moving element as Lead (the one thing to notice), Support, Decoration (fade only, no travel), or Static. Two leads means the scene has a hierarchy problem.
3. **Easing.**
   - Entrances: strong ease-out, `cubic-bezier(0.23, 1, 0.32, 1)`.
   - On-screen moves and morphs: `cubic-bezier(0.77, 0, 0.175, 1)`.
   - Constant motion (progress bar, drifting background): linear.
   - Never ease-in on an entrance.
4. **Nothing appears from nothing.** Never `scale(0)`. Enter from `scale(0.9–0.97)` plus opacity, or with a short travel distance.
5. **Restrained springs.** Bounce 0.1–0.3 by default. The playful tone may go bouncier on one accent per scene, not on everything.
6. **Non-uniform stagger.** Equal gaps read as mechanical. Vary the delay by importance: key words arrive on their own beat, and filler words arrive together.
7. **Sync accents to the lead's impact.** Confetti, a sound effect, or a shake lands on the frame the lead settles, not on an approximate delay.
8. **One entrance per container.** If a panel enters, its content is already inside it. Don't animate the box and then stagger its contents again.
9. **Exits are simpler than entrances.** A scene change is a cut or one shared, fast exit (≈150–250 ms). Never reverse-stagger an exit.
10. **Mask imperfect crossfades** with a light blur (≤ 8 px at 1080p) during the transition.
11. **Cohesion.** The playful tone can bounce. Data and charts stay crisp: bars and numbers ease, they don't wobble.

## What does not transfer (UI-only)
- The sub-300 ms budget: video is explanatory, and text needs reading time (roughly 0.3 s per word plus 0.5 s).
- Interruptibility, keyboard frequency, hover gating, and GPU and main-thread performance: frames are rendered offline.
- Reduced motion: there is no runtime preference. Keep motion purposeful instead.

## Video-specific additions
- Text must be fully readable for at least 1 s after it finishes animating in.
- The lead element of the first 1 s must be visible by frame 6 (0.2 s) at the latest.
