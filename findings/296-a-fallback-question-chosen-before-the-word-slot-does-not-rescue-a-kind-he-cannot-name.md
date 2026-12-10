# A question that names nothing doesn't save unfamiliar kinds

**Full result:** The text world's version 5 mixes finding 295's two proposed arms (owner: "Why don't we mix both?"): 140 new things widen the words his asking questions name from ~170 to ~310, and a quarter of those questions name nothing. Read blind on version 4's exact tests, **his questions about shows make sense 2 and 2 of 8 (version 4: 0 and 0), all four by the fallback "How did it go?", the show never named**; distance improves to 7 and 7 of 8 (from 5 and 5); seen kinds, lean tests and reports hold. C2 fails against a prediction that the fallback would carry it; the fallback is chosen at the question's first word, before the slot where the missing word would show.

**Cost:** 2026-11-30, 20:09 to ~20:30 by the commit clock: 67 s and 56 s training on the 3080, ~1 min decoding on
CPU, ~6 minutes reading 184 replies blind, seconds for the slot and look reads.

## The result in full

On finding 295's two proposed arms, the owner said "Why don't we mix both?" The text world's version
5 (`scripts/gen_textworld5.py`) is version 4 with two changes:

- **A wider slot:** 140 new things across six kinds, so the words he names in his asking questions go from ~170 to
  ~310.
- **A question that names nothing:** a quarter of his non-pet asking questions ("So, how did it go?", "Any luck?").

It trained at version 4's budget and seeds (`configs/nano1m_textworld5.py`, pre-registration in its docstring), and
was read blind on sense on **version 4's exact test conversations**.

**On shows, the kind he was never shown being asked about, his question makes sense 2 and 2 of 8 (version 4: 0 and
0).** All four passes are the fallback "How did it go?". The show is never named; the other six at each seed name a
wrong thing ("How did the chowder turn out?" after an opera, "Did you have fun at the observatory?" after an
audiobook).

Elsewhere:
- **Three turns away:** the question is right 7 and 7 of 8 (version 4: 5 and 5), three and two of those by the
  fallback.
- **Seen kinds:** stay 14 of 14 at both seeds, the fallback used 2 and 1 times.
- **Lean and reports:** lean tests 8 and 8; reports 23 and 23 of 24.
- **Reactions to a show:** fall from 7 and 8 to 6 and 4 of 8. The new places leak in ("I have always wanted to go
  to the ranch" after a show).

Pre-registered: C1, C4 and C5 hold; **C2 fails (2 against 6; predicted to hold by the fallback, 4-7 of 8 naming
nothing -- wrong)**; C3 fails (show named 0 of 8; predicted).

**The question:** finding 295 found his question's naming slot fills from the kinds he was shown being asked about.
Do a wider slot (so recall stops being cheap) and a no-name way out (so sense is available without the word) get
him to ask sensibly about a kind he never asked about?

## The read

`scripts/probe_textworld4.py decode|tally|slot|look --world 5`; labels, key, replies and reads in
`evals/results/textworld5__*` and `textworld5_why__*`. What each question names is counted from the text after the
blind read.

| | seen Q (14) | seen R | held Q (8) | held R (8) | far Q (8) | lean R (8) | reports (24) |
|---|---|---|---|---|---|---|---|
| v4 seed 1337 | 14 | 14 | 0 | 7 | 5 | 8 | 24 |
| v4 seed 1338 | 14 | 14 | 0 | 8 | 5 | 8 | 24 |
| **v5 seed 1337** | 14 | 14 | **2** | 6 | **7** | 8 | 23 |
| **v5 seed 1338** | 14 | 14 | **2** | 4 | **7** | 8 | 23 |

What his question names, version 5 (mentioned thing / nothing / another thing):

| | seen | held kind | far |
|---|---|---|---|
| seed 1337 | 12 / 2 / 0 | 0 / 2 / 6 | 5 / 3 / 0 |
| seed 1338 | 13 / 1 / 0 | 0 / 2 / 6 | 5 / 2 / 1 |

Both reports misses are one message: "I just lost my bag." answered "Did you check your bag?"

## The slot and the head, against version 4

With his question forced up to the naming word:

- **Shows climb a little.** Their median rank goes from ~77 and ~58 to ~57 and ~48. At seed 1337 two shows rank
  first for the first time (audiobook p 0.45, play p 0.36), though neither sample named one.
- **The heads look at the show more.** The best head's attention on the show word rises from 0.13-0.66 (seed 1337)
  and 0.07-0.45 (seed 1338) in version 4 to 0.31-0.80 and 0.39-0.69. At seed 1337 a different head now does it
  (L2H3, not L1H2).

The wider slot moved both measures in the predicted direction. Neither moved enough to bring the word out.

## What it means

**The fallback was learned as a coin, not as a way out.** In training, the no-name question was drawn at random,
25% of the time, with nothing in the conversation to predict it. So he learned "a quarter of questions name
nothing", and that is what he does on seen kinds (1-2 of 14) and on shows (2 of 8) alike.

Worse, the choice is made at the first word of the question ("How did it go?" against "How was the ..."), before he
reaches the slot where he would find he lacks the word. By then he has committed to a frame that wants a thing, and
fills it with a wrong one.

Version 2's "your dog" worked for names because the choice sat *at* the slot: "your" competes directly with the name.
**A way out only helps if it is offered where the uncertainty is.**

The wider slot is a real but small push on copying. Doubling the words that pass through the slot moved the show's
rank and the head's attention, not the output. It also cost some show reactions to the new places: a wider pool
of a neighbouring kind is also a wider pool of wrong answers.

The arm that follows from this, untested: put the no-name option at the slot itself. For example "So, how was the
comic?" against "So, how was the whole thing?", where " whole" competes with the noun, as "your" did with the name.

**What it does not say.** Both levers changed in one arm (the owner's call), so the far-distance gain (5 to 7)
cannot be split between them: a fallback carries 2-3 of the 7. It is one sample per seed per point, with one reader.
