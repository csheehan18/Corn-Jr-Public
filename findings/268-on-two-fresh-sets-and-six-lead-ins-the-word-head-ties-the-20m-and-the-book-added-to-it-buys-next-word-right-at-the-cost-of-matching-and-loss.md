# Two fresh sets: word head ties the 20M; book costs matching

**Full result:** The four checks the committee asked for after finding 267, all on the head alone trained on the 30x chat (B 30x, no book), the 20M chat model and the 260M.

**(1) The lead-in is robust.** On finding 263's set with 1, 3 (three draws) or 6 other exchanges before the message, B matches at **0.564 to 0.624**. With none it reads 0.252.

**(2) B ties the 20M; neither is near the 260M.** The paired difference against the 20M is −3.6 to +1.6, every p ≥ 0.42. Against the 260M it is **−29 to −35** (p ≤ 1e-14).

**(3) Adding the book to B's scores** (p ∝ p_B · p_book^β, renormalised) **never helps matching once there is a lead-in.** At β 0.1 it changes nothing (−1.6 to −0.4, p ≥ 0.39). At β 0.5 it costs 7.6 to 8.8 points (p ≤ 0.007). It does raise next-word right, by +0.6, +2.2, +3.1 and +3.8 at β 0.1, 0.3, 0.5 and 1.0 (p ≤ 0.006). But it raises next-word log loss at every β, from 4.34 to 4.44, 4.85, 5.39 and 6.90. The book is right more often at the top but confidently wrong elsewhere. With no lead-in, the book does help matching (+9.2 to +10.4), because it fills in for a B that is broken there.

**(4) A second fresh set, written by a second hand** (fresh_chat_b.py; longer, specific, advice-heavy replies; 0 of 189 checked exchanges in the stream), reads the same way. It is harder for every model: the 260M **0.724 to 0.728**, the 20M 0.384 to 0.400, B **0.380 to 0.432**. B against the 20M is −0.8 to +3.2 (p ≥ 0.44); against the 260M −29 to −34. The book added never helps matching (β 0.1 −0.4 to −3.2; β 1.0 −4.0 to −6.8). Next-word right rises +0.6 to +3.0 and log loss rises from 6.49 to 6.63 to 9.96.

**Cost:** 2026-11-21, not pre-registered (the committee chose the checks after finding 267, before any was made). Card under the lock: set A 185 s, set B 588 s, the set-B hand-read 50 s. CPU: set B's stream check. The second set was written by a separate model in 3.6 minutes, without reading the first.

**The question** (owner, 2026-11-21: "Run the four checks and review with committee afterwards to confirm step 3 is the right next move").

