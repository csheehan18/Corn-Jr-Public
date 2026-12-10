# Filtering cut chat pairs by word list changes nothing; most stay cut

**Full result:** The memorise meter's first audit of an old finding read finding 219's chat-only 5M data and found that, cut out of their dialogues, most of its framed one-off exchanges answer a turn the frame dropped ("Yeah, sure. Everything was in the living room...") -- a reply that cannot be worked out from its message. One seed was retrained with those exchanges filtered out (`scripts/prepare_chat_pairs.py --self-contained`: a dialogue's first exchange always, a later one only when its message neither opens on a reply word nor is a short non-greeting), everything else 219's seed 1. **Blind, in one sitting with 219's chat-only and web-blend greedy replies re-labelled by the same reader, the filtered arm answers 39 of 100 fresh messages against 219's 39 and the web blend's 23 -- the pre-registered no-effect row (S0, within 1).** The two arms swap 14 items each way. **But the filter did not do what it was built to do**: the meter's new clean sample -- random kept rows its rules pass -- read by hand, found **26 of 40 still cut from context** ("For a few weeks now.", "She did. I miss her so much.", "I will. Thanks again."); a dialogue's own first line is often mid-scene too. So the arm measured a partial dose -- by the hand reads, roughly 85% of messages cut down to roughly 65% -- and S0 says that dose moves nothing, not that self-contained pairs would not. Read beside: scene continuations on one-word messages did not fall ("Sounds good." -> "Great! I'll just need your name and address." in both); "that's great" openings halved (28 to 14 of 100) and distinct openings rose (37 to 47), but 219's second seed already read 16 and 44, so one seed cannot separate that from the seed; the language rows are identical (conversational 0.456 nats a byte both). Exam messages far from any training message pass as often as near ones on both arms (35-37% against 45%). The prediction (S narrowly, +5 to +10; fewer scene continuations) failed on both counts. Labels on disk; no number here is a guard.

**Cost:** 2026-11-30, 13:10 to ~13:55 by the clock from the mix build to this file, the meter's three additions built while the run and decode went; the meter's read of 219's data and the filtered pairs file (~2 min of CPU) came before. The mix ~4 min (estimated 20); one run 296 s on the 3080 (`scripts/gpu.py`, uncontended); 300 replies decoded in 9 s; the blind read of 300 replies ~10 min. Pre-registered in `configs/nano5m_chatsc.py`'s docstring and committed before the run (d083262).

**The question** (owner, 2026-11-30: "revisit one of our findings that we struggled with and see if there anything we're missing. Like a 5M focused only on coherent chat and see if that data had issues"; then "Let's do just one seed for now. And let's do it with what you suggested for the fixes based on our tools findings"): finding 219's chat-only 5M answered 34 and 36 of 100 messages. Was its reply frame teaching replies to turns the model never sees, and does removing those buy coherence?

## What the meter read in 219's data

    cut messages   59.2-61.4% of the framed messages open like an answer to a dropped turn (the word list);
                   2.1% are one or two words -- 64k messages, which 219 wrote SODA does not have
    mood           "that's great"-like replies after a bad-news message 1.1%, "sorry"-like 6.3%: the data teaches
                   the right mood; 219's "great" on bad news fell on exam messages far from any training message
    coverage       65 of 100 exam messages have no training message within cosine 0.5 (61 after the filter)
    spans          8.2-9.0% of 8-word windows recur past the sightings line -- SODA's stock openers ("I wanted to
                   talk to you about something", 8,683 messages after the filter): a list flag the fix leaves

## The arm

One change against finding 219's seed 1: the `chat_pairs` source reads `chat_pairs_soda_sc.txt` (1,949,803 of
4,693,325 exchanges kept, 41.5%, every unread byte from 300 MB to the held-out margin, so no pair repeats) at the
same 52.4M-token weight. The mix, budget (130.3M train tokens, 5,237 iterations), schedule, shape (6.95M
parameters), compile and seed 1337 are 219's. Val loss 1.80 at the end (best 1.83 at 5,125, the checkpoint read).
One seed by the owner's call (EXPERIMENTS §1.5 asks two), so no row could pass on this run alone.

