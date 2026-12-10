# A bigger head lifts the head alone, not the net and head

**Full result:** At 30x finding 257's chat windows, on finding 259's saved shortlists and the same 10,000 held-out chat places, finding 259's head (2 layers, 256 wide) was made **wider** (2 x 512, the body 4x) and **deeper** (4 x 256, the body 2x). The head alone (B) gains: **0.482 -> 0.513** at width 512 (row GB +3.1, paired 940 : 629, p 4e-15), 0.517 at width 512 and a third of the learning rate. The head choosing from the counted net's 64 best (C) does not: at width 512 and finding 259's rate it **failed to train** (0.499, its best read at step 8,500, the head alone above it by 1.4); at a third of the rate it reads **0.551 against 0.545** (row G +0.5, paired 567 : 512, p 0.1 -- does not hold, needed +1.0); at depth 4 it reads **0.539** (row G4 -0.6, 450 : 510, p 0.06 -- does not hold). Predicted +1 to +2 for width and +0.5 to +1.5 for depth: both wrong. At equal width and rate the net adds **3.4** over the head alone (0.551 against 0.517), against 6.3 at finding 259's width -- so part of what the net gave the small head was size the head did not have. Every C here still holds over the net alone by 4.6 to 5.8 points. Read by hand, C answers three to five of ten openers at every size, as at finding 259; B at width 512 answers none.

**Cost:** 2026-11-20, 19:02 to 20:24, **pre-registered** in `scripts/booknet/head.py`'s docstring: width at 497e78b, before any wider head was trained; depth at b229909, before any deeper head was trained. The learning-rate run and the head alone at that rate were the cause probe for the failed C, run after the wider read and named as such in b229909. Card under the lock: the wider pair 1,412 s (B 930 s, C 407 s); C at lr 3e-4 714 s (640 s training); B at lr 3e-4 1,392 s (1,338 s training; the run then stopped at a summary row that assumed a C head -- fixed ddc08c0 -- so its paired row and replies were not printed); C at depth 4 535 s (460 s training). No shortlists were worked out: all 30x pieces loaded from C: in 9 s.

**The question** (owner, 2026-11-20: "I'd like to make widen the heads", then
"Could it be a layer count? Like extending it to 4?"). Finding 259: three
times the text bought C +1.7 and B +2.1, and both heads stopped far under the
step cap, so the head's size was the suspect.

## The instruments

    scripts/booknet/head.py --stage scale --sizes 30 --cap 60000 [--width 512] [--layers 4] [--lr 3e-4] [--modes B|C]

Finding 259's rule exactly -- the same 246,272 windows and saved shortlists,
AdamW, 64 windows a step, bf16, compiled, read on the stopping windows every
250 steps, stopped 2,000 steps after the best read -- with the head's size,
rate and which heads to train set from the command line. Each run read
finding 259's saved narrow heads again on the same places for the paired rows
G, GB and G4; they read 0.545 and 0.482 again, as in finding 259. From
b229909 a run prints its loss and stopping read every 1,000 steps. None of
this is a guard (rule 28): the numbers are bounds.

## The reads

    held-out chat (val_chat.bin, eleven non-touching blocks), 10,000 places, next word right, 30x
                                  B (head alone)   C (net and head)   best step B / C   stopping read C
      2 x 256, lr 1e-3 (fdg 259)      0.482           0.545            23250 / 18000      0.619
      2 x 512, lr 1e-3                0.513           0.499            17500 /  8500      0.574
      2 x 512, lr 3e-4                0.517           0.551            26000 / 14500      0.625
      4 x 256, lr 1e-3                  --            0.539              -- / 15750      0.619
      A  the net alone                0.493
      corn_jr_260m_v4 (finding 257)   0.644

    against the pre-registrations
      G   C 2x512 over C 2x256 by 1.0 with a sign test    does not hold   lr 1e-3: -4.6 (396 : 854); lr 3e-4: +0.5 (567 : 512, p 0.1)
      GB  B 2x512 over B 2x256                            +3.1 (940 : 629, p 4e-15)
      X   C 2x512 over B 2x512 by 2.0                     lr 1e-3: -1.4 (1154 : 1290) -- does not hold; lr 3e-4: +3.4 (means only)
      G4  C 4x256 over C 2x256 by 1.0 with a sign test    does not hold   -0.6 (450 : 510, p 0.06)
      C over A                                            +0.7 / +5.8 / +4.6 (lr 1e-3 wide / lr 3e-4 wide / deep)

**The failed wide C.** At finding 259's rate the 512-wide C peaked at step
8,500 at 0.574 on the stopping windows and stopped; a 250-step smoke of the
same head had already read 0.491 held out. At a third of the rate the same
head read 0.580 by step 1,000 and climbed steadily to 0.625 at 14,500. The
head's own word score (its embedding against its state) grows with width
while the net's score term does not; the narrower rate was enough, and no
other change was tried. B at width 512 trained at either rate (0.513, 0.517).

## The replies, read by hand

C at 2 x 512, lr 3e-4: four answer the opener ("not too bad just trying to
stay busy", "yeah i love music it's one of my favorite things to do", "that's
great news congratulations", the chicken joke), two touch it ("hey how was
your day" to the beach, "really why" to the sick dog), four miss ("well you
could always help me with my math homework" to can't sleep). C at 2 x 512,
lr 1e-3 -- the failed one -- reads as well or better: five answer, two touch.
C at 4 x 256: three answer, two touch ("that's great news how much did you
sell it for", "why do you think that is"), five miss. B at 2 x 512 answers
none ("i don't have the right hand side of the fence"). Finding 259's narrow C
answered five and touched one. The next-word score and the hand read do not
move together here: the failed wide C is the worst by score and among the
best by hand.

## What it licenses

* **The head's size is not what holds C at about 0.55.** Four times the body
  in width and twice in depth move C by +0.5 and -0.6, neither real. Whatever
  limits the net and head is in what the head is given: the shortlist (the
  right word in the top 64 at 0.962, finding 257), what of the net it sees
  (scores and rank, not the net's match state), or the net itself.
* **Part of the net's lead was the small head's poverty.** At width 512 the
  head alone gains 3.1 to 3.5 and passes the net alone (0.517 against 0.493);
  the net's lead over an equal head falls from 6.3 to 3.4.
* **A wider C needs a lower rate.** At lr 1e-3 the 512-wide C stalls early;
  a run that changes width and not rate can read as the opposite of the truth.

## What it does not license

* That depth or width never helps C: one seed each, one rate for depth, and
  4 x 512 was not run.
* Anything about the 1.2B net under a head: not tested.

**Corrected by finding 263 (2026-11-20).** The held-out chat here (`val_chat.bin`) is inside the training stream: every held-out conversation sits about six times in the training text, and 0.987 of held-out places have a copy inside the 30x head-training windows. The numbers above are reads of seen text. On 250 freshly written exchanges the net alone reads 0.229, C 0.253, the mix of finding 262 0.269 and the 260M 0.360; C still leads the net alone and an equal head alone, at about half the size read here.
