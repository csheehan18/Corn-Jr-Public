# Held-out chat was training text; fresh chat reads the mix at 0.269

**Full result:** `data/mix_v4_5b/val_chat.bin` -- the held-out chat of findings 257 to 262 -- is **inside the training stream**. Of 150 random held-out places, the twelve words ending at the place are in the stream at **1.000** (median six copies, up to 339); a copy lies in the 400M net's counted text at 0.220, in the 1.2B net's at **1.000**, and inside the 30x head-training windows at **0.987**. The cause is the mix builder: the chat source was too small for its share and was read **seven times**, and its held-out tail was cut from the seventh pass with no tail reserved before repeating (`meta.json`: `passes 7`, `reserve_tail 0`), so every held-out conversation is a copy of training text. `val_conversational.bin`, whose source reserved a tail, is in the stream too (1.000, median three copies; 400M 0.100, 1.2B 0.667, head windows 0.050): its source repeats conversations itself. **On 250 exchanges written fresh** (`scripts/booknet/fresh_chat.py`, 4,436 places; one of 229 checked twelve-word runs found in the stream, a common phrase) every model falls: the net alone **0.229** (0.493 on the leaked set), C at width 256 **0.253**, the mix of finding 262 **0.269**, the 260M **0.360** (0.644), the 20M 0.223. **What holds on fresh text**: C over the net alone +2.4 (236 : 131, p 5e-08); C over the equal head alone at width 512 +2.7 (418 : 300, p 1e-05); the mix over C +1.6 (136 : 67, p 1e-06). **What was memory**: the head alone's +3.1 for width (finding 260) is +0.4 (p 0.49); the share of places where the net met a run of four is 0.477, not 0.746; the mix is **9.1 points** under the 260M (267 : 672, p 6e-41), not 6.9; the 400M net alone ties the 20M (0.229 against 0.223, p 0.36).

**Cost:** 2026-11-20, 21:30 to 22:25. Found while forecasting the 1.2B net (pre-registered ad4f90d): the 1.2B net's run of four held the right follower at 1.000 of matched held-out places, which a structural check (row lengths, counts against totals, dtypes -- all normal) could not explain. CPU: the stream searches 309 s (chat), 125 s (conversational), about 8 minutes (fresh). Card under the lock: the forecast 57 s, the table check 10 s, the fresh scoring 134 s. No pre-registration for the fresh read: it was built after the leak to replace the instrument.

**The question** (owner, 2026-11-20, on the leak: "we for sure need questions
that have never been inside the training data", then "Can you create 250
random tests and we quickly score the models against it?").

## The instruments

    scratchpad leak_check2.py      150 held-out places: every copy of the twelve words ending there, located
    scratchpad leak_check_conv.py  the same on val_conversational.bin (60 places)
    scratchpad leak_fresh.py       the last twelve words of each fresh exchange searched for in the stream
    scripts/booknet/fresh_chat.py  250 two-turn exchanges, the corpus's chat format, every third under a day line
    scratchpad fresh_score.py      every saved head, the mix, the 260M and the 20M on every usable fresh place

The fresh exchanges were written by hand after the leak was found, in the
corpus's format (`<|day|>`, `<|user|>`, `<|say|>`, `<|end|>`); the bpe8k
encoding of a real held-out segment re-encodes identically, so the markers
tokenize as in the corpus. Scoring is finding 257's (`places_view`, the same
shortlists, the 260M and 20M read with word starts, stopping at the first
word) on one block holding the whole file; the first 50 words have no
places. The text is in one hand and plainer than the corpus's generated
chat, so every model's level is lower than it would be on corpus-like text;
the comparisons are on the same places. The scratch scripts are not
committed. None of this is a guard (rule 28).

## The reads

    the leak: share of held-out places whose twelve words have a copy in ...
                              the stream   400M text   1.2B text   30x head windows   copies (median)
      val_chat (150)            1.000        0.220       1.000          0.987               6
      val_conversational (60)   1.000        0.100       0.667          0.050               3
      fresh (229 exchanges)     0.004 (one common phrase)

    250 fresh exchanges, 4,436 places, next word right (+-0.7)
      A  the net alone           0.229        in its top 64   0.812
      B  head alone 2x256        0.223        B 2x512         0.227
      C  2x256                   0.253        C 2x512         0.253      C 4x256   0.257     C with state 0.252
      the mix (finding 262)      0.269
      corn_jr_260m_v4            0.360
      nano20m_v3_webblend        0.223

      C 2x256 over A            +2.4   236 : 131   p 5e-08
      C 2x512 over B 2x512      +2.7   418 : 300   p 1e-05
      mix over C 2x512          +1.6   136 :  67   p 1e-06
      mix against the 260M      -9.1   267 : 672   p 6e-41
      A against the 260M       -13.1   239 : 819   p 8e-75
      A against the 20M         +0.6   409 : 382   p 0.36
      B 2x512 over B 2x256      +0.4   274 : 257   p 0.49

    split by the net's match state, fresh
                          share     A       B 2x512   C 2x512   mix     260M
      run of four met     0.477   0.265    0.243     0.292    0.301   0.358
      run of three        0.294   0.208    0.214     0.234    0.249   0.359
      two only            0.182   0.188    0.221     0.208    0.239   0.382
      no run met          0.046   0.161    0.171     0.161    0.185   0.307

## What it licenses

* **Every chat number in findings 257 to 262 was read on text the models had
  seen** -- the heads in their training windows at 0.987, the 260M in its
  training about six times. They stand as reads of seen text and are
  corrected in place.
* **The net still helps a head on unseen chat.** C over the net alone, C
  over an equal head alone, and the mix over C all hold on fresh text, at
  roughly half their leaked size.
* **The 260M generalises far better than the net and heads.** Its lead grows
  from 6.9 to 9.1 points on fresh text, and it leads in every match state,
  most where the net met no run of four.
* **A bigger head's gain was memory.** Width bought the head alone +3.1 on
  the leaked set and +0.4 on fresh.
* **Any test cut from a repeated source is suspect.** `val_chat` and
  `val_conversational` both carry training copies; every `val_*.bin` read in
  the repository is worth the same search before it is trusted.

## What it does not license

* A level for corpus-style chat: 250 exchanges in one hand are not the
  corpus's distribution.
* Anything about the 1.2B net: its forecast (ad4f90d) was read on the leaked
  set and is void.
