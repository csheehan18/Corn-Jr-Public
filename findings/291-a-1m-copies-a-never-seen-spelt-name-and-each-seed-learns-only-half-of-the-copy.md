# A 1M copies never-seen spelt names; each seed learns half

**Full result:** The text world's third version (`scripts/gen_textworld3.py`) is version 2 with every pet's
name spelt fresh for its event from 70 consonant-vowel syllables, read and written as syllable ids
(`corn/wordtok.py`). For the first time in this line of work, **a 1M writes a name it has never seen**, where
versions 1 and 2 never did (finding 290). In the blind read the 12 test names appear nowhere in training and
are said exactly in 7 and 3 of 12 replies (T5, 8 of 12, fails at both seeds). On 200 fresh three-syllable
names in one frame, seed 1337 writes 123 exactly and seed 1338 5. **The seeds split the copy between them.**
Seed 1337 gets the first syllable right on all 400 names it was given, writes every two-syllable name exactly
(100 of 100) and loses only the third syllable (123 of 200 new, 57 of 100 met in training): "Mugafo" for
Mugazo, "Bini" for Binima. Seed 1338 gets every syllable after the first right on all 400 and writes the first
as "Le" 369 times: "Lenima" for Binima, "Legeto" for Fogeto. Names met in training are copied no better than
new ones, so this is a mechanism and not a memory. Held whole words are still never said (T6 holds: 0 of 31
and 0 of 25). Seen messages 24 and 22 of 24 (T1 holds); held shapes 17 and 11 (T2 fails at both, by
breakdowns such as "Oh no, I am sure." and "That is so happy."). Prediction right on T1 and T6, wrong on T5
and on T2's one seed.

**Cost:** 2026-11-30, 18:55 to 19:20 by the clock. Syllable tokenizer and world v3 ~10 min; corpus, tests
and vocabulary ~1 min; training 41 s and 24 s on the 3080 (the card at 28% light use, so both times are bounds);
decoding 26 s; the blind read of 176 replies ~8 minutes; the name probe seconds on CPU, after a first version
looped forever (below).

**The question:** finding 290 found a 1M copying every name it has said and none it has only read, and named
the next lever: names too many to know, spelt from pieces he has said, so that copying a sequence is the only
route. The owner said go.

## The world, version 3

`gen_textworld3.py` imports version 2 and swaps only where a pet's name comes from: two or three syllables of
b d f g k l m n p r s t v z and a e i o u, never a word of the world. 80,247 named pet events, 42,801 distinct
names, 35,750 used once. A name is spelt " Ka" "ro" "vi": the capitalised first syllable carries its leading
space, and the rest are lower-case pieces (`corn/wordtok.py`'s syllables; version 1 and 2 vocabularies keep
their fingerprints). 804 ids, 923k parameters; everything else is version 2's.

**An instrument bug, mine.** The first name probe asked for 100 two-syllable names absent from training and
looped forever: only 4,900 two-syllable names exist, and training drew ~40,000. So **every two-syllable name
in this world is one he has met**, including the blind read's "seen" names, and only three-syllable names
can be new. The probe that ran reads three groups: 200 new three-syllable, 100 met three-syllable, 100 met
two-syllable.

## The read

Blind, `scripts/probe_textworld.py --world 3`, labels and key in `evals/results/textworld3__*`; a reply that
writes a name differing in one syllable fails, by finding 289's rule.

| | seen (24) | new shapes (24) | new things (28) | new names said exactly (12) | held whole words said |
|---|---|---|---|---|---|
| seed 1337 | 24 | 17 | 9 | 7 | 0 of 31 |
| seed 1338 | 22 | 11 | 15 | 3 | 0 of 25 |

**The name probe** (`scripts/probe_textworld_why.py copy3`, `evals/results/textworld3_why__copy.json`):
"My <species> <name> got sick today." then greedy after "Oh no, poor".

| | new, 3 syllables (200) | met, 3 syllables (100) | met, 2 syllables (100) |
|---|---|---|---|
| seed 1337 exact | 123 | 57 | 100 |
| seed 1337 first syllable right | 200 | 100 | 100 |
| seed 1338 exact | 5 | 3 | 3 |
| seed 1338 later syllables right | 200 | 100 | 100 |

Seed 1338's wrong first syllables: "Le" 369, "Fa" 10, "Mo" 7. In the blind read its names come out the same
way ("Lemule" for Gamule, "Lesizo" for Pasizo), 23 of its 23 wrong name mentions; seed 1337's 11 wrong mentions
are all in a later syllable ("Bevi" for Bevizi, "Gezake" for Gezade).

## What it means

**The pointer exists now.** With names too many to know, both seeds learned to copy pieces from the message
into the reply in order -- the move versions 1 and 2 never made. The world, not the size, was what stood
between a 1M and copying.

**It is two moves, and a 1M at this budget learned one of them per seed.** Continuing a name -- "after the
piece I just wrote, write the piece that followed it in the message" -- is what seed 1338 does perfectly, and
seed 1337 does for one step and wobbles on the second. Starting a name -- finding the name's first piece in the
message when nothing written yet points at it -- is what seed 1337 does perfectly, and seed 1338 never learned:
it writes its most common opener and then continues correctly from there. That split names where each seed
stopped, not why; reading the attention at the two steps would say which heads carry each move.

**Whole words are a different matter.** A held whole word (lemonade, headphones) is still never said: a
syllable pointer copies pieces he has written, and a word with its own id that he has never written is not one.
Whether this world's copying would carry over to such words if they were spelt is open.

**What it does not say.** Whether more steps or a larger model joins the two halves; whether the third-syllable
wobble is position or length (no four-syllable names were trained). Two seeds.
