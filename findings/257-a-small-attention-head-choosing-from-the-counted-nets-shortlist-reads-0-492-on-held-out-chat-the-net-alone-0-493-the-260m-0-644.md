# A small attention head adds nothing to the counted net on chat

**Full result:** The 400M counted net with its three class levels hands its 64 highest-scoring words and their scores to a small causal transformer over words -- 2 layers, 256 wide, 256 words of view -- that chooses among them (C), trained for under a minute on 1.1 million positions of chat-format text from cells the net never counted. On 10,000 held-out chat places (`val_chat.bin`) next word right reads: the net alone (A) **0.493**, the same transformer predicting from all 20,168 words (B) **0.303**, the net and the head (C) **0.492**, the 260M trained on the same text **0.644** and the 20M trained on other text 0.469 (both with their first piece a word start; 0.617 and 0.438 unrestricted). **Row H fails**: C against A is -0.1 points, paired 531 : 537, p 0.88 -- predicted +5 to +10. Row G holds by a wide margin, +18.9 (2538 : 647). Row Z: C is 15.1 points under the 260M (646 : 2161), against a predicted 3 to 10. The shortlist has the room the head did not use: the right word is in the net's top 5 at 0.784 and its top 64 at 0.962. Read by hand, C's replies are fluent chat that ends its own turn and mostly ignores what was said ("do you like music" -> "yeah i love music"; "what should i make for dinner tonight" -> "yeah i guess i am"); B's are word salad ("the fall from the fall from the fall"); the 260M's mostly answer the opener. So the fluency is the net's and the listening is missing. The training log names the likeliest cause: both heads read best on the stopping windows at their earliest reads (C 0.552 at step 500, best 0.555; B 0.370) and fell after while their training loss kept dropping -- 8,192 windows were memorised, not learned from. Text mismatch is a small part: 77 % of the training windows are social chat like the test and 23 % hold any tool-call word, the test none.

**Cost:** 2026-11-20, 13:29 to 14:55, **pre-registered** in `scripts/booknet/head.py`'s docstring (committed 1ae6290, after row K and before any head was trained or chat place read). Card under the lock, from each run's print: row K 271 s; shortlists for 1,114,112 training positions 396 s; B trained in 122 s, C in 57 s; the test and replies 934 s on a rerun. The first full run kept the net's tables on the card while the 260M read, filled it to 9.8 of 10 GB and crawled; it was stopped at 1,971 s (on the owner's word) and the test rerun from the saved heads with the tables freed first.

