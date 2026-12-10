# Read on sense, the long 1Ms get every new name right

**Full result:** Under the owner's rule (2026-11-30: "we don't need it to copy the name every time as long as
what it does say makes sense instead") -- a reply passes when its mood and kind of event fit and any name or thing it
says is the message's own; a wrong name or thing fails, a species ("your dog") or nothing named passes -- the text
world's four version-3 1Ms were sampled at temperature 0.7 (finding 293) on the 88 test messages and read blind
together. **The two long models make sense on all 12 never-seen pet names at both seeds** (23 of the 24 replies say
the name exactly, one names no pet), on the seen messages 24 and 24 of 24, and on the new sentence shapes 19 and 14
of 24. The two short models, sampled, make sense on 1 and 2 of 12 names -- their half-copies get worse under
sampling ("Zemuse" and "Zumule" for Gamule, "Supepe" for Dopefa) -- 22 and 22 seen, 14 and 11 shapes. **On the 28
messages about a thing the world never lets him say, all four make sense only when they name nothing: 8, 10, 9 and
10 of 28, and every one of the 75 replies that names a thing names the wrong one** -- "Homemade cheesecake" for
lemonade, "not your gloves!" for headphones, "your bunny" for the parrot, "that magazine" for the podcast. Training
longer bought the names and nothing on things. Every prediction written before the decode held except the short
models' names, which came in under their range (1 and 2 against 3-8).

**Cost:** 2026-11-30, 19:37 to 19:44 by the commit clock, ~1 min decoding four models on CPU at temperature 0.7 and
~6 minutes reading 352 replies blind; no training.

**The question:** after findings 289-293 measured whether he copies, the owner set the bar that matters: does
what he says make sense?

## The read

`scripts/probe_textworld.py decode --sense` / `tally --sense` (predictions in its header before the decode):
finding 291's two short and finding 292's two long models, one sampled reply each (temperature 0.7, the same
random seed per model), the four shuffled per message. Labels, what each reply named, and the key in
`evals/results/textworld3s__*`. A garbled reply ("Oh no, I am sure.", "What a nice start to your phone?") or a
loop fails; the inherited "poor your dog" passes when the species is the message's.

| | seen (24) | new shapes (24) | new names (12) | new things (28) |
|---|---|---|---|---|
| short, seed 1337 | 22 | 14 | 1 | 9 |
| short, seed 1338 | 22 | 11 | 2 | 10 |
| long, seed 1337 | 24 | 19 | 12 | 8 |
| long, seed 1338 | 24 | 14 | 12 | 10 |

What the new-name and new-thing replies named:

| | name exact | species or none | wrong name | thing named right | thing named wrong | no thing named |
|---|---|---|---|---|---|---|
| short, seed 1337 | 0 | 1 | 11 | 0 | 19 | 9 |
| short, seed 1338 | 0 | 3 | 9 | 0 | 18 | 10 |
| long, seed 1337 | 12 | 0 | 0 | 0 | 20 | 8 |
| long, seed 1338 | 11 | 1 | 0 | 0 | 18 | 10 |

The new shapes' failures at every model are the same frames as findings 289-291 -- "Remember X? I aced it." and
"After all that work, ..." read as bad news, and garbled sentences -- fewer at the long seed 1337.

## What it means

**On names, the long models are what the owner asked for**: every never-seen name is handled sensibly, almost
always by saying it. The short models show why the bar is sense and not copying -- a model that half-copies writes a
name that is no one's, the worst answer available, where "your dog" would have done.

**On things, the failure is a wrong word, never a missing one.** He never says a thing he has only read, and when
the reply's frame wants a thing he fills it with a familiar one of the same kind. In this world a thing is a whole
word with its own id, so a thing he has never said cannot be copied the way a spelt name can (finding 291). Two
routes would fix it, untested: spell rare words from pieces, as names are; or teach a reply that leaves the thing
unnamed when it is unfamiliar, as world 2's models learned "your dog" for names.

**What it does not say.** One sample per model per message, so a reply-level count moves with the draw; one reader.
