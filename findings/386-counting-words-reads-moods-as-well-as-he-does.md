# Counting words reads moods as well as he does

**Full result:** Finding 385 left two explanations for why the small chat friend reads a stranger's mood no better
however his deck is widened: the deck lacks the words a stranger's mood is read from, or the words are there and he
does not use them. **Neither.** A reader that only counts words (naive Bayes, no order, no model), trained on his own
deck, reads glad against bad about as well as he does: on strangers' lines 66.7 against his 68.8 (voice2 deck; him
among his signed picks), 68.3 against 68.2 (wide2 deck), and on his own held-out situations 68.5 against 75.4. A
word-counter trained on 220 natural lines does only 3 points better than the deck-trained one (69.9 on O; 72.7
leaving a writer out). The words are there -- the deck holds 87.6% of a stranger line's words, and only 3 of the
reader's 130 misses are lines with no word the deck signs. **What goes wrong is what the deck teaches about its
words:** in the deck a word lives in one kind of row, so it carries that row's mood wherever a stranger uses it --
"about" signs bad at -9.3 over 12,432 uses, "there" glad at +8.0, "tomorrow" glad at +5.5, "late" bad at -9.8, and
42 function words of a fixed list of 149 carry a weight of 2 or more. He behaves like the word-counter: where both
sign a line, they agree on 187 of 229. A second factor is how often he signs at all: about half the stranger lines on
voice2, which finding 385's arm B raised without making the sign more often right. The line-start pieces cost
nothing here (words - pieces +0.2). All seven guesses were wrong. Nothing was trained; CPU only.

## What was run

- **The reader** (`wordcount` in `scripts/probe_wordfirst_voice.py`, pre-registered in `WORDCOUNT_DOC`, commit
  55c247b4, before any test line was scored). Multinomial naive Bayes, add-one. Trained on every row's typed person
  line over all 25 passes of a deck (a line emitted k times weighs k); label from the row's kind: glad -> G, sorry and
  sorry_other -> B, mixed -> M, every other kind -> O; 13,750 talk rows with no kind (thanks, how_ask) left out. Two
  feature sets: **words** (lower-cased, position-blind) and **pieces** (his tokenizer's ids for the line as he is fed
  it). The **sign** of a line is G or B by the two-class score.
- **Him:** the committed arm caches (finding 385), three seeds an arm, each pick mapped by `CmpIndex` to glad side /
  sorry side / mixed / admission / other. A pick **has a sign** when it is glad side or sorry side.
