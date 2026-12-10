# A counted trigger table lifts next words, not message reading

**Full result:** Against its pre-registration (f3b7db2), a **trigger table** was counted over the 987,383 distinct exchanges of the de-duplicated chat. It holds each message word's 256 strongest reply words by PPMI, built in 61 s with no training. At reply places, each message word votes on the 400M book's 64 candidates (plus 8 top-voted words off its list), weighted by its rarity, at a weight of 0.5 chosen on 2,000 held-out clean exchanges.

- **TN holds:** next word right at reply places, pooled, **+0.8** (146 : 82, p 3e-05); set A +0.5, set B +1.0.
- **TL fails:** reply-place log loss on set A down **0.096**, short of 0.15; set B down 0.131.
- **TM fails:** matching, pooled, **+1.4** (33 : 26, p 0.43); set A 0.220 → 0.244, set B 0.204 → 0.208.
- **TF fails:** the book with the table is **−0.8** under a tf-idf cosine of message and reply that reads no text in order. On set B that floor alone matches at **0.292**, against the book with the table's 0.208.
- **TS reads topic:** on replies with their words shuffled, the table's matching gain is **+6.8** on set A (true +2.4) and +3.0 pooled (true +1.4).

The gain is in common words: right **+0.7 / +1.9 under rank 500**, **−0.4 / −0.7 at or over it**. Rare-word log loss gets slightly worse.

By hand, the table pulls the message's subject into the reply ("what kind of tattoo are you thinking about"). But it also votes against stopping, so greedy replies run on past where the book alone ended. Counted association adds a little word choice and no message reading.

**Cost:** 2026-11-21, pre-registered (f3b7db2). Card under the lock: counting 67 s, the weight 26 s, the set-A read 242 s, the set-B read 359 s.

**The question** (owner, 2026-11-21: "could the book be doing more to help itself? ... an algorithm ... that mimics attention inside of our book ... bypassing the training"; "Let's do the trigger table"). All four of the committee proposed this design.

## The instruments

    scripts/booknet/triggers.py   see its docstring: the 'user' / 'say' exchanges of dedup_set's chat, each distinct
                                  exchange once (987,383; 2,000 clean ones held out); 163,989,133 (message word, reply
                                  word) pairs; PPMI with count >= 5 and reply probability smoothed ^0.75, top 256 per
                                  message word (965,747 kept pairs; 0.725 of words trigger something); at a reply
                                  place T(w) = rarity-weighted mean PPMI from the message's words; the book's 64 plus 8
                                  off-list words scored log p_book + gamma T
    triggers.py tune              gamma over 0 .. 4 on 25,166 held-out reply places: 0 2.4705, 0.25 2.4402,
                                  0.5 2.4385 (chosen), 1 2.5064, 4 4.0016 (log loss); right 0.501 -> 0.511 at 0.5
    scratchpad step4_read.py      reply-place next word on each set's fresh text (right and log loss, under / at or
                                  over word rank 500); matching with three exchanges before (draw 6), true replies and
                                  shuffled (seed 12, one order a reply); the tf-idf floor (each side's distinct kept
                                  words, idf from the table's exchange counts, ties broken at random); greedy replies

The table's strongest partners, read: sick → symptoms flu sick germs fever ill strep; promotion → promotion suited earned position promoted manager; sorry → okay fault accidents happen understand forgive; dinner → spaghetti dinner potatoes cooking roast meal; delayed → sent delayed contacts nobody done text yet flight. None of this is a guard (rule 28).

## The reads

    reply-place next word        set A (2,484; 0.212 rank >= 500)          set B (5,250; 0.338 rank >= 500)
                                 right (common / rare)   log loss          right (common / rare)   log loss
      the book alone             0.227 (0.267 / 0.080)    6.765            0.115 (0.157 / 0.032)   10.507
      the book + the table       0.232 (0.274 / 0.076)    6.669            0.125 (0.176 / 0.025)   10.376
      right                      +0.5 (50 : 38, p 0.24)                    +1.0 (96 : 44, p 1e-05)

    matching, three exchanges    set A                  set B                  pooled
      the book alone             0.220                  0.204
      the book + the table       0.244 (+2.4, 17 : 11)  0.208 (+0.4, 16 : 15)  +1.4 (33 : 26, p 0.43)
      shuffled replies           0.152 -> 0.220 (+6.8, p 0.046)   0.136 -> 0.128 (-0.8)   +3.0 (57 : 42, p 0.16)
      tf-idf floor               0.176                  0.292                  book + table over it -0.8 (p 0.79)

    against the pre-registration
      TL  reply log loss, set A: -0.096 (needed -0.15)          fails
      TN  reply next word right, pooled: +0.8, p 3e-05          holds
      TM  matching, pooled: +1.4, p 0.43 (needed +5)            fails
      TF  over the tf-idf floor, pooled: -0.8 (needed +5)       fails
      TS  shuffled gain over true gain: +3.0 against +1.4       topic

## The replies, read by hand (greedy, after three exchanges)

    > I'm thinking about getting a tattoo.
        book    that's great congratulations
        +table  that's great what kind of tattoo are you thinking about i'm thinking about how i'm going to get it ...
    > My flight got delayed by three hours.
        book    that's great what made you decide to pursue a career in music music but ...
        +table  that's great what are you going to do about it
    > The baby finally slept through the night.
        book    oh that's great how did you do it          +table  (the same)
    > My hands are always cold.
        book    oh no that's not good how are you feeling about it
        +table  oh no that's not good how are you feeling about it i'm feeling pretty good about it ...
    > kinda gutted i didn't get the promotion
        book    well william it's been really tough these past few weeks ...
        +table  i know me too i feel like i can really be myself around you ...

The table puts the message's subject into the reply about as often as it runs past the end of a turn. A vote is the same at every place of a reply, so content words are pushed up where 'end' is the right word. Both versions sometimes write a tool trace into a reply ("call name resolve date"), because the chat they counted holds them.

## What it licenses

* **Counted message-to-reply association does not let the book read the
  message.** Matching moves +1.4 and does no better than a plain overlap score
  that reads no word order. On the harder set the overlap score alone beats the
  book with the table.
* **What the table adds is word choice in common words** (+0.8 next words
  right, pooled), with a little less log loss; rare words get no better.
* **What it detects is topic**: it gains more on shuffled replies than on real
  ones (set A).
* With finding 269, **the trained head remains the only route found to message
  reading** (0.656 / 0.560 against the book with the table's 0.244 / 0.208).

## What it does not license

* That no counted mechanism can read the message. A table whose vote depends on
  the reply place (first word against later, or stopping) is untested, as are
  count-based word vectors that let similar words share evidence.
* That the table cannot help the head. It was added only to the book here.
