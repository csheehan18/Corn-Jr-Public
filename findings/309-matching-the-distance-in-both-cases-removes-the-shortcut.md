# Matching the distance in both cases removes the shortcut

**Full result:** In finding 308, version 15's greetings were sensible 256 of 256 times, but the model took distance as the cue: a pending follow-up was never more than two turns back in training, so setups four turns back got "How is everything going?" 46-48 of 48 times. Version 16 (`scripts/gen_textworld16.py`, owner 2026-11-30: "Let's really nail 1", carried on after finding 308) makes one change. Turns before your greeting are drawn from 1, 2 or 3 uniformly in both cases: a pending setup plus 0-2 finished turns (82,041 / 81,426 / 81,871), or 1-3 finished turns with nothing pending (17,453 / 17,489 / 17,563). An open greeting at the very start keeps 0. Four or more turns stays out of training in both cases, and the build refuses it (pre-registration in `configs/nano1m_textworld16.py`). Two seeds of ~62 s. **Hand read blind, all 320 greeting replies make sense at both seeds.** That includes version 15's 32 prompts and the held distance in both directions: with something pending 4 turns back he asks about it (the review, the pool, the turtle, the journal), and with only finished turns 4 back he greets openly. **Version 4's far questions are back to 8 and 8 of 8 by hand** (version 15: 1 and 0; version 9: 7-8), and open greetings in place of the follow-up fall to 0 of 48 at both seeds (version 15: 46-48). Known kinds hold at 14 of 14. Replies stay fresh: over 20 samples a prompt, 19.2 distinct for open greetings at the start, 16.0-18.6 elsewhere, with no reply more than 3 times. Every pre-registered prediction held. The held kind (shows) takes a general greeting instead of a question 15-24 of 48 (version 15: 24-35), and its questions read 3 of 8 at both seeds.

**Cost:** 2026-11-30 to 12-01, ~00:40 to ~01:10 by the commit clock: one generator change and build (~5 min), two runs of ~62 s on the 3080, decodes and screens on CPU (~5 min), a blind hand read of 320 greeting replies and 60 question points (~15 min).

**The question:** with the distance spread over both cases, does he follow up on what is pending however far back, and still greet openly when nothing is?

## The read

`python scripts/probe_textworld15.py decode|tally --world 16` (blind across both seeds, 4 samples each, after
`"\n\n"`); `python scripts/probe_textworld4.py decode|tally --world 16`. Replies, blind files, keys and labels:
`evals/results/textworld16g__*`, `textworld16__*`; freshness and distance screens: `textworld16_why__fresh.txt`.

| hand read (sense) | v15 seeds | **v16 seed 1337** | **v16 seed 1338** |
|---|---|---|---|
| greeting prompts of version 15 (open, pending, held greetings) | 128/128, 128/128 | 128/128 | 128/128 |
| pending, 4 turns back (held distance) | -- | 16/16 | 16/16 |
| open, 4 turns back (held distance) | -- | 16/16 | 16/16 |
| version 4: far questions (4 turns back) | 1/8, 0/8 | **8/8** | **8/8** |
| version 4: known-kind questions | 14/14, 14/14 | 14/14 | 14/14 |
| version 4: held-kind questions | 1/8, 5/8 | 3/8 | 3/8 |

Four turns back, seed blind, after the turtle had been sick all week and three finished turns: "Hey, welcome home! Is
your turtle feeling better?", "Glad you are home! I missed you. How is your turtle doing?". After four finished turns
and "Okay, I am home now.": "Yay, you made it home! How is everything going?", "Yay, you made it home! Long day?".

## What it means

**Spread every non-cue feature over both cases and the shortcut goes.** One change -- the same distances in both cases
-- turned 46-48 wrong greetings of 48 into 0, and he now reads what matters: whether something set up has not been
asked about yet. He reads it at a distance he never trained, in both directions. The data rule from finding 308 holds
as stated: **every feature that is not the cue needs the same range in both cases.** Greeting words, warm lines,
greeting-or-not and distance are now all spread this way.

**Greetings are done, by the owner's bar:** fresh, sensible, matched to your greeting and time of day, and following up
only on what is pending, with and without held greetings and distances.

**What is left, as notes not rows:** "Hi hi!" and "Hey hey!" still open many plain replies. Pending follow-ups vary in
the greeting more than in the question, because each kind has two or three question shapes. For a kind he has never
asked about, he falls back on a general greeting about a third of the time, which is sensible but not a follow-up.

**What it does not say.** One corpus draw, two seeds, one reader. Freshness was counted on one seed. The fixed
59.7M-token budget is ~1.07 passes here (version 15: ~1.19), because the conversations are longer.
