# Advice made for each thing does not make him copy the thing

**Full result:** The word-first data re-evaluation (owner 2026-12-02: "I think it all stems from our data which needs to be reevaluated", then "Yes and let's make this generator our best tool in our kit so hone in it specifically to prevent this"). Findings 333-334 left the swap -- the user's thing replaced by a book neighbour of its kind -- at ~45 of 506 held-back replies whatever the size, and the generator picked every reply by kind, so nothing but the echo word told a keyboard from a laptop. The item layer (`scripts/wordfirst_items.py`, commit 744838b) gives each thing its own advice, remarks, alternatives and questions per situation and pairs things of one kind as twins. Trained at ~274k for 100 passes on that data, against v2 on the 390 held-back lines v2 never trained on: swaps 36 against 38, the user's word kept 89% both; on the item build's own 505 held-back lines, 44 swaps, kept 90%. The held-back loss on the word he says back is 0.705 against v2's 0.702 -- unchanged to the third place. Blind hand read of the same 50 lines, both runs pooled and shuffled: **v3 21/4/25, v2 26/4/20** clean/awkward/wrong -- worse, by more garbled runs. Pre-registered call: *not the item layer*. Saying different things about each thing does not train the copy of the thing; whatever sets the copy, the replies' content is not it.
**The run** (`configs/nano250k_wordfirst_v3_p100.py` holds the pre-registration). Data `configs/mix_wordfirst_v3.py`, the item-layer build snapshotted to `data/wordfirst/v3/` (5,100 trained, 505 held back, 186,090 tokens a pass; tokenizer `wordfirst_v3`, 1,329 ids); 4 x 64, 100 passes (4,543 iters), lr 3e-3, seed 1337, compile on, the settings of `nano250k_wordfirst_v2_p100`. Final val 0.458 (v2: 0.473). 55 s on the 3080.

**What the build held** (generator guards, all passing): 1,116 of 1,646 replies that could use their item's own lines do (68%); 1,240 of 5,100 draw on the item layer; things of one kind share 18% of their later sentences word for word; 67 item twins, 33% of trained exchanges in a twin pair; 49% of later sentences carry a word of the user's line. Hand reads of 140 built exchanges (seeds 61, 77, 91) fixed six slip classes; the last had no wrong reply. So the data said what it was built to say.

## A fair comparison (`scripts/probe_wordfirst_pilot.py --set v3`)

The new build's held-back lines are not v2's. v2's build was regenerated at 8b17117 (`data/wordfirst/v2/`; 506 held back, the decode reproduces finding 333's 451 kept exactly), and the shared lines are the 390 of the new 505 whose user line v2 never trained on and whose words v2's tokenizer holds. Both runs decode those 390 at 0.7, seed 5101; the blind 50 are drawn from the clean ones among them.

The swap count is now pinned in the probe (`kept_swapped`): the reply lacks every form of the user's counted word and says a form of another book word the user never said. On finding 334's 250k replies it gives 451 kept and **50** swaps, against the 49 counted inline then.

| | lines | user's word kept | another book word in its place | neither |
|---|---|---|---|---|
| v2 p100, shared | 390 | 346 (89%) | 38 | 6 |
| v3 p100, shared | 390 | 349 (89%) | 36 | 5 |
| v3 p100, all its held back | 505 | 454 (90%) | 44 | 7 |

His later sentences carrying a word of the user's line: v2 43%, v3 40% (the gold: 49%).

## The gap in two columns (`gap --set v3`, v3 on its own data)

| | reply: trained | clean | the word: trained | clean | the rest: trained | clean |
|---|---|---|---|---|---|---|
| v2 p100 (finding 333/334) | 0.164 | 0.785 | 0.116 | 0.702 | 0.166 | 0.789 |
| v3 p100 | 0.174 | 0.815 | 0.119 | **0.705** | 0.177 | 0.821 |

Clean = 351 held-back exchanges sharing under 80% of their user line's words with any trained line. The word column did not move; the rest rose a little, as more varied replies should. Fill the blank, held back, top-1: nouns 42% (v2 44%), adjectives 23% (27%), verbs 72% (73%) -- the kind without the item, as before.

## Read by hand

