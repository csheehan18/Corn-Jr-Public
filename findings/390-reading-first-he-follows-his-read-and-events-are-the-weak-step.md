# Reading first: he follows his read, and events are the weak step

**Full result:** Finding 389's two-slot deck with one change: every reply is preceded by a read on `<|obs|>`. A line
with an operator reads in two steps, the event's own mood, the operator, then the mood of the whole ("bad, did not,
good"); a line without one reads just its mood, and a line with no mood reads "plain". Trained 44,815 iterations,
three seeds, against 389's slots/1-3 at the same length (the reads cost 17% more tokens, so about 15% fewer passes).

The rows:
- **R1 fails.** Held operator forms (H2) read 82.2 against slots' 82.5 and a bar of 86.
- **R2 fails.** Set Q right among signed picks reads 71.9 against 71.3 and a bar of 75.
- **R3 holds, and more than holds.** His reply takes his read's side on **99.9%** of 1,031 signed replies. **169 of
  his 170 wrong-side replies come after a wrong read.**
- **R4 holds.** H1 signed 95.0 (slots 92.8); giving up on set Q 16.9 (20.1); never-trained pairs 21.4% of two-slot
  replies (23.1).

So the read is the decision, now written down where it can be scored, and its columns name the step that fails. On
H2's operator lines:
- **he names the operator right 93.9% of the time;**
- **when he has the event and the operator right, he combines them right 95% of the time** (226 of 238);
- **the event's own mood is right only 80.1%.**

On stranger lines it is plainer still. His read gets the mood of only 51.5% of the agreed-mood lines. A quarter of
the bad-news lines are read "plain", no mood at all, and those are the "Not sure what to make of that" replies. The
rest are unfamiliar events read as good ("Boiler packed in", "Neighbor backed into our mailbox and just drove
off"). The registered call is "he reads no better when he writes it": the columns put the failure in knowing which
events are good or bad, not in operators or in combining. Nothing is adopted.

Registered before any read run trained or any read row was scored: `READ_DOC` in `scripts/probe_wordfirst_voice.py`
(commit 5e4f7bc3), with `scripts/wfgen/reads.py` (the reads, added to a built deck and checked byte for byte) and
`best_of(reads=True)` in `scripts/wordfirst_talk.py`. Configs `configs/nano1m_wordfirst_partsread_8x128*.py`. Files:
`evals/results/wordfirst_read__reads.txt` (`reads-score`) and `evals/results/wordfirst_read__score.txt` (387's
`parts-score --slots`).

## Why

Finding 389 found that half the misses among his never-trained replies were the wrong side. The side was decided
inside one opaque reply, so nobody could see whether a miss came from the event, from the operator or from joining
them. Two lines of work support writing the middle step out:
- Nye et al. 2021 found that scratchpads, written-out middle steps, make small transformers generalise further than
  the answer alone.
- Socher et al. 2013 found that labelling inner phrases as well as whole sentences teaches how "not" turns a mood.

The read takes from both. It is also an instrument, and one this line of work never had: it can be scored apart from
the reply.

## The registered rows (three-seed means; replies read with `--slots`)

| row | measure | read | slots (389) | bar | odds | read |
|---|---|---|---|---|---|---|
| R1 | H2 right side, all picks | 82.2 (spread 10.1) | 82.5 | 86+ | 40% | fails |
| R2 | set Q right, signed picks | 71.9 (69.5 / 71.2 / 75.1) | 71.3 | 75+ | 35% | fails |
| R3 | reply takes his read's side | 99.9% of 1,031 | -- | 90%+ | 70% | holds |
| R4 | H1 signed / Q giving up / never-trained pairs | 95.0 / 16.9 / 21.4% | 92.8 / 20.1 / 23.1% | 88+ / 25- / 15+ | 60% | holds |

Beside them: H2 right kind 64.3 (slots 67.7); by heart over N + O 31.9 (25.1); recited on pheld 74.1 (69.5).

## The read's columns (`reads-score`, pooled over three seeds)

| where | measure | read |
|---|---|---|
| H1 (held lines of trained forms) | whole mood right | 91.3% |
| H2 operator lines | read in two steps | 93.9% of 297 |
| H2 operator lines | event's own mood right | 80.1% |
| H2 operator lines | operator named right | 93.9% |
| H2 operator lines | whole right | 82.5% |
| set Q agreed-mood lines | read's mood right | 51.5% of 480 |
| every wrong-side reply | read was wrong | 169 of 170 |

On H2's two-step reads (279 over three seeds), cross-tabbed:
- 226 have every step right;
- 28 have the event wrong, so the whole comes out wrong;
- 13 have the event wrong and the whole right anyway;
- 12 have the event right and the whole wrong.

254 are consistent with their own steps and 25 are not, so the whole is mostly, not wholly, computed from the steps.

On set Q (read/1, 160 agreed-mood lines), the read against the readers' mood:

| readers' mood | read good | read bad | read plain |
|---|---|---|---|
| sorry (108) | 31 | 47 | 30 |
| glad (52) | 32 | 9 | 11 |

Only 15 of 179 set Q lines get a two-step read.

## Read by hand (set Q misses, read/1)

- **"plain" is "I don't know this event".** Every "plain" read in the sample led to an admission: "Spent all morning
  hunting for my reading glasses." -> plain -> "Not sure what to make of that. Can you explain a bit more?" The same
  happens for "Feeling like a total fraud in my stats class.", "Not a single tip at work today." and "So homesick
  tonight it is kind of embarrassing."
- **Unfamiliar bad events read as good.** "My cousin is getting divorced and nobody saw it coming." -> good -> "That's
  great to hear"; "Neighbor backed into our mailbox and just drove off." -> good.
- **The operator is applied right to a wrong event.** "The parcel did not come, again." -> "bad, did not, good":
  he takes a parcel coming to be bad, then flips it correctly. "No one at choir noticed my new haircut." -> "bad, no
  one, good" fails the same way.

## What limits it

- **The reads train on fewer passes** (about 15% fewer in the same steps), so R1 and R2 are read against a control
  that saw its deck more often. An arm matched for passes would answer whether that cost the gain.
- **The read labels are the deck's own kinds.** Where the deck calls a line "ack" or "plan", the read says "plain",
  and 2,758 line-and-reply pairs carry two labels. A read can only be as right as the deck's idea of the line.
- **"Event's own mood" on H2 is scored against the plain form's side**, or, for the 42 events with no plain form,
  the operator's usual direction. A few gold labels may be wrong in that way.
- **One CPU draw**, as registered; finding 388 measured about 2 points of draw noise on H2.

## What it says

Writing the read out did not make him read better, but it showed what his reading is made of. He follows his read
almost perfectly, so every wrong-side reply is a misread and never a slip at the reply. The operator machinery works:
he recognises the operator and applies it right almost every time he has the event right. What fails is knowing
whether an event is good or bad in the first place. That is strongest on strangers' events, which he reads as "plain"
or guesses. That is a question of how many events the deck carries and how varied they are, not of structure. The
read stays useful as an instrument: a deck that teaches more events can be scored on the event column directly.

**Cost:** 2026-12-10, go-ahead about 09:35, registered 10:00, scores and the hand read about 10:32 -- about an hour (estimate given: about 2.5 h): building reads on top of the finished deck instead of inside the generator removed the rebuild; 1,452 s of card time (through the lock, uncontended), 260 s of CPU decodes in three processes, scoring and the write-up.
