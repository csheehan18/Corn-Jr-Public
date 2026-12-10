# Telling the head how sure the net is changes nothing

**Full result:** The head choosing from the 400M counted net's 64 best words (C, finding 259's size and rate, 30x) was given the net's match state where it chooses -- `tune.state_fine`'s twenty states, as a vector added to its state and as the net's weight and the rank bias by state. On the same 10,000 held-out chat places it reads **0.546 against 0.545** without it: **row M does not hold** (+0.1, paired 458 : 452, p 0.87; predicted +0.5 to +1.5). Split by the net's four match states, the state helped nowhere (+0.2 where a run of four was met, -0.8 at three, -1.1 at two, +0.7 where none was met). The same split says **where the net's value lives**: where a run of four was met -- **75 %** of chat places -- C reads 0.567 against 0.526 for the equal head alone at width 512 (finding 260), a lead of 4.1; at a run of three, two only, or none (25 %) the head alone matches or beats C (0.483 / 0.526 / **0.461** against 0.480 / 0.525 / 0.437). The right word is in the net's top 64 at 0.93 to 0.97 in every state, so C's ceiling is not what holds it anywhere. Read by hand, C with the state answers four of ten openers and a fifth plausibly, as before.

**Cost:** 2026-11-20, 20:39 to 21:03, **pre-registered** in `scripts/booknet/head.py`'s docstring (committed 5ff2954, before any head with the state was trained). `Book.states` is equal to `tune.state_fine` on the full parts at all 20,480 places of a piece and takes 0.13 s a piece (`--stage statecheck`, 27 s); the 31,522,816 training places took 73 s and are cached. Card under the lock: the run 465 s (training 386 s), the split by state 30 s (a scratch script reading the saved heads), a 250-step smoke 157 s.

**The question** (owner, 2026-11-20: "Let's show the head the books match
state"). Finding 260: neither width nor depth lifts C, so its limit is in what
it is given; finding 256 put the net's weakness where no run was met.

## The instruments

    scripts/booknet/head.py --stage scale --sizes 30 --cap 60000 --modes C --state
    scripts/booknet/head.py --stage statecheck
    scratchpad split_state.py   the saved heads read on the same places, split by state (not committed)

The head's state parts start as the stateless head (the vector at zero, the
net's weight one and the rank bias zero in every state), so it can only move
from finding 259's C if the state helps in training. Everything else is
finding 259's rule. None of this is a guard (rule 28): the numbers are bounds.

## The reads

    held-out chat, 10,000 places, next word right, 30x, split by the net's match state
                          share   A net   in top 64   B 2x256   B 2x512   C 2x256   C state   C 2x512
      run of four met     0.746   0.525     0.970      0.495     0.526     0.567     0.569     0.571
      run of three        0.134   0.417     0.934      0.436     0.483     0.480     0.472     0.482
      two only            0.065   0.414     0.943      0.477     0.526     0.525     0.514     0.531
      no run met          0.055   0.330     0.942      0.426     0.461     0.437     0.444     0.461
      all                 1.000   0.493     0.962      0.482     0.517     0.545     0.546     0.551

    B 2x512 and C 2x512 are finding 260's heads at lr 3e-4.

    against the pre-registration
      M   C with state over C at 30x by 1.0 with a sign test     does not hold   +0.1 (458 : 452, p 0.87)
          the gain where no run was met (predicted to carry it)   +0.7

## The replies, read by hand

Four answer the opener ("not too bad just getting ready for my day", "yeah i
love music", "that's great news asia i'm really proud of you", the chicken
joke), one touches it ("hey how was your day" to the beach), five miss --
among them "well i think you're really pretty and i would love to get to know
you better" to can't sleep and a run-on about a health facility to the exam.

## What it licenses

* **The head already reads the net's certainty.** The spread of the 64
  scores carries it; stating it adds nothing in any state.
* **The net's lead is a memory of runs of four.** All of C's advantage over an
  equal head alone is where the net met a run of four, and there it is 4.1
  points; where it met less, a head alone at width 512 is as good or better.
  This is finding 256's matched-run lead seen through the head.
* **A bigger net should pay where this one does.** More text counted means
  more places with a run of four met -- the share where the net adds. That is
  the case for the 1.2B net under a head, untested here.

## What it does not license

* That the state could not help a head that also sees the state in its input
  sequence (only the choosing place was given it).
* Anything measured on the 1.2B net.

**Corrected by finding 263 (2026-11-20).** The held-out chat here (`val_chat.bin`) is inside the training stream: every held-out conversation sits about six times in the training text, and 0.987 of held-out places have a copy inside the 30x head-training windows. The numbers above are reads of seen text. On 250 freshly written exchanges the net alone reads 0.229, C 0.253, the mix of finding 262 0.269 and the 260M 0.360; C still leads the net alone and an equal head alone, at about half the size read here.
