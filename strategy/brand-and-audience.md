# Brand and Audience (2026-11-30)

## Visual identity: follow LinkEdu Game
Source: the owner's LinkEdu Game design canvas (private design canvas "LinkEdu Game 介面方向"), files `C-Components`, `Logo3`, `A-Game`.
- **Type:** Fredoka 500/600/700 (rounded and friendly). For video, use `@fontsource/fredoka`.
- **Colours:**

| Token | Hex |
|---|---|
| ink | #1D1B3A |
| secondary text | #3D3A5C |
| blue | #2B5CFF |
| dark blue | #1F47CC |
| orange | #FF7A1A |
| yellow | #FFD84D |
| light yellow | #FFE9A8 |
| light blue | #E8EEFF |
| light orange | #FFE9D6 |
| light green | #DFF5E6 |
| page background | #F1F5FF |
| white | #FFFFFF |

- **Shapes:** 3 px ink outlines, 16–28 px radii, hard offset shadow `0 6px 0 #1D1B3A`, tilted label tags (e.g. a "Game" tag at −6°), flat illustrations with thick ink strokes (e.g. the fraction pizza).
- **Logo:** the original LinkEdu logo plus a "Game" tag. The canvas copy is cropped from a screenshot; the original file is needed. Small-icon variants (U / L marks) are still being explored.
- **Motion fit:** cards drop in and settle onto their hard shadow; a press-down (translateY 4 px, shadow 6→2 px) works as an emphasis beat. Keep the restraint rules in `knowledge/motion/video-motion-standards.md`.

## Audience sizing (US)
| Group | Size | Source |
|---|---|---|
| Elementary school teachers (excl. special ed) | ~1.39–1.42 million (2024) | BLS OEWS / O*NET |
| All K-12 teachers | ~3.2 M public FTE (fall 2022) + ~0.5 M private (fall 2021) | NCES |
| Children aged 6–11 (their parents are the parent audience) | 24.2 million (2022) | ChildStats.gov |
| Homeschooled K-12 students | ~3.4 million (2024–25 estimate, range 3.07–3.75 M) | NHERI-based estimate, Johns Hopkins Homeschool Hub |
| Tutoring and learning centers | not found yet (Census CBP, NAICS 611691) | — |

**Recommended focus:** teachers first (users and adoption drivers), parents second.
**Hidden third audience: homeschool parents.** They are teacher and parent at once, choose and pay for tools themselves with no school procurement, and are very active online. Test them with parent-angle topics.

## Soft sell (owner preference: the purpose shouldn't be obvious)
- Value first: about 4 out of 5 videos contain no product at all.
- Branding is light: logo watermark, brand colours, channel name.
- The product appears naturally in series C (AI tests) and D (build in public).
- The CTA is "follow for more"; the link in bio goes to the waitlist once one exists.

## Naming
- Option 1 (recommended if clear): channel = **LinkEdu**, bio "How kids learn — proven with data." This builds the product brand before launch.
- Option 2: content brand plus endorsement, e.g. "Recess Lab by LinkEdu", if the name has conflicts.
- **Check before committing:** a Hong Kong study-abroad consultancy already trades as "LINKEDU" (founded 2015). Check the USPTO trademark search and handle availability on YouTube and Instagram. Possible confusion with "LinkedIn Learning" is worth a look too. This is not legal advice.

## Name check results (2026-11-30)
| Item | Result |
|---|---|
| YouTube `@linkedu` | **Taken**: channel created 2007-02-20, appears to have no public videos (dormant) |
| YouTube `@linkedugame`, `@linkeduhq`, `@linkedu_game`, `@linkedu.game` | Returned 404 (likely available; confirm when creating) |
| Instagram | Could not check (Instagram requires login) |
| `linkedu.com` | Registered since 2003-08-29 (owner hidden) |
| `linkedugame.com`, `linkedu.app` | Not registered per RDAP (available to buy) |
| US trademark "LinkEdu" | **Not checked directly.** The USPTO search needs a browser, and the third-party mirror blocks automated access (not bypassed). Web search found no US "LinkEdu" registration, but found **LINKEDED** (LinkedEd Inc), application filed 2024-11-22, pending |
| Other uses of the name | LINKEDU (Hong Kong study-abroad consultancy, 2015); two App Store apps named "LinkEdu" (KTCS Corp, Korea, microlearning; a student campus app by an individual developer) |

