# Pretrained on 500M stream words, the head beats the 20M

**Full result:** Against its pre-registration (49c7b2e), the head alone (B: 2 layers, width 512, no book) was trained from nothing on **500M words of the 5B stream outside the 400M slice**. Training windows started at random words, and every position was a target. It matches a reply to its message at **0.656 on set A and 0.560 on set B**, with three other exchanges before the message.

**Every row holds:**
- **PK:** over the 20M chat model, pooled over both sets, **+10.4** (108 : 56, p 6e-05). It is positive on each set: A **+4.4** (42 : 31), B **+16.4** (66 : 25, p 2e-05).
- **PZ:** with no lead-in it reads **0.680** on set A, +2.4 over its read with three exchanges. B 30x's gap there was −36.0, so starting windows at any word fixed that fault.
- **PN:** next word on set A is **0.237**, against B 30x's 0.229, with mean log loss **3.93 against 4.34**.
- **PC:** set A rises from **0.368 to 0.596 to 0.656** at 30M, 120M and 500M words.

The prediction was 0.65 to 0.72 on set A and 0.45 to 0.52 on set B. Set A landed inside it; set B came in above it. The head is still **24.4 points under the 260M on set A and 17.2 on set B** (pooled −20.8, from about −31 for B 30x in finding 268). It gains most on the harder, more varied set: broad text beat 30x repeated chat by **+16.8** there and +4.4 on set A. The curve flattened: +22.8 points from 30M to 120M words, +6.0 from 120M to 500M. Training loss went 4.71, 4.02, 3.61, 3.42, 3.23, 3.11 at 16M, 33M, 66M, 115M, 246M and 500M words.

**Cost:** 2026-11-21. Pre-registered (49c7b2e; a 1,000-step smoke disclosed there). Card under the lock: pretraining 2,334 s (215k words a second), the set-A read 61 s, the set-B read 79 s.

**The question** (owner, 2026-11-21: "Okay let's do it then up to 500M"; step 3 of the committee's plan, confirmed by it after finding 268).

## The instruments

    head.py --stage pretrain     see 'The head alone pretrained on the stream' in its docstring: 2,014 of 2,812 million-
                                 word cells (2.01B words) outside the slice; 257-word windows at random positions; lr 3e-4
                                 after 500 warmup steps then constant; 30,518 steps of 64 windows; saves at 30M / 120M /
                                 500M target words
    scratchpad step3_read.py     finding 268's matching (seed 5 draw of nine other messages; 0 and 3 exchanges, draw 6),
                                 next word on each set's fresh places with day lines dropped, the 20M and the 260M word by
                                 word; the pretrained head read left-aligned (a short context starts at position 0, as in
                                 training), B 30x right-aligned as before. Set A read on all three saves, set B once, on
                                 the 500M save.

**A deviation, found at the read.** The run used `VOCAB_K` (20,000) for the word count where the book and the earlier heads use 20,168: 168 everyday words ("cafe", "balcony", "babysitter") were added to the vocabulary after the stream's first 20,000. The head read them as unkept and never predicted them. They are 0.017% of the stream and 0.11% of the fresh replies. The read skips those places for every model alike, and B 30x sees them as unkept there. `pretrain` now takes the book's 20,168 (the next run's saves carry `_k20168`). None of this is a guard (rule 28).

## The reads

    reply matching                       set A                       set B
                                  no lead-in   3 exchanges    no lead-in   3 exchanges
      pretrained, 30M words          0.356        0.368            --            --
      pretrained, 120M words         0.608        0.596            --            --
      pretrained, 500M words         0.680        0.656          0.472         0.560
      B 30x (finding 262)            0.252        0.612          0.176         0.392
      20M chat (nano20m_v1_chat)     0.604        0.612          0.368         0.396
      260M (corn_jr_260m_v4)         0.892        0.900          0.652         0.732

    paired, 3 exchanges, the 500M save
      over the 20M      set A +4.4 (42 : 31, p 0.24)    set B +16.4 (66 : 25, p 2e-05)    pooled +10.4 (108 : 56, p 6e-05)
      over the 260M     set A -24.4 (5 : 66)            set B -17.2 (21 : 64)             pooled -20.8 (26 : 130, p 8e-18)
      over B 30x        set A +4.4 (49 : 38, p 0.28)    set B +16.8 (68 : 26, p 2e-05)    pooled +10.6 (117 : 64, p 1e-04)
      30M and 120M over the 20M (set A): -24.4 (p 2e-09), -1.6 (p 0.72)

    next word, day lines dropped        set A (4,334)              set B (7,852)
                                        right   mean log loss      right   mean log loss
      pretrained 30M                    0.173      4.677             --        --
      pretrained 120M                   0.211      4.182             --        --
      pretrained 500M                   0.237      3.931           0.138     5.372
      B 30x                             0.229      4.342           0.112     6.477

    against the pre-registration
      PK  pooled over the 20M +10.4, p 6e-05; A +4.4, B +16.4      holds
      PZ  no lead-in minus three, set A: +2.4 (within 5)           holds
      PN  next word, set A: 0.237 (at least 0.229)                 holds
      PC  set A 0.368 < 0.596 < 0.656                              rises

## The replies, read by hand (greedy, the 500M save, after three exchanges of the set)

    > I lost my keys again.                              oh no where did you last see them
    > I'm thinking about getting a tattoo.               really what made you decide to get a tattoo
    > Our team won the trivia night!                     that's amazing news congratulations
    > My flight got delayed by three hours.              that's great news i'm so happy for you
    > The wifi at my house is so slow.                   yeah it's pretty great
    > i am never lending anyone my camera again          why are you so upset
    > Her wedding invitation says no kids and I have a baby.   why do you want to marry me
    > kinda gutted i didn't get the promotion            why did you get the promotion
    > Could I get a recommendation for a podcast ...     yes you can get a podcast about history that you can get a podcast ...

On topic in about half (set A) and a third (set B). The commonest fault is the **feeling**, not the subject: it takes the subject from the message and answers good news to bad ("delayed by three hours" → "that's great news"). One reply loops.

## What it licenses

* **Broad text beats repeated chat for the head**, and most where the test is
  most varied: +16.8 on set B, +4.4 on set A, from the same architecture.
* **A two-layer head with no book, at 500M words, beats the 20M chat model on
  matching** (pooled +10.4; set A alone +4.4 is not significant, p 0.24). The 20M
  read about 73M words and this head about seven times that, so this is a point
  on a curve of words read, not a win of one design over another. It closes a
  third of the gap to the 260M on about a seventh of the 260M's text.
* **Starting windows at any word fixed the start-of-text fault** (no lead-in
  0.680 against 0.656 with one; B 30x lost 36 points there).
* **It slows**: +22.8 points from 30M to 120M words, +6.0 from 120M to 500M --
  but that +6.0 carries about +-4 points of noise at 250 exchanges, so how much it
  flattened is not measured (the skeptic, after this finding). Depth is the
  untested lever the committee named.

## What it does not license

* That the head matches the 260M on anything. It is 17 to 24 points under on
  matching.
* Anything about the book. This head never saw it; the add-on is the next arm.
* That the curve has stopped. Two saves past the knee do not fix its slope.
