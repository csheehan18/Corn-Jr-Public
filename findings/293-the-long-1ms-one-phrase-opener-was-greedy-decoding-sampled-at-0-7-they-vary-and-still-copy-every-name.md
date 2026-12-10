# The long 1Ms' single opener was greedy decoding, not lost variety

**Full result:** Finding 292's long text-world 1Ms, decoded greedily, opened 14 of 16 good-news replies with one
phrase each. In this world the opening phrase is drawn at random from a pool, whatever the message says, so a
model that has learned the pool gives its phrases near-even odds and greedy decoding takes the same one every
time. Read directly, **the long models' odds over the opening pool are as close to the training odds as the
short models' or closer** -- KL(train || model) 0.013 and 0.020 against the short models' 0.018 and 0.052, the
top phrase at 0.21-0.22 -- and **sampled, they vary**: at temperature 1 their good-news openers spread over 16 and 18
distinct phrases (3.66 and 3.71 bits) against the short models' 17 and 17 (3.66, 3.62). At temperature 0.7 they
keep 15 distinct openers (3.57 and 3.59 bits; the commonest 66 and 49 of 320), **write 479 of 480 replies that the
generator could have written for that message, at both seeds, and copy 200 and 199 of 200 never-seen names
exactly.** At temperature 1 the tail shows: 475 and 472 of 480 valid ("What an audiobook!", a smoothie for a
cheesecake, "Zupe" for Dipe), names 196 and 182. At 0.5: 480 of 480 valid, names 200 and 199, openers 3.42 and
3.46 bits. The fix is decoding, not training. Every prediction in the probe's header held, with the name copy
under sampling at temperature 1 a little weaker than "~certain" (182 at seed 1338).

**Cost:** 2026-11-30, 19:30 to 19:37 by the commit clock, ~2 min a probe pass on CPU and no training: four
models at temperature 1, two at 0.7 and 0.5; ~5 minutes reading samples.

**The question** (owner, 2026-11-30: "Yes", to keeping the copy and getting the variety back): did three
times the training trade variety for the copy?

## The read

`scripts/probe_textworld_why.py variety3 <arms>` (`TW_T` sets the temperature), predictions in its header
before the run; `evals/results/textworld3_why__variety293*.json` hold every sample.

* **Odds**: for each of the 24 seen messages, the model's probability of each phrase in that event's opening
  pool as its first sentence, normalised over the pool, against the pool's training share (a family's own
  reactions are drawn twice as often).
* **Sampled**: 20 replies a message; *valid* means the reply is exactly one the generator could compose for
  that message -- a reaction, a comment and a follow-up from that event's pools, with its thing or name. Strict:
  a reply that fits but uses a follow-up from the wrong deciding word ("Did you call the vet?" for a pet that
  ran away) is not valid.
* **Names**: finding 291's 200 never-seen three-syllable names, sampled after "Oh no, poor".

| | temperature | KL | valid (480) | good openers: distinct, bits | names exact (200) |
|---|---|---|---|---|---|
| short, seed 1337 | 1.0 | 0.018 | 440 | 17, 3.66 | 34 |
| short, seed 1338 | 1.0 | 0.052 | 434 | 17, 3.62 | 5 |
| long, seed 1337 | 1.0 | 0.013 | 475 | 16, 3.66 | 196 |
| long, seed 1338 | 1.0 | 0.020 | 472 | 18, 3.71 | 182 |
| long, seed 1337 | 0.7 | | 479 | 15, 3.57 | 200 |
| long, seed 1338 | 0.7 | | 479 | 15, 3.59 | 199 |
| long, seed 1337 | 0.5 | | 480 | 15, 3.42 | 200 |
| long, seed 1338 | 0.5 | | 480 | 15, 3.46 | 199 |

Hand-read at 0.7, one message's samples: "That is so good to hear! You are getting really good at this. Can I
have the recipe?" / "Look at you! Now I am hungry. Will you make a pot of soup for me sometime?" / "That is
wonderful! Can I have the recipe?". The two invalid replies at 0.7 are "Zupe" for Dipe and "Did you call the
vet?" for a pet that ran away.

## What it means

**Greedy reads measure a model's single top choice, not its range.** Where the world draws a reply at random
from a pool, a well-trained model's top choice is one arbitrary phrase, and a greedy read calls that a
collapse. Finding 292's "the speech flattened" was this, and is corrected here. The same caution applies to
every greedy count of distinct replies on the record (findings 288's "distinct openings", 214-219's loops):
those counted what greedy picked, and a model's variety is in its odds.

**For the text world, decode at about 0.7.** It keeps the pool's variety, writes valid replies 479 of 480 times
and keeps the name copy whole; temperature 1 lets the tail in, and 0.5 starts to narrow the openers.

**What it does not say.** Whether 0.7 is right outside this world, where a reply's choices are not an even
pool; whether the shipped runtime's decoding hides or shows the same thing (not read here).