**The 44 counted swaps, read one by one** (v3, its own held back). About half are the real thing: dinner -> breakfast (twice), cake -> pizza, computer -> car, party -> meeting, shoe -> wallet, job -> office, orange juice -> iced coffee, busy -> sick, old -> new. About a third are garbled runs that happen to contain a book word ("The clean back back back back...", "Training your drink, love any can work out what you need"). The rest are the instrument: a time word dropped ("I helped my sister yesterday morning" -> "...yesterday sounds lovely") with an advice word such as "night" or "sleep" elsewhere in the reply. So the count is a bound on swaps, not a count of them, in both runs alike.

**The blind read** (`evals/results/wordfirst_v3__blind.txt`, labelled with no run beside the replies, joined only by `tally --set v3`): v2 26/4/20, the same as its 26/5/19 on finding 333's lines; v3 21/4/25. v3's extra wrong replies are garbled runs more than swaps ("How about you cleaning your first house.", "Time so lots of a place.", "Eating an hour ago sounds nice."). Where v3 is right it is often item-right -- "For the winter jacket, look through your pockets and bags one more time", "Check that every cable on the work computer is plugged in" -- so the item lines were learned where the copy held. Caveat written in the pre-registration and true: the item layer's style is recognisable, so this read was less blind than findings 333-334's.

## Predictions, by row

Written in `configs/nano250k_wordfirst_v3_p100.py` before the run.

| row | predicted | got | |
|---|---|---|---|
| swaps, own held back | under 30 of ~505 (v2: 49) | 44 | missed |
| user's word kept | 93%+ (v2: 89%) | 90% | missed |
| word column, clean | under 0.65 (v2: 0.702) | 0.705 | missed: unchanged |
| swaps on shared lines | v3 under two thirds of v2's | 36 vs 38 | missed |
| blind: v3 clean 4+ above v2 | 4+ above | 5 below | missed: reversed |
| call | -- | *not the item layer*: 44 swaps, no blind gain | as registered |

**The call: not the item layer.** Every row missed, and the one that matters most -- the loss on the user's word in replies to unseen messages -- did not move at all: 0.702, 0.705. What the reply goes on to say about a thing has no purchase on whether he says the thing back. The item layer made the data say the right things and he learned them where he had the item; it did not make him get the item.

**What this rules in and out.** Out: size (finding 334), length past 100 passes (333), and now kind-only reply content. Each word is still met in 50 exchanges of a closed list of ~1,200 words, so "a likely word for this scene" is always on offer from memory, and a neighbour of the right kind scores almost as well as the copy. The text worlds' copy held when copying was the only route (finding 330; names drawn from a space too wide to recall). That points at the *copy route's competition*, not the reply: a slot whose filler cannot be recalled -- words he never trained on, or so many fillers per slot that recall cannot win -- would show whether he can copy here at all. Unrun; the blank-copy channel the owner deferred is the nearest planned piece. The decode check finding 334 registered (greedy against 0.7) was not run before this; it is still open and costs a CPU minute.

**What the generator keeps.** The item layer stays in: the replies are better data by the hand reads (no wrong reply in the last read of the build), and nothing here says it hurt the copy -- the word column is level. The blind loss is garbled runs, which at 274k more varied replies are expected to cost; the data is no worse, the model has more to fit.

**What it does not say.** One seed, my own blind labels, generator-made lines only; the swap count is a bound with a garble and a time-word hole, the same hole in both runs.

## Reproduce

- `python scripts/gen_wordfirst.py build` (at 744838b), copy `data/wordfirst/pilot/` to `data/wordfirst/v3/`, `vocab --tok wordfirst_v3`; `python scripts/prepare_mix.py --mix configs/mix_wordfirst_v3.py --tokenizer wordfirst_v3`.
- v2's build: `git worktree add <dir> 8b17117`, `python scripts/gen_wordfirst.py build` there, copy its `data/wordfirst/pilot/` to `data/wordfirst/v2/` here.
- `python scripts/gpu.py run --name wordfirst_v3 --detach python -u data/run_wordfirst_v3.py`.
- `python scripts/probe_wordfirst_pilot.py decode --set v3`, `gap --set v3`, `blank --set v3`; fill `evals/results/wordfirst_v3__blind_labels.txt` blind; `tally --set v3`.

**Cost:** 2026-12-02, 11:11 to 11:45 by the shell clock (~34 min, estimate ~25 for the train-and-read part): generator hand reads and slip fixes ~25 min (from the item build to 11:37), configs and v2 regeneration ~2 min, run 55 s on the 3080 (11:39-11:40), probe wiring and reads ~3 min CPU, blind read of 100 replies and write-up ~5 min.