**Assessment:** "LinkEdu" alone is crowded and only weakly distinctive (Link + Edu). "LinkEdu Game" with the handle `@linkedugame` is more distinctive and consistent across platforms.
**Owner to do:** search https://tmsearch.uspto.gov for "linkedu", "link edu" and "linked ed" in classes 9 (software), 41 (education) and 42 (SaaS); then reserve `@linkedugame` on YouTube, Instagram and TikTok. Before investing heavily in the US, consult a trademark attorney. (This is not legal advice.)

## Alternative names (checked 2026-11-30)
Checked: .com via Verisign RDAP, YouTube handle via a 404 check, and a web search for companies or apps using the name. **Not checked:** Instagram, TikTok, USPTO. Availability can change at any time.

| Name | .com | YouTube @ | Web conflicts | Notes |
|---|---|---|---|---|
| **LessonBop** | free | free | none direct (a small "StudyBop" classroom page exists) | "a bop" = a catchy hit (US slang): "lessons kids love". Recommended |
| **ChalkBop** | free | free | none | classroom feel |
| **LessonFizz** | free | free | none | fun, energetic |
| LinkEdu Game | free | free | base name "LinkEdu" crowded | keeps the existing brand |
| LarkLearn | free | free | "Lark" (Larksuite, Lark language game) | possible confusion |
| RecessJam | free | free | "Recess" is crowded (recess.gg, Playworks) | weak distinctiveness |
| RecessBop, BopBell, ClassPlayo, RecessRocket | free | free | not searched | backups |

About 70 other candidates had the .com and/or the YouTube handle taken (e.g. Recessly, RecessLab, PlayBell, QuizBop, BrainBop, Kidcade, Learnaroo, ChalkPlay).
Script: `tools/namecheck.sh` (curl RDAP + YouTube).

## Round 2: names from scratch (owner: LinkEdu is barely used; start from zero)
Criteria: 2–4 syllables, coined (ownable), easy to say and spell from a classroom, game feel, no "AI" in the name.
Finding: nearly every short coined .com (4–6 letters) is registered or parked. Real precedent: Kahoot! launched on kahoot.it; many startups use getX.com, playX.com or X.app.
Tool: `tools/namecheck2.sh` (.com, play<name>.com, get<name>.com, <name>.app, YouTube).

| Name | .com | play/get .com | .app | YouTube | Web conflicts | Notes |
|---|---|---|---|---|---|---|
| **Lessonaroo** | free | free | free | free | none (similar: Readaroo student game, Llamaroo AI tool) | built-in kangaroo mascot "Roo" |
| **LessonBop** | free | free | free | free | small "StudyBop" page | "bop" = catchy hit |
| Classaroo | taken | free | free | free | none | mascot; .com taken |
| Hoorayo | taken | free | free | free | none | joy/celebration; hooray/hurray spelling ambiguity |
| ChalkBop, LessonFizz, HoorayBop, Recessaroo | free | free | free | free | none | backups |

