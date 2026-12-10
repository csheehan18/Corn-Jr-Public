# New sentences appear only at trained seams; 27 of 28 make sense

**Full result:** Owner (2026-12-01): "Yes" to [PLAN-COMPOSED-REPLIES](../PLAN-COMPOSED-REPLIES.md) §6's cheap check on H1 ("good blends happen at trained seams"). CPU only, from reply sets already on disk: versions 15-18 sampled on the same prompts at two seeds each (version 4's points and the greeting set; 440-504 replies a version). Each reply and each sentence was looked up in that version's training text, spelt names normalised (`scripts/probe_composition_h1.py`).

| version | replies not in training | sentences not in training | at a seam | mid-clause |
|---|---|---|---|---|
| 15 | 14 of 440 (3.2%) | 0 of 979 | 0 | 0 |
| 16 | 16 of 504 (3.2%) | 0 of 1,107 | 0 | 0 |
| 17 | 55 of 504 (10.9%) | 18 of 920 (2.0%) | 17 | 1 |
| 18 | 60 of 504 (11.9%) | 11 of 910 (1.2%) | 11 | 0 |

**Versions 15 and 16 never write a sentence they were not given; 17 and 18 do, and almost only at one seam.** Version 17 added the one-line greeting form (149,574 lines of "greeting, question", [310]): many greetings before many questions. Every new sentence joins a trained greeting to a trained question at that comma: "Hi again, how did the brownies turn out?", "Hey, good evening, did you finish the canoe?", "Welcome back home, is your ferret doing any better?".

**Read by hand against the whole conversation: 27 of the 28 seam sentences make sense.** Each question is about what you said earlier: the brownies you were about to make, the chicken sick all week, the salsa. The one miss is a time slip: "Hey, good morning, did you find your journal?" after you said you started a series that afternoon. The one mid-clause sentence is [310]'s garble, "Glad you are just made my day."

Replies not in training at versions 15-16 (3%) are trained sentences in a new order (level 1); at versions 17-18 the rate triples, and the rise is the seam.

**Cost:** 2026-12-01: script (~10 min), counts (~1 min on CPU), hand read of 29 sentences with their conversations (~5 min). No GPU. Guards not run (owner: "dont run the guard until I tell you too").

**The question:** do new sentences come from trained seams (H1), or from anywhere?

## The read

`python scripts/probe_composition_h1.py`; counts in `evals/results/composition_h1__counts.json`, every new sentence with its conversation and reply in `composition_h1__novel.txt`. Sentences split after . ! ?; a seam is a ", " / " and " / " so " / " but " split whose left half starts a trained sentence and whose right half is a trained sentence or sentence end.

Pre-registered in the plan (§6): version 16 near zero, versions 17-18 at 1-3%, almost all at the greeting-question seam, the garble mid-clause. All four held.

## What it means

**H1 holds on this evidence: new sentences come where training built a seam, and they make sense.** At no seam (versions 15-16) he writes nothing new; one wide seam (many lefts before many rights) and he joins pieces across it, sensibly, 27 of 28 times. The bad splice sits mid-clause, where nothing was trained to join.

**So a seam is something the generator can build on purpose.** [PLAN-COMPOSED-REPLIES](../PLAN-COMPOSED-REPLIES.md) §4's design is to make every reply a chain of such seams (reaction, content, reason, follow-up), each side varied independently. This read says the mechanism exists at 1M and is clean where it exists; what it does not say is whether it carries meaning across a seam (a reason that fits a new thing), which is Arm A's question.

**Limits:** 29 sentences, two seeds a version, one prompt set. The seam test is a string check: a seam the check misses would count as mid-clause, so "mid-clause" is an upper bound.

[310]: 310-a-simpler-wider-voice-stays-sensible-and-reads-fresher.md

**Later:** finding 325: answers built at that seam on purpose carry a reason to things never asked that way (held cells 76 of 84, version 27 11 of 42).
