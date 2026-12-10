# Read blind, a hundred passes is enough and three hundred adds nothing

**Full result:** Option A (owner 2026-12-02: "Run option a"): finding 332's ~274k model on the revised word-first generator (`scripts/gen_wordfirst.py` at 8b17117: scene-built reply tails, cleaner user lines, twins a third) at 30, 100 and 300 passes, read **blind** -- the three runs' replies to 50 clean held-back lines pooled and shuffled, labelled with no run beside them. Clean / awkward / wrong: 15/8/27 at 30, 26/5/19 at 100, 25/9/16 at 300. The pre-registered call is *100 is enough*: 300 is within one clean reply of 100, and its held-back loss on everything but the copied word climbs steeply (0.79 -> 1.12 nats a token) while the word column stays flat (0.70 -> 0.73). The revised data teaches the copy sooner -- at 30 passes he keeps the user's word in 86% of held-back replies against 73% on the first build, and the word column reads 0.71 against 0.93 -- but by 100 passes the replies are no better than finding 332's (not blind) 28/8/14: the commonest wrong reply is still the user's thing swapped for a neighbour of its kind, and the new tails add a second place to swap it ("let us sort out what can stay behind ... for the pasta").
**The runs** (`configs/nano250k_wordfirst_v2_p30.py` holds the pre-registration; `_p100`, `_p300` differ in `max_iters`). Data `configs/mix_wordfirst_v2.py`: the 184,728-token training file read twice, the val tail off the second copy. Same model, tokenizer kind and settings as finding 332; `tokenizers/wordfirst_pilot.json` was rebuilt at 8b17117 (1,217 ids). Run times 33, 40 and 96 s on the 3080. One seed.

## The gap in two columns (`scripts/probe_wordfirst_pilot.py gap --set v2`)

Mean loss a token, nats; clean = held-back exchanges whose user line shares under 80% of its words with every trained line (340 of 506).

| passes | reply: trained | clean | the word: trained | clean | the rest: trained | clean |
|---|---|---|---|---|---|---|
| 30 | 0.452 | 0.664 | 0.364 | 0.714 | 0.457 | 0.662 |
| 100 | 0.164 | 0.785 | 0.116 | 0.702 | 0.166 | 0.789 |
| 300 | 0.085 | 1.102 | 0.062 | 0.732 | 0.086 | 1.120 |

Finding 332, first build, for comparison: the word column 0.931 at 30 and 0.681 at 100; the rest 0.686 and 0.754.

## Decoded (`decode --set v2`, 1 sample at 0.7, all 506 held-back lines)

| passes | user's word kept | another book word put in its place | ran on past `<|end|>` | his later sentences carrying a word of the user's line |
|---|---|---|---|---|
| 30 | 434 (86%) | 66 | 0 | 41% |
| 100 | 451 (89%) | 49 | 1 | 38% |
| 300 | 460 (91%) | 39 | 7 | 40% |

The gold's later sentences carry a user word 48% of the time (the generator's guard 19); finding 332's data gave 7% to imitate. The mechanical physical-offer count flagged 2 replies at 300; both are the pattern misfiring ("I could walk you through a simple recipe", and one garbled line), so 0 real at every length.

## The blind hand read (`tally --set v2`)

50 clean held-back lines, seeded; per line the three replies shuffled (`evals/results/wordfirst_v2__blind.txt`), each labelled c / a / w with no run beside it (`__blind_labels.txt`), joined to the key only by `tally`. Clean = right thing, right kind of reply, advice that fits; awkward = right sense with a slip or an invented detail; wrong = wrong thing, wrong kind of reply, or garbled.

| passes | clean | awkward | wrong |
|---|---|---|---|
| 30 | 15 | 8 | 27 |
| 100 | 26 | 5 | 19 |
| 300 | 25 | 9 | 16 |

