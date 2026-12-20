# Half the events: more things matter more than more events a thing

**Full result:** Finding 391's events layer halved two ways at the same 100,000 rows: every thing keeps half its
events (halfper: 854 of 1,592, all 238 things), or half the things keep all theirs (halfthings: 801 events, 119
things). Each kept event is seen about twice as often, so only variety changes. Three seeds each, at the standard
deck's length, against events/1-3 (the full layer) and read/1-3 (no events). All five arms were decoded on the GPU.

The share of the layer's gain each half keeps, g = (half - none) / (full - none):

| arm | D1 held events, event mood | D2 strangers' lines (sets R + Q) | g on D1 | g on D2 | registered call (D2) |
|---|---|---|---|---|---|
| read (no events) | 60.2 | 50.5 | -- | -- | -- |
| halfper | 80.4 | 61.3 | 0.83 | **0.95** | near flat: another lever |
| halfthings | 75.2 | 58.8 | 0.62 | **0.73** | between: more events help a little |
| events (full) | 84.6 | 61.8 | -- | -- | -- |

- **More events for the same things barely help strangers.** Half the events a thing keeps 95% of the gain on
  strangers' lines and 83% on held events.
- **More things help more.** Half the things keep 73% of the gain on strangers' lines and 62% on held events.
- **Neither curve is steep.** By the registered calls, writing more events of either kind buys little on
  strangers' lines. Doubling the things might add a few points. The bigger lever is elsewhere.

The strangers' row is noisy: seed spreads reach 6.3 points against differences of 0.5 (halfper) and 3.0
(halfthings). So D2 says "small at most", not a ranking; D1 (spreads under 3) ranks the arms. Nothing is adopted.

Registered before either deck was built, any run trained or any row scored: `DOSE_DOC` in
`scripts/probe_wordfirst_voice.py` (commit fb480a64), with the halvings in `scripts/wfgen/parts.py` (`ev_subset`,
`WF_EVENTS_SUBSET`) and the scorer `dose-score`. Configs `configs/nano1m_wordfirst_evhalf*_8x128*.py`. Files:
`evals/results/dose_gpu/wordfirst_dose__score.txt` and the five arms' GPU caches beside it.

## Why

Finding 391's layer lifted strangers' reads about 12 points. Writing more events costs writer tokens under a tight
weekly limit, so the question was whether the curve is still steep. The literature says variety, not volume,
drives generalisation to unseen combinations:
- Uselis et al. 2025: four times the in-distribution data did not close the gap; more distinct values did.
- Only-IF 2024: the same for instruction data.
- Chang et al.'s coverage principle (ICLR 2026): success is predicted by the number of distinct contexts behind
  each equivalence.

So variety was halved at fixed rows, along the two axes a writer can grow: things, and events a thing.

## The read's columns on the held events (pooled over seeds)

| arm | value | direction | event | whole |
|---|---|---|---|---|
| read | -- | -- | 60.2 | 59.5 |
| halfper | 80.8 | 71.9 | 80.4 | 80.4 |
| halfthings | 59.9 | 54.8 | 75.2 | 75.2 |
| events | 85.9 | 77.3 | 84.6 | 84.4 |

Value and direction count over every held line: a line where he writes the one-word read instead counts as a miss in both (corrected 2026-12-12: this note first said "only where he writes an events read"; the numbers did not change). Among his events reads, the events arm's direction is right 85.6% of the time and accounts for 83% of the wrong event moods; value accounts for the other 17%. The same held lines, split by whether halfthings
trains the line's thing:

| arm | thing kept: event | thing kept: value | thing dropped: event | thing dropped: value |
|---|---|---|---|---|
| read | 58.1 | -- | 62.1 | -- |
| halfper | 79.4 | 82.1 | 81.5 | 79.5 |
| halfthings | 79.8 | 86.4 | 70.7 | 33.8 |
| events | 83.4 | 85.9 | 85.8 | 85.9 |

## Read by hand

Ten held events on things halfthings never trained (halfthings/2):
- Right in full: "The rubbish has not been cleared." -> "bad, hurt, good, has not, bad"; "The tax went up on my
  grandpa." -> "bad, help, bad".
- **Falling back to the one-word read**, with the mood right: "The doctor fixed my hearing." -> "good"; "Stitches
  are red and sore." -> "bad".
- Wrong: "Deadline is getting close." -> "good"; "More rain is on the way." -> "plain"; "The insurance is holding up
  my money." -> "good, help, good".

So the 33.8% value column on dropped things is mostly the format falling back, not wrong values. Where he writes
an events read on a thing he never trained, the value is right 303 of 405 times (75%). On things never seen he
leans on the older one-word read, and the event's mood still lands 70.7%: well above no events (62.1), well below
the full layer (85.8).

## Limits

- **D2 is underpowered for a ranking.** Seed spreads: halfper 6.3, read 3.5, halfthings 2.6, events 3.1, against
  arm differences of 0.5-3.0 at the half arms. A g on D2 carries roughly +/-0.3.
- **The curve has three points** (none, half, full) on each axis. Doubling was not tested: it needs writing.
  "Near flat" is an extrapolation from the halves.
- **Decoded on the GPU,** all five arms alike. The control caches differ from finding 391's CPU caches by draw;
  events/1-3 read D2 61.8 here against 61.7 there.
- **Exposure doubles** in the half arms: each kept event is seen about twice as often. Halving variety at fixed
  exposure is the design; a model that needs repetition would look better here than with half the rows.

## What it means

The events layer's gain is mostly bought already by the first half of its variety. More events for the things
already written do nearly nothing for strangers. More things do a little: a thing he has never seen costs him its
value, and he falls back to the older one-word read. Writer tokens spent on more of the same layer would buy a few
points at most. The registered next levers are opposition pairs (the same thing helped and hurt, side by side, for
the weak direction step) and a reaction step in the read. If the layer grows at all, it should grow in things, not
in events a thing.

**Cost:** 2026-12-12, design and research about 15:00-15:05, registered 15:05, finding written by 16:40 -- about 1 h 40 min (estimate given: about 2 h). Two deck builds in parallel (~20 min), 2,898 s of card for six seeds, 372 s of GPU decodes for the six and 452 s for the controls (the CPU busy with the builds at the time), scoring and the write-up.
