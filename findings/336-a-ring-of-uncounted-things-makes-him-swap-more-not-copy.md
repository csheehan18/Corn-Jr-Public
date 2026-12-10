# A ring of uncounted things makes him swap more, not copy

**Full result:** The ring's run (owner 2026-12-02: "Yes", to running the ring before the chat plan). Findings 333-335 left the swap -- the user's thing replaced by a book neighbour of its kind -- whatever the size, length or reply content, with every kind five things or fewer; the text world copied the right thing 155 of 157 times with hundreds a kind (330). The ring (`scripts/wordfirst_ring.py`, commit 9e1d683) puts 235 uncounted things, 14-70 a kind, into 744 of the 5,100 trained exchanges, always named back. Trained at ~274k for 100 passes, two seeds an arm, against the same generator with `--ring-scale 0`: on 317 shared thing lines the ring arm swapped **97 and 85** times against **57 and 56**, and kept the user's word 56% and 53% against 63% and 65%. Its own ring things were named back 21 of 58 at tier A, 2 of 36 at tier C, 0 of 46 never-seen, 16 of 86 carry. Blind, 50 shared lines: **ring 12/13/25, no-ring 21/10/19** clean/awkward/wrong. Both arms learned their own training lines alike (reply loss 0.26 and 0.25 against 0.25 and 0.23); held back, the ring arm is worse (1.15, 1.13 against 1.02, 1.05). Pre-registered call: none of the three fits -- the effect is past both arms' seed spread, the wrong way. **At this size and this width, the ring is a cost: the counted lines lose their share and the rare things are not learned well enough to be copied.**
**The run** (`configs/nano250k_wordfirst_ring_p100.py` holds the pre-registration). One generator at one commit, built twice: `data/wordfirst/ring/` (5,100 trained, 744 of them ring exchanges; 496 held back, 77 ring; 165,123 tokens a pass; tokenizer `wordfirst_ring`, 1,628 ids) and `data/wordfirst/noring/` (`--ring-scale 0`; 5,100 trained, 506 held back; 164,628 tokens a pass; `wordfirst_noring`, 1,379 ids). 4 x 64, block 128, batch 32, lr 3e-3, 100 passes (4,031 and 4,019 iters), seeds 1337 and 2, compile on: the settings of `nano250k_wordfirst_v3_p100`. Final val 0.532 / 0.607 (ring), 0.580 / 0.474 (no-ring) -- each on its own val slice of ~1,600 tokens, so not a comparison between arms. 183 s on the 3080 for all four.

**A confound the design carried, named here.** The ring does not add exchanges; it fills the thing slot of 744 counted-verb and describing-word scenes that the no-ring build fills with counted nouns. So the ring arm trains the counted nouns about 15% fewer times and spends 249 more ids. "The ring" in this finding means *that trade*, not width alone.

## Is the run broken? (`ringcheck`, a scratch read, probe only -- not on disk)

The ring arm's replies read garbled where the no-ring arm's are clean, so the runs were checked before the counts were trusted. Reply-token loss (nats) on 300 of each arm's own trained exchanges, on 200 of those that hold no ring thing, and on the 308 shared held-back lines both tokenizers encode in full:

| run | own trained | own trained, no ring thing | shared held back |
|---|---|---|---|
| ring, seed 1337 | 0.259 | 0.283 | 1.154 |
| ring, seed 2 | 0.252 | 0.264 | 1.126 |
| no-ring, seed 1337 | 0.245 | 0.245 | 1.017 |
| no-ring, seed 2 | 0.232 | 0.238 | 1.050 |

Both arms fit their own data, and greedy-ish decodes of trained lines are fluent ("Learning to change a tire sounds great. You should be patient with yourself at the start."). Nothing is broken. The ring arm fits its non-ring lines a little worse (0.27 against 0.24) and generalises worse (1.14 against 1.03, a gap four times either arm's seed spread).

## The counts (`scripts/probe_wordfirst_ring.py decode`)

Shared lines: 736 held-back lines of either build that neither arm trained on and both tokenizers encode (391 from no-ring's build, 345 from the ring's), all four runs at 0.7, seed 5101. `kept_swapped` is finding 335's pinned count -- a bound, with its garble and time-word holes alike in both arms.

| run | all 736: kept | swap | neither | 317 thing lines: kept | swap | neither |
|---|---|---|---|---|---|---|
| ring, 1337 | 351 (48%) | 236 | 149 | 178 (56%) | **97** | 42 |
| ring, 2 | 326 (44%) | 246 | 164 | 169 (53%) | **85** | 63 |
| no-ring, 1337 | 393 (53%) | 174 | 169 | 200 (63%) | **57** | 60 |
| no-ring, 2 | 397 (54%) | 167 | 172 | 206 (65%) | **56** | 55 |

The ring's own copy (ring runs; a reply names the user's thing, another thing -- a ring head or a counted noun the user did not say -- or neither, which includes sensible replies that say "it"):

| set | seed 1337: right / other / neither | seed 2 |
|---|---|---|
| tier A (weight 4) | 12 / 10 / 7 | 9 / 15 / 5 |
| tier B (weight 2) | 12 / 10 / 8 | 13 / 8 / 9 |
| tier C (weight 1) | 1 / 10 / 7 | 3 / 10 / 5 |
| carry (trained with one verb) | 9 / 24 / 10 | 7 / 25 / 11 |
| never-seen | 0 / 16 / 7 | 0 / 17 / 6 |
| unused (in the tokenizer, never drawn) | 1 / 64 / 22 | 1 / 67 / 19 |

