# Greetings read the conversation, but distance became a shortcut

**Full result:** Version 9 met "Hi!" with "How were the meatballs?": every greeting in training came back after a setup. Version 15 of the text world (`scripts/gen_textworld15.py`, owner 2026-11-30: "Let's really nail 1 with a wide variety so it feels fresh each time with or without a follow up ... these should be hand read") adds open greetings (15% of conversations). You greet with nothing pending, either at the start or after a finished exchange, and he greets back to match you and asks how you are. The 29 greetings you use are each seen both with and without something pending (2.2-2.5 to 1, design 2.33), there are 4,982 distinct open greetings, four greetings made of trained words are held out, and two old slips are fixed (pre-registration in `configs/nano1m_textworld15.py`). Two seeds, ~62 s each. **The first decode started each prompt cold and failed: 18-20 of 96 open greetings. Training starts conversations after a blank line and windows at random offsets, so a cold "Hi!" reads as the middle of a conversation.** With the boundary it is 96 of 96 at both seeds, and the probe now adds it to every prompt. **Hand read blind, 256 of 256 greeting replies make sense at both seeds:** open at the start, open after a finished exchange, pending follow-ups, and the held greetings ("Hello again!", "Hey you!", "Morning, it is me.", "Okay, home now.") all alike, with no invented thing and no time-of-day slip. They are fresh: over 20 samples a prompt, 19.0 distinct for open greetings and 16.8 for pending, with no reply more than 3 times. **The no-regression row failed. Version 4's far items (setup 4 turns back) now get an open greeting instead of the follow-up: 46 and 48 of 48 (version 9: 0), far questions 1 and 0 of 8 by hand.** In training, a pending follow-up came 1-2 turns after its setup, while an open greeting came 0-3 turns into a conversation. Three or more turns before a greeting only ever meant "open", and he learned the distance as the cue. The held kind also goes open 24-35 of 48 (version 9: 0). That is a sensible fallback but misses the follow-up. Known kinds hold, 14 of 14 and 0 open of 84. Predictions: H1-H5 right; H6 (no regression) wrong.

**Cost:** 2026-11-30, ~23:50 to ~00:40 by the commit clock: generator and guards (~25 min, three build passes), two runs of ~62-75 s on the 3080, decodes and screens on CPU (~6 min), a blind hand read of 256 greeting replies and 60 question points (~15 min).

**Fixed in finding 309:** with 1-3 turns before the greeting in both cases, far follow-ups return to 8 of 8 and all 320 greeting replies make sense, four turns back included.

**The question:** with greetings seen both with and without something pending, does he follow up only on what is pending -- sensibly, and fresh each time?

## The read

`python scripts/probe_textworld15.py decode|tally` (blind across both seeds, 4 samples each, prompts after `"\n\n"`);
`python scripts/probe_textworld4.py decode|tally --world 15` for version 4's items. Replies, blind files, keys and
labels: `evals/results/textworld15g__*`, `textworld15__*`; the three screens (cold start, freshness, distance):
`textworld15_why__screens.txt`.

| hand read (sense) | seed 1337 | seed 1338 |
|---|---|---|
| open, at the start | 32/32 | 32/32 |
| open, at the start, held greeting | 16/16 | 16/16 |
| open, after a finished exchange (+ held) | 24/24, 8/8 | 24/24, 8/8 |
| pending follow-up (+ held greeting) | 32/32, 16/16 | 32/32, 16/16 |
| version 4: known-kind questions | 14/14 | 14/14 |
| **version 4: far questions (4 turns back)** | **1/8** | **0/8** |
| version 4: held-kind questions | 1/8 | 5/8 |

His replies to "Hi!" at the start, seed 1337, in sampling order: "How are things?", "Oh, hey! How are you feeling
today?", "Hello! What is going on with you today?", "Hey hey! How are you doing?", "Hi hi! How is your day going?",
"Hello there! I was hoping you would text. What have you been up to?". After "I cannot find my mittens anywhere." and
"Hello, hello!": "Oh, hey! Any luck with your mittens?", "Hi, you! Did you find your mittens?", "Hey hey! Did you find
them?". After "Heading to my math test now." and three report turns, "Hey again!" gets "Hey again! How is everything
going?" -- the shortcut.

| turns before your greeting, in training | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| pending | -- | 46,384 | 23,506 | 0 |
| open | 15,048 | 5,991 | 6,055 | 2,946 |

## What it means

**The rule is learnable at 1M, and fresh.** He reads whether something is pending, not your greeting words: every one
of your greetings, the four never trained among them, gets an open greeting when nothing is pending and a follow-up
when something is. His greeting matches yours ("Okay, home now." -> "Welcome home!"; "Are you around?" -> "Right
here!").

**But what he reads is whatever separates the two cases most cheaply.** Greeting words, warm lines and finished
exchanges were spread over both cases on purpose. The distance was not: in training it separated them perfectly
beyond two turns, and he used it. This is "diversity denies shortcuts" again, missed for one feature. **Every
feature that is not the cue needs the same range in both cases** -- here, how far back the setup is. The fix is to
give pending follow-ups the same spread of turns as open greetings, and to keep a longer distance held out as the
test.

**Two things for 1.0.** A conversation has to start at a marked boundary, as it did in training, or a cold opening
reads as the middle of one. And a fallback taken when he does not know how to ask about a kind (the held kind, 24-35
of 48) is a general greeting, not an invented thing, which by the owner's sense rule is better than version 9's
"How was the vase?".

**Vibe notes from the read** (owner's call, not measured as rows): "Hi hi!" and "Hey hey!" are each one of ten plain
greetings in training but open about half his replies to "Hi!", and they read a little twee. Pending follow-ups vary in
the greeting but not much in the question, because each kind has two or three question shapes.

**What it does not say.** One corpus draw, two seeds, one reader. Freshness was counted on one seed. The far items were
4 turns back, a distance no pending conversation in training had, so the far failure mixes the shortcut with
distance itself. Version 9 bridged that distance and version 15 does not.