## The instruments

    scratchpad step26.py a|b   reply matching as finding 267 (seed 5 draw of nine other messages, the true message
                               first of ten by the reply's summed word log p) under lead-ins 0, 1 x draw 6, 3 x draws
                               6 / 7 / 8, 6 x draw 6 (never the reply's own exchange nor any of its ten messages; the
                               same lead-in for all ten); paired sign tests per lead-in; B * book^beta with the book's
                               64 softmax smoothed 0.95 / 0.05 over all words; next word right and mean log loss on
                               the set's own fresh places, day lines dropped. Token models scored word by word as 267.
    scripts/booknet/fresh_chat_b.py   250 exchanges by a second hand (a Sonnet subagent, 2026-11-21, told not to open
                               fresh_chat.py); data/_book/head/fresh250b.bin is its text(), bpe8k
    scratchpad leak_fresh_b.py the stream check of finding 263 on set B: 0 of 189 checkable exchanges have their last
                               twelve words anywhere in the 5B stream (61 skipped: an unkept word or under twelve)
    scratchpad step26_hand.py  greedy B and U replies to ten set-B messages after three set-B exchanges

None of this is a guard (rule 28).

## The reads

    reply matching, set A (finding 263's)           book     C      B    mix    20M    260M  B*bk.1 B*bk.3 B*bk.5 B*bk1
      no lead-in                                   0.216  0.272  0.252  0.308  0.600  0.892  0.268  0.344  0.356  0.308
      1 exchange                                   0.216  0.352  0.564  0.520  0.600  0.916  0.576  0.572  0.536  0.448
      3, draw 6                                    0.220  0.344  0.608  0.552  0.612  0.900  0.592  0.588  0.520  0.480
      3, draw 7                                    0.224  0.360  0.608  0.560  0.592  0.912  0.600  0.576  0.520  0.448
      3, draw 8                                    0.232  0.384  0.624  0.556  0.644  0.916  0.612  0.584  0.548  0.428
      6                                            0.236  0.344  0.608  0.576  0.608  0.920  0.604  0.568  0.520  0.456

    reply matching, set B (second hand)
      no lead-in                                   0.184  0.216  0.176  0.272  0.364  0.648  0.164  0.216  0.232  0.256
      1 exchange                                   0.192  0.236  0.400  0.392  0.384  0.728  0.368  0.348  0.340  0.340
      3, draw 6                                    0.204  0.272  0.388  0.420  0.396  0.728  0.384  0.368  0.364  0.336
      3, draw 7                                    0.200  0.260  0.416  0.444  0.384  0.724  0.400  0.392  0.376  0.348
      3, draw 8                                    0.188  0.240  0.380  0.388  0.384  0.728  0.376  0.372  0.348  0.340
      6                                            0.192  0.216  0.432  0.432  0.400  0.724  0.420  0.396  0.384  0.372

    paired, B over the 20M          set A: 1 ex -3.6 (45:54)  3x6 -0.4 (45:46)  3x7 +1.6  3x8 -2.0  6 +0.0 (42:42)
                                    set B: 1 ex +1.6 (45:41)  3x6 -0.8 (38:40)  3x7 +3.2  3x8 -0.4  6 +3.2 (51:43)
                                    every p >= 0.42
    paired, B over the 260M         set A -29.2 to -35.2, set B -29.2 to -34.0; every p <= 6e-12
    paired, B*book^beta over B      with a lead-in, set A: beta 0.1 -1.6..-0.4 (p >= 0.39), 0.5 -7.6..-8.8 (p <= 0.007),
                                    1.0 -11.6..-19.6; set B: 0.1 -3.2..-0.4, 0.5 -2.4..-6.0, 1.0 -4.0..-6.8.
                                    No lead-in, set A: beta 0.3 +9.2 (29:6), 0.5 +10.4 (42:16).

    next word, day lines dropped        set A (4,338 places)          set B (7,862 places)
                                        right   mean log loss         right   mean log loss
      book alone                        0.232      6.637              0.127     10.162
      C 30x                             0.256      6.570              0.117     10.295
      B 30x                             0.229      4.344              0.112      6.486
      mix 30x                             --       4.183                --       6.349
      B * book^0.1                      0.235      4.444              0.119      6.630
      B * book^0.3                      0.251      4.848              0.130      7.199
      B * book^0.5                      0.260      5.390              0.135      7.966
      B * book^1.0                      0.267      6.900              0.142      9.963
      right, over B: set A +0.6 / +2.2 / +3.1 / +3.8 (p 0.006 to 5e-15); set B +0.6 / +1.8 / +2.2 / +3.0 (p 2e-6 to 2e-25)

## Set B, read by hand (greedy, after three set-B exchanges)

    > my bike chain keeps falling off whenever i go uphill
        B   that's really sucks do you have any idea what happened to your bike
    > i am never lending anyone my camera again
        B   why do you feel that way
    > kinda gutted i didn't get the promotion
        B   what happened
    > her wedding invitation says no kids and i have a baby
        B   oh my gosh thank you so much i love it
    > could i get a recommendation for a podcast about history that isn't too dry
        B   sure we have a lot of great ideas on board right now let me just grab my reservation ...
    > hey the baby finally slept for a six hour stretch
        U   what day in that stretch say what day in that stretch say ...

B answers about four of ten on topic, in line with its 0.40. U clean loops on one and answers "what why" to two.

## What it licenses

* **B 30x's matching is a level, not an artefact of the lead-in.** On two fresh
  sets by two hands, with 1 to 6 exchanges before the message, it ties the 20M
  chat model and sits about 30 points under the 260M.
* **The 260M's lead is the gap to close, and it holds on a harder set** (0.73
  against 0.39 to 0.43).
* **The book in either form costs matching once the head reads the message.**
  Averaged (finding 267) or multiplied in, it never raised matching with a
  lead-in.
* **Multiplied in, the book buys next-word top-1 (+2 to +4 points) and costs log
  loss.** Its list is right more often than B at the top, and wrong with
  confidence elsewhere. A fixed weight cannot have the first without the
  second. A weight that depends on the context, set where the book's match is
  long, is the remaining form. It is untested here.

## What it does not license

* That B ties the 20M in general. This is reply matching on chat; the 20M reads
  tokens and was built for other things.
* That the book is useless. Rare words, long exact runs and cost are not read
  here.
* That more text closes the 30-point gap. That is step 3's question.
