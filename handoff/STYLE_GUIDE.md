# Visual Style Guide: recreating the "Why it sucks…" animated style

For Claude Code: use this together with the reference frames in `frames/` (indexed at the bottom of this file) and the findings in `HANDOFF.md` (section 9). The goal is a video that matches the look and pacing of @born.likethis **without copying its exact branding** (its purple main character and "WHY IT SUCKS…" label are used by every competitor).

Hex values were sampled from compressed browser screenshots, so treat them as close approximations and adjust by eye against the frames.

---

## 1. Format

- **Canvas:** 1080 × 1920 (9:16), 30 fps.
- **Length:** 72–75 s for trait / month / year videos. Slower copies of the same script did worse (86 s vs 75 s).
- **Pacing:** a new shot about every 1–2 s; roughly one shot per caption line. The shot-change scan on the baby-face video found a visible change about every 1.2 s (63 changes in 75 s).
- **Audio:** one voiceover narrator, second person ("you"), quick and conversational; light background music. Dialogue from other characters is read by the narrator and shown in speech bubbles.

## 2. Art style

- Flat 2D vector cartoon, **chibi proportions**: head ≈ 40–45% of body height, small rounded bodies, stubby arms and legs.
- **Faces:** big round heads, dot or oval eyes with a white highlight, small curved mouths, **pink blush ovals on the cheeks**, simple eyebrows (expressions mostly come from the eyebrows).
- **Line work:** medium dark-brown/charcoal outlines (~4–6 px at 1080 width) on all characters and props; flat fills, very soft or no shading.
- **Cast:** diverse skin tones and ages (kids, parents, grandparents with gray buns and glasses, bearded dads, etc.).
- **Main character:** always wears the **same signature-colored top** so viewers spot them instantly in every scene. born.likethis uses purple (#7133F0); pick a different color for your own brand.
- **Sets:** warm, cozy, pastel:
  - interiors: striped cream wallpaper, wood floors, a window with a cartoon city / blue sky / sun, wall clock, picture frames, potted plants;
  - recurring locations: kitchen table, classroom with a chalkboard, school hallway with lockers, school exterior with trees, movie theater, bar, bedroom at night, backyard with bunting, wedding arch, hospital room.
- **Props carry the jokes:** an ID card held up to the light, a "SOLD!" sign, an "R RESTRICTED" movie sign, a phone screen showing "MOM calling", a calendar page ("SEPTEMBER 9"), a Christmas sweater.

## 3. Palette (approximate)

| Element | Hex |
|---|---|
| Wall cream | #EDD9BD |
| Wall stripe | #E9D4B5 |
| Wood floor / table | #8F6B57 |
| Sky / window blue | #BCE5FC |
| Skin (light) | #ECCFB4 |
| Cheek blush | #E7B29D (more saturated pink in brighter frames) |
| Hair brown | #715035 |
| Main-character top (born.likethis) | #7133F0, replace with your own |
| Series label background | #673BD7, replace with your own |
| Question-box text (orange-red) | #C4613A |
| Question-box fill | #FDFDFC (white) with a dark outline |
| Caption fill (light cyan) | ≈ #7ED3E0 |
| Caption outline / shadow | #0D2632 |
| Age / number accent (e.g. "40") | #F1D458 (yellow, slightly tilted) |
| Science-segment background | #EBF5ED (pale mint) |
| Science finding text | crimson, ≈ #C94C45, inside a white box with a red outline |

## 4. Screen layout (1080 × 1920 coordinates)

| Element | Position | Size / style |
|---|---|---|
| **Series label** (pill) | centered, y ≈ 290–330 (top ~16%) | ~400 × 46 px rounded pill, white bold caps ~24 px, e.g. "WHY IT SUCKS…" or "BORN IN… · NO. 9". On screen the **entire** video. |
| **Question box** (frame 0 only, and again on the final shot) | centered, y ≈ 370–530 (~19–28%) | ~840 px wide white box, 3–4 px dark outline, slight drop shadow; text = trait + "?" ("BABY FACE?"), heavy rounded sans, ~90–110 px, orange-red. |
| **Captions** | centered, y ≈ 1300–1360 (~68–70%) | 2–3 words at a time, ALL CAPS, heavy rounded sans (Montserrat ExtraBold / Nunito Black / Fredoka style), ~70–80 px, light-cyan fill, thick dark outline + small drop shadow. Synced word-by-word to the VO. |
| **Speech bubbles** | near the speaking character's head, upper-middle | white rounded rectangle with a tail, dark outline, black bold caps ~30–36 px, 2–4 short lines. Used for the repeated line **every** time it's spoken. |
| **Characters** | heads usually in the 40–65% band | Wide, medium and close-up shots. Close-ups fill most of the width. |
| **Bottom ~30%** | floor / table / ground | Kept visually simple: TikTok's description and buttons cover it. |

## 5. Shot grammar

1. **Frame 0 = the final scene** of the story (adult main character or the next generation), with the trait or joke **exaggerated and large** (close-up if possible), plus the question box and the series label. Must read in under 1 s.
   - Then jump back to childhood ("At 4…").
   - The **last shot repeats frame 0's set and framing with roles reversed** (the main character is now the parent, or Mom shows the trait), so the video loops seamlessly.
2. **Age beats:** every "At N, [place]" line opens with an establishing shot of the new location, then 1–3 tighter shots for the gag.
3. **Shot mix per beat:** wide (everyone at the table) → medium (two characters) → close-up (face reaction, hand, prop, phone screen).
4. **Repeated line:** speech bubble from a **new speaker each time** (Grandma, aunt, waiter, salesman); it's often stacked 3× in scene 1 by three different relatives.
5. **"That night, you look it up":** main character in bed or at a desk at night with a phone or laptop glow (dark-blue room).
6. **Science segment** (~45–60 s):
   - switch to a pale-mint / white background, no set;
   - a white box with a red outline and crimson caps stating the finding in one line ("BIG EYES, ROUND FACE, SMALL NOSE = 'BABY' TO YOUR BRAIN");
   - **citation** in small dark text in a thin box underneath (author, journal, year);
   - simple diagrams: big character heads with labeled arrows ("BIG EYES", "ROUND FACE"), before / after faces with an arrow, side-by-side comparisons, thermometer bars, a star badge for "TEAM LEAD", etc.
7. **Flash-forward / payoff:** back to warm sets; the trait becomes an asset or the generational callback.
8. **CTA end card** (for month / year series), as on ughsametho: a polaroid-style card reading "YOUR YEAR / YOUR MONTH" plus a pill button ("Born in 2010? Follow").

## 6. Motion and animation

- Mostly **limited animation**: characters slide or pop in, small bounces, blinking, mouth flaps, arm waves; props pop in with a quick scale-up (0.8 → 1.05 → 1.0).
- Gentle camera pushes (slow zoom-in) on close-ups; hard cuts between shots (no fancy transitions).
- Little emphasis effects: sparkles on lashes, sweat drops, hearts, "HA HA" text, confetti.
- Captions pop in word by word with a slight scale bounce.

## 7. Production pipeline suggestion (for building in code)

1. Script → split into caption chunks (2–3 words) with timestamps from TTS (word-level timings).
2. Shot list: one shot per caption line or per sentence (~1–2 s each), tagged wide / medium / close-up / prop / science.
3. Asset library: reusable characters (main character in signature color, mom, dad, grandma, grandpa, kids, teacher, stranger) with expression variants (neutral, happy, embarrassed, angry, crying, surprised) and sets (kitchen, classroom, hallway, school exterior, theater, bar, bedroom-night, backyard, hospital, wedding).
4. Compose each shot at 1080×1920: set → characters → props → speech bubble → series label → captions.
5. Render frame 0 = final scene + question box; append flashback beats; science segment; payoff; final shot = frame 0's composition.
6. Export H.264 1080×1920 30 fps; check legibility on a phone (captions ~70 px minimum).

---

## Reference frames (`frames/`)

Screenshots are 800×600 grids of frames captured from the videos (timestamps in yellow).

| File | What it shows |
|---|---|
| `01_born_babyface_2.43M_0-19s_1fps.jpg` | born.likethis baby face, every second 0–19 s: hook → age beats |
| `02_born_babyface_0-2s_hook_closeup.jpg` | the first 2 s at 0.5 s steps: question box, "40" accent, first speech bubble, caption style |
| `03_born_babyface_3-21s.jpg` | age beats: cheek pinch close-up, speech bubbles, high school, R-rated sign |
| `04_born_babyface_24-50s.jpg` | phone call shot, bar ID check, teacher, house "SOLD!", "you look it up", start of the science diagram |
| `05_born_babyface_53-74s_science_and_ending.jpg` | science infographics with citations, then the ending callback = frame 0 |
| `06_melstrom_babyface_121k_SAME_SCRIPT.jpg` | copycat version of the same script: adult man in a suit with sleepy eyes, title box late, closer crops |
| `07_born_angryface_2.30M.jpg` | resting angry face: frame 0 trait close-up + "ANGRY FACE?", ending with the baby |
| `08_born_mosquito_53k_FLOP.jpg` | flop: same template, but the trait isn't visible in frame 0 |
| `09_first_frames_mosquito_lashes_leap_cowlick_xmas.jpg` | frame 0 comparison, hits vs flops |
| `10_first_frames_blush_sunsneeze_september_colorblind.jpg` | frame 0 comparison; September uses the "BORN IN… · NO. 9" label + calendar prop |
| `11_last_frames_lashes_cowlick_blush_september_leap.jpg` | last frames = first frames (loop) |
| `12_competitors_ugh2010_bizperiod_blouse_pani.jpg` | 5 frames each (0 s, 2 s, 45%, 60%, end) for ughsametho 2010, bizarreel period, blouse.niu and paniagua long nail beds |
| `13_zoom_blouse_1.45M_vs_pani_772k_same_script.png` | same script, different frame 0: tight hand close-up (1.45M) vs wider shot (772k) |
| `14_single_frame_hook_babyface_enlarged.png` | one hook frame enlarged: layout reference |
| `15_single_frame_science_segment_enlarged.png` | one science frame enlarged: infographic reference |