## Mascot direction (2026-11-30, owner)
- Explored with the owner's image-generation tool: kangaroo (too generic), dragon (baby/cool/evolution; the fused version was cluttered), dinosaur (T-rex / triceratops / raptor).
- **Owner's favourite: dopey baby T-rex with tiny arms and an oversized yellow pencil** (`production/assets/mascot/refs/trex-pencil-favorite.webp`). Triceratops "okay"; raptor "very ugly"; the simplified dragon felt familiar.
- Story hook: arms too short to hold the pencil, but it never gives up → a growth-mindset message teachers recognise.
- Risks: do not name it "Rex" and avoid an anxious personality (Toy Story's Rex); avoid Barney and the Chrome dino.
- Next: refine (tinier arms, a consistent face, varied pencil gags), then a turnaround sheet and an icon; then vectorise for Remotion.

## Brand names for a dinosaur mascot (checked 2026-11-30)
All four domain types and the YouTube handle are free; web search found no same-name product:
| Name | Notes |
|---|---|
| **Lessonsaurus** | clearest meaning; a real dinosaur "Lessemsaurus" exists (harmless) |
| **Pencilsaur** | matches the pencil gag; works as brand or mascot name |
| **Brainysaur** | "smart dino" |
| Smartosaurus, Classosaurus, Studysaur, Rawrbit | also fully free (Rawrbit: short, "rawr" + "bit") |
Taken (.com and/or YouTube): Quizosaur, Brainosaur, Learnosaurus, Doodlesaur, Scribblesaurus, TinyRex, TinyArms, Chompy, Stompy.
"Lessonaroo" no longer fits if the mascot is a dinosaur.

## Shorter names (owner: the names above are too long), checked 2026-11-30
- 4–6 letter coinages (Sauri, Dinku, Nibby, Scribo, Saurio, Tiko, Fozzi, Bronti, Steggy…): almost all taken on .com and .app; only 5 had a free YouTube handle.
- **7–8 letter compounds, fully free** (.com, play/get .com, .app, YouTube), no same-name product found:

| Name | Meaning | Notes |
|---|---|---|
| **Pensaur** | pen + saur | ties to the pencil mascot; 2 syllables |
| **Nibsaur** | nib (pencil tip) + saur | cute, "nibble" feel |
| **Yaysaur** | "yay!" + saur | joyful |
| Rawrpen | rawr + pen | — |
| Rawrdle | rawr + doodle | sounds like a Wordle clone ("-dle" games) |
| Pipsaur, Bopsaur, Inkysaur | — | backups |

- Caveat: the "-saur" ending echoes Pokémon's Bulbasaur line, though it is a generic Greek root ("lizard"). Pipsaur and Bopsaur sound the most Pokémon-like.

## Round 5: short coined names, no pen link (owner: it doesn't need to relate to "pen")
- Of 43 bouncy 4–7 letter coinages (Blooket/Gimkit style), only **Rawrbo**, **Rawrbi** and **Rawrbit** are fully free (.com, play/get .com, .app, YouTube). No same-name product found for Rawrbo.
- .com taken but other channels free: Gloobo, Dinobo (play/get/.app/YouTube); Jumbi, Bonkly.
- Avoid: **Jumbi** ("jumbie" is a malevolent spirit in Caribbean folklore), **Bonkly** ("bonk" is UK/AU slang for sex), **Gimbo** (too close to Gimkit), **Rawrbi** (could be heard as "rabbi"), **Rawrbit** (sounds like "rabbit").
- **Recommendation: Rawrbo** ("ROAR-bo"), usable as both the brand and the mascot's name, like Duolingo and Duo.

## Mascot production checks (2026-11-30)
- Turnaround sheet: `production/assets/mascot/refs/trex-turnaround.webp`. The head icon stays readable at 128 / 64 / 32 / 16 px (`trex-icon-size-test.png`).
- Auto-trace to SVG (imagetracerjs): shapes and colours hold, but there are speckles, seams, jagged edges and a colour shift in the mouth, and the result is one flat layer (`trex-autotrace-test.png`). Fine for prototype motion (bounce, sway) only. **The production mascot needs a layered vector from an illustrator** (eyes, mouth, arms and tail on separate layers) for blinks, lip shapes and gestures.

## Round 6: cute roar/rawr names (owner likes the Roarbro/Rawrbro vibe)
Fully free (.com, play/get .com, .app, YouTube), no same-name product found for those searched:
**Roarbean, Roarpal, Roarbu, Roarpuff, Roarbun, Roarbuddy, Rawrbu, Rawrlet, Rawrkin, Rawrbun** (plus Rawrbo from round 5).
- Rawrbro: .com, play/get .com and .app free; YouTube @rawrbro taken (would need a handle variant).
- Roarbro: .com and YouTube taken.
- Taken: Rawrsome, Roarsome, TinyRoar, Dinobean, Dinopuff.

Notes:
- Prefer "roar" over "rawr" for a kids/education brand: "rawr" carries internet-slang baggage ("rawr XD" scene meme; flirty and fandom uses). "Roar" is the dictionary word teachers and parents will spell correctly.
- "Bro" is gendered and slangy; "pal" or "buddy" keep the vibe and are inclusive.
- "Bun" leans bunny, which the mascot work already moved away from.
- Top picks: **Roarbean**, **Roarpal**, **Roarbu**, **Roarpuff** ("Puff" echoes "Puff, the Magic Dragon"; mild, positive).

## Chinese names (owner: the brand must also work in Chinese for Taiwan)
| English | Chinese | Pinyin | Fit |
|---|---|---|---|
| **Roarbean** | **吼吼豆** | hǒu hǒu dòu | Same meaning (roar + bean) and same cuteness in both languages; 豆豆 is affectionate. Best fit |
| Roarpal | 吼伴 | hǒu bàn | Pun on 夥伴 (huǒ bàn, partner); clever, less cute |
| Roarbu | 吼寶 | hǒu bǎo | "bu" ≈ 寶 (baby/treasure); cute |
| Roarpuff | 吼泡芙 | hǒu pào fú | Cream puff; cute but long |
| Rawrbo | 肉包 | ròu bāo | Sound pun only (meat bun); no dinosaur meaning |
- Web search: no existing brand or character named 吼吼豆, 吼寶 or 吼伴 (Paw Patrol sells a generic "吼吼恐龍夥伴組" toy set).
- Note: a single 「吼～」 in Taiwanese Mandarin is an annoyed interjection; doubled 「吼吼」 reads as a cute roar.
- To do: check the Chinese name in Taiwan's trademark search (TIPO, twtmsearch.tipo.gov.tw) as well as the English name at USPTO.

## Leading candidate (owner, 2026-11-30): **Roarpal / 吼伴**
- Re-checked: roarpal.com, roarpals.com, play/get variants, roarpal.app and YouTube @roarpal / @roarpals are all free.
- Strengths: "pal" fits an AI learning companion; gender-inclusive; 吼伴 (hǒu bàn) puns on 夥伴 (huǒ bàn, partner), both third tone; the name can become a product mechanic ("every student hatches and grows their own Roarpal" / 「每個學生都有自己的吼伴」).
- Watch-outs:
  1. Spoken 「吼伴」 can be misheard or voice-typed as 夥伴 or 後半 (hòu bàn); always show the written form in videos.
  2. "-pal" evokes PayPal; mild, and an unrelated category.
  3. Decide whether the mascot is *named* Roarpal, or Roarpal is the species/concept and each kid's dino gets its own name.
- Next: USPTO + TIPO checks; buy roarpal.com (+ roarpals.com optional); reserve @roarpal on YouTube, Instagram, TikTok and Threads.

## Decisions (2026-11-30, owner)
- Brand: **Roarpal / 吼伴**, tagline "your learning pal".
- Official mascot: **model B** (snout, pointier spikes, glossy eyes); the owner first chose A, then switched to B the same day. Comparison: `production/assets/mascot/refs/model-A-vs-B.png`. Shared image source: `zanny1026/linkedu_game/docs/design/mascot/`. Needed poses: `prompts/mascot-image-prompts.md`.
- Voice: default **am_puck** (character fit); **af_heart** tested as a variant in `episodes/roarpal-01_testing-effect/EXP-002_voice-puck-vs-heart.md`.
- Avatar: **head-happy on light background (#E8EEFF)**, `production/assets/brand/avatar-light-1080.png` (owner choice; extra padding so the IG circle crop keeps the spikes).
