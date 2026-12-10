# A trained layer on counted facts fixes pronouns, not depth

**Full result:** On finding 242's frozen counted net, a trained chooser over 28 earlier words lifts he/she from 72.1% to 80.9-82.5% when what it fetches is still counted (85,637 trained numbers), and to 86.8-87.1% with a trained value (2.65M), against the trained 5M's 92.2%; next word moves only from 25.1% to 26.7-27.6%, all of it where a run of three had been met. Rebuilt so layers can stack -- a running note at every place, a new layer starting at exactly the scores below it (asserted, 0.0 apart), the layer below frozen -- one layer reads 27.5-27.9% next word, a second reads 28.0-28.3%, and a joint pass 28.8-28.9%. That is level with the same two layers fitted together (28.8-28.9%) and with one layer given the same 11,500 steps (28.3-28.8%). Stacking one at a time costs nothing; the second layer has not bought more than the extra steps did. Two seeds throughout (committed).

**Cost:** 2026-11-16, about 11:20-12:32 in three sittings. Card under the lock: chooser 23 s smoke + 100 s at 3,000 steps; 2 x 7 min at 15,000 steps; stack 35 s smoke + 2 x 10.5 min. The stack was estimated at 15 min of card and took 21: three nets per step on 80-token windows ran at 18 steps/s, half the chooser's rate.

**The question** (owner, 2026-11-16: "Rebuilding layer after layer improving?" and "design it in a way where it will stack our gains"). Finding 242 ended with one idea proposed three times and never run: keep the counted net frozen and readable, and train only a small part on top that chooses which earlier word to listen to. Every counted attempt at choosing had left he/she at 72-79%.

## The chooser: what the facts are and who picks them

`scripts/booknet/chooser.py`. The counted net is frozen, and one more counted table is added: for a word 3 to 30 places back, how much likelier each next word is than its usual rate (one pass, 2.27 billion pairs, 1 s). Four ways to hear those 28 words, fitted by gradient on the tenth of the text the tables never saw, same batches:

    who is heard                       trained      next word (s0 / s1)   no run of 3 met   he/she (s0 / s1)   his/her
    nobody (counted net alone)         1            25.1%                 12.9%             72.1%              75.4%
    everybody equally                  2            26.0 / 25.9           14.1              77.6 / 77.5        81.1
    by distance only                   30           26.0 / 26.1           14.1-14.4         78.1 / 78.0        81.2
    chooser, counted facts             85,637       26.9 / 26.7           14.4 / 14.0       82.5 / 80.9        85.5 / 84.1
    chooser + trained value            2,649,733    27.6 / 27.5           13.0 / 12.9       86.8 / 87.1        88.0 / 88.5
    trained 5M (finding 242, not rerun)  7M         33.7                  --                92.2               92.5

Read at 15,000 steps (`evals/results/booknet_chooser_15k_seed{0,1}__mix_v3_webblend.txt`); the 3,000-step read is `booknet_chooser__mix_v3_webblend.txt`. On the watch places he/she was flat within a point from step 5,000 on both seeds.

* **The counted long-range table alone is worth five points on he/she**, with nothing chosen: hearing every word equally already reads 77.6%.
* **Choosing by content adds three to five more** and keeps every fetched number readable by name. Predicted 80-86% and at least four points over equal hearing: the first held at its low edge, the second on one seed of two.
* **The trained value takes it to 87%** and gains nothing where the recent words are new (12.9-13.0% against 12.9%).
* **The hand read is thinner than the scores.** After 100 steps the chooser's loudest picks were names (`anna`, `tom`, `ben`, `prince`); at 15,000 its loudest was usually a line break, with the name second. It changed one of 16 hand-read answers, rightly, and the distance-only reader got that one too.

## Stacking: built so a gain can stand on the one below

`scripts/booknet/stack.py`. Three changes, because the chooser's only output was word scores at the last place and left a second layer nothing to read:

1. **A running note per place.** Every token carries 128 numbers; each layer reads the notes 3 to 30 back and adds to the note at its own place, at every place in the last 80 tokens with the same weights.
2. **A new layer starts at exactly the score below it.** Its counted loudness and its readout start at zero; on adding layer 2 the scores differed by 0.0 on 250 places and the 3,000 watch places gave identical picks, asserted, both seeds. Layer 1's numbers were asserted unmoved while layer 2 was fitted.
3. **Both kinds of fetch per layer**, counted (its picks' long-range lines, readable) and trained (its note, read out to word scores).

Order: layer 1 for 5,000 steps, frozen; layer 2 for 5,000; a joint pass of 1,500 at a quarter of the step size. Two controls on the same batches for the same 11,500 steps.

    net                                    next word (s0 / s1)   no run of 3 met   he/she (s0 / s1)   fixed/broke vs layer 1 (s0 / s1)
    counted net alone                      25.1                  12.9              72.1               --
    layer 1                                27.5 / 27.9           13.4 / 14.3       86.2 / 85.1        --
    + layer 2, layer 1 frozen              28.3 / 28.0           14.3 / 13.4       86.2 / 86.3        113/71 / 110/104
    + joint pass                           28.8 / 28.9           14.2 / 14.6       87.0 / 86.6        152/87 / 153/103
    control: both layers together          28.9 / 28.8           14.9 / 14.4       87.4 / 87.4        182/109 / 170/121
    control: one layer, same steps         28.8 / 28.3           14.8 / 13.9       87.5 / 87.5        169/104 / 148/124

`evals/results/booknet_stack_seed{0,1}__mix_v3_webblend.txt`. Trained numbers: 2.8M a layer, 2.56M of it the readout to 20,000 words; two layers 5.6M.

* **Stacking one at a time costs nothing.** It ends level with fitting both layers together. Predicted 0.5 to 1 point behind; it was not.
* **The second layer bought no more than the extra steps did.** One layer for all 11,500 steps reads 28.8% and 28.3%, inside the seed spread of the stacked 28.8% and 28.9%. Predicted at four in ten that layer 2 adds under 0.3 on next word; against the same-steps control, it did.
* **Layer 2 changed none of 16 hand-read he/she places on either seed.** It mostly hears stops and line breaks with small negative weights; where it hears a name (`anna`, `tom`) it is one layer 1 already heard.
* **The running note is the gain, not the depth.** With it one layer reaches about 28.5% next word and 14.4% where the recent words are new; the chooser without it stopped at 27.5% and 13.0%. One layer was still improving at the end, so the chooser's "levelled off" does not carry to this design.
* **Layer 1 hears names in the hand read:** `anna`, `tom`, `tim`, `jack's`, `elizabeth`.

## What it means

1. **Counted facts with a small trained chooser on top is a working shape.** The counts build in under a minute and stay frozen and readable; the trained part adds what they miss. Two seeds agree.
2. **Layers can be added one at a time without loss** against fitting them together, on this base at this size.
3. **Depth has not shown it helps yet.** A second layer reads level with one layer given its steps. Until a second layer beats that control, "rebuild a net layer by layer" is one good layer.
4. **The readable share is shrinking.** The counted-fetch chooser stops near 82% on he/she; the step to 87% came from trained numbers nobody can read.

**A likely cause, not tested:** each training step teaches from one place per 80-token window, so the run saw about 2.9M examples where the trained 5M learns from every place in its window. The layers may be short of examples, not of depth.

**Not run:** counting a new batch of text into the tables with the trained layer untouched, to see whether the net improves on that text. That is the test of whether the split between counted facts and trained skill is real, or whether the trained layer has memorised the facts itself.
