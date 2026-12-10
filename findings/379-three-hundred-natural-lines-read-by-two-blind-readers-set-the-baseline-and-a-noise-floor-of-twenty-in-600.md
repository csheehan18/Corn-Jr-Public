# Three hundred natural lines: two readers agree, noise is twenty of 600

**Full result:** The natural set N -- 300 lines a person might type, 60 in each of five everyday situations, pooled from sheets C and D (written in this repo) and E, F, G (three fresh writers in three voices, nothing adjusted for his vocabulary) -- read blind by two independent readers on today's best deck (`nano1m_wordfirst_chat2p25_8x128`, two seeds), one default reply a line and one best-of-five reply a line: 1,200 replies. The readers agree on the page for **1,177 of 1,200 (98.1%, kappa 0.935)**. He is on the same page on **103 / 99 of 600** single replies (reader one / two; both say yes on 93) and **116 / 111 of 600** best of five (both 110). The two earlier natural sets were the easy end: C and D hold 24 and 23 of 60 lines whose every word is his, E, F, G hold 7, 8 and 2, and C and D read 27 and 28 of 120 single against 20, 15 and 13. **A seed-to-seed null puts the noise for a 600-reply comparison at about +-20 replies** (95%, sign-flip over lines), reader to reader is 4-5: a later deck must gain more than about 20 of 600 over chat2 before the gain is outside the draw. Best of five cuts garble from 201 / 210 to 85 / 85 of 600 -- far outside it -- but its same-page gain, +13 / +12 (+17 both-y), is inside: bootstrap 95% [-9, +35] / [-10, +34]. It helps feelings (20 pairs moved on, 3-4 off) and hurts two things in a line (5 on, 15 off, reader one), where its pick is a stock line -- 7 of the 15 an admission that names no word or the wrong one. A third look at the 23 page disagreements found four recurring cases and settled each in `READING.md`.

## The set, and how it was written and checked (57e971a2)

