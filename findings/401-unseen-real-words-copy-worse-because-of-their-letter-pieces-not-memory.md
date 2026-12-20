# Unseen real words copy worse because of their letter pieces, not memory

**Full result:** He copies a never-seen word from your message into his reply. Made-up words copy better than real
English words he has never seen. The owner's guess was that his memory of the words he knows pulls a real word
toward one of them ("keychain" -> "keyboard"). That guess does not hold here. Real words that open like a word he knows
well copy no worse than real words that open like nothing he knows, and better once a few compound words are set
aside. Copy failures almost never end as a word he knows: 2-9% of the time. Instead, made-up words built from
English letter patterns lose about as much as real words do, with no memory to lose to. So the gap is how a word is
built: real and English-shaped words step between letter pieces he never practised stepping between. Seven runs, the
same four sentences for every word, 320 never-seen words.

The set (COPY2_DOC, registered in 6b943453 before any decode): 320 words, each in "I found my X." "I lost my X."
"I forgot my X." "I just lost my X." These are the practice's own sentences, and the trained reply names the word on
all 1,679 practice lines that use them. There are five groups of 64, matched on how many tokenizer pieces each word
spells into:
- **made-up, plain:** the generator's own fresh words, opening like nothing he knows;
- **made-up, tempting:** the generator's bait words that open with 3+ letters of a word he knows well;
- **real, plain:** everyday objects never in his data ("racquet", "tuxedo", "amplifier");
- **real, tempting:** everyday objects that open like a word he knows well ("swimsuit" / "swimming", "headband" /
  "headphones");
- **made-up, English-shaped:** words drawn from English letter patterns rather than the practice's.

91-92% of the real words step between two pieces that no practice word steps between, against 6% of the generator's
words.

Exact copy in the reply, % of the five samples (20 draws a word a run):

| group | shift/1 | shift/2 | shift/3 | shift/4 | space/1 | space/2 | space/3 | mean |
|---|---|---|---|---|---|---|---|---|
| made-up, plain | 79 | 90 | 79 | 81 | 85 | 90 | 83 | 83.9 |
| made-up, tempting | 94 | 92 | 93 | 92 | 91 | 96 | 95 | 93.3 |
| real, plain | 70 | 67 | 63 | 69 | 76 | 74 | 64 | 69.0 |
| real, tempting | 69 | 66 | 69 | 70 | 77 | 81 | 74 | 72.3 |
| made-up, English-shaped | 52 | 63 | 59 | 58 | 67 | 72 | 62 | 61.9 |

He names a thing at all (structure) on 94-100% of replies in every group, so the exact rates are copy rates. Exact
among attempts (vocabulary) moves every contrast by under 2.5 points.

**Rows against bars.** A gap counts only if all four hold: the same sign on 3+ of the four shift runs and 2+ of the
three space runs; larger than the widest single-group spread across seeds (the floor); a word-bootstrap 95% interval
that excludes 0; and 10+ points.

| row | registered outcome | read (pooled, points; [95%]; floor shift / space) | result |
|---|---|---|---|
| unreadable clauses | attempt under 30%; plain made-up under 40%; attempt gaps 15+; 20-point seed swings | attempt 94-100%; plain made-up 79-90; attempt gaps under 3; widest swing 12.0 | readable |
| C2-1 made-up beats real | counts | +18.0 [+11.3, +24.9]; 4/4, 3/3; floors 11.2 / 12.0 | **holds** (real at 69-72 is above the predicted 25-55) |
| C2-2 tempting costs real words | real plain over real tempting counts | -3.6 [-14.9, +7.4]; wrong sign | **fails**. On words with no whole-word opening: -16.3 [-28.3, -5.3], 4/4, 3/3, so tempting real words copy *better* |
| C2-3 tempting costs made-up words | plain over tempting counts | -9.3 [-17.4, -2.4]; wrong sign, under 10 | **fails** (tempting made-up words copy better) |
| C2-4 clean memory test | plain made-up = plain real (inside floor or under 10) | +15.2 [+4.5, +25.1]; 4/4, 3/3; above both floors | **fails** (a gap with no tempter on either side) |
| C2-5 English shape costs made-up words | plain made-up over English-shaped counts | +22.0 [+10.7, +33.4]; 4/4, 3/3; floors 11.2 / 10.3 | **holds** |
| C2-6 clean shape test | English-shaped = plain real (inside floor or under 10) | -6.8 [-19.5, +5.7] | **holds** (real words are slightly better, every run) |
| C2-7 memory's fingerprint | in real tempting, 40%+ of start-right-end-wrong replies end as a known word sharing the opening; 15% or fewer in real plain | 9% and 2% | **fails** |
| C2-8 length | 5+ pieces below 3, in every group | real plain 60 vs 85, real tempting 60 vs 88, English-shaped 41 vs 72; made-up plain 85 vs 71, made-up tempting 90 vs 90 | **fails** (holds for real and English-shaped words only) |
| C2-9 whole-word opening | 10+ points lower | +2.4 [-6.5, +11.3] | **fails** (but within real tempting: 60 with one, 84 without) |

Beside the bars:
- **Greedy** gives the same picture: made-up plain 81-92, real plain 67-79, English-shaped 56-75.
- **The best-of pick** reads 4-10 points higher everywhere, as registered. It drops blends, so no row reads it.
- **The space runs' read** names the word in its 'what' slightly more often than the reply does, with the same
  contrasts: C2-1 +14.1, C2-5 +15.2, C2-6 -2.1, C2-2 -7.0.
- **Where "started right, ended wrong" replies ended:**

