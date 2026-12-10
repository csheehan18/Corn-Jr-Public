# A wider window helps recall only when training keeps whole conversations

**Full result:** ROADMAP P1, the block pilot: six 20M runs on the 1.0 corpus rendered in the v5 format, at matched tokens -- 512, 1024 and 2048 as registered, and the same three with training windows snapped to a conversation's start and the conversation share raised from 3.5% to 10% (the amendment, registered before they trained). **Recall of a note through intervening turns is where the wider window pays, and only aligned**: the aligned 2048 run recalls 28-30 of 36 notes from 0 to 6 turns back and 21, 15 and 18 of 36 at 10, 15 and 20 turns back, against 4, 3 and 4 for the same block unaligned and 10 of 36 for aligned 1024 at its deepest (committed, `evals/results/nano20m_v5_pilot_*__memorygrid.json`). **Composing a follow-up ("what about Spain?") fails at every block and depth (0-12 of 36)**, and the cause is his label, not his reach: he writes `parts: ask` where the corpus writes `follow`, and with the corpus's label in place the same model composes the turn-2 follow-up 46 of 50 where his own label gets 5 (committed, `__p1.json`). The runtime never lost the earlier turn from his window on any of 3,456 memory cases but one. The rows a wider block must not cost hold by outcome; by the registered rule's letter `temporal.route` falls on every wider run, and every such miss but two is a call the corpus taught that resolves to the right date.

**Cost:** 2026-11-17, 09:49-14:15 wall. Card: training 64 min (registered three, 1,145 / 1,248 / 1,428 s) + 64 min (aligned three, 1,138 / 1,236 / 1,434 s) + 35 s lost to a crash at the first eval of all three aligned runs (fixed, guarded); scoring 86 min (staged rows ~6.5 min an arm, memorygrid 3-14 min an arm, `run_all` on one); a no-seed cause probe 20 min; the tools suite re-run 4 min. CPU: two corpus builds and four tokenisations, ~10 min.

## The question and the record of it

PLAN-1-0 §4: the block cannot be separated from the corpus inside the one 5B run, so it is separated before it, at nano, on the rows the block can touch (the turn-2 follow-ups, the memory probe at depths 1-6, and 10/15/20 on the 2048 run) and the rows it must not (`tool.copy`, `temporal.route`). Pre-registration: `configs/mix_v5_pilot.py`'s docstring (343cd6c); amendment before any aligned run trained (529b45b), after the owner was shown that the registered runs barely train depth.

**Why the amendment.** Read off the slices' own tokens before anything was scored (probe only -- not on disk): the 1024-built conversation slice the 512 and 1024 runs read holds 608 follow-ups reaching 3-5 turns back and none past 6; the 2048 slice's 5,258 conversations hold 660 reaching 6-9 back and 370 reaching 10+, and because a training window starts at a random offset, a follow-up lands uniformly inside it and its antecedent is in view 65% and 44% of the time. `align_parse_blocks` was built for an earlier experiment and anchored on the `tools:` line, which the 1.0 real-tool documents do not carry; on this stream it would have snapped a conversation to the nearest coined-tool document before it. `Config.align_anchor="v5"` anchors on the `name:` line followed by the atomic `<|day|>` token, and snaps only a document the block holds whole (99.4% at 512, all at 1024 and 2048); 40-43% of draws snap (probe only -- not on disk). `scripts/check_layers.py` section 7 holds it.

## The memory probe

`harness/memorygrid.py` through a v5 server on each checkpoint (`scripts/score_p1.py`), 36 cases a cell, summed over the three filler kinds; `scripts/read_p1.py` prints all of it.

    note recalled whole (grid R)
     depth    512   1024   2048  | 512_al 1024_al 2048_al
       0       30     24     15  |   27     30      30
       3       10      9      9  |   22     20      29
       6        6      6      9  |   21     10      28
      10                     4  |                  21
      15                     3  |                  15
      20                     4  |                  18

    follow-up composed (grid L)                   explicit question (control)
       0       12     12      0  |    6     12       3     33-36 of 36 on every run, every depth
       3        7      2      1  |    6      4       3
       6        5      1      1  |    8      5       4
      10                     2  |                   5
      15                     3  |                   8
      20                     0  |                   6

    antecedent gone from the window: 1 case of 3,456

**Unaligned, a wider block is worse**: recall at depth 0 falls 30 -> 24 -> 15 with the block, and nothing at 2048 reads above 512. **Aligned, it inverts**: 2048 holds 28-30 to depth 6 where 512 holds 21-22 and 1024 falls to 10. Hand read (`--explain`, depth 15, aligned 2048): "note down buy oat milk", fifteen chat turns, "what did I write down?" -> "It says buy oat milk.", his own words, the note whole in the window. The misses there are mostly "what did I write down **first**?", which he labels `ask` and routes to `resolve_date`.