## Results (blind, one reader, one sitting; key opened after all 100 verdicts)

    version                        passes /100   219's labels on the same replies   agreement with 219
    self-contained pairs (arm)          39                      --                         --
    219's chat-only, seed 1             39                      34                       91 of 100
    web-blend control, seed 1           23                      26                       95 of 100

    kind of message (n)        arm   chat-only   web-blend
    good news (10)               4        6           2
    bad news (12)                4        4           7
    small talk (12)              4        4           0
    questions to him (8)         2        2           2
    advice (12)                  2        1           0
    feelings (10)                8        8           6
    plans (8)                    6        8           1
    opinions (8)                 3        3           2
    one or two words (12)        2        2           1
    odd events (8)               4        1           2

S0 holds: 39 against 39. The reader is a session later than 219's and agrees with its labels on 91 and 95 of
100; this read is 5 more lenient on the chat-only arm and 3 stricter on the web blend, which is why the control is
re-labelled beside the arm rather than taken from 219.

## Read beside, not gated

- **One-word messages still get scene continuations.** "Sounds good." and "Alright then." -> "Great! I'll just
  need your name and address."; "Hello!" -> "Hi, I'm looking for a new dress." The filter drops short later
  messages, but every dialogue's first exchange is kept, and SODA's openers include the same service scenes.
- **"That's great" openings 28 -> 14 of 100, distinct two-word openings 37 -> 47, "great" on bad news 3 -> 0.**
  The data does not explain it: replies opening "that's great" are *more* common in the filtered file (1.78%
  against 1.39%). 219's seed 2 read 16 and 44, so the shift sits at the edge of the seed's own spread; seed 2 of
  this arm would say whether it is real.
- **Distance from training does not predict a pass here**: far exam messages (no training message within
  cosine 0.5) pass 35-37% on both arms, near ones 45%. The earlier "far items pass 15%" read was on 219's labels
  in finer bands; at this split the gap is small.
- **Language rows unchanged**: narrative 1.026 against 1.032, web 1.418 against 1.411, conversational 0.456
  against 0.456 nats a byte.

## What the meter caught about its own fix

The filter and the meter's rule 11 are one function (`corn.meter.cut_context`), so the meter's after-number --
61.4% cut down to 8.9% -- grades the filter against itself. The clean sample is what found the truth:

    sample                                   still cut / read   what the misses look like
    hand read during the build (20 rows)     2-3 of 20          (the build's read: too lenient, or lucky)
    decoded from the built mix (8)           3 of 8             "They're $2.99 a pound.", "Like I said, ..."
    the meter's clean sample (40, seed 5)    26 of 40           "For a few weeks now.", "What was he like?",
                                                                "Not too bad. How about you?", "I will."
    its leak sample (8 the rule still finds) ~4 of 8            all first lines of dialogues, kept by design:
                                                                "Yes, Ms. Smith. I understand the rules..."

A word list catches a reply that opens on a reply word; it cannot see one that opens on anything else, and most
do. The fix that would test the question is a different source of messages, not a longer list.

## What it means

1. **For the chat-only question**: a partial cut of context-cut pairs buys nothing at 5M. Whether fully
   self-contained pairs would is still open; this run cannot say.
2. **For the meter**: rule 11's share is a floor, not a measure -- graded a note, uncalibrated. Its first
   outcome is a null on a dose its own rules overstated. The leak and clean samples are what made that visible,
   and they belong in every before/after read.
3. **For the next arm, if the owner wants one**: messages that stand alone by construction -- each dialogue's
   first exchange only, read by hand for mid-scene openers, or a judge that reads the message alone -- and the
   clean sample read again before any GPU time.

## Files

`configs/mix_chat_sc.py`, `configs/nano5m_chatsc.py` (pre-registration), `scripts/prepare_chat_pairs.py
--self-contained`; `evals/results/reply_chatsc__{blind.txt, blind_key.json, coherence_labels.txt, replies.json,
lm.json}` (labels in the blind file's order: arm and controls by the key); the meter reads through
`python scripts/meter.py data/raw/chat_pairs_soda.txt --format user --against data/raw/chat_pairs_soda_sc.txt
--sample 40 --seed 5`.
