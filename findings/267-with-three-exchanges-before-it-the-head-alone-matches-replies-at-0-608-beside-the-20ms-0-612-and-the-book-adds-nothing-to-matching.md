# Given context, the word head matches like the 20M; book adds nothing

**Full result:** Finding 265's reply-matching ruler started every text at the message, and the heads never trained on a text that starts at position 0. **With three other fresh exchanges placed before the message** (the same three for all ten messages of a reply, none of them a reply or message under test), the head alone trained on finding 262's 30x chat (B 30x, which never sees the book) matches at **0.608, up from 0.252**. The 20M chat model reads **0.612** and the 260M **0.900**. Read by hand, B with no lead-in answers every opener with "no way i'm not being ..."; with the lead-in it answers on topic ("i'm sorry to hear that what kind of dog is it"). **The book does not help matching.** Its list holds C 30x to 0.344. Mixing it into B 30x lowers the score to 0.552, and mixing it word by word into a token model never raises it: 20M at λ 0.5 −8.4 (13 : 34, p 0.003), λ 0.9 −3.2 (p 0.13); 260M at λ 0.5 −2.4, λ 0.9 +0.0. The heads trained on 6.3M words stay low with the lead-in too (B 0.152, C 0.208, U 0.248), so finding 266's verdict holds. In the message-aware head, copying adds **+2.4 (6 : 0, p 0.03)** and roles **+3.2 (12 : 4, p 0.08)**. Its gate sends only 0.04 to 0.06 of its weight to copying, and its listed bonus and gate bias barely moved from where they started.

**Cost:** 2026-11-21, not pre-registered (the committee chose the reads after finding 266, before any was made). Card under the lock: the read 139 s, the hand-read 50 s.

**The question** (owner, 2026-11-21: "Yes do step 2.5 then review with the committee afterwards"). Was finding 265's ruler fair to the heads? Does the book add anything to a model that already reads the message? What do U's parts do?

## The instruments

    scratchpad step25.py       reply matching as finding 265 (seed 5 draw of nine other messages, 250 fresh exchanges,
                               sum of log p over the reply's words, floor 1e-9), three ways: 'short' (265's: text starts
                               at the message), 'prefixed' (three other fresh exchanges first, drawn with seed 6, never
                               the reply's own nor any of its ten messages), and 'prefixed, off-list dropped' (a place
                               whose word is off the book's 64 under any of the ten messages is left out of all ten:
                               0.226 of places).
                               Token models are scored by word: each piece goes to the word holding its first letter,
                               and a word's log p is the sum of its pieces. The 20M reads 0.600 here against 265's
                               piece-level 0.608, and the 260M 0.892 against 0.916, so the alignment holds.
                               U's take-apart: copy off = the generative branch's distribution alone; roles off = the
                               role and since embeddings zeroed.
    scratchpad step25_hand.py  greedy replies from B 30x and U clean to the ten openers, alone and after three fresh
                               exchanges

Host-memory 400M book (identical lists, row P). None of this is a guard (rule 28).

