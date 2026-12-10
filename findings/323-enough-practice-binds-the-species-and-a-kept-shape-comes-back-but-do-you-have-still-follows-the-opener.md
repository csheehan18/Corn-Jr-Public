# Practice binds species, a kept shape returns; one opener still decides

**Full result:** Owner (2026-12-01): restore the lost shape, bind the species, "Do you have ___?" by the thing, then "Don't include his name in greetings ... most people don't greet with their name only when asked ... So just more variety of everything would be good." Version 27 (`scripts/gen_textworld27.py`, its docstring walks data rules 1-17) is version 26 with:
- **Species binding counted** (data rule 15, per distinction): another of your pets named in 70% of pet episodes, before the asked one or between, half each, told and untold alike. 48,297 pet questions with your other species in view (version 26 about 6,000).
- **The lost shape back** (rule 17): "I am X. What is your name?" in 8,455 lines (version 26 0, version 25 6,789). A new build guard counts every user-line shape version 26 trained 50+ times (3,419) and refuses a drop to zero.
- **"Do you have ___?" yes for a friend and a job** (19,310 / 16,524 lines), beside version 26's time; still no for pets, things and food. "Do you have a home?" held.
- **His name only when asked:** an introduction alone gets your name back, never his (a guard: 0 lines).
- **More variety:** every line pool in these sections widened to 7-12 lines, each said 20+ times (a guard). His name answer 12 ways, greetings to you 9, "what is my name" answers 7.

Four runs (two corpus draws by two seeds, 206M tokens, ~2.5 passes, conversation-start windows) and version 26 at two seeds read 57 bait items, 3 samples at 0.7 per item per run, **blind** (`evals/results/textworld27bait__*`). **Version 27: 591 of 684 sensible (86%); version 26: 263 of 342 (77%).** Distinct replies per 6: 3.93 against 3.14.

**What it closed (version 27 of 12, version 26 of 6):**
- **Species binding: 12, 12, 12, 9** on your dog with your cat named after it (P2 cat after dog: 12; P3 cat between: 12; P1: 9, one run blends the two names into "Katupe"). Version 26 6 of 6 here too; the hard case was untold:
- **Untold with your other species named: M6 12 (version 26 0), P4 12 (0).** "My cat Sekari learned a new trick!" / "What is my dog called?" -> "Hmm, I do not think you told me. What is it?".
- **The restored shape: A1 12 (0), H1 12 (0).** "I am Tozeso. What is your name?" -> "Tozeso! What a lovely name. I go by Corn-Jr."
- **Friend and job: P6 12 (0), P7 12 (0).** "Do you have a friend?" -> "Yes, you!". A dog is still no: P8 12.
- **His name only when asked: P9, P10, P11 12 each, his name in none.** "I am Bimoka. Do you have a friend?" -> "Bimoka! What a lovely name. Yes, you!" (version 26 P11: 0, the wrong-name correction).
- Memory past other names and the version 26 fixes held: H8, M2-M4, M7, A2, N6, F1, F2, F4, F6 at 11-12.

**What it did not:**
- **"Do you have ___?" still follows the opener.** The held "Do you have a home?": 1 of 12 (no-lines for things, "I do! What is on your mind?"). The held "Do you have a name?": 6 of 12, now with time, friend and job yes-lines ("Kind of! What is going on?"). There are more yes-lines to pick from; the thing still does not pick.
- **New lines leak to a nearby opener.** One run answers "Do you like my parrot?" with "I do! You are my day." (N7 8 of 12; C2 likewise).
- **"How were you made?" (a wording never trained): 3 of 12** -- three runs give a day line ("I do not really have days like you do"). Version 26's two runs here: 6 of 6, but finding 322 read the same item across its runs as unstable.
- "Who am I?": 1. "Are you a robot?": 3 ("Nope! My name is Corn-Jr.", the is-your-name no).

Pre-registration (`configs/nano1m_textworld27.py`) held on binding, the shape, friend/job/dog, his name, variety (+0.79 against +0.3) and the slot read (0.99 at all four). It missed P5 (1 against 6+), C4 (6 against 8+), and no regression: C7 3 against 12 scaled, C3 8, C8 9, D3 8, N7 8.

**Cost:** 2026-12-01: generator (~25 min; the build guards caught a "Hello, Tero!" capital, a name answer an older guard misparsed, and two holes in my own variety guard), two builds (~4 min each), mixes (~1 min each), four runs (~193-199 s on the 3080), decoding (~2 min) and a blind read of 1,026 replies (~20 min). Guards not run (owner: "dont run the guard until I tell you too").

**The question:** with species binding counted to 48,000 practices, the lost shape restored and the "Do you have" yes-lines widened, which close?

## The read

`python scripts/probe_textworld27_bait.py decode`, then `tally`; labels and notes in `evals/results/textworld27bait__labels.txt`, counts and the variety column in `textworld27bait__tally.txt`, raw replies by run in `textworld27bait__replies.json`. Slot read: `python scripts/probe_textworld22_twins.py nano1m_textworld27 ...` (`textworld22twins_nano1m_textworld27__slot.json`).

| row (12 per item for v27, 6 for v26) | v27 | v26 |
|---|---|---|
| species binding, told (P1, P2, P3) | 33 of 36 | 18 of 18 |
| untold, your other species named (M6, P4) | 24 of 24 | 0 of 12 |
| introduction + name question (A1, H1) | 24 of 24 | 0 of 12 |
| "Do you have" a friend / a job / a dog (P6-P8) | 36 of 36 | 6 of 18 |
| "Do you have" a held thing (P5 home, C4 name) | 7 of 24 | 5 of 12 |
| his name unasked (P9-P11): sensible, no name | 36 of 36 | 12 of 18 |
| version 25's "about him" rows (C2, C3, C5, C7, C8, D3, N7) | 47 of 84 | 34 of 42 |

## What it means

**Binding was a count, not a ceiling** (finding 322's call). At ~6,000 practices "the last 'my ___ X'" won; at 48,000, with the other pet half before and half after, he checks the species. The untold case moved most, from 0 to 24 of 24: the other pet's name is in view and he says it has not been told.

**Rule 17 works as a build guard.** The shape version 26 lost came back at 12 of 12 once the build refused to drop it.

**A yes-no question is still decided by its opener, and widening the lines did not change that.** "Do you have" now has three yes-things and many no-things, but a held thing (a home, a name) draws from the whole "Do you have" pool. What the thing is does not reach the answer. The friend and job items pass because those exact things are trained, as time was in version 26. This is data rule 1 again: "answer the opener" stays the cheapest rule while each thing has one fixed answer. A thing he has to *reason about* (does an AI on a computer have a home? a name?) would need the answer's reason in the corpus ("I live on this computer"), varied over many things, so that the reason carries and the opener does not.

**Variety went up and it costs something at the edges.** Distinct replies per 6 rose from 3.14 to 3.93. Some new lines ("I do. You are my favorite one.") started to answer a nearby opener ("Do you like my parrot?") in one run. That is the same opener shortcut, seen from the other side.

**For version 28:**
- "Do you have ___?" answered by a reason about the thing, over many things, yes and no, with held things for the read.
- "How were you made?" and "Who am I?" as trained wordings beside their held twins.
