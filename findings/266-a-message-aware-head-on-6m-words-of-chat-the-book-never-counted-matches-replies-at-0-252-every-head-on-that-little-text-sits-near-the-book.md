# A message-aware head on 6M clean words matches like the book

**Full result:** Against its pre-registration (dcf603c), the message-aware head (`Head2`: one distribution over all words, role embeddings, the book's 64 as evidence with a listed bonus, a copy pointer over earlier words, a learned gate) trained on **6.33M words of plain chat the 400M book never counted** matches a reply to its message at **0.252** on the 250 fresh exchanges (finding 265's ruler; chance 0.10). **Every row but NW fails**: RD, over the mix of B and C trained on the same clean chat (0.228), **+2.4** (18 : 12, p 0.36; needed 0.10); RL, over the same head on the same amount of chat the book *did* count (0.264), **-1.2** (9 : 12, p 0.66; needed 0.05); RB, over finding 264's reply-weighted mix (0.372), **-12.0** (23 : 53, p 0.0008); NW holds (next word 0.231 against 0.238, day-line words dropped). Predicted 0.45 to 0.55. What decides matching here is **the amount of training text**: every head trained on 6.3M words sits at 0.23 to 0.26, next to the book alone (0.216), while the mixes trained on 19 to 30 times more chat read 0.31 and 0.37. Whether the book could recite the head's training chat made no measurable difference at this size. A head alone trained on the 6.3M words writes "a a a a".

**Cost:** 2026-11-21 13:15 to 13:57, **pre-registered** in `scripts/booknet/head.py`'s docstring (committed dcf603c; smoke runs that read next word only, before it, are disclosed there). Card under the lock, from each run's print: the clean set's lists 288 s (a smoke), the recited set's 269 s; B 169 s, C 95 s, U 142 s and 143 s; the read and the copy audit after, 953 s for the chain. CPU: the copy audit of the two sets 848 s.

**The question** (owner, 2026-11-21: "Build step 2", the committee's plan after finding 265).

## The instruments

    head.chat_split        plain chat (a conversation holding 'obs' or 'call name' is a tool trace: 0.296 of all,
                           dropped), split by whether the 400M book's even slice holds the exact conversation (0.557
                           do): 'clean' 189,276 conversations / 6,334,828 words / 20,903 windows; 'recited' drawn
                           at random (seed 4) to the same words, 23,724 windows
    head.Head2             --modes U; see its docstring
    scratchpad step2_read.py   reply matching (finding 265's draw of nine other messages) and next word on the fresh
                           exchanges with day-line words dropped; the mixes at lam 0.6
    scratchpad leak_audit_split.py   the copy audit of finding 265 on each set's windows

All heads width 512, lr 3e-4, 16,384 training windows and 512 stopping windows
from their own set, the host-memory book (identical lists, row P). None of this
is a guard (rule 28).

## The reads

    copies of the 12 words ending at a place (100 places a set)
                        elsewhere in the stream   in the 400M text   in the 1.2B text
      clean windows            0.96                    0.17               0.96
      recited windows          0.84                    0.83               0.84

    training (best read on the stopping windows, then 2,000 steps without a better one)
      B clean   best at step 1,500 (0.387)      C clean   step 500 (0.480)
      U clean   step 1,000 (0.484)              U recited step 1,000 (0.562)

    the fresh exchanges                    reply matching    next word, no day lines    replies   messages
      mix 30x (finding 262)                    0.308                0.272                0.261     0.286
      mix, reply-weighted C (finding 264)      0.372                0.269                0.259     0.283
      mix of B and C, clean chat               0.228                0.238                0.225     0.255
      U, clean chat                            0.252                0.231                0.218     0.248
      U, recited chat                          0.264                0.232                0.228     0.237

    against the pre-registration
      RD  U clean over the clean mix          +2.4    18 : 12   p 0.36     does not hold (needed 0.10)
      RL  U clean over U recited              -1.2     9 : 12   p 0.66     does not hold (needed 0.05)
      RB  U clean over 0.372                 -12.0    23 : 53   p 0.0008   does not hold
      NW  U clean against the clean mix, next word   -0.7                  holds (no worse than -1.0)
      also: the clean mix under mix 30x -8.0 (21 : 41, p 0.015); U recited under mix 30x -4.4 (p 0.21)

## The replies, read by hand (greedy)

    > hey how's it going           U clean: not too bad just been busy with work and stuff how about you
    > my dog has been sick all week     C clean: i'm sorry to hear that what happened
                                   U recited: i'm sorry to hear that what happened
    > i'm nervous about my exam tomorrow   U recited: why what's wrong
    > it's raining again today     U recited: i'm doing well thank you how are you i'm doing well thank you ...
    > (every opener)               B clean: a a a a a a a ...

## What it licenses

* **At 6M words the head cannot learn to use the message, whatever its design.**
  Roles, copy and a gate add +2.4 (noise) over two plain heads; all sit within
  four points of the book alone.
* **The leak is not what held the heads back at this size.** Chat the book can
  recite and chat it cannot train the same head to the same matching.
* **More training text is what has moved matching so far**: 0.23 to 0.26 at
  6M words, 0.31 to 0.37 at 19x to 30x of mostly repeated chat.

## What it does not license

* That the design does nothing: a head that has not learned language cannot show
  what roles and copying add. It is untested, not refuted.
* That the leak never matters: with a head that reads the message, a reciting
  book may again be a shortcut.
* Anything about the 1.2B book: the clean set sits in its text at 0.96.
