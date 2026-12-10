# Level parts: he answers far more strangers and composes a little

**Full result:** Finding 386 said the small chat friend reads a line the way a word-counter does, and that in his
deck a word lives in one kind of row and so carries that row's mood. This arm rebuilt the person's side of the mood
rows from **parts kept level across moods** (`WF_PARTS=1`, off by default): 529 base clauses, each written per
operator form ("did not", "almost", "stopped", "no one", ... 12 operators) and per subject, half good news and half
bad, with every operator, every list of things and every ordinary word held near half-and-half; 20 narrow reply
kinds on his side. 10,000 rows a pass, 250,000 in the deck, on top of the voice2 stack. Three runs (8 x 128, seeds
1337 / 2 / 3) beside voice2's three. **What it did:** on 179 fresh stranger lines (set Q, written by people who saw
neither deck nor design) he gives up on 16.4% against voice2's 39.3%, and his reply sits on the line's side of
glad / sorry on 51.0% of the agreed-mood lines against 25.5% (balanced over the two sides, all picks). **What it did
not do:** when he commits he is no more often right than before -- 65.6% against 63.1% among signed picks, the
word-counter's level again -- and on forms held out whole so that only combining operator and base can read them
(H2) he reads 65.3% where the word-counter reads 50.0 and the bar was 70. He composes a little. Every registered
model row but one fails its bar; the blind verdict rows (Q1-Q3) were not read. Nothing is adopted.

Registered before any scoring: `PARTS_DOC` in `scripts/probe_wordfirst_voice.py` (commit 580d83d3). Records frozen
at b8ab18a3; the build ran from 3940b968; tokenizer, mix and configs 2edc85ef. Files:
`evals/results/wordfirst_parts__gate.txt`, `wordfirst_parts__score.txt`, `wordfirst_parts__q_labels.tsv`.

## The CPU gate, before training (one-pass build; N + O are a design set here)

| line | odds given | result |
|---|---|---|
| C1 words reader on N + O, +3 on voice2's 66.7 | 45% | holds, 73.6 (+6.9) |
| C2 the same on lines whose mood sits in one word, +5 on 72.0 | 50% | holds (+12.8) |
| C3 pairs reader on lines whose mood sits in 2-3 words, +5 | 40% | holds (+18.9) |
| **C4 H2 read at a coin by both counters (the gate)** | 75% | holds, words 50.0, pairs 50.8 |
| C5 H1 (a mood word in a new sentence), words reader 85+ | 80% | does not hold, 76.4 |
| C6 function words at 2+, 35 or fewer (voice2 42) | 40% | holds, 32 on the full build (10 on one pass was unlike for unlike) |

## The row sheets, before training (two blind readers, 90 family rows beside 90 control mood rows)

| yes, of 90 | family, first build | family, comma form dropped | control |
|---|---|---|---|
| a person would text the line | 81, 82 | 79, 81 | 77-82 |
| the reply is on the same page | 81, 78 | 79, 81 | 76-86 |
| a friend could send the reply | 55, 49 | 64, 61 | 84-87 |

The first build's replies used a two-halves form (`ca, cb`): it failed "could send" 40-58% of the time against 0-1
of 18 for the other forms, so it was dropped (forms now r / r + q / ca. / ca. + q / r + ca.). The family still trails
the control by about 23 points on sounding human: its comment pieces are written to fit any line of a kind and read
stiff ("Annoying news about the rice."). It was trained as it stood, because the question is on the person's side.

## The model rows (three seeds; `wordfirst_parts__score.txt`)

| row | bar | parts | voice2 | |
|---|---|---|---|---|
| P1 H1 right side among signed picks | 90, each seed 85+ | 88.3 (112-115 of 126 signed) | 73.1 (42-45 signed) | FAIL |
| P2 H2 right side over all picks | 70, each side 60+ | 65.3 (glad 65.3, sorry 65.4) | 18.9 | FAIL |
| P3 H2 right kind of 20 | 50 | 35.7 | 0.0 | FAIL |
| P4 old held lines: thing named / by heart | within 5 of voice2 | -1.4 / +19.0 | 66.2 / 50.0 | FAIL |
| P5 good-news N + O lines answered from the sorry side | rise under 5 | 19.5 | 4.9 | FAIL |
| Q4 giving up on set Q | down a third | 16.4 | 39.3 | PASS |

