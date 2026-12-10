# A 1M asks how it went, but not about new kinds

**Full result:** The text world's version 4 adds a second kind of conversation to version 3's reports -- you
mention something coming up, he answers, you come back, **he asks how it went**, you answer, he reacts -- as 40% of
examples, at finding 292's long budget (59.7M tokens, 7,287 steps) and seeds 1337 and 1338 (`configs/nano1m_textworld4.py`,
pre-registration in its docstring). Sampled at 0.7 and read blind on sense (finding 294). **On kinds of event he was
shown being asked about, both seeds ask the right question 14 of 14 and react to the answer 14 of 14**, the lean
tests (the setup feels one way, the answer goes the other) react to the answer 8 and 8 of 8, and version 3's report
messages hold at 24 and 24 of 24 -- the new section cost the old one nothing. **On shows, which training only ever
reports and never asks about, neither seed asks a sensible question once: 0 and 0 of 8.** Every one asks about a
thing of another kind -- "So, how was the beach?" after a comic, "Did you finish the clock?" after a book,
"How did the soup turn out?" after a play -- though both seeds react well once a gold question is in place (7 and
8 of 8). Across three intervening turns (training used 0 or 1) the question is right 5 and 5 of 8; every miss names
a familiar thing of the right kind instead (desert for vineyard, shed for scrapbook, flight for shuttle, hamster
and ferret for chicken, "your dog" for a goldfish). Pre-registered: B1, B4 and B5 hold at both seeds; **B2 fails
at both (0 against 6, predicted 6-8 -- the prediction was wrong by the whole range)**; B3 fails at both (5 against
6).

**Cost:** 2026-11-30, 19:44 to ~20:15 by the commit clock: 67 s and 57 s training on the 3080, ~1 min decoding
on CPU, ~8 minutes reading 184 replies blind, seconds for the slot read.

**The question:** the owner (2026-11-30) asked whether mixing kinds of conversation lets each fill the others'
gaps, and chose to add one section at a time. Does an asking section built from the same events, things and pets
generalise to a kind of event it never asked about, and to a longer gap?

## The read

`scripts/probe_textworld4.py decode` / `tally`: one sampled reply per seed per point, the two shuffled, labels and
key in `evals/results/textworld4__*`. **Q** is his turn when you come back; **R** is his reaction to your answer
after the gold question.

| | ask_seen Q (14) | ask_seen R (14) | held kind Q (8) | held kind R (8) | far Q (8) | far R (8) | lean R (8) | v3 seen (24) |
|---|---|---|---|---|---|---|---|---|
| seed 1337 | 14 | 14 | **0** | 7 | 5 | 8 | 8 | 24 |
| seed 1338 | 14 | 14 | **0** | 8 | 5 | 8 | 8 | 24 |

The one held-kind R miss: "Want me to find you a better album?" after a show.

## Why the held kind fails: the naming slot belongs to the asked kinds

`scripts/probe_textworld4.py slot` (`evals/results/textworld4_why__slot.json`), written after the blind read: his
return turn is forced up to the naming word of the gold question ("Hi! How was the") and the next-word odds are
read.

| | seen kinds: the mentioned thing's rank | shows: rank | shows: probability |
|---|---|---|---|
| seed 1337 | 1 on 14 of 14 (p 0.97-1.00) | 6-382, median ~75 | at most 0.024 |
| seed 1338 | 1 on 14 of 14 (p 0.99-1.00) | 23-209, median ~60 | at most 0.002 |

The words are not unsayable: both models say "comic", "book" and "show" in reports ("Now I want to check out that
comic", "Want me to find you a better book?"). But inside a question his top choices are things from the kinds he
was shown being asked about -- "How was the" puts outings and rides first (beach, harbor, flight, island), "Did you
like the" puts exams first (test, recital, interview). **The question frame picks the kind, and the slot fills from
that kind's things. The mentioned word is never what the slot reads.** At distance the same thing happens more
gently: the right word stays first on most items but loses ground (seed 1338's scrapbook falls to rank 30, ramen to
4, shuttle to 3; seed 1337's vineyard to 17), and the sample picks a neighbour of the same kind.

## What it means

**Asking is learned as a set of kind-to-question pairs, not as "ask about what was said".** For kinds he was shown
being asked about, it is perfect, and adding it cost nothing elsewhere. For a kind he was never shown being asked
about, he knows a question is due but fills it with another kind's thing. This is finding 294's failure on things
in a new place: when a slot wants a word, he fills it from a familiar pool of the frame's kind, not from the
message. Finding 290 found "reading is not saying". This adds: **saying a word in one frame is not saying it in
another.**

By data rule 1 (the cheapest general rule), the reason is plain. In training the question's word is always one of
seven kinds' things, so "pick a thing of the frame's kind" is as cheap as "copy the thing that was mentioned", and
nothing forces the copy. Names copy because they cannot be known in advance (findings 291, 292), so copying is the
only rule that works for them. Things are known, so recalling one is enough.

Two arms follow, untested:
- **Make the copy the only rule that works.** Ask about things spelt from pieces, or about many more kinds, so that
  no kind's pool can stand in for the mentioned word.
- **Teach a fallback that names nothing.** For example "How did it go?", the way "your dog" saved names in world 2.

**What it does not say.** It uses one sample per seed per point and one reader. The held kind is one family
(shows), so whether any held kind fails the same way is untested. Distance was tested only at three turns.