**Why the follow-up fails.** Hand read on all six runs: "the capital of france", then "what about spain?" is labelled `parts: ask` on every run -- the corpus labels such a turn `follow` -- and under `ask` the 2048 runs call `resolve_date` ("Nothing written down for Tuesday") and the 512 run re-issues France's query. The probe's carrier "what about {e}?" is held out of the corpus by construction (it is a ruler), so he has never seen it labelled. The staged rows say the same with the label fixed:

    turn2.chain_ellipsis   bound (his label) | gold (the corpus's label), of 50
                           512 16|48   1024 28|47   2048 1|42   512_al 20|49   1024_al 6|48   2048_al 5|46

**Cause probe -- the seed turn, killed.** The server opens every session on "what day is it" -> `resolve_date`, a v4 runtime habit; the v5 corpus opens on the day line. With `--seed-turn ''` (`__memorygrid_noseed.json`) both 2048 runs read within a few cases of their seeded read at every depth (aligned 2048 recall 30/30/28/25/17/20 at 0/3/6/10/15/20) and "what about spain?" still goes to `resolve_date`. Not the cause.

## The rows a wider block must not cost

    gold-staged, pass of n    512   1024   2048  | 512_al 1024_al 2048_al
    tool.copy (120)           100    120    119  |  107    120     104
    temporal.route (400)      399    398    390  |  400    398     396

**By the registered rule's letter** (a fall: below the group's 512 by more than the 95% binomial half-width at its rate) `temporal.route` falls on registered 2048 (9 below, half-width 1.96) and on aligned 1024 and 2048 (2 and 4 below a 400/400 base, half-width 0) -- so the letter reads "512 stays". **By outcome it does not fall**: hand read of every miss, each resolved against its own anchor -- aligned 1024 2 of 2 and aligned 2048 4 of 4 resolve to the gold date, registered 2048 8 of 10. They are "day after tomorrow" for "the day after tomorrow", and "this morning" or "tonight" for "what day is it?", which is the corpus's own canonical answer to that question (`corn/door.py`: the temporal slice writes it; no span of the request). Two real misses in 400, on registered 2048 only: "what's the day after tomorrow going to be?" -> `this morning`. The rule was written without a ceiling case; it is reported at its letter and the outcome reading beside it, and D2 is the owner's.

`tool.copy` does not fall anywhere and rises with the block unaligned (100 -> 120).

## The pre-registered verdict, as written

    2048 costs no must-not-touch row        letter: no (temporal.route); outcome: holds aligned
    10-20 turns rides if 2048_al reads      recall: 21 / 15 / 18 against 1024_al's 10 -- above
      depth 10+ above 1024_al at depth 6    compose: 5 / 8 / 6 against 1024_al's 5 -- not clearly
    kill: depth 10+ same as depth 6         not met on recall (15-21 against 28, and far above zero);
                                            on compose both sit near the floor for a label reason
    unreadable                              no: copy rows 100-120 of 120 on the 512 runs

The prediction held on direction for alignment and missed on the registered runs: 1024 did not beat 512 at depths 3-6 unaligned (it read lower).

## Staged rows, the rest (bound | gold, of n)

    row                     512      1024     2048   | 512_al   1024_al  2048_al
    compound.pipe (48)     47|48    34|48    25|48   | 19|48    17|48    17|48
    compound.items (48)     2|27     3|26     2|28   | 14|33    10|30     0|28
    turn2.reask (96)       27|36    49|51    24|25   | 12|47    33|50    28|31
    turn2.reask_yn (40)    11|11    20|20    11|11   |  9|11     4|4     21|21
    turn2.react (120)     116|120  116|120  120|120  | 111|120  119|120  120|120
    turn2.chain_pronoun     0 everywhere, both protocols
    turn2.chain_result     48-50 everywhere

The gold column is flat across blocks; what moves is his own parse (bound), which is one seed's label choices and not a block effect anyone should read yet.

## H3 on a v5 checkpoint

`tests/run_all.py --turn-format v5 --reader generate` on aligned 2048 (`__boot.json`): 70 of 76 first. Two of the six were the runtime: under v5 he answers "call Ophelia Vance" with `decline`, as the 1.0 corpus trained him, and the runtime's decline returned its generic sentence where the corpus's carries the owner-only refusal naming the person. Fixed (269ecc0, `corn.tools.third_party_request`, exact on all 19,575 owner-only refusals in the 1.0 slices and firing on none of 186,757 owner calls, texts and other declines); the tools suite re-run reads 10 of 11. **72 of 76**; the four left are him at 20M: "order me a taxi" -> `place_call()`, two pack questions routed to `resolve_date`, one pack lookup ambiguous. H3 is not green and does not close on a nano checkpoint.

## What this is, and is not

One seed a run. The aligned runs move two things together, alignment and the conversation share, by design; they cannot say which did it. Every number is one checkpoint through `probe_a2.py`'s staging and a v5 server, both hand-built instruments (rule 28: bounds). Not a 260M read: nano has flipped sign at 260M before (finding 51), which is D11's case for the ~1B-token pilot.

**For D2 and D1:** the room is used when training windows start at the conversation -- so if 2048 rides, `align_anchor="v5"` rides with it, and the 5B conversation slice is thin (~19M tokens against a 3.5% share's ~175M). **For the corpus:** the follow-up failure is a label he has not seen on that carrier; "what about X?" turns labelled `follow` in more surface forms is the C1 lever, not more depth.