The 19 wrong at 100, by kind: the user's thing swapped in his first sentence (rice -> plates, the lake -> the beach, a keyboard -> a computer, a trip -> buying shoes) 7; a wrong thing in the scene-built tail (the pasta, the work trip, the work laptop, the work party) 4; garbled 5; the wrong kind of reply ("Please drive in the snow for me" answered as help he can give; money found answered with a cleaning remark) 3. One held-back user line is the generator's own slip ("I spilled hot iced coffee"), and all three runs failed it.

## Fill the blank (`blank --set v2`)

Held-back top-1 at 30 / 100 / 300: nouns 46% / 44% / 45% (chance 2%), adjectives 29% / 27% / 27% (6%), verbs 71% / 73% / 68% (4%). Flat with length; nouns ten points above finding 332's (36% at 30). A bound, as there: most misses put a sensible word first.

## Predictions, by row

Written in `configs/nano250k_wordfirst_v2_p30.py` before any run.

| row | predicted | got | |
|---|---|---|---|
| unreadable unless trained reply loss at 300 is below 30's | below | 0.085 against 0.452 | readable |
| word column falls 30 -> 100 | falls | 0.714 -> 0.702 | held only in letter: flat, because 30 already reads what 100 did on the first build |
| word column at 300 within 0.05 of 100 or lower | within | 0.732 (+0.030) | held |
| rest column rises 30 -> 100 -> 300 | rises | 0.662 -> 0.789 -> 1.120 | held |
| word kept at 100 | 90%+ | 89% | missed by 1 point |
| word kept at 300 at least 100's | at least | 91% | held |
| blind: 100 beats 30 | by 8+ clean | by 11 | held |
| blind: 300 against 100 | within 5 clean | 25 against 26 | held |
| his tails carry the user's words at 100 | 35%+ | 38% | held |
| physical offers | 0 | 0 real (2 pattern misfires at 300) | held |
| call | -- | 100 is enough | stage 3 trains at ~100 passes |

**The call: 100 is enough.** 300 passes buys three fewer wrong replies and four more awkward ones -- within the read's noise -- at three times the GPU, and its run-ons past `<|end|>` rise (1 -> 7). Finding 332's lesson holds blind: the one-number loss gap would have picked 30 passes, and 30 is clearly worst.

**What the revised data did and did not do.** It made the copy arrive sooner (word kept 86% at 30 against 73%; the word column at 30 already where the first build reached at 100), which is what scene-built tails should do: every tail that names the user's thing again is one more copy to practise. It did not, in this read, make the 100-pass replies better: 26/5/19 blind against finding 332's 28/8/14 read with the run known -- different items, and a blind read is the harsher one, so this is "no visible gain", not "worse". The wrong replies are the same kind as before: the copy of the user's *thing* is what fails, and the new tails ask for it twice.

**Where this sits.** The copy is the bottleneck at this size, as in finding 332 and the text worlds (finding 330: copying holds when it is the only route; the open question of one copy pointer). Two directions follow and neither is tested: a model a step larger at 100 passes (section 5's ladder), or tails that refer back with "it" more and name the thing less.

**What it does not say.** One seed, one size, my own blind labels (not the owner's); every item is from the generator, so nothing here is the stranger set.

## Reproduce

- `python scripts/gen_wordfirst.py build` (at 8b17117), `vocab`; `python scripts/prepare_mix.py --mix configs/mix_wordfirst_v2.py --tokenizer wordfirst_pilot`.
- `python scripts/gpu.py run --name wordfirst_v2 --detach python -u data/run_wordfirst_v2.py`.
- `python scripts/probe_wordfirst_pilot.py gap --set v2`, `blank --set v2`, `decode --set v2`; fill `evals/results/wordfirst_v2__blind_labels.txt` from `__blind.txt` without opening `__blind_key.json`; `tally --set v2`.

**Cost:** 2026-12-02, 10:30 to 10:42 by the shell clock (~12 min, estimate ~25): mix, configs and probe ~4 min, three runs 169 s on the 3080 (10:34-10:37), reads ~3 min CPU, blind read of 150 replies and write-up ~4 min.
