# At thirty times the text the counted net still carries the head

**Full result:** Finding 258's two heads -- the small causal transformer choosing from the 400M counted net's 64 best words (C) and the same transformer predicting from all 20,168 words (B) -- trained again at 10x and for the first time at **30x** finding 257's 8,192 chat windows (246,272 windows, 31.5 million target places), read on the same 10,000 held-out chat places: the net alone (A) **0.493**; C **0.528 / 0.545**; B **0.461 / 0.482** at 10x / 30x. **Row S30 holds**: C over A at 30x by +5.2 points, paired 958 : 433, p 6e-46. **Row D30 grows**: C - A +3.5 at 10x, +5.2 at 30x. **Row X holds**: C over B by +6.3 at 30x, paired 1,479 : 846, p 1e-39 -- against +6.7 at 10x. The head alone is still under the net alone (-1.1 at 30x). Against the prediction: C right (0.54 to 0.55), B wrong (0.50 to 0.51 predicted), and the gap between C and B did **not** shrink to 3.5 to 4 as predicted but held at 6.3 -- three times the text did not let the head learn what the net gives it. Both heads peaked far under the 60,000-step cap (C at 18,000, B at 23,250), and both gained less for three times the text than for the tenfold before: C +1.7, B +2.1. The owner's line, C above 0.570 at 30x, is not reached. Read by hand, C at 30x answers five of ten openers and a sixth plausibly ("it's raining again today" -> "yeah i guess so"); B answers none.

**Cost:** 2026-11-20, 16:57 to 18:30, **pre-registered** in `scripts/booknet/head.py`'s docstring (committed e134959, before any head was trained past 10x). Card under the lock, 5,548 s in all, from the run's print: shortlists for 20,987,904 new positions 3,027 s (finding 258's 10x pieces reused); B 585 s and C 179 s at 10x, B 787 s and C 378 s at 30x; the replies with the net read again from disk, the rest. A first launch at 16:52 died before any shortlist: pinning 8 GB of shortlists beside the pinned pattern tables failed (fixed 6b65b5e, the shortlists kept in plain host memory).

**The question** (owner, 2026-11-20: "Let's run the 30x tell me what you
expect and why"). Finding 258: C gained about four points a tenfold, steadily;
B's gain a tenfold roughly halved; so at 30x C should keep climbing and B
should pass the net alone and close on C.

## The instruments

    scripts/booknet/head.py --stage scale --sizes 10,30 --cap 60000

Finding 258's rule with more windows: the first 82,432 windows are finding
258's (checked equal); past them `more_windows` draws from a fixed grid in the
same 133 chat cells touching no window already drawn (each with two turn
boundaries). Shortlists are `Book.shortlists_fast`, checked identical to the
slow path (finding 257). At 30x the shortlists (7.5 GB) stay in host memory
and a step copies its rows; at 10x they are on the card. Each head: AdamW
1e-3, 64 windows a step, bf16, compiled, read on the stopping windows every
250 steps, stopped 2,000 steps after its best read or at 60,000 (none reached
it). The 10x heads were trained again in this run rather than reused: B 0.461
against finding 258's 0.464, C 0.528 against 0.524 -- the run-to-run spread
of one setting is about half a point. None of this is a guard (rule 28): the
numbers are bounds.

## The reads

    held-out chat (val_chat.bin, eleven non-touching blocks), 10,000 places, next word right
                            10x       30x
      A  the net alone      0.493     0.493
      B  the head alone     0.461     0.482
      C  net and head       0.528     0.545
      C - A                 +3.5      +5.2
        paired              786:437   958:433
      C - B                 +6.7      +6.3
        paired              1521:853  1479:846
      best step, B / C      16750/7500  23250/18000
      corn_jr_260m_v4 (finding 257)          0.644

    against the pre-registration
      S30  C over A at 30x by 2.0 with a sign test     holds   +5.2, p 6e-46 (predicted +4.5 to +5.5)
      D30  C - A at 30x 1.0 above 10x                  grows   +1.8 by the run's print, +1.7 from the rounded means
      X    C over B at 30x by 2.0 with a sign test     holds   +6.3, p 1e-39 (predicted 3.5 to 4)
      B against A                                      -3.2 at 10x, -1.1 at 30x (predicted to pass A)
      C at 30x                                         0.545 (predicted 0.54 to 0.55)
      B at 30x                                         0.482 (predicted 0.50 to 0.51)
      R    C at 30x answers five to seven of ten       five, a sixth plausibly

## The replies at 30x, read by hand

    > hey how's it going           C  not too bad just been busy with work and stuff how about you
    > do you like music            C  yeah i love music it's one of my favorite things to do
    > i finally finished my project at work
                                   C  that's fantastic congratulations what does your new position entail
    > can you tell me a joke       C  why did the chicken cross the road
    > i'm nervous about my exam tomorrow
                                   C  why you're going to do great
    > it's raining again today     C  yeah i guess so
    > i just got back from the beach
                                   C  how did you do it
    > what should i make for dinner tonight
                                   C  yeah sure
    > my dog has been sick all week
                                   C  yeah i know it's been a while since we've seen each other how have you been
    > i can't sleep any ideas      C  well you could always try to sell your clothes at the market and sell
                                      your clothes at the market

C ends every reply with the turn marker. Five answer the opener, one is
acceptable but empty, four miss -- the sleep reply has the shape of advice
with the wrong content. At 10x about five answered (finding 258). B at 30x
answers none: "oh my god and how about you", "i know that you were not
allowed to have a baby", "oh my god i can't believe it". The 260M answered
seven of ten (finding 257).

## What it licenses

* **The net's lead over the head alone does not wash out with text.** C - B
  is 6.7 at 10x and 6.3 at 30x. Finding 258 extrapolated B catching C past
  10x; at three times the text it closed 0.4 of 6.7 points. What the net
  gives this head is not something the head learns from three times the
  chat.
* **Both heads are slowing together.** Per tripling, C +1.7 and B +2.1, and
  both stopped far under the step cap. More of the same chat buys little; the
  shared part -- the head's size -- is the next suspect (the wider-head test
  is pre-registered after this finding).
* **C is 9.9 points under the 260M on chat**, from 12 at 10x. The owner's
  line for betting the 1.2B net (C above 0.570) is not reached.
* **Replies did not move with the score.** Five of ten at 10x and at 30x.

## What it does not license

* That more chat text is useless: C still gained 1.7 (paired, p 6e-46 against
  A at 30x).
* Anything about the 1.2B net under a head: not tested.

**Corrected by finding 263 (2026-11-20).** The held-out chat here (`val_chat.bin`) is inside the training stream: every held-out conversation sits about six times in the training text, and 0.987 of held-out places have a copy inside the 30x head-training windows. The numbers above are reads of seen text. On 250 freshly written exchanges the net alone reads 0.229, C 0.253, the mix of finding 262 0.269 and the 260M 0.360; C still leads the net alone and an equal head alone, at about half the size read here.