**The question** (owner, 2026-11-20: "I feel as though we should try
attaching an attention head and see how well it does at normal back and
forth chit chat", then "the head just has to choose"). Finding 256: the net
is near the 260M on its own text by next word right, its shortlist holds the
right word 0.90 / 0.85 of the time, and where it met no run the 260M leads.

## The instruments

    scripts/booknet/head.py   the net's shortlists, the two heads, the test, the replies; --stage check is row K
    probe_booknet_fast.model_read   the models' read, word_start=True

Row K, the gate: the first guess from shortlists worked out here reads 0.389
/ 0.281 on the confirm halves of val.bin and val_web.bin -- finding 256's
number exactly. Held. None of this is a guard (rule 28): the numbers are
bounds.

## The reads

    held-out chat (val_chat.bin, eleven non-touching blocks), 10,000 places, next word right
      A  the net alone                                   0.493
      B  the head alone                                  0.303
      C  the net and the head                            0.492
      corn_jr_260m_v4 (this text), word start            0.644    unrestricted 0.617
      nano20m_v3_webblend (other text), word start       0.469    unrestricted 0.438

    against the pre-registration
      K  shortlists reproduce finding 256                holds
      H  C over A by 2.0 with a sign test                FAILS   -0.1, 531 : 537, p 0.88 (predicted +5 to +10)
      G  C over B by 2.0 with a sign test                holds   +18.9, 2538 : 647 (predicted +3 or more)
      Z  C against the 260M                              -15.1, 646 : 2161 (predicted -3 to -10)
      V  the right word on the shortlist                 top 1 0.493, 5 0.784, 16 0.900, 64 0.962
                                                         (predicted 0.85 to 0.92 for the top 64)
      T  shortlists 396 s; B 122 s; C 57 s               (predicted each head under 10 minutes)
      R  replies read by hand                            below

    training (the stopping windows, from the same chat cells)
      the net's first guess on all training targets      0.537; on its shortlist 0.941
      B  step 500 0.316, 1000 0.367, best 0.370, step 2000 0.355; training loss 3.36 -> 1.48
      C  step 500 0.552, best 0.555, step 2000 0.490; training loss 1.33 -> 0.43

## The replies, read by hand

Ten openers as chat turns, greedy, no repeat penalty. Three of ten from each:

    > hey how's it going
      C     hey i'm doing alright just getting ready for my next class end
      B     obs no rush or have a a a a a far long grand election say obs ok false ...
      260M  It's going well, thanks for asking. How about you?
    > do you like music
      C     yeah i love music end
      B     obs no matter there's just sits on the fall from the fall from the fall ...
      260M  Yeah, I love music. What kind of music do you like?
    > can you tell me a joke
      C     i don't appreciate being made to feel like i'm not good enough end
      B     of new shoes i just don't know how they're always play it in in new york ...
      260M  It's about a guy who's trying to get a sense of humor.

C ends every turn with the turn marker and writes in the register of the chat;
two of ten answer the opener, and once it ran on into the other speaker's
turn. The 260M answers seven of ten sensibly ("Why are you nervous? You've
been studying hard, right?"); three are odd ("You got it, noted."; "Sorry, I
haven't got anything to start a playlist."; "Rain is on, not raining.").

## Why H failed, and the probe

* **Starved, most likely.** Both heads peaked at their first reads on the
  stopping windows and fell as their training loss kept dropping: with
  8,192 windows the head memorises before it learns when to overrule the
  net. C starts from the net's score with a weight of 1, so with little
  evidence the cheapest choice is to follow it -- which is what it did.
* **Not the text, mainly.** Three quarters of the training windows are the
  same kind of social chat as the test.
* **The probe**: B and C at 1x, 4x and 10x the chat text, the same steps
  rule. If C's lead over A grows with the text, the head was starved; if it
  stays at zero, the design is the obstacle (how the head sees the net's
  score, or its size).

## Speed work done here

The shortlists now add each pattern table's vote straight into a score on the
card instead of packing parts through host memory, with the tables pinned:
20,000 positions in 4.1 s against 7.2 s, the same top 64 at every position
(scores within 1.1e-05). The models' read stops once every first word is
complete: the 260M's read of 2,000 places in 37.0 s against 70.7 s, the same
word at every place. `model_read` now checks the card after its first batch
and stops when it would spill; at 128 places a pass the 260M filled the card,
so the read stays at 64.

## What it licenses

* **The net carries the fluency.** The same head is word salad alone and
  writes chat with the net's shortlist, from the same minute of training.
* **A chooser trained on a million positions does not improve on the net.**
  It learned to agree with it.
* **On chat the 260M is far ahead**: 15 points, much more than finding
  256's 4 on mixed text. Its own corpus is chat of this kind; the 400M net
  counted a seventh of it.

**What it does not settle.** Whether more text teaches the head to listen
(the probe above). The 1.2B net as the memory. Any head larger than 2
layers. Multi-turn conversation beyond one reply.

**Corrected by finding 263 (2026-11-20).** The held-out chat here (`val_chat.bin`) is inside the training stream: every held-out conversation sits about six times in the training text, and 0.987 of held-out places have a copy inside the 30x head-training windows. The numbers above are reads of seen text. On 250 freshly written exchanges the net alone reads 0.229, C 0.253, the mix of finding 262 0.269 and the 260M 0.360; C still leads the net alone and an equal head alone, at about half the size read here.
