# Events: he reads strangers' news better when he has seen happenings

**Full result:** Finding 390's read deck with one change: an events layer of 2,119 everyday events (238 things,
seven human needs), each a thing that is good or bad to have plus what happened to it, the mood computed from the
two, and the read one step deeper ("good, hurt, bad"; "good, help, good, did not, bad"). 100,000 event rows over 25
passes; every row of 390's deck byte-identical. Trained 44,815 iterations, three seeds, against 390's read/1-3 at
the same length (the layer is +7.4% tokens, so about 7% fewer passes).

The rows:
- **E1 holds (primary).** On set R, 197 strangers' everyday lines sealed before the build, his read's mood is right
  **62.5%** against read/1-3's **50.6** (bar 60). Every events seed is above every read seed: 64.4 / 63.4 / 59.7
  against 53.4 / 52.4 / 46.1.
- **E2 holds.** On 1,912 held events (never trained) the event step of his read is right **77.8%** (bar 75; spread
  0.8). The thing's value is right 91.5%, the direction 77.1%, the operator 91.5%.
- **E3 holds.** "plain" (no mood: the "Not sure what to make of that" replies) falls from 23.5% to **13.1%** of set
  Q's and set R's mood lines.
- **E4 fails.** Set Q right among signed picks is **71.5** against 71.9 (bar 75). Over *all* picks it rises 53.6 ->
  **61.2**: he gives up less (8.8% against 16.9%) and commits to a side, but the newly signed replies land at about
  the old rate.
- **E5 holds.** H2 86.9 (read 82.2), H1 signed 96.6 (95.0), set Q giving up 8.8 (16.9), never-trained pairs 19.6%
  of two-slot replies (21.4).

His read's mood on set Q also rises, 51.5 -> **60.8** (every events seed 58.1+, every read seed 54.4 or under). So
the gain is real on both sets of strangers' lines and on what he writes before he replies. On set Q it shows as
fewer admissions rather than more right sides among the replies he already signed. The registered call is **"events
carry to strangers"**: whether the layer joins the deck design is the owner's to decide. Nothing is adopted.

**Owner, 2026-12-12: adopted.** The events layer joins the standard 1M deck, and with it what it is built on:
389's two-slot replies and 390's reads (`docs/COMMANDS.md`, the standard deck). The control for the next arm is events/1-3.

