# Shown negation turning news good, the counting network memorises the examples

**Full result:** Every reader of good and bad news so far added its words, so "i didn't get the flu" read as bad as "i got the flu". Two pre-registered probes on 2026-11-25 asked whether a network trained by counting alone can learn the turn. It is a classification Boltzmann machine (Larochelle and Bengio's design, not new here) with 32 hidden units, trained by the two-phase rule: side shown minus side free, every update local to the two units a connection joins. Backprop on the same-size network is the comparison. The test is 12 four-message sets on which any adding reader is held to 3 of 4 by arithmetic: (bad A, A turned good, good C, C turned bad by the same words), checked as word multisets. **The rule can learn a turn it is shown** -- 4 of 4 on one set from scratch, on 3 of 3 starts, where the same rule with no hidden units gets 2. **Trained on the 31,265 labelled news messages, neither network gets any set fully right (0 of 12, counting and backprop alike), and both read every "turned good" message as bad.** The data never makes the turn the deciding cue: its 126 negation-then-good messages are long ones whose side other words carry. **Taught 40 written sets on other event words, the counting network learns every taught set (40 of 40, 3 of 3 starts) and carries to no new word (0 of 12 on every start).** Its turn units key on the taught words. On the taught sets they turn the score by +1.12 log-odds; on the test sets, +0.24. They also broke untaught messages the same way ("my phone is not working" now read good). In one hidden layer over raw words, a turn can only gate on word identities, so a turn that carries to new words needs a learned feature underneath it, such as how bad the rest of the message is. Ordinary reading held throughout (164-169 of the reply bench's 200 against the 159 line). Probe reads; the sets are this session's sentences; no number here is a guard.

**Cost:** 2026-11-25, 12:41 to 13:24 by the clock; all on the CPU, no card. The first probe ran in 40 s. The taught run took 174 s and was void (the teaching never installed); the fixes took about 10 min, read on the teaching sets only; the rerun took 706 s. Each run was pre-registered (863441e, 7c460ff, and 2adc615 for the rerun) before a test set was read.

**The question** (owner, 2026-11-25, after asking what the counted work is a stepping stone toward: "Yes" to a test
of whether a counting network grows its own feature, "Do it", then "Yes" to teaching it): every feature in the day's
readers was designed by hand. Can a network that learns by counting, with no backprop, grow a feature of its own --
here, "this word turns the news around" -- and does it carry to words it was never shown turned?

