# A wider reaction pool doubles freshness and stays sensible

**Full result:** The black-box read after finding 310 found greetings fresh and reactions repetitive: twenty replies to "I feel sad today." used 8 distinct sentences, and 9 of the 20 were "I am here if you want to talk." The owner (2026-12-01): "Let's widen the reaction pool. If we follow our generation rules then I think we will have a spectacular little assistant on our hands". Version 18 (`scripts/gen_textworld18.py`) widens every reaction pool. The shared openers gain 10 good and 8 bad lines, the feeling replies 9 and 10, the feeling follow-ups 7 and 7, and every family and side gets new openers, comments and follow-ups. Each new line has to make sense for every event of its family and side. Rule 10 now covers his whole speech: a reaction that says a content word twice is redrawn, unless the word copies something you said (32,623 reactions and 2,359 feeling replies redrawn). The build checks every reply against your lines so far and refuses a repeat. In the corpus, "I feel sad" goes from 8 distinct sentences (the top one 26% of replies) to 25 (8%), and a failed test from 20 (38%) to 38 (15%). Two seeds, read blind by hand (pre-registration in `configs/nano1m_textworld18.py`). **Reactions are twice as fresh: 20.4 distinct sentences in 20 samples per prompt, against version 17's 10.9, at both seeds. 174 of 176 reaction replies make sense.** Greetings read 318 of 320 (version 17: 312); version 4's known questions are 14 of 14 and far 8 of 8 at both seeds. The held kind is 6 and 3 of 8 (version 17: 7 and 4). Every pre-registered prediction held: sense 98.9% against 95%+, freshness 1.87x against 1.5x+, and the top sentence's share on "I feel sad today." went from 7/20 to 4-5/20.

**Cost:** 2026-12-01: generator and four build passes (two sense slips found by the new check, one false alarm from names copied across turns), two runs of ~70-81 s on the 3080, decodes and a freshness count on CPU (~8 min), a blind hand read of 176 reaction replies, 320 greeting replies and 60 question points (~20 min). Guards not run (owner: "dont run the guard until I tell you too").

**The question:** with every reaction pool widened under the data rules, does he react with more variety while staying sensible?

## The read

`python scripts/probe_textworld15.py decode|tally --world 18 --tests react_tests --tag textworld18r` (the 22 reaction prompts: 16 reports, one per family and side, and 6 feelings); `probe_textworld15.py decode|tally --world 18` (version 17's 40 greeting prompts); `python scripts/probe_textworld4.py decode|tally --world 18`. Replies, blind files, keys and labels are in `evals/results/textworld18r__*`, `textworld18g__*` and `textworld18__*`. Freshness is 20 samples per reaction prompt at temperature 0.7 from all four checkpoints, in `evals/results/textworld18_why__fresh.json`.

| | v17 seed 1337 | v17 seed 1338 | **v18 seed 1337** | **v18 seed 1338** |
|---|---|---|---|---|
| reaction sense (hand, blind) | -- | -- | 87/88 | 87/88 |
| distinct sentences per reaction prompt (of 20 samples) | 10.9 | 10.9 | **20.5** | **20.3** |
| distinct replies per reaction prompt (of 20) | 14.1 | 14.4 | 18.2 | 18.4 |
| "I feel sad today.": distinct sentences / top sentence's count | 8 / 7 | 8 / 6 | 19 / 4 | 21 / 5 |
| greetings sense | 157/160 | 155/160 | 158/160 | 160/160 |
| version 4: known / far / held kind | 14, 8, 7 | 14, 8, 4 | 14, 8, 6 | 14, 8, 3 |

Reactions improved at every prompt but one. The exception is "My cat has been sick all week." at 3 distinct sentences in both versions. That message is version 4's setup, not a report, and its reply ("I hope your cat is okay!") comes from a two-line pool that version 18 did not touch.

His replies, seed blind. To "I feel sad today.": "Thank you for telling me. Do you know what is causing it?", "I wish I could give you a hug. Want to take a walk together?", "Thank you for telling me. Want to get dinner later? My treat.", "I hear you.". To "I aced my test!": "I knew you could do it! All your hard work was worth it. Who else have you told?", "Look at you! What is next for you?". To "I lost my wallet on the way home.": "Oh, that stinks. We can figure this out together. Did you try retracing your steps?". To "My bus was cancelled this morning.": "Oh no, not again. You deserve a better bus. Did you still make it on time?".

## What it means

**Widening the pool widened his voice one for one.** The corpus roughly doubled each reaction's sentences and the model's sampled sentences doubled with it. A 1M does not collapse onto a favourite when the pool grows: the top sentence's share fell with the corpus share. Freshness at this size is set by the data, not the model.

**The no-repeat check paid for itself during the build.** Run over the whole corpus with your lines as context, it caught two sense slips the hand-read sample had missed. My new pet lines ("Does your puppy do that often?") were also drawn after "Much better, thank you." about a sick pet, because good pet news includes a recovery. Trick-only lines now go after a trick only. It also caught a version-15 slip that had trained for three versions: "Good, I am glad to hear it. Did you eat anything good today?" (239 lines). A pool line must fit every event that can draw it, and the corpus-wide check is how that gets enforced.

**The two misses are one pairing:** "Want to celebrate together?" after "I am feeling calm right now." Calm sits in the good feeling class, and that follow-up only fits excitement. That is rule 1 (data rules) at the class level: the good feelings need a calm group and an excited group, each with its own follow-ups.

**Vibe notes for the owner** (read, not rows):
- "I am so tired today." gets sad-style comfort ("Sending you a big hug.", "I am here if you want to talk."). It is sensible, but tired is not sad: a tired group would want "Can you get an early night?".
- "Way to go!" opens one pet-recovery reply ("Way to go! Can I come say hello to Dilafa?"). It is a shared good opener, and praise for a pet getting better reads oddly. It belongs in the same calm/excited split.
- The "so," joins in greetings are unchanged (deferred).
- Answering a held-kind question ("Did you like the opera?" / "I loved it!"), he says "I have always wanted to go to the dunes", naming a place. That reaction is not in any row; the held kind is untrained by design.

**What it does not say.** One corpus draw, one reader. The reaction prompts are new, so their sense has no version 17 baseline (freshness does). The held-kind dip (9 against 11 of 16) is inside the spread seen before.