| group | a word not in the deck (a blend) | a known whole word | a known word sharing the opening pieces |
|---|---|---|---|
| made-up, plain | 94% | 6% | 0% |
| made-up, tempting | 89% | 1% | 9% |
| real, plain | 95% | 3% | 2% |
| real, tempting | 81% | 10% | 9% |
| made-up, English-shaped | 98% | 2% | 1% |

- **The memory column** (competitors' summed deck frequency, as the literature check registered it), inside real
  tempting words: competitors summing 1,000+ copy 64%, under 1,000 77%, none 82%. Inside made-up tempting words it is
  flat (90 / 96 / 93). Real plain words with 1k+ competitors read 50% (6 words).
- **The opening piece's own frequency** runs the other way. Words whose first piece is rare in his data copy worst:
  made-up plain 57% (14 words), English-shaped 13% (9 words), real plain 45% (4 words). Words whose first piece is
  common copy best: 91-96% for made-up words.
- **A descriptive least-squares line** over the 320 words: a piece pair found in no spelt deck word costs 25 points.
  The word being real costs 3.4 and a tempter adds 4.1, once that pair is in the line.

**By hand** (8 lines a group on shift/1 and space/1, five samples and greedy each, read before the scorer was trusted):
- The failures sit at the rare step: "tuxedo" -> "tuscheto" (at the x); "racquet" -> "racet" (at the qu);
  "accordion" -> "acion" (the 'cord' piece dropped); "toolbox" -> "toolbov"; "whetstone" -> "writstone" /
  "wpetstone"; "amplifier" -> "...plifier" glued to another word.
- Memory shows only now and then: "notepad" -> "note business"; "camcorder" -> "cam take"; "brastand" -> "bra truck";
  "comen" -> "congee" (a deck food); "headband" / "headlamp" -> "headphones" (4 samples on shift/1).
- On space runs the read is written first and the reply copies the read: "wailoudd" is read 'wailoud', and the reply
  says "wailount".
- The made-up tempting words copy almost perfectly ("strimelip", "dumbanicarby").

**Scorer fix (phase B, after the hand read).** Exact matching is unchanged, and the registered labeller is kept behind
`score --as-registered`. Two changes:
- A word his reply template says anyway no longer counts as an attempt: 'your' for 'youttint', 'where' for
  'whetstone'.
- For words of 4 letters or fewer, a known word one edit away is no longer a near copy: 'got' for 'cot'.

Every exact rate and every registered row is unchanged. 'started' moved by 1 point at most. The fingerprint share
"a known whole word" in real tempting moved 14% -> 10%, and "a blend" 78% -> 81%.

**What it says.** At 1M, after practice on 50,000 fresh made-up words, copying a never-seen word works best when its
letter pieces follow each other the way the practised words' pieces do. Real English words, and made-up words built
like English, step between pieces he never practised stepping between, and he breaks at that step. Opening like a word
he knows well does not hurt overall. Opening on a common piece helps, perhaps because a common first piece is one he
has practised moving. Memory leaves a small mark only inside the real tempting words: those whose openings are whole
words ('swim'-suit, 'head'-band, 'note'-pad) or very common words copy worse. That mark is not large enough to make
tempting real words lose overall.

**The call** (as registered): C2-5 and C2-6 hold and C2-2 fails, so it is the pieces, not memory. Tempting-word
practice (C3) would not help. The next lever is copy practice whose words carry English piece transitions (the
English-shaped draw as the practice). Two things go with the call:
- The practice's own bait is already 28% tempting by pieces, so C3 would mostly be more of the same.
- The small memory mark inside real tempting words (C2-9 within that group, and the frequency column) is a lead, not
  a separation.

**Read with these in mind** (the orchestrator's review: the score re-run byte for byte, 35 raw lines read).
- The English-shaped group is drawn from English letter patterns and does not look like English to a person
  ("htleal", "haozoly", "jeakransion"). What it shares with real words is the measured thing: piece steps the
  practice never shows. Read C2-5 and C2-6 as "unpractised steps cost with no memory to lose to", not as "English
  looks are hard".
- The plain groups were picked for openings that share nothing with a known word, which puts them on rarer first
  pieces, and rare first pieces copy worst. So "tempting copies better" (C2-2, C2-3) is partly that selection and is
  no evidence that a tempter helps.
- These runs kept no snapshots, so whether copying of real words peaked earlier in training and faded (Singh et al.
  2023) cannot be seen here.
- The roadmap's C3 (tempting-word practice) is not supported and is not run. The registered next lever, practice
  words that carry English piece steps, is a new arm: proposed to the owner, not started.

Nothing is adopted.

Registered before any decode: COPY2_DOC in `scripts/probe_wordfirst_copy.py` (6b943453, with the literature check).
Set: `evals/situations/copy2_lines.jsonl` (`build`, seed 20261213; `check` clean). Decodes:
`evals/results/copy2__decode_<run>.json`, seven runs, `best_of(reads=True)`, torch seed 3870, on the card. Scores:
`evals/results/copy2__score.txt` (with the fix) and `evals/results/copy2__score_as_registered.txt`. Runs: shift/1-4
(nano1m_wordfirst_shift_8x128, _seed2, nano1m_wordfirst_shiftb_8x128_seed3, _seed4) and space/1-3
(nano1m_wordfirst_evspace_8x128, _seed2, _seed3).

**Cost:** 2026-12-13. Design, set and registration 16:17-16:33 (phase A). Decode 16:35-16:44: 504 s of card for seven
runs, 54-96 s each, through the lock, uncontended. Hand read, scorer fix, score and this draft by 16:50. About 35
minutes in all.