## The instruments

    the network   scripts/probe_flipnet.py: 32 on/off hidden units; the side reaches each unit through its own pair of
                  weights; p(side | words) in closed form; minibatches of 256, class-balanced, decay 1e-5. Learning:
                  the counting rule of the round 2 reader (observed minus expected, finding 275) through hidden units,
                  in two phases
    the backprop  the same-size network (one hidden layer, torch) trained by backprop on the same rows -- the
    comparison    comparison the owner allows only on demand
    the sets      12 sets of four written for the test, never decoded before. Each pair of changes inserts or swaps
                  the same words F (didn't, not, don't, never, no longer, no, stopped, won't), and a guard checks B - A
                  == D - C as word multisets, so an adding reader cannot exceed 3 of 4 on any set. "Fully right" is
                  4 of 4
    step 0        one set alone (flu / job), 4 hidden units, up to 3,000 passes, 3 starts: a rule that cannot fit four
                  messages is broken before the data matters
    teaching      scripts/probe_teachflip.py: 40 more sets, 5 per turning word, on event words the 12 test sets never
                  use (checked), none a reply-bench sentence; a plain control of the same short messages without any
                  change; every word in 1+ training message an input (probe_flipnet's 5+ cut had hidden "headaches",
                  "lump", "phone", "tonight")
    turn score    per hidden unit, its push change at D minus its push change at B, in log-odds: what a unit that
                  had learned the turn would show on both

    lines (flipnet)     K0 step 0 not fitted on any start; K1 under 4 of 12 sets (median start); K2 under 159 of 200
                        on the reply bench (finding 277)
    lines (rerun)       M under 32 of 40 teaching sets fitted -> void; T1 under 4 of 12 test sets; T2 bench under 159;
                        the plain control at 2+ test sets -> void; the backprop number read only if it fits 32+

## The reads

    step 0      counting network 4 of 4 on 3 of 3 starts (first all-right at pass 300, 585, 651); no hidden units 2 of 4

    the news alone          held-out   sets fully right       bench
    adding reader           0.949      0 of 12 (27 / 48)      169
    counting x3             0.943-46   0, 0, 0 (27-29 / 48)   164, 161, 168
    backprop x3             0.948-54   0, 0, 0 (27-29 / 48)   166, 167, 167

    taught (rerun)          teaching sets fitted   test sets fully right   bench
    none, counting          0 of 40                0                       168
    teach, counting x3      40, 40, 40             0, 0, 0                 167, 166, 169
    teach, backprop x3      27, 35, 25             0, 1, 0                 171, 168, 169    (under 32: not read)
    plain, counting         0 of 40                0                       171

**K0 passes, K1 fires for both learners; M passes, T1 fires, T2 holds, the control stays at 0.** The prediction had
the mechanism and not the size both times: 3 test sets predicted, 0 read.

**From the news alone, the hidden units became wider side detectors, not turns.** The three most turn-like are a
bad-word unit (disappointed, not, upset, sorry, don't, sad, lost, didn't, hurts, sick) and two good-word units (won,
finished, proud, better, finally, excited); the largest turn score over all 32 is +0.002. "i didn't get the flu", "my
back is not hurting", "i don't have a fever" and "the doctor didn't find a lump" read bad under all seven readers.
Counted after the line fired: 126 training messages have a negation before a strongly bad word and a good label, and
1,844 a negation and a bad label. The 126 are long ("i'm so happy with how simple my life has become i don't need
much"), so the side is decided by other words. The counting network reads 44% of those 126 good and backprop 68%: the
gap is backprop fitting more of the very messages, without a unit that transfers.

**Taught, it learned the examples.** The first taught run was void: it fitted 0 of 40 teaching sets. The class
balance had been computed over news and teaching together, weighing every taught bad message 3.4 times a good one.
And from weights of 0.01 the two-phase signal on a turn set (where every word is once bad and once good) is near zero,
so 15 passes never left the flat start. With the news balanced alone, teaching rows at weight 30, a start at 0.3 and
150 passes -- all chosen on the teaching sets only -- it fitted 40 of 40, and the rerun read the test. The most
turn-like unit is on with "excited, great, fixed, responded, record, confident, proud, easy, beautiful" and off with
"not, don't, didn't, never, won't, no": its good side is the taught events, not goodness. The next two are on with
taught event words outright ("snow, strong, together, lose"; "speeding, careless, complaint, debt"). The teaching
moved some test messages one at a time ("my headaches never came back" now reads good on every start) and broke
others the same way ("my phone is not working", "i didn't lose weight" now read good): a turning word learned a push
toward good, without the condition that should gate it.

**Why, as far as this shows.** A turn unit over raw words can learn that "not" with "snow" is good only by weighting
"snow"; to carry to "flu" it needs a weight on "flu" the teaching never touched. A turn that generalises has to read a
*feature* -- how bad the rest of the message is -- which takes a layer that has learned that feature underneath it.
This is the textbook case for depth, met here in counts; it is not new. The news already grows that feature (the
bad-word and good-word units above). The test it names: a second layer over those detectors and the turning words,
trained by the same rule.

Caveats: one architecture, one size, 3 starts; the test and teaching sets are this session's sentences; "fully
right" is strict (3 of 4 counts as 0); every reader here is a bag of words, so a turn that depends on word order is
out of reach by construction; the teaching settings were chosen on the teaching sets, which is why the rerun was
registered again before it read a test set.
