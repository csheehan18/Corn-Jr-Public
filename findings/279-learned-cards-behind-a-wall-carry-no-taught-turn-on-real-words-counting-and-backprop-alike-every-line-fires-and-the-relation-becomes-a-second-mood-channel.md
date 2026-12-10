# On real words, learned word features carry no taught turn, backprop included

**Full result:** On ten made-up words, learned 8-number word cards under an upper layer that never sees which word it reads carried a taught turn to unseen words (16 of 16 on three starts, trained together). Plan B is the same design on real words. Each word gets a card. The upper layer reads cards only: each word's own pull (u . card), a learned pointer from every token to the 1st-3rd content words beside it, and an 8 x 8 relation between a pointing card and its target. Every number is trained together by counting: observed minus expected of its own term, divided by that term's own weighted size. The data is the 31,265 labelled news messages plus probe_teachflip's 40 teaching sets. **Every pre-registered line fired on all three starts, and the backprop ruler (the same network and decay, Adam) failed the same lines.** Turned-good test messages read 1, 4 and 6 of 12 (ruler 2), plain 13, 15 and 12 of 24 (ruler 18), the owner's confirm sets 7, 5 and 6 of 12 (ruler 5). The untaught and plain-taught controls turned as many as the taught nets, so the teaching turned nothing. By the stop rule written before it ran, **the shape is the limit, not the counting**. Read by hand, three causes. The relation reads all eight numbers of the target's card, so it became a second mood channel: every word pointing at a bad card pushed bad, "not" included (not -> hurting +13.8), and a taught turn reached only cards like the taught ones ("i didn't get a headache" flipped; headache sits beside the taught cold and cough). Counting also overshot: scores ran into the tens and plain words leaned bad on their own (is +5.2, have +5.6), and it read held-out news at .911 against the ruler's .941 on the same objective. And the pointer saturated within 50 passes, by position. Probe reads; the sets are this session's and the owner's sentences; no number here is a guard.

**Cost:** 2026-11-25, 15:53 to 17:01 by the clock, all on the CPU, no card. The run took 517 s. The settings sweep took about 14 min. A first numpy tune was stopped at 24 min and its output, buffered and never read, was lost. A torch port with sparse incidence matrices cut a pass from 1.9 s to 0.55 s. Pre-registered at b1ffbf4 before any network read a test set, a confirm set, the bench or the pointer gold; read at 74aacc9.

**The question** (owner, 2026-11-25: "trained together could be powerful", then "Yes, that's fine" to the cards
learning from the top layer's mistakes): the ten-word toy carried a turn through learned cards when both layers
trained together. Does the same design carry it on real words, where finding 278's one-layer network memorised?

## The instruments

    the network   scripts/probe_blindnet.py: cards F_w (K = 8) behind a wall; alone u . F_w; pointing softmax over
                  the 1st-3rd content words before and after each token (pi[offset] + F_token . Q[offset] +
                  k . F_target); combining F_token^T R F_target; score = b + alone + attention x combining
    counting      every parameter steps by (observed - expected of its own term) / (its term's weighted size +
                  KAPPA), decay LAM; for two layers this gradient equals backprop's -- checked against torch
                  autograd to 5.6e-16 -- so only the step differs
    the ruler     the same shape and decay trained by Adam (written out, equal to torch.optim.Adam to 2.2e-16)
    the sets      probe_flipnet's 12 test quads (an adder is held to 3 of 4 by construction), probe_teachflip's 40
                  teaching quads at weight 30, its plain control, the owner's six confirm pairs (CONFIRM, two on
                  "can't", which no teaching set uses) each completed to a quad, the reply bench's 200
    lines         Gt turned good >= 8 of 12; Pl plain >= 18 of 24; Pf pointer on gold >= 22 of 24; H hard >= 2 of 3;
                  T2 bench >= 159; C confirm turned >= 8 of 12; each passes on 2 of 3 starts; control: the plain
                  arm within 2 of the teach arm

## The reads

    net      turned turned plain pointer | confirm turned can't | teach bench held
             good   bad                  |
    teach 0   1/12  10/12  13/24  16/24  |      7/12      3/4  |  37    138  .911
    teach 1   4/12   9/12  15/24  14/24  |      5/12      1/4  |  38    147  .893
    teach 2   6/12   6/12  12/24  20/24  |      6/12      2/4  |  36    129  .892
    ruler 0   2/12   9/12  18/24  19/24  |      5/12      2/4  |  40    165  .941
    none 0    2/12  11/12  14/24  17/24  |      5/12      2/4  |   1    141  .910
    plain 0   2/12  12/12  13/24  17/24  |      7/12      3/4  |   3    150  .909

**Read by hand.** Counting called 40 of the 48 test messages bad on start 0 ("my phone is working", "i have a date
tonight" among them). The ruler's scores stayed near zero and it read plain messages right 18 of 24. The combining
term: "my back is not hurting" under the ruler is back -> hurting +2.7, is -> hurting +2.9, not -> hurting +1.9, so
every pointer adds the target's mood. Bad things barely share a card (bad alike .12-.19 against .04-.08 bad to good).
The cards agree along the mood direction and differ in the other seven numbers, and R reads all eight. In the toy a
word had nothing else to carry. The owner's sets are read as an adder reads them by every net: "my manager didn't
promote my rival" bad, "my manager did promote my rival" good, 2 or 3 of 4 in each quad. That cap is what the quads
were built to expose.

**What came next** (finding 280): the three causes became the next session's probes: the relation reduced to the
target's mood, the step rule, and the pointer held still at first.

Caveats: one architecture, K = 8, three starts; the test, teaching and confirm sets are hand-written; the settings
were swept on the teaching sets and the held-out tenth only, before the read.
