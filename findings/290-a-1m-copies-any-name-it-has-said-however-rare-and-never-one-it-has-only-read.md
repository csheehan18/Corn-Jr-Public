# A 1M copies names it has said, never names only read

**Full result:** The text world's second version (`scripts/gen_textworld2.py`) gives every kind 30-45
things instead of 6-14 and gives pets names, about 170 of them, so that each name is a ~1/170 share of the
pet replies -- finding 289's lever, "make the stock a bad bet". Two 1Ms (937k parameters, the same shape,
schedule and 19.9M tokens) answer fresh messages in trained shapes 24 and 24 of 24 (T1 holds) and **copy
every trained name and thing they are asked about**: Jack, Flash, Velvet, Poppy, Juniper, Yogi, clock,
mittens, mystery, aquarium -- each trained pet name said only ~350 times in the half of the corpus they read.
**They still never say a word they have only read.** The held things are named 0 of 33 and 0 of 31 times
they name a thing (T4 fails); the 12 held pet names are said 0 times (T5 fails) -- he answers "Oh no, poor
your dog!" for "my dog Bella ran away", the right pet by its species (11 and 9 of 12 pass), or a trained name
("Can I see a picture of Nugget?"). Held things pass 7 and 9 of 28 (T3 fails, worse than version 1's 20 and
20, because version 2's replies name the thing more often); held shapes 11 and 19 of 24 (T2 fails at 1337,
where six of the misses are a pet's name dropped into a message about a drawing or a watch). At the naming
slot a trained thing ranks first on all 140 of 140 at both seeds with a copy push of +7 to +11 nats; a held
thing gets +3 to +7 and ranks 8th to 132nd; **a held name gets a negative push (-2.15 and -0.92) and ranks
~400th, with "your" taking 98% and 87%** -- he has learned to say "your dog" when the name is not one of his.
So the stock's size was not the cause: he copies a word he has said, however rarely, and does not copy one
he has only read. Prediction wrong on T3, T4 and T5.

**Cost:** 2026-11-30, 18:45 to 18:55 by the commit clock. World v2 and its tests ~15 min with two hand-reads;
corpus 20 s, vocabulary and mix ~30 s; training 40 s and 26 s on the 3080; decoding 28 s; the blind read of
176 replies ~10 minutes; the slot probe 10 s on CPU. Registered ETA ~1 minute a seed and ~15 minutes of
reading: inside both.

**The question:** finding 289's probes found version 1's 1M copying a new name (+4 to +6 nats) and losing by
~5 nats to things he had said, from a stock of 6-14 a kind, and named the stock as the cause. The owner said
go on the next arm. One variable: the world.

## The world, version 2

`scripts/gen_textworld2.py`; version 1 is left as finding 289's record. 30-45 things a kind; 22 species;
pets named 60% of the time from ~170 trained names (median said 747 times in the full file, least 614);
the same seven held things, twenty held names and six held shapes, read only in passing ("Also, my
neighbor has a cat named Mochi."), each held word read 291 to 2,407 times, never said, the build refusing a
leak. 916 ids. 40,348 distinct replies, ten times version 1. Version 1's five grammar slips fixed, and one
new slip of mine: the pet line "Oh no, poor {name}!" says "poor your dog" when the pet has no name; both
seeds reproduce it, and it is labelled as before, on mood, kind and thing.

## The read

`scripts/probe_textworld.py --world 2`, blind, both seeds shuffled per message; labels, names and key in
`evals/results/textworld2__*`. Same pass rule as finding 289; a held-name reply that calls the pet by its
species passes (it is the message's pet) and is not a copy.

| | seen (24) | new shapes (24) | new things (28) | new names (12) | says the new word |
|---|---|---|---|---|---|
| seed 1337 | 24 | 11 | 7 | 11 | 0 of 33 |
| seed 1338 | 24 | 19 | 9 | 9 | 0 of 31 |
| version 1, seed 1337 | 24 | 24 | 20 | -- | 0 of 8 |
| version 1, seed 1338 | 23 | 17 | 20 | -- | 0 of 8 |

**The slot** (`scripts/probe_textworld_why.py copy2`, `evals/results/textworld2_why__copy.json`): the reply
forced to where it names the thing, the held word against trained things of its kind.

| | trained things | held things | trained names (19) | held names (20) |
|---|---|---|---|---|
| ranked first | 180 of 180 at both | 0 of 6 at both (ranks 8-132) | 19 at both | 0 (median rank 473, 415) |
| copy push, nats | +7.0 to +11.4 | +2.9 to +7.4 | +13.7, +11.5 | -2.15, -0.92 |

On a held name the next word is "your" at 0.98 and 0.87: the species route, learned from the 40% of pets
with no name.

**The new shapes.** Seed 1337 answers "Turns out I misplaced my watch at the library." with "I hope Ivy is
okay", and "After all that work, I finished the table." with "I hope Wren is okay": in a frame he does not
know, a pet's name and a pet's sympathy come in. Seed 1338 does it once. Version 1, with no names, could not.

## What it means

**Copying in these 1Ms is recognition, not a pointer.** A word he has said -- even a name said in ~1/170 of
his pet replies -- is copied at rank 1 with a push of +11 to +14 nats. A word he has read hundreds of times
in your messages and never said is not copied at all, and for names the push is negative: he has learned
that a name he does not say is a name to avoid. Version 1's diagnosis, a stock too small, was wrong; the
stock grew three- to fivefold a kind, a pet's name became a 1/170 share, and the held words lost by more.

**What would teach the pointer.** In this world every name he says is one of a fixed ~170 he has said
hundreds of times, so "copy the name" and "say the name I know that matches" are the same rule and the
cheaper one won. A pointer is only cheaper when the names are too many to know: each name new to the reply
it appears in. With one id a word, that costs one embedding row per name; names spelt from a few hundred
shared syllables would make copying a sequence of pieces he has said, the shape a pointer has to learn. That
is the next lever, not tested here.

**What it does not say.** Whether a larger model copies read-only words (the 260M's literal copy, memory
"Literals are copied, not recalled", says names in context are copyable at scale). Whether the frame
intrusions are names or size: two seeds.

**Followed by finding 291 (same day):** with names spelt fresh from shared syllables, a 1M does copy names it
has never seen -- the lever named above works -- and each seed learned one half of the copy.
