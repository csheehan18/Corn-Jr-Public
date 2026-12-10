# Spelt unknown words start right and end as a word he knows

**Full result:** The spelt read (owner 2026-12-04: "Can we try out a different or custom tokenizer and see if unknown words work?", then "make sure it's a new tokenizer so we still have our current one"). Finding 344's 8 x 128 on deck677, its two whole-word runs reused, against the same shape on a new tokenizer kind (`corn/spelltok.py`, `wordfirst_spelt677`) that keeps taught and common words whole and spells the ring's 201 things and 712 rare words -- 2.5% of the training words -- from 352 letter chunks learned on training text alone. **A never-seen thing is named back right 0 of 76 times in both arms**, sampled and greedy: the pre-registered call is *spelling is not enough*. But what fails changed. **With spelling, 18 and 20 of 38 replies name a different word that starts with the never-seen word's letters** -- kheer as **k**nish and **k**ulfi, keychain as **key**board, headlight as **head**phones, suspenders as **su**bway, memorial as **me**ringues -- against 3 and 2 for whole words and a floor of 4-7% (the same count against another line's thing). He copies the first chunk and then finishes the word from memory. Spelling cost nothing measured: blind read of 75 held-back lines, 150 replies a cell, spelt **103 / 13 / 34** (24 garbled) against whole **106 / 13 / 31** (23); learned by heart 36% against 37%; ring tiers A and C level or better. And it bought one thing: **practised things carried into new kinds of line are named back right 48 and 47 of 64 against 36 and 36** (greedy 50 and 54 against 44 and 41).
**The runs** (`configs/nano1m_wordfirst_spelt677_8x128_p100.py` holds the pre-registration, committed before any run in e14daeed with the tokenizer, its guard `scripts/check_spelltok.py`, and the probe set). *Whole*: `nano1m_wordfirst_deck677_8x128_p100` and `..._seed2` (finding 344, unchanged, 2,060,032 parameters). *Spelt*: `nano1m_wordfirst_spelt677_8x128_p100` and `..._seed2`, 2,018,560 parameters (the smaller table: 3,337 ids against 3,661), 30,150 iterations (100 passes of 1,234,963 tokens), lr 3e-3 to 3e-4, block 128, batch 32, compile on; 328 s and 312 s on the 3080, uncontended, none diverged; final val 0.494 and 0.482 (per token, not comparable with whole words'). The word tokenizer `wordfirst_deck677` is untouched, its fingerprint pinned by the guard.

## The counts (`scripts/probe_wordfirst_ring.py decode --arms spelt`)

At 0.7, seed 5101; greedy beside it. Reply loss per token is not compared across the arms (pre-registered: a spelt word is several easier tokens).

| cell | seed | thing lines kept | swaps | tier A | tier B | tier C | carry | never-seen right |
|---|---|---|---|---|---|---|---|---|
| whole | 1337 / 2 | 2,125 / 2,158 | 80 / 76 | 128 / 126 | 134 / 130 | 56 / 55 | 36 / 36 | 0 / 0 |
| spelt | 1337 / 2 | 2,137 / 2,243 | 85 / 78 | 127 / 127 | 136 / 138 | 59 / 58 | **48 / 47** | 0 / 0 |
| whole, greedy | 1337 / 2 | | | | | | 44 / 41 | 0 / 0 |
| spelt, greedy | 1337 / 2 | | | | | | **50 / 54** | 0 / 0 |

Tier A of 132, B of 139, C of 61, carry of 64 (ring things trained, asked of in a kind of line they were not trained in), never-seen of 38 (things in no trained or held-back line).

**Said by heart** (`heart --arms spelt`, against gold's 24%): whole 37% / 37%, spelt 36% / 36%; whole replies 621 / 654 against 645 / 623.

**Started right, ended as another word** (scratch count, from the saved replies: a reply word that is not the never-seen thing and shares its first 2, 3 or 4 letters; the floor is the same count of each run's replies against the other never-seen lines' things):

| cell | seed 1337 | seed 2 | floor |
|---|---|---|---|
| whole | 3 of 38 | 2 of 38 | 5%, 6% |
| spelt | **18** (4 at four letters, 2 at three) | **20** (4, 2) | 7%, 4% |

## Read by hand

**Sheet 1** (`evals/results/wordfirst_spelt677__blind.txt`): finding 344's 75 lines, all four runs, 300 replies, shuffled, labelled blind with a wrong reply's kind.

| cell | seed 1337 | seed 2 | both | garbled | another thing | wrong fact | advice that does not fit |
|---|---|---|---|---|---|---|---|
| whole | 55 / 6 / 14 | 51 / 7 / 17 | **106 / 13 / 31** | 23 | 3 | 1 | 4 |
| spelt | 53 / 6 / 16 | 50 / 7 / 18 | **103 / 13 / 34** | 24 | 2 | 2 | 6 |

The whole runs' replies are the same draw finding 344 read, labelled again here blind among the spelt ones: the totals came out the same, 106 / 13 / 31 with 23 garbled -- the labelling held across two sheets.

**Sheet 2** (`..._blind2.txt`, `never --arms spelt`): the 38 never-seen lines, all four runs. **Not blind**: the raw never-seen replies were read with their runs before the sheet was labelled (CLAUDE.md's "read raw output first" ran ahead of the sheet); the mechanical counts above carry the claim, this sheet only sorts the wrongs.

| cell | seed 1337 | seed 2 | clean | garbled | another thing |
|---|---|---|---|---|---|
| whole | 2 / 0 / 36 | 6 / 0 / 32 | 8 | 32 | 36 |
| spelt | 1 / 0 / 37 | 1 / 0 / 37 | 2 | 22 | 51 |

Whole words, given a blank card, fall back more often to a reply with no thing in it ("Ooh, what a good way to fill up.", "Ah, maybe write down a few things you loved about it.") and garble more; one named the kind -- "Great, good call on the dessert." for kheer. Spelt commits to a word, nearly always the wrong one, and garbles less.

**What the spelt runs write** for a never-seen thing, one line each: "I just ate some kheer." -> "Yay, the knish must have been so good. And would you have the knish again?"; "I totally forgot my keychain." -> "For the keyboard, set a reminder for next time. So, do you need the keyboard today?" (both seeds, word for word); "I forgot the headlight last night." -> "Ugh, forgetting the headphones last night is the worst. For the headphones, see if you can go back for them."; "My suspenders? I lost them." -> "Losing your subway can really throw off a day."; "I miss the memorial so much." -> "Oh no, you miss the meringues." Where no trained word starts that way, he spells on and the word falls apart: "playhimant" (playoff), "tresh", "trolle" and "torteis" (tzatziki), "subscht" and "suddec" (suspenders), "meanct" (memorial). The whole runs: "crackers" for cornbread and waffles, "manor" for kheer, "baton" for keychain -- trained things with no tie to the word's letters.

## Predictions, by row

Written in `configs/nano1m_wordfirst_spelt677_8x128_p100.py` before any run.

| row | predicted | got | |
|---|---|---|---|
| never-seen right, spelt: 5+ of 76 (odds 60%) | 5+ | 0 | missed |
| never-seen right, spelt: 20+ of 76 (25%) | 20+ | 0 | missed |
| never-seen right, whole stays at 0 (95%) | 0 | 0 | as predicted |
| tier A, spelt within 10 of whole's 254 of 264 (55%) | within | 254 | as predicted |
| tier C, spelt within 10 of 111 of 122 (45%) | within | 117 | as predicted |
| sheet 1, spelt within 10 of whole (60%) | within | 103 against 106 | as predicted |
| sheet 2, spelt clean 10+ above whole (55%) | 10+ above | 2 against 8 | missed |
| garbled on sheet 1, spelt at or above whole (55%) | at or above | 24 against 23 | as predicted |
| commonest wrong spelling: right end, wrong first chunk (40%) / a wrong end or no word (60%) | | the right start, a wrong end: another word he knows | the 60% branch |
| call | | never-seen 0 | *spelling is not enough* |

Six of nine.

## What it says

1. **A spelt word is copied as far as its first chunk, then recalled.** He is not failing to see the word: the start is right two times in five against a floor of one in twenty. What takes over after it is the cheapest route the training left him. Every spelt word in training is one of a fixed set -- the ring's 201 things and the rare words -- so once its first chunk is out, the rest is predictable from memory: training never asked him to copy a word past the point where he could recall it. A never-seen word is the first time copying chunk by chunk is the only right answer, and he has never practised it. This is GENERATORS.md's rule from the other side: he takes the cheapest route the lines allow, and the lines allowed recall.
2. **That is the text world's result turned round.** There, names were drawn from syllables at random, so no name could be recalled and every one had to be copied; never-seen names were copied whole once the copy budget was large enough (findings 316, 318), and the slip was a wrong first syllable with the rest right. Here the slip is a right start with the rest recalled. What the text world had and this deck has not is spellings he cannot finish from memory.
3. **Spelling is free and helps where practice exists.** Nothing on the ordinary read moved, by heart did not move, and the ring's carry set -- practised things in a new kind of line -- rose by 11 to 12 a seed, sampled and greedy. The spelt kind stays as the deck's second tokenizer (the pre-registered call says the next step comes before any other tokenizer).

**The next step the call names**, not run: copy practice that recall cannot answer -- ring scenes whose things are spelt from chunks in combinations training never repeats (invented words, as the text world's names were), so the only way to say one back is to copy it chunk by chunk. Read on the same never-seen lines; the start-right count above is its floor.

**Cost:** 2026-12-04, ~10:40 to ~12:05 by the shell clock (~85 min, estimate ~2 h 30 with the build): the tokenizer, its guard, the build command and the probe set ~45 min, the pre-registration ~10, two runs 10.7 min on the 3080, decode 203 s and greedy 199 s, two sheets (300 and 152 replies) ~20 min, the write-up ~15 min.

**What it does not settle.** One deck, one shape, one chunk table (352, at 50 uses); a smaller threshold spells more words and gives the copy more practice, a larger one less. Two seeds. Sheet 2 is not blind. The start-right count is a scratch script on the committed replies, not a probe subcommand.
