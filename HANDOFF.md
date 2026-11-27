# TikTok "Why it sucks to be…" — Research Handoff

Everything produced in the research session (Nov 26–27, 2026). Read this file first; `videos.csv` has the stats for all 147 videos.

> Note (Nov 27): `videos.csv` was not available in the session that committed this file, so it is not in the repo yet. Full scripts for the 10 ideas in section 10 are in [`scripts_1-10.md`](scripts_1-10.md).

---

## 1. Goal

The user wants to launch TikTok accounts in the "Why it sucks to be born / to have [trait]" animated-explainer niche. Work so far:
1. Scraped video data + transcripts from 6 reference accounts.
2. Found what goes viral vs. what doesn't (stats, scripts, visuals).
3. Ranked 30 account angles.
4. Deep-dived the two chosen angles: **#1 Born in [year]** and **birth month** (#3 on the first list / #2 on the ranked list).
5. Wrote 10 video ideas and one full rewritten script (December).

---

## 2. Sources

| Account | Videos analyzed | Notes |
|---|---|---|
| @born.likethis (main reference) | all 80 | Original creator; older account; the benchmark |
| @ughsametho | all 7 | Birth years + months; highest engagement rate |
| @melstrom91 | all 34 | Copycat, created Nov 2026; reposts born.likethis scripts |
| @paniagua6394 | 12 (TikTok list may be cut short) | Copycat |
| @blouse.niu | last 4 only (user's request) | Copycat |
| @bizarreel_en | 10: from "Why it's horrible to be born in June" up to newest (Nov 19–26) | Long-form (90–163s) stories; also runs follow-bait story series |

All 147 have transcripts.

### Data access (TokScript MCP, `mcp__Tok_Script__*`)
- Bulk transcript set 1 (138 videos): `bulk_transcript_id = 6b086a51fd05aa7591467151`, `result_key = rk_6e4a1665b40b03fd`
- Bulk transcript set 2 (bizarreel 10): `bulk_transcript_id = 6b086a95fd05aa75914bdaa0`, `result_key = rk_d5332acf6db13294`
- Read one full transcript: `get_stored_video(id=<bulk_transcript_id>, bulk_item_index=N)`
- CSV exports (expire **2026-12-03**):
  - Set 1: https://pub-07615b1b3d2644329e78a06de2625b90.r2.dev/transcripts/6b074de72c8ba98deb92e7ea/6b086a51fd05aa7591467151_bulk_transcripts_bulk_17957136_2026-11-26.csv
  - Set 2: https://pub-07615b1b3d2644329e78a06de2625b90.r2.dev/transcripts/6b074de72c8ba98deb92e7ea/6b086a95fd05aa75914bdaa0_bulk_transcripts_bulk_17957136_2026-11-26.csv
  - JSON set 1: https://pub-07615b1b3d2644329e78a06de2625b90.r2.dev/transcripts/6b074de72c8ba98deb92e7ea/rk_6e4a1665b40b03fd_export_rk_6e4a1665b40b03fd_2026-11-26.json
- Note: in the cloud session the r2.dev and tokscript download hosts were blocked by the egress proxy. Download the CSVs from a normal machine if needed.

### Index map, set 1 (`6b086a51fd05aa7591467151`)
Order = `videos.csv` row order for these accounts (newest first per account):
- 0–79: born.likethis (0 = red hair Nov 26 … 79 = September Nov 3)
- 80–86: ughsametho (80 = 2014, 81 = 2012, 82 = curly hair, 83 = baby face, 84 = September, 85 = 2010, 86 = December)
- 87–120: melstrom91 (87 = tone-deaf … 120 = acne v1)
- 121–132: paniagua6394 (121 = fine hair … 132 = long nail beds boy)
- 133–136: blouse.niu (133 = freckles, 134 = cheekbones, 135 = short nail beds, 136 = long nail beds)
- 137: bizarreel June

Set 2 (`6b086a95fd05aa75914bdaa0`), bizarreel: 0 = look mean, 1 = sweaty hands, 2 = period, 3 = green eyes, 4 = short, 5 = October, 6 = flying squid, 7 = blush, 8 = Christmas in-laws, 9 = June.

### `videos.csv` columns
`account` (born / ugh / mel / pan / blo / biz), `topic`, `cat` (body / condition / trait / family / birthday / birthyear / identity / other), `plays`, `likes`, `comments`, `shares`, `saves`, `dur` (seconds), `date`, `caption_style` (long = quote + fun fact + citation + question; mid; short = one fact + "Tag someone"; tags = title + hashtags only; title = title only).

Stats were snapshotted Nov 26, 2026. Videos posted Nov 25–26 hadn't matured yet.

---

## 3. Headline stats

| Account | n | Median views | Videos ≥1M | Videos <20k | Median engagement rate | Comments per 1k views |
|---|---|---|---|---|---|---|
| born | 80 | 435k | 14 | 0 | 6.4% | 0.6 |
| ugh | 7 | 173k | 2 | 0 | 12.8% | 2.4 |
| biz | 10 | 391k | 2 | 1 | 7.5% | 1.9 |
| blo | 4 | 506k | 1 | 0 | 3.5% | 0.2 |
| mel | 34 | 127k | 2 | 11 | 5.6% | 0.5 |
| pan | 12 | 25k | 0 | 5 | 3.4% | 0.4 |

**By category, all accounts (median views / comments per 1k / shares per 1k):**
- birthday 465k / 3.8 / 7.7
- body 340k / 0.5 / 2.8
- condition 309k / 0.6 / 2.9
- family 345k / 0.7 / 3.7
- trait 99k / 0.5 / 4.2
- birthyear 93k / 1.5 / 24.3 (2 of 3 videos were less than a day old)
- identity 303k / 2.4 / 18.9

**Other numbers:**
- Duration vs. views correlation: 0.05 (none).
- Like rate by view tier: videos over 1M ≈ 6.4% likes/views, under 50k ≈ 3.5%. Comment and share rates barely change between tiers, so **like rate is the likely gate to reach**.
- Most shared per 1k views: pan lesbian 27.3, ugh 2012 24.3, ugh 2010 24.3, mel short 23.4, ugh 2014 22.2, ugh December 16.7.
- Most commented per 1k: ugh December 9.3, ugh September 7.7, born June 6.3, biz October 6.3, biz period 5.6, biz short 5.6.
- Most saved per 1k: pan lesbian 13.8, ugh 2014 12.2, born social anxiety 12.2, born night owl 10.8, mel born gay 10.4, born ADHD 10.3.

---

## 4. Key finding: the same script performs 20–600× differently by account

The copycats repost born.likethis scripts nearly word for word:

| Script | Original | Copies |
|---|---|---|
| Baby face | born 2.43M | mel 121k, pan 76k, ugh 284k |
| Long eyelashes | born 2.39M | mel 100k |
| Resting angry face | born 2.30M | mel 156k (biz "look mean" 5k, fresh) |
| Blush | born 1.90M | mel 25k, biz 51k |
| August | born 1.80M | mel 3k |
| Blonde | born 1.39M | mel 14k |
| Pale skin | born 942k | mel 19k |
| Blue eyes (identical caption) | born 772k | mel 13k |
| Long nail beds (identical script) | blouse 1.45M | pan 772k, mel 196k |
| Raspy voice | mel 1.99M | pan 18k |
| Adult face | mel 688k | pan 22k |

**Likely causes:**
- Account age and trust: the copycats were created in Nov 2026.
- Possible duplicate suppression: mel's flops are mostly topics born.likethis already did; mel's winners were mostly new topics.
- Visual differences: see section 9.

Conclusion: the script formula is the entry ticket, not what makes a video go viral. **Don't repost born.likethis scripts.** Copies seem capped around 100k.

---

## 5. Script formula (shared by winners AND losers)

1. 0–2s: spoken title, "Why it sucks to [trait]."
2. Age montage: "At 4… At 8… At 13…", 6–9 beats of 2–4 seconds each, escalating from childhood to adult life (school, crush, first job, wedding).
3. One line said by a relative or stranger, repeated 3–5×, often stacked three times in scene 1 by different relatives ("Are those fake? … Are those fake? … Are those fake?").
4. ~45–50s (60–65% mark): "That night, you look it up." One or two real studies.
5. The science reframes the complaint and vindicates the viewer ("Red means guilty? Science says the opposite").
6. Flash-forward to adulthood, often the trait becoming an asset (trailer voice, villain actor, hand model).
7. Generational ending: your child is born with the trait, or Mom has it too, and the repeated line lands on them.
8. CTA: an answerable question ("How tall are you? No cheating"), "Tag someone who…", "Follow for your month/year".

Always second person ("you"). First-person "…sometimes drives me crazy" titles flopped on paniagua (1.6k–33k).

---

## 6. What goes viral vs. what doesn't

### Viral
- **Humble-brag traits** (secretly enviable): lashes 2.39M, baby face 2.43M, blush 1.9M, blonde 1.39M, freckles 1.6M, gummy smile, high cheekbones 855k, long nail beds 1.45M vs short 648k, raspy voice 2M. Lashes 2.4M vs big ears/feet/nose 300–580k.
- **Visible traits strangers comment on.** body is born's best category (median 558k).
- **Gender-mismatch hook:** "Hello, sir. I'm a girl" (raspy 2M); "…and I am a boy" (nail beds 772k).
- **Positive reframe:** mel "Having a gummy smile isn't that bad" 1.65M vs born "Why it sucks" 1.02M, same script.
- **Birth months** = comment engine (≈4 per 1k vs 0.5 for body).
- **Birth years / identity** = share engine (ugh 2010: 43.7k shares, 24 per 1k; pan lesbian: most shared and saved).
- **Conditions / mental health** = saves, not reach (social anxiety, ADHD, night owl, period).
- **bizarreel long-form emotional arcs** (2–2.5 min, named characters, serious payoff: period/endometriosis 1.15M with 6.5k comments; short 1.14M), ending on a number question.

### Not viral
- **Traits nobody else sees:** mosquito (born 53k, mel 6k), sun sneeze 68k, always hot 3k, always cold (pan 5k).
- **Too niche:** leap day 26k, Christmas birthday 62k, eldest/middle child 107–189k.
- **Quiz gimmicks** ("Stay for the test", "Pro tip", "Myth/Truth"): colorblind 77k. The science comes too early and the story breaks.
- **Joke-heavy scripts with no refrain:** pan tooth gap 3.5k.
- **bizarreel follow-bait series** (ark, island, zombie wall): huge comments (17,875 on 226k), mostly 4–45k views. Engineered comments don't earn reach.
- **Insulting / humiliating tone:** mel hairy ("Are you part monkey?") 4k.

---

## 7. 30 account angles, ranked (scored /20: Proof, Open space, Supply, Engagement; each /5)

| # | Angle | P | O | S | E | Total |
|---|---|---|---|---|---|---|
| 1 | Born in [year] | 5 | 5 | 4 | 5 | 19 |
| 2 | Birth month, extended to dates and star signs | 4 | 4 | 5 | 5 | 18 |
| 3 | The same format in another language | 4 | 5 | 5 | 4 | 18 |
| 4 | Names ("Why it sucks to be named…") | 3 | 5 | 5 | 5 | 18 |
| 5 | Humble-brag traits only | 5 | 3 | 5 | 4 | 17 |
| 6 | Gender-mismatch traits | 5 | 5 | 3 | 4 | 17 |
| 7 | First impressions / face reading | 5 | 3 | 4 | 4 | 16 |
| 8 | Long emotional arcs on women's health | 4 | 4 | 3 | 5 | 16 |
| 9 | "Isn't that bad," the positive reframe | 4 | 5 | 4 | 3 | 16 |
| 10 | Jobs ("Why it sucks to be a nurse") | 2 | 5 | 5 | 4 | 16 |
| 11 | Height and size | 5 | 2 | 3 | 5 | 15 |
| 12 | Identity and coming-out | 4 | 4 | 2 | 5 | 15 |
| 13 | "Class of 20XX" and school cutoffs | 4 | 4 | 3 | 4 | 15 |
| 14 | Childhood conditions, aimed at parents | 4 | 3 | 4 | 3 | 14 |
| 15 | Couples and opposites | 1 | 5 | 4 | 4 | 14 |
| 16 | Hair only | 4 | 2 | 4 | 3 | 13 |
| 17 | Sibling position and family setup | 3 | 3 | 3 | 4 | 13 |
| 18 | Star signs as their own account | 2 | 3 | 3 | 5 | 13 |
| 19 | Nationality or country (−2 for stereotype risk) | 2 | 4 | 4 | 5 | 13 |
| 20 | The parent's point of view | 1 | 5 | 4 | 3 | 13 |
| 21 | Eyes only | 4 | 2 | 3 | 3 | 12 |
| 22 | Teeth and smile | 4 | 3 | 2 | 3 | 12 |
| 23 | Skin | 4 | 2 | 3 | 3 | 12 |
| 24 | Neurodivergent and mental health | 3 | 3 | 3 | 3 | 12 |
| 25 | Rare conditions explained | 2 | 4 | 4 | 2 | 12 |
| 26 | Pets as identity | 1 | 4 | 4 | 3 | 12 |
| 27 | Quirky traits (left-handed, double-jointed) | 2 | 3 | 4 | 2 | 11 |
| 28 | Follow-bait story series | 2 | 3 | 3 | 1 | 9 |
| 29 | Body quirks nobody sees | 1 | 3 | 3 | 1 | 8 |
| 30 | Holiday and special-day birthdays | 1 | 3 | 1 | 2 | 7 |

Recommendation: test #1, #2, #4 first. Run #1 + #2 (years + months) on one account, and #5 + #9 (humble-brag + positive frame) on a second.

---

## 8. Deep dive: Born in [year] + birth month

### Birth months, by views
September born 1.91M · August born 1.80M · February born 1.30M · December ugh 1.01M · January born 955k · October biz 942k · July born 663k · April born 655k · May born 535k · June biz 465k · March born 437k · November born 415k · December born 356k · October born 304k · June born 197k · September ugh 173k · Christmas birthday born 62k · Leap day born 26k.

Birth years: 2010 ugh 1.8M (43.7k shares). 2012 (93k) and 2014 (68k) were less than a day old at scrape.

### Core mechanics, most to least fundamental
1. **The viewer sorts themselves in 2 seconds** (yes / no). Non-members watch to see if their month is next, which drives "Follow for your month" (collect the set).
2. **Group size is the clearest pattern.** December (1 in 12) 1.01M vs Christmas Day (1 in 365, nearly identical scenes) 62k. born October (all Halloween, effectively Oct 31) 304k vs biz October (no birthday twin, fits all of October) 942k. Leap day (1 in 1,461) 26k. **Every scene must be true for the whole group.**
3. **A calendar clash is the grievance** (Christmas, Halloween, Valentine's, the school cutoff, graduation, Father's Day). Strongest: August/September school cutoff, which has real life stakes and sparks debate. Weak: born June (needs an older sibling graduating).
4. **A stat about the viewer, used as the setup.** September: "9 of the 10 most common birthdays… count back nine months… Christmas. Dad's sweater. Oh no" (most comments of any month, 5.6k). August: "11:59 PM Aug 31, one minute later you'd be the oldest." Weak: June "1mm taller", March crash stats.
5. **Hidden-love reveal at ~55–65s** in every video over 900k: February (13 roses, "one was for you"), January (Dad kept everything in a garage box), ugh December (Grandma born Dec 20, hence the balloon paper), September (Dad mails the sweater), 2010 ("you lost a year of school, she got a year with you"), biz October ("me too" birthday twin). This is likely what drives the like rate.
6. **One parent's line repeated 3–4× and then inherited:** "You couldn't wait one minute?", "Our Christmas present", "A dozen roses for your mom", "Out with the old", "This one's for your birthday and Christmas". The ending replays the opening with you as the parent.
7. **Fixed CTA:** "Tag someone who is. Follow for your month." (shares + follows) or "Drop your birthday" (comments).

### Birth year: why 2010 worked
- Contested identity hook: "Gen Z says you're Gen Alpha. Gen Alpha says you're Gen Z. Nobody wants you."
- Refrain: "iPad kid."
- Pop-culture checkpoints per age: dab, fidget spinners, Musical.ly, "two weeks off", Zoom class photo, masks.
- COVID at a specific grade = shared trauma.
- Fact = the generation dispute itself (Pew: Gen Z ends 2012; McCrindle: Gen Alpha starts 2010).
- Mom reveal, "Almost 4 million Americans were born in 2010", kid callback at 30.
- Age sweet spot: TikTok makes US accounts under 16 private and limits their features, so it likely pays to target years born ≤2010. Best years: 1996–97 (Gen Z / millennial cusp), 1999–2000 (Y2K), 2001, 2002 (Class of 2020), 2005 (YouTube), 2007 (iPhone), 2008.

### Birth-year script template
1. 0–2s: "Why it sucks to be born in [year]."
2. 2–8s: world event of the birth year + the label adults use for your generation.
3. 8–45s: 6–8 pop-culture beats, one per age; COVID at a precise grade.
4. 45–52s: "You look it up." One generation / year stat.
5. 52–65s: Mom reveal (camera roll, old post, a kept object).
6. 65–75s: "Almost X million were born that year. All of them…" + your kid at 30 repeats the refrain.
7. CTA: "Born in [year]? Drop your birthday. Follow for your year."

### Birth-month script template
1. 0–2s: title.
2. 2–10s: birth scene where the clash happens on day one; refrain introduced.
3. 10–20s: stat about your group, framed as a joke or as stakes.
4. 20–50s: 5–6 age beats, each one the clash stealing your birthday again.
5. 50–65s: hidden-love reveal + "For the first time, you love [month]."
6. 65–72s: "And there's good news…" a second, flattering stat.
7. 72–80s: your child is born; the refrain returns.
8. CTA: "Tag someone who is. Follow for your month."

### What kills these scripts
- Narrowing to one date (Oct 31, Dec 25, Feb 29).
- A grievance that needs a specific family setup.
- Trivia that doesn't touch the viewer.
- Turning the video into a lesson (quiz, "Pro tip", science in the first 10s).
- Posting all 12 months within days. born's last batch (March / May / June, Nov 9) did 197–535k vs 1.3–1.9M earlier; fatigue or weaker clashes, can't separate the two.
- Redoing a month born already owns with a weaker clash (ugh September 173k vs born 1.91M).

### Localizing (language angle, e.g. Bosnia / Balkans)
Localize the clash, not just the words:
- School starts Sept 1, so the cutoff joke still works.
- New Year's is the big gift day (Djed Mraz), so December/January babies lose their presents to it.
- Bajram / Ramadan moves through the calendar ("collides with Bajram every few years").
- Use national birth statistics.

---

## 9. Visual / production analysis (born.likethis, watched in the browser)

Sample: full frame sheets (1–2 fps) for baby face; frames across angry face, mosquito, mel baby face; first / 2s / last frames for 9 born videos (lashes, cowlick, blush, September, freckles vs mosquito, leap day, Christmas birthday, sun sneeze, colorblind); 5 frames each for ugh 2010, biz period, blouse and pan long nail beds; a shot-change scan on baby face.

**The visual template is identical on hits and flops**, so on born the topic decides. Visuals mattered between accounts with the same script.

### Visual system
- Flat 2D chibi cartoon (big heads, blush cheeks, dot eyes); warm pastel sets (cream walls, wood floors, a window with a city view); diverse cast.
- **Main character always in a purple top.** Every competitor copies this; they appear to use the same template or tool. Pick a different signature color.
- Top-center purple label "WHY IT SUCKS…" on screen the whole video. Month series uses "BORN IN… · NO. 9" (numbered series).
- Frame 0: white box with orange outlined question text ("BABY FACE?", "ANGRY FACE?", "FEB 29?").
- Captions: 2–3 words at a time, uppercase, heavy font, light cyan with a dark outline, lower middle, synced to the voiceover.
- The refrain always appears in a white speech bubble; phone calls show a "MOM calling" phone screen.
- Pacing: a new picture per caption line; the scan found a visible change about every 1.2s (63 in 75s). Wide / medium / close-up mix; every shot is one readable gag (ID held to the light, "SOLD!" sign, "R RESTRICTED" movie sign).
- Length 72–75s. mel's copy of baby face runs 86s with the same script (VO ~15% slower).

### Structural tricks
1. **Frame 0 = the final scene** with the question box over it, then a flashback. The last shot matches the first, so the video loops seamlessly (likely more rewatches / watch time). Confirmed on baby face, lashes, cowlick, blush, September, leap day.
2. **Frame 0 shows the trait or the joke, exaggerated** (brows, red cheeks, huge lashes, hair up, Dad in a Christmas sweater next to a "SEPTEMBER 9" calendar). Flops follow this rule too, but their frame 0 tends to show a situation or prop rather than a person's trait (hot dog, "INVALID DATE" sign, cake, crib).
3. **Science segment switches to an infographic look:** pale mint / white background, red-outlined finding box in caps, **citation in small text** under it, simple labeled diagrams.
4. **The refrain gets its own visual each time**, from a new speaker.
5. **Ending = callback shot:** same set and framing as the opening, roles reversed.

### Same script, different account
- Baby face: born 2.43M vs mel 121k. born's character actually looks baby-faced; mel's is an adult in a suit with bored, half-lidded eyes (the premise doesn't land visually). mel's question box appears at 1s, not frame 0. mel is 15% slower.
- Long nail beds: blouse 1.45M vs pan 772k. blouse frame 0 = **tight close-up of a hand held to the camera** with a big "WHY IT SUCKS" at the top; pan = a wider shot with a smaller hand.
- Takeaway (two pairs only, so a likely contributor rather than proof): **the bigger and clearer the trait in frame 0, the better.**

### Other accounts
- ughsametho: same template; "BORN IN 2010?" box; masks in the school hallway; ends on a **"YOUR YEAR" polaroid card** with a "Born in 2010? Follow" button.
- bizarreel: same style and purple main character, more detailed crowded scenes, storybook pacing, 135s.

### Production recipe
1. Frame 0 = final scene, trait / joke exaggerated and large (close-up), plus the question box; readable in under 1 second.
2. A permanent series label at the top.
3. Main character in one signature color (not purple).
4. A new shot every 1–2s, each a single gag; mix wide / medium / close-up.
5. 2–3 word captions synced to the VO.
6. The refrain in a speech bubble every time it's spoken.
7. Science section in a different color + finding box + visible citation + one diagram.
8. The ending repeats frame 0's shot with roles reversed (seamless loop).
9. ~72–75 seconds.

---

## 10. 10 video ideas (angles #1 and birth month)

Facts marked *verify* must be checked before posting. (Full scripts: [`scripts_1-10.md`](scripts_1-10.md).)

**Birth year**
1. **Born in 1997.** Refrain "You're such a millennial." Hook: millennials call you Gen Z, Gen Z calls you a millennial. Beats: Tamagotchi → MySpace top 8 → flip phone → college graduation into COVID, first job in your bedroom. Stat: Pew's Gen Z starts in 1997. Reveal: Mom kept every film print. Ending: at 30 your kid calls you "such a millennial."
2. **Born in 2000.** Refrain "The world was supposed to end." Hook: Y2K. Beats: your age always matches the year → Club Penguin → turning 20 in 2020 on Zoom. Reveal: Dad stockpiled water for Y2K and kept one bottle labeled with your birth date.
3. **Born in 2002 (Class of 2020).** Refrain "You'll remember this forever." Beats: prom canceled → drive-by graduation → masked senior photo → college on Zoom. Stat: ~3.7M US grads that year (*verify*, NCES / WICHE). Reveal: Mom filmed your living-room graduation walk. Strongest shared trauma.
4. **Born in 2005.** Refrain "Stop watching YouTube." Hook: born with YouTube (first video April 2005). Beats: toy-unboxing videos raised you → age 15 in 2020, freshman year on Zoom → math from YouTube. Reveal: Dad's channel has 3 subscribers and 400 videos, all of you.
5. **Born in 2007.** Refrain "Get off your phone." Hook: born with the iPhone (announced Jan 2007). Beats: iPad babysitter → fidget spinners → 13 in 2020, seventh grade on mute → your phone is your GPS. Reveal: Mom's camera roll has 40,000 photos, 39,000 of you. Ending: you say "get off your phone" while filming your kid.

**Birth month**
6. **The youngest in your class.** Refrain "Wait, you're HOW old?" Group: everyone just before the cutoff. Beats: last to get a license → can't go to the 18+ party → last picked in PE. Stat: relative age effect in pro football academies (*verify*). Reveal: Mom got one extra year of you at home. CTA: "Comment your birthday and your country's cutoff."
7. **Summer birthday.** Refrain "We'll celebrate when school's back." Group: June–August (a quarter of people). Beats: never a class cupcake → forgotten half-birthday → friends on vacation → card arrives in September. Stat: more US babies are born in August than in any other month (CDC). Reveal: in September the teacher hands over the cards classmates wrote in June.
8. **November.** Refrain "We'll just get you something for Christmas." Clash: Thanksgiving, Black Friday. Beats: pumpkin pie as your cake → party swallowed by Thanksgiving week → gift becomes an IOU. Stat: Thanksgiving among the rarest US birthdays (*verify*, CDC / FiveThirtyEight). Reveal: Dad's 5 a.m. Black Friday line was for your birthday gift.
9. **December, the New Year's version (localized, Bosnian / Croatian / Serbian).** Refrain "Your present is under the tree." Clash: New Year's / Djed Mraz. Beats: one present "for both" → party loses to NYE plans → winter-break cutoff. Stat: national birth data. Reveal: Grandma's separate envelope marked "only for your birthday."
10. **June redo** (born's weakest month, 197k). Refrain "Have a great summer!" Clash: last day of school (fits everyone born in June). Beats: 40 yearbook signatures, zero "happy birthday"s → Father's Day steals your party → nobody at summer camp knows. Reveal: Dad gave up Father's Day every year; the "Dad" cake was secretly yours.

Posting order suggested: #8 (timely around Thanksgiving), then #3, #1, #6.

---

## 11. Rewritten script: December (from ughsametho 7711328425121713439, 1.01M views, 79s)

Same beat order, length (~250 words) and tone; new words.

> **Why it sucks to be born in December**
>
> You're one. Your aunt walks in holding a single gift bag.
> "This counts for both, okay?"
> Get used to that sentence. It's following you for life.
>
> At 5, every birthday present comes in reindeer paper. All of them except Grandma's. Hers is covered in confetti.
>
> At 7, you plan your first real party. Half your class is at their grandparents' for the holidays. Four kids come. Two are your cousins.
>
> At 9, you write your wish list. Mom draws a line down the middle: birthday on the left, Christmas on the right. Same piece of paper, same month.
>
> Your sister's birthday is in July. Christmas morning, you secretly count her gifts. Then yours. Exactly the same.
>
> Then nothing until next December. She gets July *and* December. You get December.
>
> At 13, your uncle finally says happy birthday, on December 25th, in the family group chat.
>
> At 15, people ask when your birthday is, and you just say "around the holidays." The real date always gets "Ohh, right before Christmas."
>
> You look it up. Christmas Day is the rarest birthday in the U.S. Doctors don't plan deliveries for it. Even the hospital takes the holiday off.
>
> At 17, Grandma's gift shows up in confetti paper again. You finally ask her why. She grins.
> "I was born on December 22nd. Nobody ever wrapped my birthday in anything but holly."
>
> That year, for the first time, you buy confetti paper for her.
>
> And there's good news. You're not alone. Around 300,000 Americans are born every December, and every single one of them knows the reindeer paper.
>
> At 30, it's your son's first birthday. Your aunt walks in with one gift bag.
> "This counts for both, okay?"
> You take the bag, you smile, and you wrap it again. In confetti.
>
> Born in December? Drop your birthday. Follow for your month.

Facts carried over from the original, to verify: Christmas Day being the rarest US birthday (CDC / SSA via FiveThirtyEight); ~300k December births (≈3.6M US births/year ÷ 12).

---

## 12. Open items / next steps
- Verify every stat marked *verify* before posting. (Done Nov 27 for most; see the fact-check table at the top of `scripts_1-10.md`.)
- Re-pull stats for videos posted Nov 25–26 (ugh 2012 / 2014, born red hair, mel tone-deaf, biz look mean) once they've matured.
- paniagua6394's video list may be incomplete.
- ~~Write full scripts for ideas 1–10 using the templates in section 8 and the production recipe in section 9.~~ Done: `scripts_1-10.md`.
- Choose a signature character color and series label different from the competitors' purple / "WHY IT SUCKS…".
- Add `videos.csv` to the repo.
