# Beyond copying, the message never moves the counted book's next word

**Full result:** A day of counted, training-free additions to the 400M book (2026-11-21, after finding 271) was read on development set C: 250 fresh exchanges by a third hand, 0 of 149 checkable exchanges in the stream. Every number is from C; sets A and B were not opened. About 330 development variants came before this write-up, so C's best rows are optimistic.

**What moved.** Two kinds of addition clearly helped.

- **Reading which reply fits which message.** Matching, the true message first of ten, rose from 0.184 for the book alone to a plateau of about 0.37. The pieces: counted attention over 993,188 past exchanges, counted word vectors, a hub correction, and a z-scored mix. The 20M reads 0.392, the pretrained head 0.428, the 260M 0.556 (finding 269's reads).
- **Predicting the reply's words.** Under a fair log loss -- every method mixed with 0.01 uniform, a hole fixed today -- the book alone reads 8.421 at its top 64. Its own top 1,024 reads **6.755**, and the best pipeline (book 1,024 + small book + copy head) **6.523**. The gold word is on the book's list at 0.564 of reply places at 64 and **0.875** at 1,024.

**What did not move: the top pick.** Next word right stayed at **0.103-0.115** through everything. Only the copy head moved it reliably: +0.8 to +1.1 points, from its induction cue.

**The central result.** Nine designs brought the message into the choice of the next word: the small book's 200 neighbours, a topic lift, the counted cross-turn space, re-asking at every word, a form head, several heads with voting, the conversation cache, two-step expansion, and a round-trip hub check. Each was read against a control that replaced the message with another message's or with none. **Every control tied or beat the design.** Beyond copying its words, the message adds nothing to the counted book's next word on fresh chat. What the additions buy is the register of chat replies, which the no-message versions carry as well.

**Cost:** 2026-11-21, development reads on set C, each in seconds on the card under the lock. Built: knnbook (index 54 s), word vectors (5 s), the reverse index (83 s CPU), crossturn tables (58 s), copy counts (31 s CPU), the 1,024-wide bench (11 s), the reply-context index (7 s), the conversation cache (none). Commits fd856ae through 9ea3aa6 and 2c75c06 carry each step's numbers.

**The question** (owner, 2026-11-21): "mimic attention to its truest without the training"; "speed is key"; then, once the top pick stalled, "Ask the committee how to fix selection", and his own designs -- the conversation cache, several heads, re-asking at every word, the two-step lookup.

## The instruments

    scripts/booknet/fastbench.py   set C ('c'; 'c@1024' keeps the book's top 1,024), 1,811 reply places; fair log loss
                                   (`fair`, eps 0.01 uniform: an off-list gold word costs 14.5 nats, not the plain
                                   row's fixed 20.7), top-1 and the gold word's rank taken per word (`select`,
                                   `select_row`: top-5, MRR, frequency bands, the reply's first word); matching as
                                   findings 267-271 (three exchanges before, draw 6; shuffled replies, seed 12)
    scripts/booknet/knnbook.py     counted attention over the corpus (small books from 200 neighbours), soft keys,
                                   csls, build_reverse
    scripts/booknet/crossturn.py   the move table (message form x reply form) and the cross-turn space (PPMI of
                                   164M message-word x reply-word pairs, SVD 256), ct_fn
    scripts/booknet/copyhead.py    counted copy gate (previous word, position, induction cue) and target (A 0.802)
    scripts/booknet/cache.py       the conversation cache; build_multiturn (4,000 places of held-out real chat)
    scratchpad                     sel_1_2, sel_3, sel_4, sel_5, heads_check, heads_vote, repick, twostep(_prf),
                                   cache_dev: the selection reads below

Four holes fixed on the way, each found by hand-reading the worst place: the plain log loss rewarded a longer list by itself (renormalising over eight extra words gained 0.10); knnbook padded its extra words with zeroed list words; `_gold_lp` summed a twice-listed word's log p; top-1 took the best single entry where log loss added duplicates.

## The reads

    set C, fair log loss / top-1, 1,811 reply places            fair     top-1   top-5   MRR
      book alone, top 64                                       8.421    0.103
      book alone, top 1,024                                    6.755    0.103   0.246   0.177
      + small book (200 neighbours) + copy head (current best) 6.523    0.114   0.255   0.184
      ceiling: book's or small book's top word right                    0.128
      ceiling: either, or the gold word in the message                  0.209
      gold word in the book's top 2 / 5 / 20                   0.157 / 0.246 / 0.406
      the book's mean top-1 p 0.283 against its accuracy 0.103 (overconfident 2.7x)

    the message in the next word: design, then its control      top-1          fair
      small book, the message's neighbours                     0.114          6.523
        control: each message given another's neighbours       0.110 (12:18)  6.637
      first word from the neighbours' first words              0.115          6.633
      Witten-Bell small book; product-of-experts pick          0.105-0.110    6.56-8.41
        control: shuffled neighbours, product                  0.099          8.552
      neighbours' lift on content words (gated), beta 0.5-2    0.096-0.104    6.62-7.14
        control: shuffled neighbours                           0.104          6.660
      cross-turn rescoring (q(message) . K[w]), gamma 0.25     0.115          -0.010 beyond its control
      context-first retrieval ranked by the message            0.112-0.115    6.447
        control: no message                                    0.115          6.451
        control: shuffled messages                             0.113          6.457
      re-ask every word (message + reply so far), in pipeline  0.110-0.115    6.53-6.63
        as a head alone, gamma 1 / control reply only          0.061 / 0.066
      two-step: + expansion from the hits, alpha 0.5 / 1       0.099 / 0.082  6.564 / 6.757
        + expansion from the message's neighbours, 0.5 / 1     0.112 / 0.097  6.489 / 6.650
        + round trip (hub penalty) 0.5                         0.110          6.450
        control: no message                                    0.115          6.451
      several heads: any right (oracle) / best per position    0.197 / 0.112
        majority vote / switch when two agree                  0.108 / 0.099
        switch to copy on its induction cue                    0.114 (24:4, p 0.0002)
      conversation cache on the current best                   0.114-0.115    6.53-6.62

    held-out real conversations (4,000 places >= 40 words in; 0.581 of gold words occurred earlier)
      book alone                                               0.441          2.611
      + conversation cache                                     0.442-0.444    2.607-2.645

Each head alone (top-1, set C): book 0.103, last words in past replies 0.086, topic 0.050, copy 0.047 (0.187 where its induction cue fires, 8.6% of places, against the book's 0.058 there), form + previous word 0.034, form 0.020. Their unique wins over the book: 55, 45, 64, 36, 24.

## Read by hand

- **The message-driven wins are real but rare.** "the cat knocked my coffee onto the laptop ... is the" -> laptop; "finishing your" -> thesis; "three hundred a" -> month. Each design that finds them loses about four correct picks for each one, often copies ("full" -> tuition, "so no shower until" -> tuesday).
- **The copy head's wins are the reply reusing the message's words in order:** "team" -> lead, "one" -> screw.
- **Two-step expansion drifts.** The hits chosen by the reply's last two words share generic words ("finally, share, never"; "search, web, query"). The message's own neighbours share topical words some of the time ("knee acting up" -> fell, bleeding, scraped) and tool-template words other times ("dinner's at six" -> message, send, contact, status).
- **Names and times cannot be carried forward.** Unkept words read as one blank: 4.2% of set C's words, 2.4% of the held-out chat's. "Jen" and "6:40" are the same id.

## What it licenses

* **On fresh chat, the counted book's next word does not use the message beyond copying its words.** Nine designs and their controls agree.
* **The book's word prediction is limited by its list and its calibration before its selection.** Keeping its top 1,024 instead of 64 is the largest gain measured here, -1.67 fair.
* **The copy head is the one counted mechanism that moves the top pick**, through a cue that says when to trust it (induction).
* **Several heads are complementary** (oracle 0.197 against 0.103), but no counted signal tried -- position, agreement, confidence -- says which to trust, beyond the induction cue.

## What it does not license

* That the trained models use the message for the next word. The head and the 260M have not been read on these 1,811 places; the comparison is the next read.
* That no fitted piece could choose among the heads. A 6-16 scalar combiner fit on held-out corpus places is unbuilt (committee round 4). Finding 257 is a caution: a trained chooser over the counted net's list matched the net.
* That the cache, or copying from earlier turns, cannot help. Set C's exchanges are each a conversation of their own, and the held-out chat's turns run on unmarked.
* That blanks cannot be copied. A channel copying an unkept word's literal text from earlier in the conversation is designed and deferred (it needs a raw-text test where names recur).
* Anything on sets A and B, which were not opened.
