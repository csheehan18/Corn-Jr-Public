# The 260M's edge over the book is reading the message

**Full result:** The read finding 272 named as next. The trained models were scored on the counted book's own next-word places: set C's reply places, 1,802 of 1,811 where every model's words line up. Each was scored again with the exchange's message replaced by another exchange's (seed 21).

| | fair log loss | top-1 |
|---|---|---|
| book system (book top 1,024 + small book + copy head) | 6.546 | 0.112 |
| 20M | 6.455 | 0.109 |
| pretrained head B (500M words, finding 269) | 6.037 | 0.116 |
| 260M | **5.631** | **0.176** |

**With the wrong message the 260M falls to 6.479 / 0.123**, about the book system's level. The message is worth 0.85 nats and **+5.3 points of top-1** to the 260M (140 : 45, p 1.5e-12). It is worth 0.45 / +1.6 to the head and 0.35 / +1.3 to the 20M.

So most of the 260M's lead over the counted book is its use of the message to choose words. Without the message it predicts chat replies only slightly better than the book does. That confirms finding 272 from the trained side: the book's wall is message reading, not the register of replies.

**Cost:** 2026-11-21, one read under the lock, 534 s (the 20M and the 260M twice each, with greedy decoding at every place).

**The question** (owner, 2026-11-21: "Yes, measure them"): where the book stands against the trained models on the same places, and whether their edge comes from the message.

## The instruments

    scratchpad measure_models.py   set C at the book's top 1,024 (fastbench 'c@1024'), reply places
      book, book system            fastbench.select (fair log loss eps 0.01, top-1 and rank per word)
      head B pre500M               head_B_pre500m_w512l2.pt, its 20,000 words over the full vocabulary, fed the place's
                                   own 256 words before it (the bench's history); the book's 168 later words count
                                   as off its list
      20M, 260M                    nano20m_v1_chat, corn_jr_260m_v4; each exchange's text in the corpus's chat format
                                   after the three exchanges before it in the fresh file (fresh_chat_c.text's order
                                   and day lines); a word's log p = the sum of its pieces' (a piece credited to the
                                   word holding its first letter or digit); top-1 = the word greedy decoding writes
                                   there (four pieces); a place kept where the BPE word matches the bench's gold
                                   (1,802 of 1,811)
      the control                  the message between the place's last 'user' and 'say' replaced by another
                                   exchange's (seed 21), in the history (book, head) and in the text (20M, 260M); the
                                   book system's small book and copy head also given that message's index

## The reads

    1,802 reply places            fair    top-1   top-5   MRR     first word   | wrong message: fair  top-1
      book alone (top 1,024)      6.769   0.102   0.245   0.176   0.004        | (not a control, below)
      book system                 6.546   0.112   0.252   0.182   0.004        |   6.766   0.100
      20M                         6.455   0.109                   0.043        |   6.802   0.097
      head B pre500M              6.037   0.116   0.279   0.197   0.030        |   6.488   0.100
      260M                        5.631   0.176                   0.039        |   6.479   0.123

    what the message is worth (wrong minus right)
      book system                 fair +0.220   top-1 +1.1 (36 : 16, p 0.0078)   a lower bound, below
      20M                         fair +0.346   top-1 +1.3 (59 : 36, p 0.023)
      head B pre500M              fair +0.451   top-1 +1.6 (66 : 38, p 0.0078)
      260M                        fair +0.847   top-1 +5.3 (140 : 45, p 1.5e-12)

The reply's first word, where nothing of the reply exists yet: the 260M writes it right at 0.039 with the message and **0.000** without. The book reads 0.004 either way.

## What it licenses

* **The 260M's lead over the counted book on next words is mostly message reading.** Swap the message and its lead shrinks from 0.92 fair and 6.4 points of top-1 to 0.07 and 1.1.
* **On next words the book system stands level with the 20M** (6.546 / 0.112 against 6.455 / 0.109). It is behind the head on log loss and level with it on top-1.
* **Message reading grows with the trained model**: worth 0.35 nats to the 20M, 0.45 to the head, 0.85 to the 260M. The counted book's small book and copy head carry at least 0.22.
* With finding 272, **the route to the 260M's next word runs through reading the message.** No counted design has done that beyond copying; trained pieces do.

## What it does not license

* A control for the book alone. Its word lists were scored once, with the real message, so the swap cannot reach them (the 0.000 is the instrument). For the same reason the book system's 0.22 counts only its small book and copy head, and is a lower bound.
* An exact comparison of top-1 across kinds. The book and head take the argmax over words; the 20M and 260M take the word greedy decoding writes. Their word log p sums pieces without the next word's boundary.
* Equal context. The 260M saw three exchanges before each one; the book and head saw 256 words. If anything this understates the BPE models.
* Anything beyond set C, a single hand's 250 exchanges (finding 272: about 330 development variants on it). Sets A and B were not opened.
