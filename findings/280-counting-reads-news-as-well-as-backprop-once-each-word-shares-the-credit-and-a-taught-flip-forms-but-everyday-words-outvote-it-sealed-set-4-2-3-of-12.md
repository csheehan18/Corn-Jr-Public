# Sharing credit makes counting match backprop; everyday words outvote the taught flip

**Full result:** For plan B's network (finding 279), counting's terms equal backprop's gradient (to 1e-16), so the two differ only in step size. Four pre-registered rounds on 2026-11-26 tested that difference, then tried to make the negation flip carry. **Round 1: the step was the whole gap.** Counting sizes each word's step as if that word alone had to fix the message's mistake. Every word moves at once, so a message of ~15 words overshoots ~15 times: scores in the hundreds, plain words leaning bad (func-pull 3.15), held-out news .913. Dividing each message's weight in a step size by its word count (Generalized Iterative Scaling's 1/C, Darroch and Ratcliff 1972, made local) reads held news .947 at the full step, untuned. That is level with plain gradient descent (.947), ahead of Adam (.941). A tenth of the step (.946) or a cap (.946) does as well. Momentum on counting is worst (.913, teaching 28 of 40). **What separates the rules is overshoot, not where the movement goes**: the prediction that small steps learn common words first was wrong for the per-word rules (old counting .46 of its movement in the 1,000 commonest words, the good rules .07-.14). Only one global step size shows that order: plain GD put .945 of its movement there at step 50 and fitted teaching 1 of 40, then 40 by step 250, and ended where the rest end. **Rounds 2-4: the flip.** Only a relation that reads the target's mood alone turns at all (both halves right on 4 of 12 test sets, against 0-2 with the full 8 x 8 relation). Holding the pointer still for the first 100 passes fixed its ordinary reading (bench 137 to 160, held .925 to .947); running twice as long did not. On three starts it got both halves of 5, 7 and 5 test sets right and 4, 2 and 3 of 12 on a sealed set written before any round ran, against a pass line of 6. One line of eleven passed (bench). **The untaught and plain-taught controls read 0 of 12**, so the turned teaching messages are what teach it. The cost: good plain sealed messages read bad (14-16 of 24 against 18 untaught). **Taken apart, the turners are strong (don't -87, not -85 in r . F units) but everyday words became amplifiers** (a +32, my +31, i +30; the untaught net has them too, so the news taught them). They point at the same content word and multiply its mood, and content words keep almost none of their own (fever +0.05). "i don't have a fever" misses by 0.2: don't -> fever -4.46 against i -> fever +1.53, a -> fever +1.63, and don't's own lean +0.94. Teaching also moved the starting lean +0.13 to +0.26. That is the sealed plain cost: "my appointment is confirmed" goes from -0.30 to +0.22. Probe reads; no number here is a guard.

**Cost:** 2026-11-26, about 18:15 to 19:51 by the clock, all on the CPU, no card. Round 1 took ~13 min of CPU at 3-4 processes; rounds 2, 3 and 4 took ~13, ~10 and ~13 min; the mechanism read took ~6 min. Each round was pre-registered and committed before it ran (f122f10, 1dff4b7, e04dd96, 9c37a38, fc11f13; the mechanism code at f5b88a2) and read after (0648802, 9b9198c). The visual report is the owner's private artifact "Counting versus tiny nudges".

**The question** (owner, 2026-11-26, /goal: "Get the count net as good as possible and learn as much as you can
about how to crack what llms learn through those tiny nudges"): finding 279's counting read ordinary messages worse
than backprop on the same objective, and no turn carried. What do backprop's small steps do that counting's do not,
and how far can the counting net's flip be taken?

## The instruments

    the network   scripts/probe_countnet.py, plan B's network with a choice of relation: full (F_token^T R F_target),
                  mood ((r . F_token) x (u . F_target): the target seen only as its mood), or both
    step rules    count (finding 279's), small (step .05), capped (+-.02), momentum, stable (n + LAM), shared
                  (each message's weight in a step size x its word count), plain GD (one global step), Adam;
                  every rule from the same gradient
    mechanism     top-share (the share of card movement in the 1,000 commonest words), func-pull (mean |u . F| over
                  20 function words), conf (the largest |score| on held messages)
    the sets      the 12 test quads, the owner's six confirm quads, the 40 teaching quads at weight 30, the reply
                  bench; FRESH (12 quads, four on untaught turners -- can't, isn't, wasn't, haven't) written before
                  round 1 and read once, in round 4
    both-right    a quad's two turned messages both right: what a turner that merely leans good cannot fake

## The reads

    round 1 (held, its step, teaching)   count .913 (37)  small .946 (40)  capped .946 (40)  momentum .913 (28)
                                         stable .930 (39)  shared .947 (40)  GD .946 / .947 (40)  Adam .941 (40)
    round 2 (both-right of 12)           count full 1, mood 4, both 2; Adam full 0, mood 3, both 1; untaught 1, 3
    round 3 (count mood)                 no hold 3 (bench 135), held 50 passes 4 (160), held 100 passes 5 (160)
    round 4 (three starts)               both-right 5 7 5; sealed 4 2 3; sealed plain 14 16 16; bench 160 158 161;
                                         untaught 0 (sealed 0, plain 18, bench 167); plain-taught 0; Adam held 3
                                         (sealed 3, plain 18); the full-relation reader 1

**Read by hand.** The taught nets turn targets of middling strength on every taught turner: "i didn't get the flu",
"my back is not hurting", "my sister is no longer angry with me". On the sealed set they turn new events ("the frost
didn't kill my roses", "i don't have head lice"). They never turn "i don't need surgery" or "it won't rain on the
wedding", and the untaught turners don't turn at all: can't and wasn't read bad whatever follows, isn't reads good,
haven't takes its target's mood. Under the old rule, plain words lean as hard as content words (don't +17, is +5.2,
sick +21) and bad words don't cohere (.15). Under shared credit they cohere .50 and point away from good words
(-.23). Adam with the pointer held finds the same turners plus "wouldn't", which no teaching set contains, and keeps
mood in the content words themselves (flu +0.71).

**What came next** (finding 281): pointing that multiplies instead of adding, so a turner flips its target whatever
points at it.

Caveats: one network, K = 8; three starts in round 4, one in rounds 1-3 (so rounds 2-3 picks are directions); the
pointer hold and the relation were chosen on the test quads, so the test reads flatter the sealed one (both lower,
every time).
