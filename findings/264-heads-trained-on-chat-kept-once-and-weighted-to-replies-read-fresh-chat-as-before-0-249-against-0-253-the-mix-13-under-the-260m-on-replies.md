# Chat kept once and reply weighting leave fresh chat unchanged

**Full result:** The head that chooses from the 400M counted net's 64 best words (C, width 512, lr 3e-4), trained on the 133 chat cells with **every conversation kept once** (1.08M of 4.02M, 44.47M words, 156,160 windows at 19x) instead of finding 260's 30x windows -- which were mostly copies -- reads the 250 fresh exchanges of finding 263 at **0.249 against 0.253**: row **DD fails** (-0.4, paired 151 : 169, p 0.34; predicted +0.5 to +1.5). The same head with **reply words weighted 3** in the loss and stopped on reply words reads replies **0.243 against 0.236** and messages 0.256 against 0.266: row **DR fails** (+0.6 on replies, 91 : 75, p 0.24; predicted +1 to +2) with the message cost predicted (-1.0, 41 : 60, p 0.07). Mixed with finding 262's head alone at lam 0.6 neither moves the mix: 0.270 and 0.266 against 0.269 (+0.1, p 0.80; -0.2 on replies, p 0.76). **On reply words every mix trails the 260M by about 13 points** (0.259 to 0.262 against 0.390; p near 1e-45). Read by hand on finding 257's ten openers the reply-weighted head answers six (the plain dedup head three or four, the 30x mix four or five) -- ten items, not a measurement.

**Cost:** 2026-11-20 21:37 to 2026-11-21 12:05, **pre-registered** in `scripts/booknet/head.py`'s docstring (committed 5641b49; amended to C only before any head trained, 1d99c32). Card under the lock, from each run's print: shortlists for 19,763,200 positions 3,393 s (cached; the second head reused them, 10 s); C dedup 11,750 steps in 477 s; C reply-weighted 12,500 steps in 492 s; the paired read 120 s. A first launch was stopped by the owner at night ("let's pause the training for now") after 11 shortlist pieces.

**The question** (owner, 2026-11-20, after finding 263's error split -- the mix 0.2 under
the 260M on message words and 12.9 under on reply words: "Yes let's retrain this
focusing on this"; then, 2026-11-21, "Let's only train the head with the book combo").

## The instruments

    head.dedup_set               the chat cells, each conversation's first copy kept (by its exact words), in stream
                                 order; a reply mask (after the first 'say' following the conversation's 'user');
                                 a WIN-word grid holding two turn boundaries, shuffled with seed 3
    head.fresh_held              finding 263's fresh exchanges, every usable place, split into reply and message words
    head.py --dedup              train on dedup_set; 512 of its windows are the stopping windows
    head.py --reply-weight 3     reply words weigh 3 in the loss; the stopping read counts reply words only
    scratchpad fresh_dedup.py    every head on the fresh places, the mixes at lam 0.6, the 260M, paired rows

The marker `<|say|>` and the English word `say` share the word form `say`, so a
message saying "say" starts its reply early in both the training mask and the
fresh split. The scratch script is not committed. None of this is a guard (rule
28).

## The reads

    250 fresh exchanges, 4,436 places (0.560 reply words), next word right
                              all      replies   messages
      A  the net alone       0.229     0.227     0.233
      B  30x (finding 260)   0.227     0.238     0.213
      C  30x (finding 260)   0.253     0.244     0.265
      mix 30x (finding 262)  0.269     0.261     0.279
      C  dedup               0.249     0.236     0.266
      mix dedup              0.270     0.262     0.280
      C  dedup, replies x3   0.249     0.243     0.256
      mix dedup, replies x3  0.266     0.259     0.276
      corn_jr_260m_v4        0.360     0.390     0.322

    against the pre-registration
      DD  C dedup over C 30x, all places            -0.4   151 : 169   p 0.34    does not hold (predicted +0.5 to +1.5)
      DR  C replies x3 over C dedup, reply words    +0.6    91 :  75   p 0.24    does not hold (predicted +1 to +2)
          ... on message words                      -1.0    41 :  60   p 0.07    (predicted -0.5 to -1)
      mix dedup over mix 30x, all places             +0.1   129 : 124   p 0.80
      the mixes against the 260M on reply words      -13.0 / -12.8 / -13.2, p 4e-45 to 8e-46

    the stopping windows (de-duplicated chat, never trained on): C dedup 0.618; C replies x3 0.229 counted over all
    places (its reply words only -- a different denominator, so the two do not compare)

## The replies, read by hand (greedy, no repeat penalty)

    > my dog has been sick all week        dedup: i know son it's hard but you have to keep going ...
                                           x3:    i'm sorry to hear that what happened
    > i'm nervous about my exam tomorrow   dedup: that's great honey i'm really proud of you
                                           x3:    why what's wrong
    > i finally finished my project at work
                                           dedup: i know honey i'm so proud of you
                                           x3:    that's great news how did you do it
    > i just got back from the beach       dedup: i know it's so frustrating
                                           x3:    how did you come to this decision

The reply-weighted head answers six of ten, the dedup head three or four; finding
262's mix answered four or five. Ten openers move by chance more than this.

## What it licenses

* **The copies in the 30x windows were not what held the head back on fresh
  chat.** With every conversation once, C reads the same; the unique text the
  copies hid is worth nothing measurable at this size.
* **Weighting replies trades message words for reply words at about one for
  one**, under the pre-registered size and without a sign-test hold either way.
* **The reply gap is not a training-mix problem the head can close.** Three
  heads trained three ways sit 12.8 to 13.2 under the 260M on fresh reply words.
  What finding 263's error split names -- the gap growing with the place in the
  turn, words past the commonest 50, copying from the message -- is where to look.

## What it does not license

* That reply weighting does nothing for replies: +0.6 at p 0.24 on 2,484 reply
  places is short of the line, not shown flat, and the hand read leans its way.
* Anything about the 1.2B net.
