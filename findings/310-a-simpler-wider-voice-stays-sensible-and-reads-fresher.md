# A simpler, wider voice stays sensible and reads fresher

**Full result:** Finding 309's greetings were right, but read for vibe they leaned on "Hi hi!" and "Hey hey!", and a follow-up varied more in its greeting than in its question. The owner (2026-12-01): "fix the voice, something like Hi, what's up or just a simple response like that. I think a lot of variety would help too". Version 17 (`scripts/gen_textworld17.py`) makes four changes. It adds a simple one-line form, a greeting joined to the question ("Hi there, what is up?", "Oh hey, any news on your chicken?"), in open and pending conversations alike (149,574 of 349,829 greeting replies). It drops "Hi hi!" and "Hey hey!" and widens every pool, giving 9,486 distinct open greetings (version 16: ~5,000). It gives each kind five or six question shapes (from two or three), each non-pet shape with its own way out at the gap. And it fixes an agreement slip trained since version 4 ("How is the curtains coming along?"). Contractions stay out ("what is up"), because the world has none. Two seeds, read blind by hand, 4 samples per prompt (pre-registration in `configs/nano1m_textworld17.py`). **312 of 320 greeting replies make sense (157 and 155; version 16: 320 of 320), and the voice is simpler and more varied.** Pending follow-ups give 18.3 distinct replies of 20 (version 16: 16.4) and open greetings 19.7, with no reply more than 4 times; across both seeds a prompt gives 6.55 distinct of 8 (version 16: 5.88). The eight misses: at seed 1338 an open greeting four turns back invents a follow-up 4 of 16 times ("Did your jacket turn up?", "How did the exam go?", "Did the whole thing turn out okay?"; version 16: 0). There is also one wrong place ("So, was the valley fun?" for the pool), one wrong class ("Hey, welcome home" after "Hi!"), one time slip ("good morning" after "I am home") and one garbled line ("Glad you are just made my day."). Version 4's questions hold: known kinds 14 of 14 and far 8 of 8 at both seeds. The held kind rose to 7 and 4 of 8 (version 16: 3 and 3), mostly through the new "Did you enjoy the whole thing?" shape. Predictions: freshness and no-regression right; sense 98%+ wrong by half a point (97.5%).

**Cost:** 2026-12-01, ~01:15 to ~02:00 by the commit clock: generator and three build passes (two slips found by reading, one guard false positive, one wrong stat), two runs of ~62-75 s on the 3080, decodes and freshness counts on CPU (~5 min), a blind hand read of 320 greeting replies and 60 question points (~15 min). Guards not run (owner: "dont run the guard until I tell you too").

**The question:** with simple one-line greetings, wider pools and five or six question shapes per kind, does he sound simple, varied and natural while staying sensible?

## The read

`python scripts/probe_textworld15.py decode|tally --world 17`; `python scripts/probe_textworld4.py decode|tally --world 17`.
Replies, blind files, keys and labels: `evals/results/textworld17g__*`, `textworld17__*`. Version 17 rebuilds version 16's
40 greeting prompts with its own pools, so the prompts are of the same kinds but not the same text.

| hand read (sense) | v16 (both seeds) | **v17 seed 1337** | **v17 seed 1338** |
|---|---|---|---|
| open at the start (+ held greetings) | 64/64, 32/32 | 32/32, 16/16 | 31/32, 16/16 |
| open after finished turns (+ held) | 48/48, 16/16 | 23/24, 8/8 | 24/24, 8/8 |
| pending (+ held greetings) | 64/64, 32/32 | 32/32, 16/16 | 32/32, 16/16 |
| open, 4 turns back | 32/32 | 16/16 | **12/16** |
| pending, 4 turns back | 32/32 | **14/16** | 16/16 |
| version 4: known / far / held kind | 14, 8, 3 each | 14/14, 8/8, 7/8 | 14/14, 8/8, 4/8 |

His replies, seed blind. To "Hi!": "Hello! How is it going?", "Hey you, what is up?", "Oh, hey! How are you today?",
"Hi there, what is going on with you today?". To "Good morning!": "Morning, what is new with you?", "Oh hi! Up early
today?", "Morning to you! How goes it?". Follow-ups: "Oh hey, did you make it?" (a streetcar), "Welcome home, is your
ferret doing any better?", "Hey, welcome home, any news on your turtle?", "Hey there, so, did you track down your
flashlight?".

## What it means

**The voice change works.** "Hi hi!" and "Hey hey!" are gone. The one-line form reads like a text ("Hi there, how are
you?"), and replies are fresher than version 16's on every measure. More question shapes did not cost a question slip,
and each shape kept its way out: "did you get the whole thing done?", "did it turn up?", "how was your ride?".

**It cost a little sense at the held distance.** At one seed, finished turns four back sometimes get a follow-up anyway.
With five or six follow-up shapes each kind's questions are more varied, so a follow-up is a likelier guess when he is
unsure. One seed of two, 4 of 16, so it is a bound, not a measured effect.

**Vibe notes for the owner** (read, not rows):
- When the one-line form meets a question that starts with "So," or "Tell me everything,", the line gets clunky: "Hey,
  welcome back, so, how did the whole thing go?" (17 of 320). The fix is to drop "So, " when joining.
- "Hey" opens a quarter of his greetings (79 of 320). That is natural for texting, but it is the most repeated word left.

**What it does not say.** One corpus draw, two seeds, one reader. Freshness was counted on one seed. The prompts are not
version 16's exact text. The held-kind rise mixes the new shape with seed spread.