## Read by hand

**The ring lines**, ten in a row (seed 1337): two right and good ("Sadly, buying your tights is not something I can do from a chat. With the tights, I could help you compare a few options."), four sensible with "it" or no thing ("The ice cave is busy." -> "Right, maybe go at a quieter time, if you can."), and the rest the failure: "Could you buy my wristband?" -> "...buying your notebook is beyond me", "Why is my pavlova really cold?" -> "Oh nice, your cold?". On the test sets the "other" is recall of a well-practised neighbour, exactly 289's shape: "We won the playoff." -> "Wow, all the work you put into the baking contest paid off." The never-seen and unused things are never copied; a carry thing is said back about one time in five ("Our team won the sack race at the last minute." -> "Wow, you must be so proud of the race.").

**The blind read** (`evals/results/wordfirst_ring__blind.txt`, labelled with no run beside the replies, joined only by `tally`): ring 12/13/25, no-ring 21/10/19. Of the 25 the ring got wrong, most are garbled runs ("Take a The walk the final exam.", "Right, a wet iced coffee anything important.") and the rest swaps; no-ring's wrongs are mostly swaps ("Cooking breakfast needs hands" for pizza, "Buying a work computer" for a family computer) with fewer garbles. Stray specials or doubled words in the shared replies: ring 9 and 15, no-ring 6 and 9.

## Predictions, by row

Written in `configs/nano250k_wordfirst_ring_p100.py` before the run.

| row | predicted | got | |
|---|---|---|---|
| thing swaps, mean of two seeds | ring under 2/3 of no-ring (odds 40%) | 91 vs 56.5 (161%) | missed: reversed, past the spread |
| user's word kept, shared | ring no lower than no-ring - 2 pts | 46% vs 54% (thing lines 55% vs 64%) | missed |
| ring lines, tier A right | 85%+, lower at C (odds 60%) | 21/58 (36%); C 4/36 | missed; the order held |
| never-seen right | under 30%, read on sense | 0/46; on sense, a neighbour | as predicted |
| carry right | 60%+ | 16/86 (19%) | missed |
| blind clean | ring no fewer than no-ring - 2 | 12 vs 21 | missed |
| call | trains the copy / not width / partly | none: the ring costs | outside the registered calls |

**The call.** None of the registered three. *The ring trains the copy* needed fewer swaps; *not width, at this size* needed a difference inside the spread; *partly* sat between them. The swaps rose by 61%, with seed spreads of 12 (ring) and 1 (no-ring) against a gap of 34. The honest statement is the one in the title.

**Why, as far as this run says.** Two pieces, which this design cannot separate:
1. *The trade.* The ring took 15% of the counted nouns' exchanges, and the held-back lines are almost all counted-noun lines; the no-ring arm saw each counted noun more. The ring arm also fits its own non-ring lines worse (0.27 against 0.24), so at 274k parameters the ring's 249 ids and their scenes cost capacity the rest needed.
2. *The ring was not learned as a copy.* Even tier A, at weight 4, is right 36%: a ring thing at a median of 4 uses a build sits in 289's failing regime, not 330's working one (hundreds a kind, many uses each, at 1M). The ladder's order held (A and B over C, C over never-seen), so practice moves it; width alone at this practice does not. What the model learned instead is the kind's most-practised neighbour -- "baking contest" for every contest.

**What it does not say.** It does not say width cannot train the copy: 330's world had a model four times larger, hundreds a kind, and no counted list to compete with. It does not separate the trade from the width (one variable was the ring, and the ring is both). One corpus draw an arm, so the draw spread is not sampled; my own blind labels; the counts are bounds with 335's holes.

**What the generator keeps.** The ring stays in the generator and is on by default as built; whether to turn it off by default is the owner's call, since as built it costs at this size. `--ring-scale 0` is the arm that read better. The next lever is not mine to pick; the candidates, each one variable:
- *Ring added, not traded*: the same ring on top of the no-ring build's 5,100 (more tokens a pass, the counted lines untouched) -- separates piece 1 from piece 2.
- *Fewer, practised*: one or two families at 14-20 things each, each thing at 330's practice -- does the copy form at this size when practice is there?
- *The chat plan's second turn* (PLAN-WORD-FIRST 11.2), which makes the copy the only route by construction rather than by width.

## Reproduce

- `python scripts/gen_wordfirst.py build` and `build --ring-scale 0 --out data/wordfirst/noring` (at 9e1d683 plus the `vocab()` edit that adds `ring_test.txt` to the tokenizer), snapshot the first to `data/wordfirst/ring/`; `vocab --tok wordfirst_ring` and `wordfirst_noring`; `python scripts/prepare_mix.py --mix configs/mix_wordfirst_ring.py --tokenizer wordfirst_ring`, and the same for no-ring.
- `python scripts/gpu.py run --name wordfirst_ring python -u data/run_wordfirst_ring.py` (the four configs in turn).
- `python scripts/probe_wordfirst_ring.py decode --per-line` (the flag is this finding's own sample; the batched default since finding 340 draws another); fill `evals/results/wordfirst_ring__blind_labels.txt` blind; `tally`.

**Cost:** 2026-12-02, the run and read 14:33 to ~14:55 by the shell clock (~22 min, estimate ~30): builds and configs ~2 min, four runs 183 s on the 3080 (14:33:44-14:36:47), decode 4 min 21 s CPU, the broken-run check ~3 min, blind read of 100 replies and write-up ~10 min. The ring itself and the pre-registration were the commit before.