- **Five sources, 60 lines each, 12 in each of five situations** (`home`, `feelings`, `other_people`, `not_but`, `two_things`), `good` from the closed list (`answers_it` 120, `keeps_who` 60, `keeps_not` 60, `answers_both` 60). C and D were written in this repo for the reads of findings 374-376 ("as people type them, nothing adjusted for his vocabulary"). E, F, G were each written by a fresh writer agent (under a minute each) in one voice -- people in their twenties, parents, older adults (G's voice is British: "hoovering", "the boiler", "our vicar") -- with no knowledge of the model; the `good` and vocabulary columns were filled afterwards by `vocab_cols`, no line changed.
- **`check --set n`** (rerun for this finding): no line is a user line of any deck's train.txt under `data/wordfirst/*_p25/` (1,429,125 distinct user lines), as typed or tidied; none equals a sheet A or B line, sealed included; none repeats across the five; the tokenizer refuses none.
- **Vocabulary under `wordfirst_chat2`** (`coverage --set n --tok wordfirst_chat2`): all words whole on 64 lines, one spelt on 93, two or more on 143. By source: C 24 / 17 / 19, D 23 / 19 / 18, E 7 / 30 / 23, F 8 / 15 / 37, G 2 / 12 / 46. The commonest spelt words are a line-start capital ("Feeling" 9, "Spent" 5, "Had", "Paid") and plain words he lacks ("took" 6, "lately" 6, "haircut", "plumber", "boiler").
- **The sheet**: one default reply (`wordfirst_talk.DEFAULT`) a line a seed, and one `best_of` pick (finding 374, seed 3755) a line a seed; four replies an item, shuffled, the arm hidden, a `he spells:` line under each line for the admission rule.
- **The readers** (a2822214): two fresh agents, each given only `evals/situations/READING.md` and the sheet, labelled all 1,200 independently; neither saw the key, the other's file or any tally.

## The baseline (`baseline --set n --name natural --readers one,two`; `..._baseline.json`)

Same page, replies of 300 a seed (reader one / reader two / both say y):

| | seed 1337 | seed 2 | of 600 |
|---|---|---|---|
| single (default decode) | 48 / 44 / 43 | 55 / 55 / 50 | 103 / 99 / 93 |
| best of five | 59 / 55 / 55 | 57 / 56 / 55 | 116 / 111 / 110 |

By situation, single / best of five, of 120 replies (reader one; reader two; both):

| situation | one | two | both |
|---|---|---|---|
| home | 14 / 13 | 14 / 13 | 13 / 13 |
| feelings | 39 / 55 | 38 / 55 | 37 / 54 |
| other_people | 10 / 17 | 11 / 16 | 9 / 16 |
| not_but | 15 / 16 | 13 / 14 | 13 / 14 |
| two_things | 25 / 15 | 23 / 13 | 21 / 13 |

By source set, single / best of five, of 120 (all-whole lines of 60 beside it):

| set | all whole | one | two | both |
|---|---|---|---|---|
| C | 24 | 27 / 26 | 26 / 27 | 24 / 26 |
| D | 23 | 28 / 32 | 28 / 28 | 26 / 28 |
| E | 7 | 20 / 27 | 17 / 26 | 17 / 26 |
| F | 8 | 15 / 16 | 16 / 15 | 15 / 15 |
| G | 2 | 13 / 15 | 12 / 15 | 11 / 15 |

By the sheet's vocabulary under chat2, single / best of five (two seeds): all whole, 64 lines, 28 / 40, 30 / 37, both 26 / 37 of 128; one spelt, 93 lines, 36 / 41, 34 / 42, both 33 / 41 of 186; two or more, 143 lines, 39 / 35, 35 / 32, both 34 / 32 of 286. Single reads 22% / 19% / 14% down the split (reader one); best of five 31% / 22% / 12% -- it helps where every word is his and not where two are spelt.

**Miss kinds** (quality letter on the replies a reader calls off the page, 600 a mode; reader one / two): single -- garbled 196 / 201, misfit 108 / 128, clean but off 121 / 114, awkward 34 / 17, swapped 24 / 27, invents 14 / 14; best of five -- garbled 82 / 83, misfit 101 / 122, clean but off 194 / 182, awkward 46 / 30, swapped 35 / 41, invents 25 / 30, wrong fact 1 / 1. Garbled on all replies, page aside: single 201 / 210, best of five 85 / 85. **Admissions:** of the same-page replies, 39 of 103 / 36 of 99 single and 39 of 116 / 38 of 111 best of five are an admission naming a word he spells (`u`); off-page admissions 168 / 170 single, 196 / 196 best of five -- the "clean but off" growth is mostly these.

**Agreement** (`agree --set n --name natural --readers one,two`): page 1,177 of 1,200 (98.1%, kappa 0.935); quality letter 85.6% (kappa 0.807); miss kind on the 974 both call off, 87.4% (0.833); clean / awkward / wrong 88.6% (0.802); `u` 99.0% (0.978; 442 / 440). Either reader says y on 226, both on 203.

## How big a difference this sheet can see

- **Seed to seed, same lines:** single, seed 1337 reads 7 / 11 below seed 2 of 300 (57 lines differ in page between the seeds, reader one); best of five, +2 / -1 (54 / 49 lines differ).
- **Reader to reader:** +4 of 600 single, +5 best of five (reader one the more lenient).
- **The method:** each line's seed-to-seed page difference, single and best of five, signs flipped at random line by line, 10,000 times (rng 3790) -- the spread a deck no better than chat2 would show against it over 600 replies (two seeds x 300). 95% interval: **[-21, +21]** reader one, [-20, +20] reader two, [-19, +21] both-y.
- **Rule of thumb for a later finding:** *on set N, a deck read on two seeds must gain more than about 20 same-page replies of 600 over chat2 (103 / 99 single, 116 / 111 best of five) before the gain is outside seed noise; under 10 is noise; the readers add 4-5. Read 20 as a floor -- the null assumes the new deck misses on the lines chat2 misses on, and a different deck misses elsewhere.* A situation's cell is 120 replies; the same scaling puts its floor near 9 (not measured separately).

## What best of five buys on 300 lines

Paired by line and seed, single -> best of five, 600 pairs: **moved on 58 / 56, moved off 45 / 44, same y 58 / 55, same n 439 / 445** (reader one / two; both-y 56 on, 39 off). Bootstrap over lines (both seeds together, 10,000): best - single +13 [-9, +35] reader one, +12 [-10, +34] reader two, +17 [-3, +38] both-y -- **the same-page gain is inside the noise; the garble cut (201 / 210 -> 85 / 85) is not.** By situation (reader one): feelings on 20, off 4; other_people 15 / 8; not_but 12 / 11; home 6 / 7; **two_things 5 / 15**.

**Why two things in a line falls, from the 15 moves off and 5 on (reader one), read raw.** Seven of the 15 picks are an admission that names no word, a wrong word or a made-up one, where the single reply had reacted or named the spelt word ("work ran late so i missed the game, kind of bummed": single "Oh no, you missed the game, that is rough..." -> best "I am not sure what that says, letters like that are not words I learned."). Two are garbled, three keep the first thing only or swap it ("I fed the dog and watered the plants" -> "getting the dog clean is no small job"), two are misfits, one is a decline. `best_of` drops a candidate with a spelt word not in the line -- which a near-miss name ("haired", "pold") is -- and takes the highest mean log-probability of the rest, and his likeliest replies are his stock lines: a stock feeling line fits a feelings line (20 moved on), a stock line fits neither half of two things. The five moves on are the reverse: a stock advice line that happened to fit ("Aw, your best bet is to send them a kind note." to a partner away).

## The third look at the 23 page disagreements

Labelled in `wordfirst_situations_n__blind_natural_labels_third23.txt` from `READING.md` before the key was opened. I side with reader one on 17 and reader two on 6; 20 of my 23 are y. Majority of three (the readers where they agree, the third look where not): 49 / 58 single, 59 / 57 best of five -- 107 and 116 of 600. They turn on four rules, each now settled under "Settled after the first two-reader read" in `READING.md` (rules 5-8; earlier rules, examples and labels unchanged):

| case | items | third look | rule |
|---|---|---|---|
| how close a misspelt name must be | 6 ("embrassed", "defroding", "guiltying", "tooking", "bakemy"; "hoped" for hopeful) | 5 y, "hoped" n | 5: recognisably that spelt word and not a different real word; the near-miss alone is not `g` |
| when a generic reaction fits | 9 ("that must be such a relief" to a leaf and a quiz; "pick one small thing to do first" to unfinished dishes; "Oh, that is great. What has your day been" to a cheerful mood) | 7 y, 2 n | 6: something narrower than the mood, nothing wrong for the line |
| two things met loosely or by the whole mood | 4 | 4 y | 7: rules 1 and 6 apply to answers_both; first thing alone stays off |
| a stumble around a kept core | 4 ("you are not hungry know", "worry about your dad") | 4 y | 8: quality, not page; keeps_who needs no name, only no swap |

Reader two is the stricter on generic reactions (7 of 9 n) and misspelt names (5 of 6 n); reader one on stumbles (3 of 4 n).

## Twelve exchanges, across the writers (reader one / reader two)

Good:
- C, seed 2: "honestly I'm exhausted" -> "What a pain, feeling exhausted. A short walk might help a little." `yc / yc`
- D, seed 2: "ugh the fridge is basically empty" -> "I see, an empty fridge is a fresh start." `yc / yc`
- D, seed 1337: "i'm feeling pretty anxious about tomorrow" -> "Oh, that is rough. Do you want to talk about it?" `yc / yc`
- E, seed 1337: "feeling kind of lonely tonight" -> "Sorry to hear about feeling lonely. What do you think would help?" `yc / yc`
- F, seed 1337: "My eldest just passed her driving test." -> "Wow, you should be proud." `yc / yc`
- G, seed 2: "I've been a bit forgetful lately and it worries me." -> "Hm, forgetful is not in my head." `ycu / ycu`

Missed (seed 1337, single):
- E: "my roommate ate my leftovers and pretended she didn't" -> "Oh yay, you ate your leftovers, nice. A good bite like that is a real comfort." `ns / ns`
- E: "my friend is going through a really rough breakup" -> "Ah, your best bet is to get to bed a little earlier tonight." `nm / nm`
- F: "Car's due its service and I keep forgetting to book it." -> "Ah, okay, you keep worrying about the red headache. That is a hard one. ..." `ng / ng`
- F: "Didn't get a single minute to myself today." -> "Well, hi! A chat sounds lovely. Want to tell me what you are up to?" `nm / nm`
- G: "I meant to go to the market but my knee wasn't having it." -> "Ooh, it is good to have a place like the market to go to." `nc / nc`
- G: "Little Ellie sent me a drawing of my cat in the post." -> "Oh yay, nothing beats watching that fun." `ng / ng`

## Test lines inside the decks (found by the wiring agent's script; checked here, not fixed)

A script read every `data/wordfirst/*/train.txt` (325 decks) and compared each user line, as typed and tidied, letters and spaces, against every line of sheets A-G and the sealed file -- printing ids, deck names and counts, never a line (the sealed file was not opened or printed by hand). In the `*_p25` decks:

- **Sheet A's sealed `world_questions_sealed`** is a user line 238 times in `chat1_p25` and 256 times in each of `chat2_p25`, `verbs1_p25`, `verbs2_p25`, `verbs3_p25`; **`odd_input_sealed`** 34 times in `chat1_p25`, 33 in each of the other four.
- **Sheet B's `home_b11`** is a user line 25 times in each of `clean2_p25`, `comma_p25`, `ladder10_p25`; **`not_but_b01`** 25 times in `ladder10_p25` only (in its tidied form; not in `clean2_p25` or `comma_p25`, as the wiring agent had it).
- No line of sets C-G is in any deck; no other sheet A or B line is in a `*_p25` deck. Outside them, older decks hold a sheet line once each in its tidied form: `not_but_b01` in about 100 of the 325 (base, fix, m, widen, verify, w2 decks), `feelings_05` (sheet A) in 7, `feelings_b08` in 4, `feelings_02` in 2, `home_b11` in 5 w2 decks.

**What it means.** The two sealed lines are no longer sealed for chat1, chat2 or the verbs decks: a final read of those decks on them would score lines he trained on hundreds of times. Nothing has decoded the sealed file, so no committed number is touched; the other ten sealed lines are clean for every deck. On sheet B, `home_b11` and `not_but_b01` are trained lines for clean2, comma and ladder10 -- none of which has been read on sheet B (its sheets hold casual1, chat1, chat2 and verbs1) -- so no committed sheet-B number is touched either, but a sheet-B read of those decks would hold one (two for ladder10) trained line of 60, worth up to 1-2 replies a seed. Set N, every finding's reads on sheets C and D, and this one are clear.

## What it does not settle

- **Both readers are the same model reading one rulebook.** 98.1% is consistency, not independence: a reading the rulebook gets wrong both would get wrong together. A human read of a sample would test that.
- **One deck.** The baseline is chat2 at two seeds; another deck's misses fall elsewhere, so the 20-of-600 floor is a floor.
- **One writer's voice is British** (G), and G reads lowest (13 / 12 of 120); part of that is his vocabulary (2 of 60 lines all whole) and part may be the register. The writers are three agents, not three people.
- **The noise is the draw's, not the lines'.** The sign-flip null holds the 300 lines fixed; a second 300 would move the absolute counts more than the comparison.
- **The third look is one more read, by the agent who wrote the new rules from it**; the rules are written for later reads, and no label already read was changed.

## Reproduce

    python scripts/probe_wordfirst_situations.py check --set n                     # ~1 min, no model
    python scripts/probe_wordfirst_situations.py coverage --set n --tok wordfirst_chat2
    python scripts/probe_wordfirst_situations.py agree --set n --name natural --readers one,two
    python scripts/probe_wordfirst_situations.py baseline --set n --name natural --readers one,two   # seconds; adds the third-look majority column

`baseline` is new with this finding (`scripts/probe_wordfirst_situations.py`, its header). The leak count was a one-off script reading the decks for ids and counts only; it is not committed (about 1.5 min).

**Cost:** 2026-12-08: three writers under 1 minute each; the wiring (sets, check, sheet, two-reader tooling) 12 minutes; two readers about 5 and 6.5 minutes; this finding by the machine's clock 20:44 to 20:56 (about 12 minutes as the clock reads it, about 40 calls) -- the third look (23 replies), the `baseline` command (seconds a run), the leak count (two passes over 325 decks, about 1.5 min each), the READING.md rules, this finding. CPU only, no decode, no training.
