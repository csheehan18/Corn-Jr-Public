# A one-word hook rule does not catch the chat 5Ms' failures

**Full result:** Finding 284's side-by-side hand read saw both chat-only 5Ms open a reply in a fitting mood and
then drift into a stock phrase one word of the message seemed to set ("kitchen" -> "you'll be a great cook",
"kitten" -> "What kind of dog is she?"). The reading was that the training pairs teach single words to set reply
phrases -- a shortcut the memorise meter could read before any GPU ran. Rule 12 (`corn.meter.hooks`) was built to
read it: a message word *hooks* a reply trigram when the trigram follows that word's messages at least 20 times
more often than messages at large, in at least 5 rows, without echoing the word. **Checked against the 300 blind
labels of finding 284, pre-registered, it catches nothing.** Exam messages with the strongest hooks pass *more*
often than those with the weakest, not less (45% against 36% on 219's chat-only, 48% against 21% on the
filtered arm), and failed replies carry a hooked phrase no more often than passed ones (15% against 28%; 26%
against 26%). Both predictions fail on both arms. What the rule finds are *conventions*, not shortcuts: "passed"
-> "sorry to hear", "accepted" -> "proud of you", "camping" -> "a lot of fun" -- the right stock reply, which is
why messages that have one are easy. And the hand-read drifts are mostly not in the data at all: "painting" ->
"paint the walls", "cinema" -> "fun to drive" and "twins" -> "great parent" each occur in 0 of the filtered
file's pairs. The model composes them -- a stock frame ("I'm sure you'll be a great ___") filled with a word near
the message's topic, or the commonest sense of a word ("offer" is a job offer 35 times in SODA, a house offer
almost never) -- so no count over message and reply can see them. The rule stays as a reading instrument, off
the card's verdict, with a guard.

**Cost:** 2026-11-30, 15:05 to ~15:30 by the clock. CPU only: one read of each pairs file 25-35 s (3.0M and
1.9M pairs, three passes in the span pool), the direct phrase counts ~1 min. No GPU.

**The question** (owner, 2026-11-30: "So what was our tool missing that could've caught this?", then "Yes build
it then rerun against the data to see if it would have caught the failures").

## Pre-registered (written before any count ran)

    P1  exam messages in the top third by hook score pass at least 15 points less than the bottom third, on both
        chat arms (33 a third: under 15 points is noise)
    P2  failed replies carry a hooked trigram of one of their message's words at least 1.5x as often as passed
        replies, on both chat arms
    Kill: neither holds on both arms -> the rule did not catch these failures; it stays off the card's verdict.
    Guess: P2 holds, P1 weak.

## Results (each arm's own training pairs; labels are finding 284's, unchanged)

    arm (training pairs)                   pass rate by hook third (low, mid, high)   reply carries a hook
                                                                                       failed      passed
    219's chat-only (3,003,362 pairs)      36%  35%  45%    gap -9 (wrong way)          9/61 15%   11/39 28%
    filtered arm (1,949,803 pairs)         21%  47%  48%    gap -27 (wrong way)         16/61 26%  10/39 26%

Kill holds. Of the 238-247 exam words read, 50 and 67 hook something at 5% of their replies or more; the
strongest are conventional replies -- "snapping" -> "it's okay i", "sec" -> "sure what's up", "stole" -> "i didn't
steal", "keys" -> "i haven't seen". Passed replies that carry one: "My grandad passed away" -> "That's so sad. I'm
sorry to hear that." Failed ones are mostly the convention misapplied, not a phrase planted by one word: "I spilled
red wine on the new carpet." -> "...I'm glad you're enjoying it." ("wine").

**The hand-read drifts, counted directly** in the filtered file (rows whose message holds the word; share of
their replies holding the phrase; base rate over all replies):

    kitchen  -> "great cook"           3 of 1,995   lift 12      offer   -> "asset to our team"  35 of 5,463  lift 35
    painting -> "paint the walls"      0 of 4,537                flat    -> "asset to our team"   0 of 920
    cinema   -> "fun to drive"         0 of 28                   twins   -> "great parent"        0 of 39
    kitten   -> "dog"                  3 of 319     lift 3.6     rent    -> "pay the rent"       11 of 2,003  lift 335

Two of eight are real associations ("rent", "offer" in its job sense); the rest are not in the data.

## What it means

1. **The failures were not in the data.** The meter reads what the training text makes cheap; these failures are
   what a 7M-parameter model does when it cannot hold the whole message -- fill a frame it knows with a word it
   half-read. That is a capacity read, not a data read, and no rule over the training text will see it. The next
   instrument for it decodes: the model's own replies against its message, which is the hand read 284 already is.
2. **The hand read over-reached.** "One word set the phrase" was read off thirty failures and checked against
   the data only after the rule was built. GENERATORS' order -- count it in the data before building on it -- was
   the five-minute read that would have said so; it is the first thing done here next time.
3. **A lead, not a finding**: messages whose words carry a conventional reply in the data pass more (gap 27 on the
   filtered arm, 9 on 219's -- one arm past the noise line, direction not pre-registered). If it holds on another
   exam, "has the test message a convention in training" is a coverage read the meter could carry.

## Files

`corn/meter.py` (`pairs_of`, `hooks`, `hook_score`, `hooked_in`; rule 12 in the docstring), `scripts/check_meter.py`
section 6 (planted hook, echo, lift and function-word floors, file read in ranges equals pairs in memory -- which
caught a reply dropped where a byte range split a pair). The calibration script and its output were scratch; the
labels and replies are finding 284's `evals/results/reply_chatsc__*`.
