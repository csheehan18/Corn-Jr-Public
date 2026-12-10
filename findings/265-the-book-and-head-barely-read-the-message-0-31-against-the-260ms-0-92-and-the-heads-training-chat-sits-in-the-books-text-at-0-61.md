# Book and head barely read the message; their training chat was recited

**Full result:** Four reads (step 1 of a committee's plan, owner 2026-11-21) change what the book-and-head line is short of. **Reply matching** -- each of the 250 fresh exchanges' true reply scored after its own message and after 9 others, passing when its own message makes it likeliest (chance 0.10) -- reads the 260M **0.916**, a 20M chat model 0.608, a 20M on a broad mix 0.536, and the book and heads **0.216 to 0.372**: the mix of finding 262 **0.308** (-60.8 against the 260M, 5 : 157, p 3e-40), the mix with finding 264's reply-weighted C 0.372, C 0.272, the head alone B 0.252, the book alone 0.216. Next-word accuracy put the gap at 9 points; on whether the reply depends on the message it is 55 to 60. **The book's list is not the limit**: 0.965 of the places the 260M gets right have the right word in the 400M book's top 64. **The head's training chat was mostly in the book's counted text**: of 100 places in its training windows, the 12 words ending there have another copy in the 400M book's text at **0.61** and the 1.2B's at **0.84** (stopping windows 0.68 / 0.84) -- so the head learned to choose where the book was reciting. The books' tuning sets are in their text too (`val.bin` 0.18 / 0.40, `val_web.bin` 0.15 / 0.50), so the 1.2B's tie with the 400M (its values tuned where half the places recite) does not stand. On fresh next-word text with day-line words dropped (98 of 4,436, weekdays the runtime writes), the narrow heads trained at 1x, 4x, 10x and 30x read B **0.130, 0.178, 0.201, 0.226** -- still climbing -- and C 0.238, 0.245, 0.246, 0.256; the 260M 0.347.

**Cost:** 2026-11-21, 12:50 to 13:35, **not pre-registered**: the reads were chosen by a four-member committee (data, architecture, skeptic, literature) before any was made, to test the premises of the next arm. CPU: the leak audit 1,209 s. Card under the lock: the free reads 159 s, reply matching 46 s (a first run failed on the 260M's last-place-only logits without targets; fixed before any number).

**The question** (owner, 2026-11-21: "Let's really think about this first before commit. Make a sub agent committee and come up with what you believe to be the best way to do this", then "Yes start with step 1").

## The instruments

    scratchpad leak_audit.py     100 places a set; every copy in the stream of the 12 words ending there (finding 263's
                                 method); for the head's windows the window's own source copy is excluded
    scratchpad free_reads.py     the saved narrow heads (finding 258/259's 1x-30x) and five 20Ms on the fresh
                                 exchanges, day-line words dropped; the 260M's right places against the book's top 64
    scratchpad reply_match.py    reply matching: the message alone as context ('<|user|>{msg}\n<|say|>'), the reply and
                                 '<|end|>' scored word by word (book and heads; words the book does not keep skipped,
                                 the same for all ten messages; off-list words floored at 1e-9) or token by token

The reply is the same in all ten scorings, so its length and wording cancel; only
how much the message raises it counts. The 20Ms read are the bpe8k ones
(`nano20m_web` is a byte model). None of this is a guard (rule 28).

## The reads

    reply matching, 250 fresh exchanges, the true message first of 10 (chance 0.10)
      corn_jr_260m_v4                         0.916   mean rank 1.16
      nano20m_v1_chat                         0.608             1.96
      nano20m_v3_funcworld_rope_long          0.536             2.22
      mix, finding 264's reply-weighted C     0.372             3.50
      mix 30x (finding 262)                   0.308             3.35
      C 30x (2x512)                           0.272             3.90
      B 30x (2x512)                           0.252             4.08
      the book alone (softmax of its 64)      0.216             4.52

    is it in the book? 100 places a set, a copy of the 12 words ending there
                                  elsewhere in the stream   in the 400M text   in the 1.2B text
      val.bin (tunes the books)          0.65                    0.18               0.40
      val_web.bin (tunes the books)      1.00                    0.15               0.50
      head training windows              0.87                    0.61               0.84
      head stopping windows              0.86                    0.68               0.84

    fresh next word, day-line words dropped (4,338 places; with them in parentheses)
      the book alone 0.232 (0.229)     the 260M 0.347 (0.360)
      B  1x 0.130   4x 0.178   10x 0.201   30x 0.226
      C  1x 0.238   4x 0.245   10x 0.246   30x 0.256
      20Ms: v1_chat 0.243, conv20 0.178, balanced 0.160, v3_webblend 0.227, v3_funcworld_rope_long 0.250

    the ceiling: the 260M right 0.347; right with the word in the book's top 64 0.335 (0.965 of its rights;
    replies 0.959, messages 0.978); the word in the top 64 at 0.809

## What it licenses

* **The book-and-head line is short of using the message, not of words.** On
  next-word accuracy it trails the 260M by about 9 points; on whether a reply
  depends on its message, by 55 to 60, and it trails a 20M by 24 to 30. Finding
  264's reply weighting moved matching +6.4 while moving next-word +0.6: the two
  rulers disagree, and matching is the one that sees answering.
* **A better chooser, not a bigger book, is where the gap is.** The book offers
  the 260M's right word at 0.965 of its right places.
* **Every C head so far learned on recited text.** 0.61 of its training places
  have a copy in the book it chose from; it was rewarded for trusting the book
  where the book had the answer by heart, which fresh text never gives. C's flat
  curve against B's climbing one fits.
* **The 1.2B comparison is void until its values are tuned on clean text.**
* **The head alone is still data-limited**: +2.3 to +4.8 a step from 1x to 30x.

## What it does not license

* Reply matching's level for any other text: 250 exchanges in one hand; the
  260M's training chat is in the same generated style as the fresh set.
* That fixing the training text alone closes the matching gap: B never saw a
  book and matches at 0.252.
