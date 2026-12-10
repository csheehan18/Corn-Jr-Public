# Fresh words each pass teach him to copy never-seen words

**Full result:** The fresh read (owner 2026-12-04, his own proposal after finding 346, then "Yes"). Invented copy practice with **new words every pass** -- 2,000 lines a pass, 200,000 distinct invented words, each in one line of a 100-pass file -- against the same practice with **8,000 words repeated every pass**, both with the never-seen words' openings barred from the practice, two corpus draws, two seeds each. **Never-seen things are said back right 55 of 152 times with fresh words (32 and 23 by draw) and 42 of 152 with 8,000 repeated (24 and 18)** -- against finding 346's 11 at 2,000 repeated and 0 with none. Blind, the never-seen replies are **47 clean and 32 near copies of 152 with fresh words, 27 and 22 with 8,000 repeated**, against 9 and 9 at 2,000 and 3 and 0 with none. Held-out invented things come back **453 and 420 of 480** (2,000: 204). Practised things in new lines are named back **250 of 250** with fresh words. Nothing on the ordinary read moved: blind sheet 1, **134 / 17 / 49 and 139 / 14 / 47** of 200 (finding 346's arms 141 and 140 on another sheet); learned by heart 35-37% and 33-35%. All eleven predictions held. **Both pre-registered calls are met** -- the calls were written so that they overlap: *freshness is the lever* (fresh 13 above repeated, each draw 5+, sheet 1 level) and *budget is the lever* through its "or both at 20+" clause. Fresh words did better with a quarter of the invented lines a pass and 15% fewer steps. Four of the 13 never-seen words are never said right in either arm, and each of their near copies drops or swaps a letter where the word spells in one-letter chunks.
**The runs** (`configs/nano1m_wordfirst_fresh677_8x128_p100.py` holds the pre-registration, committed before any run in c577fdf9 with the generator changes, guard 46, the probe set and finding 346's amendment). 8 x 128, four heads, lr 3e-3 to 3e-4, block 128, batch 32, compile on. *Fresh*: `nano1m_wordfirst_fresh677_8x128_p100` and `..._seed2` on `data/wordfirst/fresh677` (32,147 iterations, the 131,672,566-token file once), `..._fresh677s5_...` on `fresh677_s5` (32,238); 334-343 s each. *Repeated 8,000*: `nano1m_wordfirst_blk8000_8x128_p100` and `..._seed2` on `blk677_n8000` (37,757 iterations, 100 passes), `..._blk8000s5_...` on `blk677s5_n8000` (37,809); 399-410 s. All on the 3080 through the lock, uncontended, none diverged. *0* and *2,000 repeated*: finding 346's runs and counts, not retrained.

**The builds.** `gen_wordfirst.py build [--seed 5] --invented 2000 --invented-fresh 100` and `--invented 8000`, both with `--invented-block-openings` (no invented word opens with a never-seen thing's first three letters) and `--invented-avoid` (both 2,000 builds' held-out words, so `inv677`'s 120 are untrained in every run). Guards 1-46 pass on all four; every pass of each fresh deck, and each 8,000 deck, minus its invented lines is the base deck byte for byte; each tokenizer keeps and spells every word as its control's. A fresh build drew a pool of 262,156 words and used 261,146 of them (the trigram draws 300,000 in 81 s without running short). Training samples random windows, so in the fresh arm each invented line is seen about once (some not at all, some twice) and every base line about 100 times, as in every arm.

## The counts

**Never-seen and held-out invented** (`never2 --arms fresh`, 0.7, seed 5101; the same 38 never-seen lines and `inv677`'s 120 held-out invented things for every run):

| cell | seed | never-seen right | started right, ended as another word | other | invented held out right |
|---|---|---|---|---|---|
| none (finding 346) | both draws | 0 | 88 | 64 | 1 of 480 |
| 2,000 repeated (finding 346) | both draws | 11 | 104 | 37 | 204 of 480 |
| fresh, draw 1 | 1337 / 2 | **14 / 18** | 16 / 13 | 8 / 7 | 109 / 117 |
| fresh, draw 2 | 1337 / 2 | **10 / 13** | 21 / 19 | 7 / 6 | 114 / 113 |
| 8,000 repeated, draw 1 | 1337 / 2 | 8 / 16 | 25 / 19 | 5 / 3 | 110 / 99 |
| 8,000 repeated, draw 2 | 1337 / 2 | 9 / 9 | 18 / 22 | 11 / 7 | 106 / 105 |

Floors 5-7% (never-seen) and 8% (invented). Greedy, never-seen right: fresh 15 / 19 / 12 / 9 (55), repeated 9 / 16 / 8 / 8 (41).

**By word** (sampled, of 12 replies a word -- 8 for playoff -- per arm):

| word | fresh | 8,000 repeated | spelt as |
|---|---|---|---|
| memorial | 12 | 9 | me mo ri al |
| waffles | 9 | 7 | w a f fl es |
| hamper | 8 | 9 | h am p er |
| headlight | 8 | 8 | head li ght |
| keychain | 8 | 3 | ke y ch a in |
| kolaches | 5 | 4 | k ol a ch es |
| suspenders | 3 | 1 | su spe n de r s |
| kheer | 1 | 0 | k he er |
| tabbouleh | 1 | 0 | ta b bo ul e h |
| cornbread | 0 | 1 | co r n b re ad |
| playoff | 0 | 0 | p lay of f |
| tzatziki | 0 | 0 | t z at z i k i |
| kneepads | 0 | 0 | k ne e pad s |

**The ring and the rest** (`decode --arms fresh`, sampled; each run's own build's held-back ring lines and test):

| cell | seed | thing lines kept (of 4,520) | tier A | tier B | tier C | carry | unused | invented held out (own build) |
|---|---|---|---|---|---|---|---|---|
| fresh, draw 1 | 1337 / 2 | 3,443 / 3,382 | 131 / 130 of 132 | 137 / 136 of 139 | 59 / 61 of 61 | **64 / 64** of 64 | **19 / 19** of 22 | 113 / 111 |
| fresh, draw 2 | 1337 / 2 | 3,374 / 3,445 | 120 / 120 of 124 | 120 / 121 of 124 | 71 / 70 of 71 | **61 / 61** of 61 | **22 / 21** of 25 | 111 / 111 |
| 8,000 repeated, draw 1 | 1337 / 2 | 3,339 / 3,465 | 131 / 131 | 136 / 136 | 60 / 58 | 62 / 63 | 19 / 14 | 101 / 97 |
| 8,000 repeated, draw 2 | 1337 / 2 | 3,395 / 3,431 | 120 / 124 | 124 / 120 | 67 / 70 | 60 / 57 | 16 / 16 | 102 / 104 |

Finding 346 for comparison: carry 184 (none) and 241 (2,000 repeated) of 250; unused 0 and 25 of 94. Fresh words: carry 250 of 250, unused 81 of 94; 8,000 repeated: 242 and 65. Thing lines kept and the tiers are where finding 346's control left them.

**Said by heart** (`heart --arms fresh`): fresh 37 / 37 / 37 / 35%, repeated 35 / 33 / 34 / 34%; finding 346's arms 35-37%.

## Read by hand

**Sheet 2** (`evals/results/wordfirst_fresh677__blind2.txt`, written by `never2` before any reply was printed): the 38 never-seen lines, the eight new runs, 304 replies, labelled blind as finding 346's, with its near-copy mark **n** (one letter wrong, two in a word of seven or more; or a near copy beside the right one). A reply that names the thing right but gives advice for another kind of thing is **m**.

| cell | seed 1337 | seed 2 | clean | near copy | garbled | another thing | advice that does not fit |
|---|---|---|---|---|---|---|---|
| fresh, draw 1 | 13 / 11 / 14 | 15 / 6 / 15 | 28 | 17 | 29 | 0 | 2 |
| fresh, draw 2 | 11 / 9 / 17 | 8 / 6 / 24 | 19 | 15 | 41 | 1 | 0 |
| 8,000 repeated, draw 1 | 5 / 8 / 21 | 11 / 4 / 21 | 16 | 12 | 42 | 2 | 4 |
| 8,000 repeated, draw 2 | 6 / 5 / 26 | 5 / 5 / 28 | 11 | 10 | 54 | 1 | 0 |
| **fresh** | | | **47** | **32** | 70 | 1 | 2 |
| **8,000 repeated** | | | **27** | **22** | 96 | 3 | 4 |
| 2,000 repeated (finding 346) | | | 9 | 9 | 119 | 15 | |
| none (finding 346) | | | 3 | 0 | 60 | 89 | |

(Cells are clean / near / garbled.) The mechanical count is higher than the clean column because a reply that says the word right once and wrong once, or says it right inside advice for another kind of thing, is right by the count and not clean on the sheet.

**What he writes now.** Fresh: "I cooked some kolaches." -> "Wow, the kolaches sound like just the thing."; "I forgot my suspenders last week." -> "Forgetting your suspenners last week is annoying. For the suspenders, set a reminder for next time so it does not happen again." (a near copy, then the word whole). Repeated 8,000: "The memorial? I went there this afternoon." -> "Great, the memorial sounds like a lovely place to spend a day. Also, who did you go with?"; "Oh no, I lost my keychain at lunch." -> "For the keychain, ask anyone you were with if they saw it while it is still fresh in your mind." The swap to a known word is nearly gone (1 and 3 of 152 against finding 346's control's 89): when he fails, he fails mid-spelling.

**Where he fails.** The four words never said right -- cornbread, playoff, tzatziki, kneepads -- have near copies that lose or bend a letter at a one-letter chunk: "corbread" (co r **n** b re ad: the lone n goes), "kneeads" (k ne e **p**ad s), "playoft" (p lay of **f**), "tzatzati" and "tzatzive" (t z at z **i k i**). Words that spell in fewer, longer chunks are said whole: memorial 12 of 12. Waffles and hamper, which also hold one-letter chunks, land 9 and 8 of 12, so it is not a rule: a reading of 13 words, not a count.

**Sheet 1** (`..._blind.txt`): 50 clean held-back lines -- not finding 346's 50 -- the eight new runs, 400 replies, labelled blind.

| cell | seed 1337 | seed 2 | both | garbled | another thing | wrong fact | advice that does not fit |
|---|---|---|---|---|---|---|---|
| fresh, draw 1 | 34 / 5 / 11 | 31 / 4 / 15 | 65 / 9 / 26 | 21 | 1 | 2 | 2 |
| fresh, draw 2 | 36 / 4 / 10 | 33 / 4 / 13 | 69 / 8 / 23 | 18 | 2 | 0 | 3 |
| 8,000 repeated, draw 1 | 31 / 3 / 16 | 35 / 5 / 10 | 66 / 8 / 26 | 21 | 1 | 2 | 2 |
| 8,000 repeated, draw 2 | 36 / 4 / 10 | 37 / 2 / 11 | 73 / 6 / 21 | 18 | 0 | 1 | 2 |
| **fresh** | | | **134 / 17 / 49** | 39 | 3 | 2 | 5 |
| **8,000 repeated** | | | **139 / 14 / 47** | 39 | 1 | 3 | 4 |

## Predictions, by row

Written in `configs/nano1m_wordfirst_fresh677_8x128_p100.py` before any run.

| row | predicted | got | |
|---|---|---|---|
| never-seen right, fresh 20+ of 152 (odds 45%) | 20+ | 55 | as predicted |
| never-seen right, repeated 8,000 20+ (25%) | 20+ | 42 | as predicted |
| fresh above repeated 8,000 (60%) | above | 55 against 42 | as predicted |
| fresh 5+ in each draw (50%) | 5+, 5+ | 32, 23 | as predicted |
| held-out invented, fresh 260+ of 480 (50%) | 260+ | 453 | as predicted |
| held-out invented, repeated 8,000 260+ (40%) | 260+ | 420 | as predicted |
| blind sheet 2 garbled, fresh below 119 (45%) | below | 70 | as predicted |
| sheet 1, fresh within 10 of 141 (60%) | within | 134 | as predicted |
| sheet 1, repeated 8,000 within 10 (45%) | within | 139 | as predicted |
| said by heart within 3 points of 35-36% (60%) | within | 35-37%, 33-35% | as predicted |
| carry, both 230+ of 250 (60%) | 230+ | 250, 242 | as predicted |
| call | | fresh 55, repeated 42, sheet 1 level | *freshness is the lever* and *budget is the lever* both met |

Eleven of eleven. Every row was too cautious; the low-odds rows (repeated 8,000 at 20+, 25%) came in at twice their line.

## What it says

1. **Practice he cannot finish from memory teaches the copy.** Each of three steps took a thing he could recall away and added words he had to copy: spelling (finding 345: 0 right, starts right), 2,000 invented words repeated (finding 346: 11), and here 8,000 repeated (42) and 200,000 fresh (55). The swap to a known word -- finding 345's habit -- fell from 89 to 15 to 1-3 of 152. This is the text world's result on another kind of thing (findings 316, 318): a word is copyable when copying is the only route the lines leave.
2. **Fresh words beat more words, and cost less.** Fresh words gave 13 more never-seen words right than 8,000 repeated, 20 more clean on the blind sheet, 33 more held-out invented things, the whole carry set, and no cost on the ordinary read, from a quarter of the invented lines a pass and 15% fewer steps. The owner's reading of finding 346 holds: a repeated word goes stale, a fresh one is a copy every time. But 8,000 repeated is not stale enough to fail -- it reached 42 -- so the honest call is the one the overlap forces: both levers move it; freshness moves it further per line.
3. **What is left is the spelling of hard words.** Four words are never said right, and their near copies break where the word spells in single letters. The next question is the word side finding 346 named: a chunk table where such words spell in fewer, longer pieces, or practice words built from the same short-chunk runs.
4. **It did not cost the deck.** Sheet 1 is level with finding 346's arms within its own noise, said by heart is level, tiers A-C hold, and the thing lines a reply keeps are where they were. The practice is a twentieth of each pass.

**The pre-registration's flaw.** Its calls overlap: *budget is the lever* carries "or both at 20+", which *freshness is the lever* does not exclude, and both arms passed 20 by two times. Calls should partition the outcomes; this one is read as both met, and the difference between the arms is reported rather than called.

**Next, not run:** fresh practice joins the deck as its copy practice (the *freshness* call's consequence); then the word side -- the four words that never land, with a chunk table that spells them in fewer pieces, or fresh words drawn to hold one-letter chunk runs.

**Cost:** 2026-12-04, ~13:45 (the owner's question) to ~16:35 by the shell clock (~2 h 50; the pre-registration's ETA was ~2 h 15 from its commit at 15:10, actual ~1 h 25): the 4,000 / 8,000 builds that were set aside ~12 min, the owner's question and its checks ~10 min, the fresh generator and guard 46 ~35 min, a three-pass test build 11 min, four builds 25 min plus two rebuilds of the fresh decks 25 min (the stock gate read 100 passes as one), tokenizers and mixes ~10 min, the pre-registration and 346's amendment ~15 min; eight runs 49.6 min on the 3080; never2 38 s, decode 634 s, greedy and heart ~12 min; two blind sheets (304 and 400 replies) ~30 min; the write-up ~15 min.

**What it does not settle.** One draw of fresh words per corpus draw; two seeds each. Never-seen is 38 lines over 13 words, 3 a word: the by-word table is 12 replies a cell. The 0 and 2,000 arms were read on finding 346's sheets, a day's labelling apart; sheet 1 here is a different 50 lines. 8,000 repeated trains 15% more steps than fresh, and fresh's invented lines are seen about once on average, not exactly once. A larger fresh budget needs more distinct words than the 300,000 tried; how far the trigram goes past that is not measured. (The pre-registration's "not much wider than this" read the pool's size as the trigram's limit; it was only the size asked for.)
