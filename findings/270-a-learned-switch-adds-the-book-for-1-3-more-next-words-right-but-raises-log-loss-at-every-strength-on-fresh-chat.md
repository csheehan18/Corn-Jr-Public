# A learned book switch gains next words but raises log loss

**Full result:** Against its pre-registration (82e80cc), a learned switch (`BookGate`) adds the 400M book's 64 listed words to finding 269's frozen 500M head. It adds g · (log p_list(w) − log p_list(64th)) to each listed word's score, with g set per place from the head's state and six numbers about the place. It was trained on finding 266's clean chat. **GN holds** on both sets: next word right **+1.3** on set A (131 : 76, p 0.0002) and **+1.2** on set B (201 : 108, p 1e-07). **GL fails** on both: mean log loss rises **+0.21** on A (3.931 to 4.138) and **+0.32** on B (5.372 to 5.696), and it is worse in every quarter of the book's top score. **GM fails**: matching, pooled, **−1.4** (24 : 31, p 0.42), past the −1.0 line though not significant. **GB fails**: GN holds on B, GL does not.

The switch is used: mean g is **0.30 on A and 0.39 on B**. It sets g *higher* where the book's top score is *lower* (A: 0.385 in the lowest quarter, 0.200 in the highest), the reverse of the prediction.

A diagnosis after the rows, on set A, not a decision:
- The head is less sure on fresh text than on the switch's training chat (mean entropy **2.84 against 2.16** nats). The clean chat is text the head trained on.
- Scaling g down **never lowers log loss below the head alone**: ×0.25 3.934, ×0.5 3.974, ×1 4.138. At ×0.25 the right-word gain is +0.6.
- The book's own top word is right at **0.233**, against the head's 0.237.

On fresh chat, the book adds no word-level knowledge the 500M head lacks. Through a fixed weight (finding 268) or a learned switch, it moves top-1 picks and costs calibration.

**Cost:** 2026-11-21, pre-registered (82e80cc; a 500-step smoke disclosed there, with the head-has-seen-the-chat bias). Card under the lock: the switch 76 s, the set-A read 95 s, the set-B read 87 s, the diagnosis 15 s.

**The question** (owner, 2026-11-21: "Book add on").

## The instruments

    head.py --stage gate, BookGate   see 'The book added through a learned switch' in head.py's docstring: the trunk
                                 frozen (finding 269's 500M save), 520 parameters, trained on 16,384 clean-chat windows'
                                 cached lists (scale_clean), stopped on 512; best at step 2,400 (stopping windows 2.104
                                 -> 1.931), learned c -5.735, b on the six numbers [-0.275 top score, +0.078 top-two gap,
                                 -0.560 the book's entropy, +0.438 the head's entropy, -0.159 the head's log p of the
                                 book's first word, +0.169 the head's mass on the list], |a| 0.538
    scratchpad step3g_read.py    finding 269's instruments with the switch on and off on the same places (left-aligned
                                 trunk, the 400M host book's lists): next word on each set's fresh places, day lines
                                 dropped, and by quarter of the book's top score; matching with three exchanges before
                                 (draw 6); greedy replies with the switch on
    scratchpad step3g_diag.py    after the rows: g scaled by 0 / 0.25 / 0.5 / 1 on set A; the head's entropy on the
                                 switch's stopping windows against set A's fresh places

None of this is a guard (rule 28).

## The reads

    next word, day lines dropped         set A (4,334 places)             set B (7,852 places)
                                         right    mean log loss           right    mean log loss
      the head alone (finding 269)       0.237       3.931                0.138       5.372
      with the switch                    0.250       4.138                0.149       5.696
      the book's top word alone          0.233         --                 0.127         --
      mean g                             0.298 (median 0.243)             0.393 (median 0.348)

    by quarter of the book's top score (set A)    g       right            log loss
      lowest                                      0.385   0.145 -> 0.161   4.640 -> 4.812
      second                                      0.320   0.250 -> 0.264   3.879 -> 4.063
      third                                       0.288   0.285 -> 0.302   3.610 -> 3.836
      highest                                     0.200   0.268 -> 0.273   3.595 -> 3.840

    matching, three exchanges     set A 0.656 -> 0.640 (10 : 14)   set B 0.560 -> 0.548 (14 : 17)
                                  pooled -1.4 (24 : 31, p 0.42)

    against the pre-registration
      GN  next word right, set A: +1.3 (131 : 76, p 0.0002)            holds
      GL  log loss, set A: +0.207 (no higher allowed)                  fails
      GM  matching pooled: -1.4 (no worse than -1.0)                   fails (not significant)
      GB  set B: GN +1.2 (p 1e-07) holds, GL +0.324 fails              fails
      GG  mean g 0.30 / 0.39: the book is used

    the diagnosis (set A, after the rows)
      g scaled by      0        0.25      0.5       1
      right          0.237     0.243     0.244     0.250
      log loss       3.931     3.934     3.974     4.138
      the head's entropy: the switch's training chat quartiles 1.19 / 2.26 / 2.98 (mean 2.16);
                          set A's fresh places 2.10 / 2.79 / 3.63 (mean 2.84)

## The replies, read by hand (greedy, with the switch, after three exchanges)

    > I lost my keys again.                  oh no that's not good what are you going to do
    > My flight got delayed by three hours.  that's great news i'm so proud of you
    > The wifi at my house is so slow.       yeah i know it's just so frustrating i can't believe how much money i have say yeah ...
    > kinda gutted i didn't get the promotion    what why not
    > Could I get a recommendation for a podcast about history ...   yes you can get a good idea of what you want to do with your life

They are much like the head alone's (finding 269): the same subjects, the same wrong feelings. One reply runs on into a second turn, and the podcast loop is gone.

## What it licenses

* **On fresh chat the 400M book adds no word-level knowledge the 500M head
  lacks.** Its top word is right less often than the head's. Added at any
  strength, its list moves some top-1 picks the right way and costs calibration
  everywhere.
* **A learned switch did no better than a fixed weight** (finding 268): the
  same +1 to +4 right, the same log loss cost.
* **The switch's training text matters.** It was trained where the head is
  sure (text the head had seen), and on fresh text it turned the book up with
  the head's uncertainty.

## What it does not license

* That the book never helps. Rare words, names, long exact runs and text the
  head never trained on are not what fresh chat holds. The 168 words the head
  cannot say were left out here.
* That a switch trained on text neither the head nor the book has seen would
  fail the same way. Untested.
* Anything about cost: the book's lists still cost the read.
