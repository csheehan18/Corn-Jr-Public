# Practice on invented words lets him copy a few never-seen words

**Full result:** The invented read (owner 2026-12-04, "Yes but remember all of our generator rules", on finding 345's next step). Finding 345's spelt 8 x 128, with and without 2,000 extra ring exchanges a build that each name an **invented thing used once** -- half of them bait that opens like a trained thing and leaves it ("tryoyo" from tryout) -- two corpus draws, two seeds each, eight runs. **Never-seen things are named back right 11 of 152 times with the practice (8 and 3 by draw) against 0 of 152 without** -- the first never-seen word any word-first run has said back (findings 336-345: 0 in every run). The pre-registered call, *copy practice opens the door* (10+ of 152, neither draw at 0, sheet 1 within 10), is met, by one. Held-out invented things -- in no trained line -- are said back **204 of 480** against 1 of 480. Practised things carried into new kinds of line rise again, **241 of 250 against 184** (finding 345's spelt arm had already lifted it from 36 to 48 of 64 a seed), and ring things no trained line used are named **25 of 94 against 0**. Nothing on the ordinary read moved: blind sheet 1, **141 / 19 / 40 against 140 / 11 / 49** of 200; learned by heart 35-36% against 35-37%. But the door is a crack: 6 of the 11 are one word (memorial), the second draw got 3, and on the never-seen lines **the practice turns a wrong known word into a garbled attempt** -- blind, 119 of 152 garbled against 60, another thing 15 against 89.
**The runs** (`configs/nano1m_wordfirst_inv677_8x128_p100.py` holds the pre-registration, committed before any run in d36eeba7 with the build, its guard 45, `check_spelltok.py` 6 and the probe set). 8 x 128, four heads, lr 3e-3 to 3e-4, block 128, batch 32, compile on, 100 passes. *Control, draw 1*: finding 345's `nano1m_wordfirst_spelt677_8x128_p100` and `..._seed2`, reused. *Control, draw 2*: `nano1m_wordfirst_spelt677s5_8x128_p100` and `..._seed2` on `deck677_s5`, 30,258 iterations, 353 s and 322 s. *Invented, draw 1*: `nano1m_wordfirst_inv677_8x128_p100` and `..._seed2` on `inv677`, 32,060 iterations, 346 s and 362 s, final val 0.560 and 0.577. *Invented, draw 2*: `nano1m_wordfirst_inv677s5_8x128_p100` and `..._seed2` on `inv677_s5`, 32,152 iterations, 349 s and 343 s, val 0.550 and 0.578. All on the 3080 through the lock, uncontended, none diverged.

**The practice** (`gen_wordfirst.py build --invented 2000`; `invent_words` argues it against GENERATORS.md and DATA-RULES.md). Each invented word is drawn from a letter trigram over the trained ring things at their lengths, in a family weighted by its share of trained ring lines, in a template that family already uses; none is a deck word, an English word of the 87,334-word list, a stem of either, a head the ring dropped, or starts with a trained thing's stem. 1,005 of 2,000 are bait. Each invented deck minus its invented lines is its base deck byte for byte, and its ring test is the base's plus 120 held-out invented things; the invented words are kept out of the chunk merges, so each invented tokenizer keeps and spells every other word exactly as its control's. 46 invented lines were read by hand before launch. One fix on the way: the first build drew "latte", a head the ring had dropped, which guard 43 caught; dropped heads are now excluded.

## The counts

**Never-seen and invented held out** (`never2 --arms invented`, 0.7, seed 5101; the same lines for every run: `deck677`'s 38 never-seen and `inv677`'s 120 held-out invented things):

| cell | seed | never-seen right | started right, ended as another word | other | invented held out right |
|---|---|---|---|---|---|
| control, draw 1 | 1337 / 2 | 0 / 0 | 18 / 21 | 20 / 17 | 0 / 0 |
| control, draw 2 | 1337 / 2 | 0 / 0 | 26 / 23 | 12 / 15 | 1 / 0 |
| invented, draw 1 | 1337 / 2 | **3 / 5** | 25 / 20 | 10 / 13 | **51 / 46** |
| invented, draw 2 | 1337 / 2 | **0 / 3** | 30 / 29 | 8 / 6 | **57 / 50** |

Floors (each run's replies against another line's thing): 4-7% for never-seen, 7-8% for invented.

**The ring and the rest** (`decode --arms invented`, sampled; greedy beside it, `--greedy --no-write`). Each run reads its own build's held-back ring lines and ring test; never-seen here is the decode's own draw, not `never2`'s.

| cell | seed | thing lines kept (of 4,520) | tier A | tier B | tier C | carry | unused | never-seen | carry, greedy | never-seen, greedy |
|---|---|---|---|---|---|---|---|---|---|---|
| control, draw 1 | 1337 / 2 | 3,338 / 3,444 | 127 / 130 of 132 | 136 / 133 of 139 | 56 / 59 of 61 | 44 / 48 of 64 | 0 / 0 of 22 | 0 / 0 | 50 / 54 | 0 / 0 |
| control, draw 2 | 1337 / 2 | 3,388 / 3,422 | 123 / 119 of 124 | 119 / 118 of 124 | 67 / 66 of 71 | 47 / 45 of 61 | 0 / 0 of 25 | 0 / 0 | 41 / 50 | 0 / 0 |
| invented, draw 1 | 1337 / 2 | 3,398 / 3,455 | 129 / 132 | 134 / 136 | 58 / 59 | **61 / 62** | **5 / 6** | 4 / 3 | **61 / 63** | 4 / 6 |
| invented, draw 2 | 1337 / 2 | 3,399 / 3,399 | 122 / 122 | 121 / 117 | 71 / 69 | **58 / 60** | **8 / 6** | 0 / 3 | **60 / 61** | 3 / 3 |

Carry is ring things trained, asked of in a kind of line they were not trained in; unused is ring things in the book that no trained line used (a kind of never-seen with the family's templates practised). The control, draw 1 rows are finding 345's two runs decoded again in this batch: carry 44 / 48 here against 48 / 47 there -- served cards are not reproducible to a few lines.

**Said by heart** (`heart --arms invented`, sentences of shared replies said word for word from training): control 37 / 36 and 35 / 36%, invented 35 / 36 and 36 / 36%.

## Read by hand

**Sheet 1** (`evals/results/wordfirst_inv677__blind.txt`): 50 clean held-back lines, all eight runs, 400 replies, shuffled, labelled blind with a wrong reply's kind.

| cell | seed 1337 | seed 2 | both | garbled | another thing | wrong fact | advice that does not fit |
|---|---|---|---|---|---|---|---|
| control, draw 1 | 32 / 3 / 15 | 32 / 2 / 16 | 64 / 5 / 31 | 26 | 2 | 2 | 1 |
| control, draw 2 | 43 / 3 / 4 | 33 / 3 / 14 | 76 / 6 / 18 | 17 | 1 | 0 | 0 |
| invented, draw 1 | 36 / 5 / 9 | 40 / 3 / 7 | 76 / 8 / 16 | 10 | 4 | 0 | 2 |
| invented, draw 2 | 30 / 7 / 13 | 35 / 4 / 11 | 65 / 11 / 24 | 21 | 0 | 1 | 2 |
| **control** | | | **140 / 11 / 49** | 43 | 3 | 2 | 1 |
| **invented** | | | **141 / 19 / 40** | 31 | 4 | 1 | 4 |

The draws split -- invented is 12 ahead on draw 1 and 11 behind on draw 2 -- and each split is inside the spread of one draw's two seeds (control draw 2 reads 43 and 33). Level.

**Sheet 2** (`..._blind2.txt`, written by `never2` before any reply was printed, so blind this time): the 38 never-seen lines, all eight runs, 304 replies. A clean reply names the thing right, or names nothing and still fits; **n** marks the thing copied with a letter or two wrong ("wraffles", "corbread", "kolachs", "wafflaes") and counts with the wrongs.

| cell | seed 1337 | seed 2 | clean | near copy | garbled | another thing |
|---|---|---|---|---|---|---|
| control, draw 1 | 0 / 0 / 11 / 27 | 1 / 0 / 17 / 20 | 1 | 0 | 28 | 47 |
| control, draw 2 | 1 / 0 / 14 / 23 | 1 / 0 / 18 / 19 | 2 | 0 | 32 | 42 |
| invented, draw 1 | 2 / 3 / 25 / 8 | 5 / 0 / 30 / 3 | 7 | 3 | 55 | 11 |
| invented, draw 2 | 1 / 5 / 31 / 1 | 1 / 1 / 33 / 3 | 2 | 6 | 64 | 4 |

**What changed is what he does when the word is not his.** The control reaches for a word he knows that starts the same way -- kheer as knish, keychain as keyboard, waffles as wrap -- 89 times of 152. The invented runs mostly stop doing that (15) and spell on, and most of the spelling falls apart: "knickerdooksh", "corbaddojnd", "tzinesaluoles". Nine times it lands a letter or two off ("wraffles", "kolachs", "hamer"), and 7 times it lands clean (the other 2 clean replies name nothing): "The memorial? I went there this afternoon." -> "Great, the memorial sounds like a lovely place to spend a day."; "I cooked waffles." -> "Yay, there is nothing like the waffles when you are hungry."; "I forgot the headlight last night." -> "Forgetting the headlight is annoying." Twice the right word comes and then gives way to the old habit in the same reply: "Finishing the headlight with a day to spare. That is the headboard off your list now."

**Which words.** Of the 11 right on the `never2` draw: memorial 6, headlight 3, hamper and waffles 1 each; none of kheer, kolaches, tzatziki, tabbouleh, cornbread, keychain, kneepads, suspenders or playoff. Chunk count does not sort them: memorial is four chunks (" me" "mo" "ri" "al") and headlight three (" head" "li" "ght"), but kheer is three (" k" "he" "er") and never landed, and hamper, which landed once, is four with a bare letter (" h" "am" "p" "er"). Eleven replies over four words cannot say what does.

**Held-out invented things** (sampled, not blind): the same spelling-on, with more landing -- "I just cooked some chearby." -> "Good, you just cooked some chearby. The chearby sounds like just the thing."; "Ugh, I lost my hairyas." -> "Losing your hairyas happens to everyone, but it is still a pain."; and the near misses look like the never-seen ones: "forbeads" -> "forbeds", "pracerm" -> "pracermr", "drumband" -> "drumkeret".

## Predictions, by row

Written in `configs/nano1m_wordfirst_inv677_8x128_p100.py` before any run.

| row | predicted | got | |
|---|---|---|---|
| never-seen right, invented: 5+ of 76 in each draw (odds 45%) | 5+, 5+ | 8, 3 | missed |
| never-seen right, invented: 20+ in either draw (15%) | 20+ | 8 at most | missed |
| never-seen right, control under 3 in each draw (90%) | under 3 | 0, 0 | as predicted |
| started right but another word, invented below control in both draws (55%) | below | 45 against 39, 59 against 49 | missed |
| invented held out right, invented arm 40+ of 240 a draw (50%) | 40+ | 97, 107 | as predicted |
| invented held out right, control 5 or fewer (85%) | 5 or fewer | 1 of 480 | as predicted |
| sheet 1, invented within 10 of control of 200 (60%) | within 10 | 141 against 140 | as predicted |
| said by heart, within 3 points (65%) | within 3 | 35-36% against 35-37% | as predicted |
| carry, invented at or above control (55%) | at or above | 241 against 184 of 250 | as predicted |
| call | | never-seen 11 of 152, neither draw 0, sheet 1 +1 | *copy practice opens the door* |

Six of nine. The missed started-right row says the practice did not stop him starting with the right letters -- it stopped him finishing as a known word: what used to be "kheer -> knish" (counted as started right) is now often "kheer -> knfo" (still counted as started right, by the letters).

## What it says

1. **Recall was the route, and practice that recall cannot answer moves him off it.** Finding 345 left a model that copies the first chunk and finishes from memory; every spelt word in its training could be finished that way. Two thousand words that cannot -- each used once, half of them built to punish the guess -- change the habit on words he has never seen: another-thing replies fall from 89 to 15 of 152. This is the text world's lesson carried over (findings 316, 318): a word is copyable when copying is the only route the lines allow.
2. **The habit changed faster than the skill.** He now tries to copy, and mostly fails: garbled replies on the never-seen lines doubled (119 against 60). Copying a whole spelt word -- five or six chunks in order -- succeeds on invented words 43% of the time and on the never-seen real ones 7%. The never-seen words are harder than the practice words: longer, with rarer chunks, and none of them shaped the trigram the practice was drawn from.
3. **It cost nothing elsewhere, and the practice reached the ring.** The ordinary read is level, nothing more is learned by heart, and practised things in new lines are now named nearly every time (241 of 250); things the book holds but no line trained, which the control never names, are named a quarter of the time. Copying chunk by chunk is a general move, and every ring line uses it.
4. **The call is met by one, and the record should read it that way.** 11 is one over the line; draw 2 got 3; most of the 11 are one word. The pre-registered consequence -- invented practice joins the deck -- stands, and the next read is the budget: the text world's copy joined whole names between 2x and 3x its budget (finding 318), and here the never-seen words fail mid-spelling, which is where a larger budget acted there.

**Next, not run:** ~~the budget read -- the invented share at 2x and 4x (4,000 and 8,000 lines)~~ -- see the amendment: the next read is fresh words against more repeated words. A word-length view of the 11 belongs with it: if long words with rare chunks stay at 0 as practice grows, the chunk table is the wall, not the practice.

## Amended (2026-12-04, the same day)

Two corrections, both the owner's (2026-12-04), checked against the builds before they were written here.

**The practice was not ~200,000 copies.** The pre-registration counted 2,000 lines x 100 passes as ~200,000 practices, and point 4 leaned on the text world's budget as if the two were the same kind of count. They are not. Each invented word sits in one exchange (named 2 or 3 times in it: 1,032 and 1,079 words twice, 968 and 921 three times) and the deck is read 100 times, so each word is seen about 100 times; by finding 345's own mechanism -- copy the first chunk, finish from memory -- after a few passes he can finish an invented word from memory too, and the later exposures are recall, not copying. The text world's names were nearly all fresh (35,750 of 42,801 used once, data rule 1) and its world was read 0.84-2.5 times (finding 318), so its ~150,000 header copies were ~150,000 new ones. This arm gave him a few thousand fresh copies at most -- 2,000 words, each new for its first few passes -- a fifteenth to a seventy-fifth of that. Point 4's "next is the budget" read more lines as more practice; more lines repeated 100 times go stale the same way. The next read is new words every pass (each seen once, as the text world's names were) against 8,000 lines repeated.

**Some practice words open like the test words.** Invented words were barred from equalling a never-seen thing, not from sharing its opening: 4 and 10 practice words open with "head" (headlight), 2 and 3 with "hamp", 0 and 4 with "play"; at three letters, 9 and 23 with "hea", 11 and 10 with "ham", 8 and 12 with "pla", 5 and 1 with "cor", 1 and 0 with "key". Split by that, the 11 hits are **4 of 50 replies on the words with a practice word sharing their first three letters (8%) and 7 of 102 on the words without (7%)** -- the same rate, so overlap is not what made them, and 6 of the 7 are memorial. But overlap grows with the number of invented words, so every later build bars practice words that open with a never-seen thing's first three letters (`--invented-block-openings`), and reads the split for this finding's runs, which cannot be rebuilt.

**Cost:** 2026-12-04, 11:40 (finding 345's commit) to ~13:45 by the shell clock (~2 h 05; the pre-registration's ETA was ~2 h from its commit at 12:34, and the read took ~1 h 10 of it): the practice, guard 45, the tokenizer change and the probe set ~55 min, with two rebuilds for slips the hand read and guard 43 caught; six runs 34.6 min on the 3080; never2 38 s, decode 606 s, greedy and heart ~11 min; two blind sheets (304 and 400 replies) ~25 min; the write-up ~15 min.

**What it does not settle.** One budget (2,000 lines, 5% of the trained exchanges), one bait share (50%), one chunk table. Two draws, two seeds each, and the never-seen line count is small: 38 lines over 13 words, and the call rests on 11 replies, 6 of them one word. The near-copy mark on sheet 2 is new to this sheet. The started-right count reads letters, not intent, so it cannot tell a recalled word from a failed copy. Two base-deck slips ("I would give yourself a day ...", "sounds nice. That sounds nice.") are in every arm and wait for a fix round of their own.