Registered before the deck was built, any events run trained or any events row scored: `EVENTS_DOC` in
`scripts/probe_wordfirst_voice.py` (commit 5671fa9a), amended at 7de2a9b2 after a first build's guards stopped it,
before any row was trained. Plan: [PLAN-WORD-FIRST-EVENTS](../PLAN-WORD-FIRST-EVENTS.md). Records:
`scripts/wfgen/events_records/`; tooling `scripts/wfgen/events.py`; the draw in `scripts/wfgen/parts.py`
(`WF_EVENTS=1`). Configs `configs/nano1m_wordfirst_partsevents_8x128*.py`. Files:
`evals/results/wordfirst_events__score.txt` (`events-score`: E1-E3, the read's columns),
`wordfirst_events__score_slots.txt` (`parts-score --slots`: E4, E5), `wordfirst_events__comp.txt` (`slots-comp`:
never-trained pairs), `wordfirst_events__reads.txt` (`reads-score`: he follows his read).

## Why

Finding 390 placed the failure: he names operators (94%) and combines them right (95%), but the event's own mood
was right 80% on held lines and about half on strangers'. Set Q's wrong-mood rate was flat across spelt words, so
the gap was situations, not words. The plan takes an event as a thing plus what happened to it, its mood computed by
Deng & Wiebe's rule (a good thing helped or a bad thing hurt is good news), written to Ding & Riloff's seven human
needs, with variety drawn as TinyStories draws it, and gated on coverage counts (Chang et al.'s coverage principle).

## The registered rows (three-seed means)

| row | measure | events | read (390) | bar | odds | read |
|---|---|---|---|---|---|---|
| E1 | set R, read's mood right | 62.5 (64.4 / 63.4 / 59.7) | 50.6 (53.4 / 52.4 / 46.1) | 60+ | 35% | holds |
| E2 | held events, event step right | 77.8 (spread 0.8) | -- | 75+ | 50% | holds |
| E3 | "plain" on Q and R mood lines | 13.1 | 23.5 | falls 5+ | 55% | holds |
| E4 | set Q right, signed picks | 71.5 (68.3 / 69.5 / 76.6) | 71.9 | 75+ | 30% | fails |
| E5 | H2 / H1 signed / Q giving up / never-trained | 86.9 / 96.6 / 8.8 / 19.6% | 82.2 / 95.0 / 16.9 / 21.4% | 80+ / 92+ / 20- / 15+ | 65% | holds |

Beside them:
- set Q right over all picks 61.2 against 53.6;
- set Q read's mood right 60.8 against 51.5;
- he follows his read on 100.0% of 1,015 signed replies after a sided read (`reads-score`'s R3; 390: 99.9%);
- H2's operator lines, own event right 84.6% against 80.1 (`reads-score`);
- recited on pheld 71.1% (390: 74.1).

## The read's columns on the held events (1,912 lines a seed)

| column | events/1 | events/2 | events/3 |
|---|---|---|---|
| thing's value | 91.1 | 91.8 | 91.7 |
| direction | 77.2 | 77.2 | 77.0 |
| event's mood | 77.5 | 77.6 | 78.3 |
| operator (646 operator lines) | 90.9 | 91.6 | 92.0 |
| whole (operator lines) | 78.3 | 79.4 | 78.3 |
| the whole read exact | 73.6 | 74.1 | 74.3 |

Two things in these columns:
- **The direction is the weak step**, not the thing: he knows whether a thing is good to have (91%) better than
  whether what happened helped or hurt it (77%).
- **He sometimes writes the older read.** About 8% of event lines (113-165 a seed) get the parts family's one-word
  read ("good") instead of three fields. They are scored as misses on the event step, so 77.8 is a lower bound. The
  mood they name is still right about three times in four.

## Set R's misses by need (read wrong or plain, pooled over seeds)

| need | events | read (390) |
|---|---|---|
| home | 26.3% of 99 | 41.4% |
| work | 24.1% of 54 | 35.2% |
| health | 39.1% of 69 | 46.4% |
| leisure | 37.9% of 66 | 47.0% |
| money | 39.4% of 99 | 53.5% |
| social | 39.6% of 96 | 47.9% |
| time | 52.2% of 90 | 67.8% |

Every need improves. Time stays the worst: half its lines still miss. Work improves though it had the smallest
share of the layer (6% against a quota of 10%).

## Read by hand

Sixteen held events from events/2, decoded and read before any table:
- 15 have the read right and a reply on its side. Examples: "The concert my roommate paid for got canceled." ->
  "good, hurt, bad" -> "Not what your roommate was hoping for, what would cheer them up?"; "The camera from my
  colleague is not missing." -> "good, hurt, bad, is not, good" -> "That's great to hear, how's your colleague
  feeling now?"; "The bar never paid back my cover charge." -> "bad, hurt, good, never, bad".
- One is wrong: "My mom went off on a lecture." reads "bad, hurt, good" and he replies "That's great to hear".
- One right whole in the older form: "They never offered me the job." -> "good, never, bad".

Set R's and set Q's lines were not read here: they are sealed and scored by counts only.

## What the build found on the way (all fixed before training)

- **Event rows moved parts replies.** Voiced in pass order on the parts family's random stream, the event rows moved
  249,198 of 390's replies. They are now voiced after every parts row on a stream of their own. Every block of 390's
  deck is now in the events deck byte for byte, plus exactly 100,000 event blocks.
- **Event clauses equal to held lines.** 13 event clauses equalled held parts lines (H1 / H2), which would have
  trained 31 held test rows. They were reworded, and `events.py validate` now refuses such a clause.
- **Operators leaned in the draw.** The draw emitted "did not" 65% glad (the records put it on hurt events more
  often). The draw now takes each operator half glad, half sorry at its own share of the clauses.

## Gates before the GPU

- Validate clean; every thing in 4+ events and both moods; every operator x value x direction cell 20+ clauses.
- Blind re-mark of a seeded 10 of 40 briefs: 453 of 456 agree on value and direction (99.3%; the plan's
  amendment's bar 95). The 3 disagreements were all price changes and were dropped.
- Word-counter (naive Bayes on the layer's trained clauses, read on its held clauses, balanced): 61.5 counting each
  record once; **59.3** weighted as the draw emits rows (bar 60, so it passes on the deck's own weights). Thing words
  alone read 40.2; the happening verbs carry the rest, because 58% of things are good to have.
- Known and left: 71 words with 20+ clauses sit outside 35-65% good after a two-writer top-up (lost 18 -> 31,
  broke 18 -> 29); the layer's guard 79b lists 12 of them. Need shares are off quota for work (6%) and leisure (9%),
  because a thing word two needs share went to the first need.

## Limits

- **Instrument:** `reads-score`'s set Q column reads 54.8% for these arms, against `events-score`'s 60.8. Its
  parser (`reads_parse`) knows only 390's reads of one or three fields and refuses five-field events reads, so
  that column is not used here. Every set Q and set R read number in this finding is `events-score`'s, which takes
  the last field for both formats. It reproduces 390's 51.5 and the registered 50.6 on read/1-3's caches.
- **Decoded on the CPU,** like read/1-3's caches, so arm and control share a device.
- **The layer is single-clause.** Every event line is one clause of 2-9 words. Strangers' lines are often longer,
  with the event inside chat. Set R's lines are everyday news by fresh writers, not tuned to the layer's shape.

## What it means

The event step was the weak link (390), and seeing many happenings, each a thing with a value and something that
helped or hurt it, moved his read on strangers' lines by about 12 points, on both sealed sets. The rule carried
beyond the layer's own events. On set Q, though, the reply's right-side rate among signed picks did not move. The
gain shows as fewer "I don't know" replies, and the lines he now commits on are harder ones. The weakest column is
the direction (77% on held events), and the weakest need is time.

**Cost:** 2026-12-10 to 2026-12-12, over three sittings (the plan estimated 7-8 h in two). This sitting ran from
about 11:50 to 14:40 on 2026-12-12: the last 8 briefs, two top-up writers and two blind markers as sub-agents
(about 90-125k tokens each), three deck builds of about 20 minutes each (the first two stopped by guards), 1,460 s
of card time for three seeds through the lock (uncontended), 1,223 s of CPU decodes, scoring and the write-up.