P2 by cell, pooled over seeds: where the held form's mood is the base's own (still, keeps) he is right 80.6% and
71.8%; where the operator **flips** the base he is right 60.4% (glad base, sorry form) and 57.3% (sorry base, glad
form) of 96 each. By operator: did_not 81.5, never 77.8, almost 70.4, keeps 66.7, cannot 58.3, is_not 46.7,
has_not 45.8 (24-30 picks each). The flip is learned for "did not" and "almost" and not for "is not" / "has not".

Set Q, automatic (the reply's side by the pool map; 52 glad and 108 sorry lines both taggers agree on):

| | parts 1 / 2 / 3 | voice2 1 / 2 / 3 |
|---|---|---|
| right side, all picks, balanced | 48.4 / 52.0 / 52.6 | 28.0 / 24.2 / 24.2 |
| right side among signed picks, balanced | 61.4 / 70.8 / 64.5 | 66.8 / 60.1 / 62.3 |
| signed picks of 160 | 126 / 115 / 129 | 69 / 62 / 63 |

The cost of committing more: a bad-news line gets a glad reply on about 36% of the 108 against voice2's about 22%
(derived from the rounded rows above), and P5 says the same of good news on N + O. Where the mood needs the whole
situation (23 lines) he is at or under a coin in both arms.

## The blind read (Q1-Q3): not done

The two sheets are built (`parts-sheet`: 179 items, 702 replies, arms voice2/1-2 and parts/1-2; untracked, they hold
Q lines) and `parts-read` scores them; the four-reader pass was not run (the week's usage). **My own blind read** of
the first 38 items of sheet qa, page only, key opened after: parts on the page 30 of 76 replies (39%), giving up 14,
wrong 32; voice2 9 of 76 (12%), giving up 37, wrong 30. One reader, 38 lines: a bound, not Q1. Under PARTS_DOC the
call is therefore open between "reaches strangers without composing" (if Q1 holds) and "neither"; P2 fails either
way.

## What limits it

- **Dose.** The control deck has about 700 mood rows a pass that do this job (FEEL 600, near3 98); the family adds
  10,000. The fall in giving up cannot be credited to levelling against simply more mood rows; no arm separates them.
- **By heart +19.** 69.0% of his replies to N + O are deck lines verbatim against 50.0%: the family's bare reactions
  repeat (family stock rate 46.9%, control 43.0% on new rows; "Well, that's good." 250 times).
- **Leans left in.** "through" 81.0% glad over 3,686 family rows; keep, been, turned, new, over and one list sit 1-5
  points past their bars. C4 held with them in.
- **Three kinds were added during the fix round** (17 -> 20), each splitting a kind too broad for its replies.
- H2 holds 99 clauses in 89 forms; a cell is 24-96 picks. "never" (3 forms) and "too" (6) are not readable alone.

## What it says

More rows that name a mood plainly, with operators on both sides, end giving up and double how often a stranger's
line gets a reply on its side. They do not make him read better than a word-counter when he commits, and the
operator flip is learned unevenly. The next cheap cuts are the ones this arm could not make: the same rows unlevelled
(dose against levelling), reply pieces rewritten to sound human, and less weight on the bare reaction.

**Cost:** 2026-12-09, about 14:44 to 16:45 -- about 2 hours from the go-ahead to the scores: writers, fixers and two builders (Opus sub agents) on the records and wiring to 15:39, the gate and two row sheets to 16:12, a 15-minute build, then 335 s of card time for the three runs and 591 s for the decodes (926 s in all, through the lock, uncontended).