- **Measure:** balanced right sign = the mean of (bad lines given B) and (good lines given G).
- **Sets:** wheld (300 held frames of arm B's own situations: glad 100, sorry 100, sorry_other 100); N + O lines both
  taggers tag bad (225) or good (123). **Ceiling**, an instrument only: the same reader trained on natural lines (set
  N, five writers, each left out in turn; and trained on N, tested on O). Nothing of it is written into any deck.
- **Ruler first** (`evals/results/wordfirst_wordcount__ruler.txt`): 5% of each deck's distinct lines held out of its
  own training, balanced right sign 99.3 (voice2 deck, words and pieces) and 94.6 / 94.5 (wide2 deck). PASS, bar 90.
- Result: `evals/results/wordfirst_wordcount__read.txt` (commits 553d606e, a0193ac5).

## The answer: the counter and he read alike

Balanced right sign (bad -> B / good -> G recalls):

| set | reader, words | reader, pieces | him, signed picks (seeds 1 / 2 / 3) | him, all picks |
|---|---|---|---|---|
| wheld, wide2 deck / wide2 arm | 68.5 (88.0 / 49.0) | 69.0 | 78.6 / 68.8 / 78.7 (mean 75.4) | 61.0 / 55.5 / 62.2 |
| N + O, voice2 deck / voice2 arm | 66.7 (52.9 / 80.5) | 66.5 | 68.2 / 68.8 / 69.5 (mean 68.8) | 38.3 / 35.0 / 32.8 |
| N + O, wide2 deck / wide2 arm | 68.3 (76.4 / 60.2) | 70.3 | 69.1 / 66.6 / 69.0 (mean 68.2) | 46.2 / 42.5 / 43.3 |
| ceiling: natural lines, N leave-one-writer-out | 72.7 (80.3 / 65.1) | -- | -- | -- |
| ceiling C: trained on N, tested on O | 69.9 (77.3 / 62.5) | -- | -- | -- |

On O alone, the voice2-deck reader reads 68.6, against C's 69.9. On wheld, arms that never saw the family sit at
53.7-60.6 among signed picks (voice2 and wide1).

**The registered calls, as the rule gave them:**
- In-world: R 68.5, H 75.4, R - H -6.9 -> **"he reads about as well as counting words can"**.
- Strangers: C 69.9, D 66.7, H 68.8; C - D +3.2 -> **mixed**; table (5) says which way (below: the words are there,
  their signs are wrong).
- Line-start and spelling: words - pieces +0.2 -> under the 8-point bar.

## The words are there

| deck | a line's words the deck holds | held at 190+ uses | lines with no signed word (of 348) |
|---|---|---|---|
| voice2_p25 | 87.6% | 86.1% | 12 |
| wide2_p25 | 92.2% | 90.9% | 21 |

A signed word has 50+ uses and a log-odds (G against B) of at least 1 in size. Of the reader's 130 misses on the
voice2 deck, 3 are lines with no signed word.

## What the misses are: the deck's own lessons about its words

The reader's misses on N + O (words):

| deck | misses | signed words split | signed words point the wrong way | no signed word | signed right, outweighed |
|---|---|---|---|---|---|
| voice2_p25 | 130 | 78 | 46 | 3 | 3 |
| wide2_p25 | 102 | 51 | 41 | 10 | 0 |

The deck's own weights (table 7 and 7b of the read file; deck words, not test lines). Of the words with 190+ uses:

| deck | words with 190+ uses | at log-odds of 2 or more in size | of those, function words (list of 149) |
|---|---|---|---|
| voice2_p25 | 1,699 | 580 | 42 |
| wide2_p25 | 2,087 | 739 | 21 |

Function words that sign, voice2 deck (weight, uses): about -9.3 (12,432), around -7.1 (1,781), that -6.7 (1,665),
why -5.8 (6,924), no -3.8 (10,572), again -2.2 (32,830); some +2.2 (48,891), will +2.8 (18,296), already +3.4
(20,716), tomorrow +5.5 (20,226), you +6.8 (100,972), what +7.1 (6,125), myself +7.8 (4,859), there +8.0 (17,906).
Content words with one sense and one sign, from the strongest 40 of each side: late -9.8, forgot -11.2, sick -9.5
(voice2, B); finally +8.0, took +7.3, tried +7.3 (voice2, G); fed +7.6 and finally +8.7 (wide2, G).

**The reading:** in the deck a word lives in one kind of row, so it carries that row's mood wherever a stranger uses
it. A stranger who writes "about", "there" or "late" in a sense the deck never used gets the deck's sign for it. The
wide2 deck halves the function words that sign (42 -> 21) but adds new one-row words of its own.

## He behaves like the word-counter

Reader (words) against him, by majority of his three seeds, signed picks only:

| deck / arm | both right | both wrong | reader right, him wrong | him right, reader wrong | no signed pick | seeds tie |
|---|---|---|---|---|---|---|
| voice2 | 123 | 64 | 19 | 23 | 108 | 11 |
| wide2 | 153 | 39 | 40 | 42 | 40 | 34 |

On voice2 they agree on 187 of the 229 lines where both sign. A hand read (the coordinator's, probe only -- not on
disk): of 22 random stranger lines the reader got 17 right, about 5 of them on a word that should not decide; and his
replies follow the same word -- a line about a husband being late gets the deck's running-late reply, and a line
saying the writer is fed up gets a reply about feeding.

## The second factor: how often he signs

He gives a signed pick on about half the stranger lines on voice2 and on about two thirds on wide2 (of 348):

| arm | seed 1 | seed 2 | seed 3 |
|---|---|---|---|
| voice2 | 183 | 161 | 150 |
| wide2 | 233 | 219 | 218 |

So right sign over all picks is 32.8-38.3% on voice2 and 42.5-46.2% on wide2, while right among signed picks is the
same 66.6-69.5% in both. **Finding 385's arm B raised how often he signs, not how often the sign is right.**

## The line-start pieces do not cost mood reading

Words against pieces: +0.2 on the voice2 deck, -2.0 on the wide2 deck (pieces lead); on wheld -0.5 (pieces lead).
This says nothing about admissions caused by spelt words, which a reader with no admission cannot see.

## What it gives the next deck

- **An instrument.** The deck-trained word-counter tracked him within about 2 points on strangers on both decks
  (66.7 against 68.8; 68.3 against 68.2), on the CPU in under a minute from a cached deck, with no training run. It
  is a proxy checked at two decks on one measure, and in-world he is 7 points above it.
- **A design rule it points at, a reading not yet tested:** a word that is not a mood word should sit level across
  moods, and a mood word should live in more than one kind of row.

## Guesses against outcomes (registered in `WORDCOUNT_DOC`)

| guess | odds | outcome |
|---|---|---|
| G1 reader on wheld >= 80 | 70% | wrong (68.5) |
| G2 reader beats him on wheld by 15+ | 50% | wrong (-6.9) |
| G3 reader (voice2 deck) on N + O <= 65 | 60% | wrong (66.7) |
| G4 wide2 deck's reader 5+ above voice2 deck's on N + O | 50% | wrong (+1.6) |
| G5 ceiling >= D + 10 | 55% | wrong (+3.2) |
| G6 words - pieces >= 8 on N + O | 35% | wrong (+0.2) |
| G7 "no signed word" the largest group of misses | 45% | wrong (3 of 130) |

0 of 7. The model behind them assumed the deck's lines carry mood in mood words; they carry it in whichever words a
kind of row happens to use.

## What it does not show

- **Signed picks are self-selected.** He chooses which lines to answer with a glad or sorry pick (150-233 of 348);
  the reader signs every line. His "among signed picks" rate is on a subset he picked.
- **The ruler is easy:** held-out deck lines share frames with training lines, so it proves the plumbing, not reading.
- **The ceiling is a floor on what words can carry**, not a ceiling: it rests on 220 lines (N) and 128 (O).
- Only the lines both taggers agree are bad or good -- the easy end; mixed and flat lines are not scored.
- Naive Bayes on single words: no pairs, no order, so "not good" is two signs added.
- `CmpIndex` families are a map, checked at 99.5% on deck rows, not on his picks. Until a later commit its family
  vote broke ties in hash order, so wide2 picks moved by up to 2 points between runs; the numbers here are from the
  fixed, deterministic run (`cmp_fam_of` iterates its cells sorted).
- Nothing was trained; the design rule above is untested.

## Reproduce

    python scripts/probe_wordfirst_voice.py wordcount --ruler   # the ruler alone, before any test line
    python scripts/probe_wordfirst_voice.py wordcount           # the read, about 30 s from cached decks

Files (committed): `evals/results/wordfirst_wordcount__ruler.txt`, `evals/results/wordfirst_wordcount__read.txt`;
`scripts/probe_wordfirst_voice.py` (`WORDCOUNT_DOC`, `wordcount`, `WC_FUNCTION`); finding 385's arm caches and the
line tags `evals/results/wordfirst_compose__lines_tags_one.txt` / `_two.txt`.

**Cost:** 2026-12-09, asked 14:28, read committed about 14:45 -- about 17 min to the read, CPU only, no card time; the write-up after.
