# Ten times the text lets a head lift the counted net

**Full result:** Finding 257's attention test failed because its head was starved. The same two heads -- a small causal transformer choosing from the 400M counted net's 64 best words (C) and the same transformer predicting from all 20,168 words (B) -- trained on 1x, 4x and 10x finding 257's 8,192 chat windows under one stopping rule, read on the same 10,000 held-out chat places: the net alone (A) **0.493**; C **0.488 / 0.507 / 0.524**; B **0.306 / 0.423 / 0.464**. **Row S holds**: C over A at 10x by +3.2 points, paired 853 : 536, p 2e-17 (predicted +1 to +3). **Row D grows**: C - A goes -0.5 (p 0.13), +1.4 (p 2e-05), +3.2 -- +3.7 from 1x to 10x. **Row W**: no size of B reaches C at 1x (0.488) by 10x, so the net is worth more than ten times this text to this head -- but B gains 15.8 points from 1x to 10x where C gains 3.6, and B's curve is the steeper. Every head now peaks later with more text (C at step 500, 2,500, 12,250; B at 1,250, 8,250, 16,750): the starvation finding 257 named was real. The 260M trained on the same text reads 0.644 (finding 257): C at 10x is 12 points under it. Read by hand, C at 10x answers about half of ten openers ("can you tell me a joke" -> "why did the chicken cross the road"; "i'm nervous about my exam tomorrow" -> "why what's wrong"; "i finally finished my project at work" -> "that's fantastic i knew you could do it") against two at 1x; B at 10x writes short, grammatical, vague lines ("i think", "i don't know").

**Cost:** 2026-11-20, 15:01 to 16:10, **pre-registered** in `scripts/booknet/head.py`'s docstring (committed fe5fb56, before any larger head was trained). Card under the lock, 4,123 s in all, from the run's print: shortlists for 9,437,184 new positions 2,154 s; B 122 s, 315 s, 574 s and C 45 s, 80 s, 252 s at 1x, 4x, 10x; the replies with the net reloaded, the rest.

**The question** (owner, 2026-11-20, on finding 257's failure: "So if it's
starved of data that's easy to fix how long do you think it would take for
it to be better?", then "Yes build these"). Finding 257: C 0.492 against the
net's 0.493, both heads at their best on the stopping windows at their first
reads.

## The instruments

    scripts/booknet/head.py --stage scale   windows, shortlists in pieces, six heads, the test, the replies

The windows rule is finding 257's with more draws: the first 8,704 windows and
the 512 stopping windows are finding 257's, checked equal. The shortlists are
`Book.shortlists_fast`, checked identical to the slow path at finding 257.
Each head: AdamW 1e-3, 64 windows a step, bf16, compiled, data on the card,
read on the stopping windows every 250 steps, stopped 2,000 steps after its
best read or at 30,000 (none reached it), kept at its best read. B at 1x
reads 0.306 here against finding 257's 0.303, and C 0.488 against 0.492
(other training rule). None of this is a guard (rule 28): the numbers are
bounds.

## The reads

    held-out chat (val_chat.bin, eleven non-touching blocks), 10,000 places, next word right
                            1x        4x        10x
      A  the net alone      0.493     0.493     0.493
      B  the head alone     0.306     0.423     0.464
      C  net and head       0.488     0.507     0.524
      C - A                 -0.5      +1.4      +3.2
        paired              489:538   629:485   853:536
      best step, B / C      1250/500  8250/2500 16750/12250
      corn_jr_260m_v4 (finding 257)                     0.644

    against the pre-registration
      S  C over A at 10x by 2.0 with a sign test       holds   +3.2, p 2e-17 (predicted +1 to +3)
      D  C - A grows by 1.0 or more, 1x to 10x         grows   +3.7 (predicted 0 / +0.5 to +1.5 / +1 to +3)
      W  the size at which B reaches C at 1x            none up to 10x (predicted the same)
      B by size                                         0.306 / 0.423 / 0.464 (predicted 0.30 / 0.36 / 0.42)
      R  C at 10x answers three or four of ten          about five of ten

## The replies at 10x, read by hand

    > hey how's it going           C  not too bad i've been keeping busy
    > do you like music            C  yeah i love music i play the guitar and sing
    > i finally finished my project at work
                                   C  that's fantastic i knew you could do it
    > can you tell me a joke       C  why did the chicken cross the road
    > i'm nervous about my exam tomorrow
                                   C  why what's wrong
    > what should i make for dinner tonight
                                   C  yeah i've been keeping up with my exercises and eating healthy foods
    > my dog has been sick all week
                                   C  i know son i miss her too
    > i can't sleep any ideas      C  well i think we need to focus on marketing our product better ...
    > it's raining again today     C  i'm glad to hear that dear it's important to get a good night's sleep

C ends every reply with the turn marker. Five of ten answer the opener, two
more touch its subject (food, sleep) without answering, three do not; at 1x
two of ten answered (finding 257). B at 10x: "the way", "i think" (twice),
"i don't know", "well the moon", and one on its subject ("the water is so
loud and there are so many people"); grammatical, mostly empty. The 260M
answered seven of ten (finding 257).

## What it licenses

* **Finding 257's failure was starvation.** With ten times the text the
  head both peaks later and lifts the net, and the lift grows with text.
* **The net is worth more than ten times this text to a small head.** B at
  10x is under C at 1x. But B is climbing faster: +15.8 against +3.6.
  Extrapolated -- not measured -- B passes A somewhere past 10x and may
  catch C after, so the net is a large head start whose value at larger
  scale is not settled by this read.
* **The listening began to come.** About half the replies answer the
  opener at 10x, from two of ten.
* **The 260M is still far ahead on chat**, 12 points.

**What it does not settle.** Any size past 10x; where B and C cross, if they
do. A head that can overrule the net's list or see its score differently.
The 1.2B net as the memory. Larger heads. Multi-turn conversation. Replies
from ten openers are a hand read, not a measure.

**Corrected by finding 263 (2026-11-20).** The held-out chat here (`val_chat.bin`) is inside the training stream: every held-out conversation sits about six times in the training text, and 0.987 of held-out places have a copy inside the 30x head-training windows. The numbers above are reads of seen text. On 250 freshly written exchanges the net alone reads 0.229, C 0.253, the mix of finding 262 0.269 and the 260M 0.360; C still leads the net alone and an equal head alone, at about half the size read here.
