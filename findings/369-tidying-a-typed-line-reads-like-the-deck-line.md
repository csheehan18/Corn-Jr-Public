# Tidying a typed line reads like the deck line

**Full result:** The typed-line baseline (owner 2026-12-08: start on contractions and casual typing on the user side). The 1M deck (`detail2_p25`) has no apostrophe in any user line, opens every user line on a capital and ends 91% on a period, so a person typing "i'm gonna fix my roof" meets a tokenizer that refuses the apostrophe outright, and a line it does take ("i fixed my roof") reaches him spelt. Two fixes: tidy the line before he reads it, or train him on casual lines. This reads the first. **The set:** 80 pairs, a held-back `detail2_p25` user line (never trained) and a hand-written typed twin of it -- same meaning, same content words, typed as a person texts -- one pair per rule over 80 rules; 50 formal lines hold a form a person would contract, 30 differ only in case and punctuation, 10 are tier 3 (typing outside the closed table: a noun's, "im", "didnt", "cant", "ok so", "pls", a typo; reported apart). **The tidier** (`scripts/wordfirst_typed.py`, `tidy`) writes contractions out, capitalises, writes "I" and adds the end mark; `wordfirst_talk.py` now tidies by default. Read on finding 368's two runs. **Raw, 39 of 80 typed lines are refused** -- every one for its apostrophe -- **and the 41 it takes read 45.7% clean on a blind sheet against 77.1% for their formal twins**: a lower-case first word ("my", "the") is spelt from letter chunks, because the deck only ever writes it capitalised at a line's start, and so are "i", gonna, wanna, kinda and gotta. **Tidied, the 70 table pairs read 73.6% clean against formal's 71.4%** -- on all 70 `tidy(typed)` is the deck's own line, so the two differ only by the draw, and at greedy the tidied line got the formal line's reply word for word on 70 of 70 pairs on both runs. **The pre-registered call is *Tidying closes it*** (row 3). Four of six predictions held; row 1 failed (49% refused, not 60%: the slang forms carry no apostrophe) and row 5 failed (tier 3 tidied, 4 of 10 clean on both seeds, formal itself 5).

## The set

- **Drawn** (`evals/typed/typed_twins.jsonl`): 65 formal lines with seed 369, one per rule from `detail2_p25`'s held-back user lines not in train.txt (3,815 distinct after leaving out lines with a capital mid-line other than "I" -- a typed lower-case name would decide those), 50 from lines holding a contractable form and 15 without; 15 more with seed 3691 from rules not yet used, to cover gonna, wanna, we're, can't, couldn't and don't. 80 rules, no rule twice. Neither form is in train.txt.
- **Typed by hand**, one to five moves a line (16 lines one move, 15 two, 22 three, 21 four, 6 five), from the closed table shared with the casual-deck agent. Pairs per move: no period 71, lower-case first letter 56, "i" for "I" 36, I'm 11, I've 5, don't 4, it's 4, kinda 4, gotta 3, there's 3, I'd 3, wanna 3, we're 3, didn't 2, I'll 2, gonna 2, can't 1, couldn't 1; tier 3: noun's 4, no apostrophe 3 (im, didnt, cant), comma dropped 2, ok so 1, pls 1, typo ("siick") 1. One contractable formal line is typed uncontracted ("i have to study for my exam next weekend"), as people do. They're, he's, she's, isn't and won't have no held-back line in the deck to twin, so the table's five rows are covered by `tidy` and not by the set. 24 typed lines keep a capital first letter and 8 a final period, so the surface moves are not on every line.
- **Words counted first:** every content word is a deck word by construction; what the tokenizer does to the typed lines is below.

## What was read

**The three quick checks** (`python scripts/probe_wordfirst_typed.py check`, under a second): `tidy(typed) == formal` on **70 of 70** table pairs at the first try (no fix to `tidy` or to a typed line was needed); `tidy(formal) == formal` on **3,996 of 3,996** held-back deck lines; every tidied line encodes, **80 of 80**.

**The tokenizer on the raw lines:** refused **39 of 80** (35 of 70 table pairs, 4 of 10 tier 3), all 39 for the apostrophe -- no other symbol is refused. Of the 41 taken, 32 carry words the formal twin reads whole and the typed line spells from letter chunks, 49 in all: a lower-case first word 17 ("my", "the", "a", "later", "earlier", "yay", "plan", "would", "ugh" -- the deck holds each only as "My", "The" at a line's start, and with a leading space elsewhere), "i" 16, gotta / kinda / wanna 10, the tier-3 words 6 (ok, didnt, im, cant, pls, siick).

**Counted, every pair** (default -- finding 366's floor; greedy in brackets):

| | thing kept, formal | tidied | raw | tidied reply = formal reply |
|---|---|---|---|---|
| s1337, table pairs (63 with a thing) | 52 (58) | 53 (58) | -- | 4 of 70 (**70 of 70**) |
| s2, table pairs | 52 (56) | 51 (56) | -- | 2 of 70 (**70 of 70**) |
| s1337, the 35 table pairs raw is taken on | 33 (34) | 31 (34) | **18 (21)** | |
| s2, the same 35 | 32 (32) | 32 (32) | **26 (26)** | |
| s1337, tier 3 (10) | 10 (9) | 6 (9) | 2 (3) of 6 | 0 (8 of 10; 6 of 6 where the strings match) |
| s2, tier 3 | 9 (9) | 9 (8) | 2 (2) of 6 | 0 (7 of 10; 6 of 6) |

On the 70 table pairs formal and tidied are the same string, so at the default their replies differ only by the draw (4 and 2 of 70 came out word for word alike), and at greedy they are identical -- the instrument is sound. **The gap where the strings differ** exists only in tier 3 (4 pairs: "ok so", "pls", "siick", a dropped comma).

**Blind sheet** (all 80 pairs at the default, every reply -- formal, tidied, raw where taken; two runs -- shuffled per item, key apart; one reader):

| | clean | awkward | wrong | garbled | another thing's word | wrong fact | does not fit | clean |
|---|---|---|---|---|---|---|---|---|
| formal, table (140) | 100 | 17 | 23 | 12 | 1 | 3 | 7 | 71.4% |
| **tidied, table (140)** | **103** | 15 | 22 | 6 | 5 | 4 | 7 | **73.6%** |
| formal, the 35 pairs raw is taken on (70) | 54 | 7 | 9 | 7 | 0 | 0 | 2 | 77.1% |
| tidied, the same (70) | 55 | 8 | 7 | 4 | 0 | 0 | 3 | 78.6% |
| **raw, the same (70)** | **32** | 12 | 26 | 18 | 2 | 4 | 2 | **45.7%** |
| formal, contractable (92) | 60 | 14 | 18 | 8 | 1 | 3 | 6 | 65.2% |
| tidied, contractable (92) | 65 | 11 | 16 | 3 | 5 | 4 | 4 | 70.7% |
| raw, contractable, taken (22) | 5 | 4 | 13 | 7 | 1 | 4 | 1 | 22.7% |
| formal, case and period only (48) | 40 | 3 | 5 | 4 | 0 | 0 | 1 | 83.3% |
| tidied, case and period only (48) | 38 | 4 | 6 | 3 | 0 | 0 | 3 | 79.2% |
| raw, case and period only (48) | 27 | 8 | 13 | 11 | 1 | 0 | 1 | 56.2% |
| *tier 3* formal (20) | 13 | 1 | 6 | 1 | 1 | 0 | 4 | 65.0% |
| *tier 3* tidied (20) | 11 | 2 | 7 | 2 | 2 | 0 | 3 | 55.0% |
| *tier 3* raw (12) | 5 | 0 | 7 | 5 | 1 | 0 | 1 | 41.7% |

By run, table pairs clean: formal 47 and 53 of 70, tidied 52 and 51, raw 13 and 19 of 35. Tier 3 clean on both runs: formal 5 of 10, tidied 4, raw 2 of 6.

**By move** (replies clean, tidied / formal / raw where taken): I'm 18 / 19 of 22; I've 4 / 5 of 10; I'd 5 / 5 of 6; I'll 3 / 2 of 4; it's 6 / 5 of 8; there's 4 / 4 of 6; we're 3 / 3 of 6; don't 6 / 6 of 8; didn't 3 / 1 of 4; can't 2 / 1 of 2; couldn't 0 / 0 of 2; gonna 4 / 3 of 4; gotta 5 / 5 / 1 of 6; kinda 5 / 4 / 2 of 8; wanna 5 / 3 / **0** of 6; lower-case first letter 73 / 69 / **19 of 46**; "i" for "I" 56 / 49 / 12 of 26; no period 93 / 88 / 28 of 62. Every move's tidied count sits on its formal count within the draw; the cells are 2-10 replies, so no move is singled out. Raw is worst on wanna, gotta and a lower-case first word -- the moves that turn a whole word into letter chunks.

## Fifteen replies worth reading (default, s1337 unless marked)

- Raw: "i wanna buy mints" -> "Oh, you wishows to know, good. What I would try is to just make a quick stop for theiani at the end of the day." Tidied ("I want to buy mints."): "Alright, you want to buy mints. What I would do is pick the mints up on your way back."
- Raw: "i gotta go to school tomorrow" -> "Ooh, nice, you must be over the local park, and I bet it meant a lot to your bank." Tidied: "Okay, you have to go to school. What helps a lot is to set an alarm so you are not running around on the day."
- Raw, s2: "my paper is kinda long" -> "Okay, with theminm so long, break theutya in theuty." Tidied: "Ah, okay, with the paper so long, cut it down to the main points."
- Raw: "my anniversary is in a few days" -> "Oh okay, you read Christmas. Before Christmas, pick the one or two things you care about most." -- case and period only, and the thing is lost.
- Raw, s2: "later today, i wanna train my rabbit" -> "Oh, you walked to your rabbit. A bird can be happy about that."
- Raw: "the drill is kinda expensive" -> "Ah, that shovel is expensive, thanks for letting me know." -- a neighbouring thing.
- Raw, s2: "my exam starts a little early." -> "Alright, with themmste so early, plan a quick breakfast you can have on the way." -- the thing spelt into garble after a spelt "my".
- Raw, capital first: "This team is nice and quiet" -> "Okay, that team is nice and quiet, good to hear. A team goes quiet when it is thinking." -- where the first word is capitalised, raw reads like formal.
- Tier 3, raw: "im making dinner today" -> "Okay, you cooked some mouip at lunch, good." Tidied ("I am making dinner today."): "Okay then, what I would try is to pick something simple."
- Tier 3, tidied: "my oven's very hot tonight" -> "Ah, your oven is very hot tonight. A good move would be to keep little ones away from it for now." (raw refused)
- Tier 3, tidied: "my rabbit was a bit siick the other day" -> "Oh good, a good rabbit can be such a company." -- the typo survives tidying and he reads "siick" as nothing; both runs miss it.
- Tier 3, tidied: "ok so i have to walk to the mountain this evening" -> "Alright then, maybe try to check the weather before you go." -- "Ok so" is spelt but carried.
- Tier 3, tidied: "ugh i cant believe how dirty the restaurant is" -> "Ah, okay, with the restaurant so dirty, set a timer and do what you can in twenty minutes." -- the room-cleaning answer; "Ugh I cannot" with no comma is not the deck's shape, and both runs misfit.
- Tidied's worst on table pairs: "I couldn't get to sleep." -> "Alright, you could not get it, good to know." -- the formal line gets "Okay, you could not get it" at greedy on the same run, and "you could always get to sleep better on your way home" on s2: his line, not the tidier's.
- Tidied, s2: "i've been a bit busy all day" -> "Oh, you have been missing a bit today. The best thing to do is take your time with your old nephew."

## Predictions (pre-registered in `scripts/probe_wordfirst_typed.py`'s header, committed at be7c136e before the check or any decode)

| prediction (odds) | read | |
|---|---|---|
| 1. at least 60% of typed lines refused raw (70%) | 39 of 80, 48.8% (35 of 70 table) | **failed** |
| 2. raw lines taken read 15+ points of clean under their formal twins (50%) | 45.7% against 77.1% (case and period only: 56.2 against 83.3) | held |
| 3. tidied within 5 points of clean of formal, 70 table pairs (75%) | 73.6% against 71.4% | held |
| 4. `tidy(typed) == formal` on 66+ of 70 at the first try (50%) | 70 of 70 | held |
| 5. tier 3 tidied: 5+ of 10 clean on both runs (40%) | 4 of 10 (formal 5) | **failed** |
| 6. greedy: tidied reply = formal reply wherever the strings match (95%) | 70 of 70 and 70 of 70; tier 3 6 of 6 and 6 of 6 | held |
| call, from row 3 | within 5 points | *Tidying closes it* |

Row 1 failed for a reason in the set, not the tokenizer: 30 pairs carry no contraction by design, and gotta, kinda and wanna are slang with no apostrophe -- every line with an apostrophe was refused, every line without one was taken.

## What it says

1. **The apostrophe is a wall, and the capital is a trap.** Half the lines a person types do not reach him at all. The other half reach him in pieces: the deck writes "My" at a line's start and " my" elsewhere, so a typed "my" at the start is a word he has never read and gets spelt from letters -- a case-and-period-only line drops 27 points of clean that way. Lines typed with a capital first letter read like formal in the hand read above (the raw replies to five capitalised case-and-period lines -- team, zoo, weekend, ballet, students -- hold no garble on either run; not counted separately).
2. **On the table, tidying is not an approximation: it gives back the deck's own line.** On 70 of 70 pairs `tidy(typed)` is the formal string, so he reads exactly what he would have read, and his greedy reply is identical. The 2-point edge of tidied over formal is the draw.
3. **What tidying cannot reach is what a person adds or misspells.** The tier-3 noun's lines tidy to the formal string and read as formal does; "siick", "ok so", "pls" and a dropped comma are left as typed and cost replies. That is the casual deck's job (fix 2), and this set is its test.

## What it does not settle

One reader, who wrote the typed lines and the tidier; the sheet shows the formal and typed lines, and a garbled raw reply is plainly raw, so clean / wrong on raw is the most exposed to that. Formal itself reads only 71% clean at the default on these held-back lines (65% on the contractable ones) -- the read is of the gap, and the base is the model's. The table rows they're, he's, she's, isn't and won't have no held-back deck line to twin and are unread here, though `tidy` handles them. Tier 3 is 10 pairs and 20 replies a way. The 80 formal lines were drawn one per rule, so no rule's own weakness is averaged away -- or averaged in. The thing-kept count misses a reply that names the thing by a pronoun.

## Reproduce

- `python scripts/probe_wordfirst_typed.py check` (the three quick checks, under a second, no model); `python scripts/wordfirst_talk.py --run nano1m_wordfirst_detail2p25_8x128 --seed 1 "..."` and the same with `--raw` for the ten-line hand read.
- `python scripts/probe_wordfirst_typed.py decode` (CPU, ~17 s for both runs and both settings), `auto`, `sheet`, the labels in `evals/results/wordfirst_typed__blind_labels.txt`, `tally`.
- The set was drawn and typed by a scratch script; the draw is described above and the pairs are the file.

**Cost:** 2026-12-08, ~10:22 to ~10:35 by the machine's clock (~13 min against the brief's estimate of ~45 min; the pre-registration commit is stamped 10:30): reading, the draw, 80 typed lines, the tidier, the probe and the talk change before it; checks under a second; decode 17 s on the CPU; hand read, auto, a blind label of 440 replies and the write-up after it.
