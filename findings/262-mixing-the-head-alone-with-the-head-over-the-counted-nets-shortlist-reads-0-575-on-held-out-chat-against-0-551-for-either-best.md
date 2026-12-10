# Mixing the two heads lifts chat to 0.575

**Full result:** Finding 260's two heads at width 512 and lr 3e-4 -- the head choosing from the 400M counted net's 64 best words (C, 0.551) and the same-sized head predicting from all words (B, 0.517) -- read together with no training: the guess at a place is the top word of lam * p_C + (1 - lam) * p_B. lam was chosen on the 512 stopping windows (0.6) before the held-out read. On the same 10,000 held-out chat places the mix reads **0.575**: **row MX holds**, +2.4 over C, paired **456 : 217**, p 2e-20 (predicted +1 to +2, lam 0.6 to 0.7). It gains in every match state of the net: +2.2 where a run of four was met (0.593 against 0.571), +3.8 at three, +2.6 at two only, +1.3 where none was met -- the prediction that the gain would sit mostly where no run of four was met is wrong. The best lam on the held-out places would have been 0.5 (0.578); the reported number is lam 0.6's. The mix is 6.9 points under the 260M (0.644), from 12 at finding 258's 10x. Read by hand, its replies answer four or five of ten openers, as C's do: the score moved and the replies did not.

**Cost:** 2026-11-20, 21:12 to 21:20, **pre-registered** in `scripts/booknet/head.py`'s docstring (committed c6c8eff, before any mix was read). Card under the lock: the read 31 s, the replies 33 s (scratch scripts reading the saved heads; not committed).

**The question** (owner, 2026-11-20: "Let's combine"). Finding 261: C leads
the equal head alone where the net met a run of four and the head alone
matches or beats C elsewhere; paired, each is right where the other is wrong
at hundreds to thousands of places.

## The instruments

    scratchpad mix_heads.py     lam on the stopping windows, then the held-out read, paired and split by state
    scratchpad mix_replies.py   the ten openers, the mixed guess at every word, greedy

p_C is C's softmax over the net's 64 candidates, p_B is B's softmax over all
20,168 words, so the mix can pick a word outside the shortlist when B is sure
of it. The stopping windows carry finding 257's shortlists; the held-out
places, shortlists and states are worked out as in finding 261. None of this
is a guard (rule 28): the numbers are bounds.

## The reads

    stopping windows (512 windows, 65,536 places), by lam
      0.0 0.548   0.2 0.585   0.4 0.620   0.5 0.630   0.6 0.634   0.7 0.633   0.8 0.631   1.0 0.625
    held-out chat (10,000 places), by lam -- printed after lam was fixed
      0.0 0.517   0.2 0.549   0.4 0.572   0.5 0.578   0.6 0.575   0.7 0.569   0.8 0.564   1.0 0.551

    held-out chat, split by the net's match state
                          share     B       C      mix (lam 0.6)
      run of four met     0.746   0.526   0.571   0.593
      run of three        0.134   0.483   0.482   0.520
      two only            0.065   0.526   0.531   0.557
      no run met          0.055   0.461   0.461   0.474
      all                 1.000   0.517   0.551   0.575

    against the pre-registration
      MX  the mix over C by 1.0 with a sign test     holds   +2.4 (456 : 217, p 2e-20; predicted +1 to +2)
          lam                                         0.6 (predicted 0.6 to 0.7)
          gain mostly where no run of four was met   no -- +2.2 / +3.8 / +2.6 / +1.3 by state

## The replies, read by hand

    > hey how's it going                 not too bad just trying to stay busy
    > i just got back from the beach     no way that's amazing
    > i finally finished my project at work
                                         that's great news congratulations
    > can you tell me a joke             why did the chicken cross the road
    > do you like music                  yeah i love music it's my passion how could you do this to me
    > i can't sleep any ideas            well you could always help me with my math homework ...
    > i'm nervous about my exam tomorrow yeah i'm really excited about it too it's a big decision

Four answer, a fifth starts to and turns, five miss -- C alone at the same size
answered four and touched two (finding 260).

## What it licenses

* **The two heads err differently everywhere, and averaging them is worth 2.4
  points for nothing.** Every saved pair of heads can be read this way; it is
  the best held-out chat number of the counted net so far.
* **The owner's 0.570 line** (set for C at 30x, before finding 259's read) is
  passed by the mix, not by C alone: the line's bet -- the 1.2B net under a
  head beating the 260M -- is no better tested by this than before.
* **Next-word score and replies have come apart.** Findings 259 to 262 moved
  the score from 0.528 to 0.575; the replies answered about five of ten at
  every step.

## What it does not license

* That lam generalises: chosen on 512 windows, one pair of heads.
* Anything about the 1.2B net.

**Corrected by finding 263 (2026-11-20).** The held-out chat here (`val_chat.bin`) is inside the training stream: every held-out conversation sits about six times in the training text, and 0.987 of held-out places have a copy inside the 30x head-training windows. The numbers above are reads of seen text. On 250 freshly written exchanges the net alone reads 0.229, C 0.253, the mix of finding 262 0.269 and the 260M 0.360; C still leads the net alone and an equal head alone, at about half the size read here.