## The reads

    reply matching (chance 0.10, +-0.03)        short (265)   prefixed   prefixed, off-list dropped
      book alone                                   0.216        0.220         0.180
      B 30x (no book)                              0.252        0.608         0.480
      C 30x                                        0.272        0.344         0.360
      mix 30x (finding 262)                        0.308        0.552         0.444
      C reply-weighted (264)                       0.268        0.272         0.268
      mix reply-weighted (264)                     0.372        0.504         0.416
      B clean (266)                                0.132        0.152         0.144
      C clean                                      0.220        0.208         0.188
      mix clean                                    0.228        0.200         0.180
      U clean                                      0.252        0.248         0.208
        copy off                                   0.232        0.224         0.192
        roles off                                  0.264        0.216         0.184
      U recited                                    0.264        0.260         0.212
      20M chat (nano20m_v1_chat)                   0.600        0.612         0.476
        + book, lam 0.5 / 0.7 / 0.9                0.540 0.572 0.600   0.528 0.560 0.580   0.420 0.448 0.472
      260M (corn_jr_260m_v4)                       0.892        0.900         0.748
        + book, lam 0.5 / 0.7 / 0.9                0.848 0.868 0.884   0.876 0.888 0.900   0.708 0.716 0.744

    paired, prefixed
      20M + book over 20M      lam 0.5 -8.4 (13 : 34, p 0.003)   0.7 -5.2 (10 : 23, p 0.035)   0.9 -3.2 (7 : 15, p 0.13)
      260M + book over 260M    lam 0.5 -2.4 (7 : 13, p 0.26)     0.7 -1.2 (p 0.61)             0.9 +0.0 (4 : 4)
      mix reply-weighted over 20M     -10.8 (31 : 58, p 0.006)
      U clean over mix clean          +4.8 (28 : 16, p 0.10)
      U clean over U recited          -1.2 (16 : 19, p 0.74)
      U clean over copy off           +2.4 (6 : 0, p 0.031)
      U clean over roles off          +3.2 (12 : 4, p 0.077)
    (off-list dropped: same signs, smaller; 20M + book at lam 0.9 -0.4, 260M + book at lam 0.9 -0.4)

    U clean on the fresh next-word places (day lines dropped)
                      p(copy)   copy weight on message words   on the right word, where in view (even spread)
      reply words      0.038              0.638                        0.034 (0.013)
      message words    0.063              0.557                        0.114 (0.017)
      next word: U 0.231, copy off 0.219
      learned: on_list 6.15 (from 6.0), w_book 0.80 (from 1.0), gate bias 2.00 (from 2.0), |role| 0.26 and
               |since| 2.06 (from 0)

## The replies, read by hand (greedy, no repeat penalty)

    > my dog has been sick all week
        B alone      no way i'm no matter what if i'm saying
        B prefixed   i'm sorry to hear that what kind of dog is it
    > i finally finished my project at work
        B alone      no way i thought you said to
        B prefixed   congratulations what was the project
    > i'm nervous about my exam tomorrow
        B alone      i can be ridiculous in a classroom and not being a little bit
        B prefixed   why are you so worried you've been studying hard and you know the material
        U prefixed   that's great i'm sure you'll be a great asset to the team
    > do you like music
        B prefixed   yes i love music
        U prefixed   yeah i love music it's my favorite thing in the world
    > it's raining again today
        B prefixed   yeah i know it's been really hot lately
        U prefixed   oh i just wanted to say how much i appreciate you and how much i appreciate you and ...

With the lead-in, B answers 7 or 8 of the ten openers on topic. Without it, it answers none. U clean
answers about half either way, and loops on two.

## What it licenses

* **Finding 265's ruler measured the start of the text, not the heads.** Its
  0.22 to 0.37 for the heads (and its "60 points under the 260M") are
  superseded by the prefixed column. The 20M and the 260M barely move, because
  they trained on texts that start at the message.
* **A small word-level head with no book, trained on the 30x chat, reads the
  message like the 20M chat model.** B 30x 0.608 against 0.612, prefixed. It is
  still 29 points under the 260M.
* **The book adds nothing to matching.** It lowers B (0.608 to 0.552 in the
  mix) and both token models at every weight tried. Its list caps a head that
  chooses from it (C 30x 0.344). The book is a next-word aid. Whether a reply
  belongs to its message is the neural part's job.
* **U's copy and roles do something small and real-looking** (+2.4 at 6 : 0;
  +3.2 at p 0.08), but the head barely trained them: the gate sits at its
  start value and copies 4 to 6%.

## What it does not license

* That the head alone beats or matches the 20M on anything else. Next-word on
  fresh text is finding 265's.
* That the heads read at 6.3M words were held back by the ruler. They stay low
  with the lead-in, so the amount of text still decides it there (finding 266).
* That B 30x's 0.608 comes from clean data. Its training chat sits in the
  book's text at 0.61 (finding 265), and the fresh exchanges sit outside both.
* That the book could not help a head trained to use it with context. C and U
  learned to lean on its list. B was never offered it.
