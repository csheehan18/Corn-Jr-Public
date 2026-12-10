# Sharing a use does not carry the way out to another opener

**Full result:** Findings 305-306 showed that "whole thing" reached the never-trained opener "Did you like the ___?" only through a same-shaped line ("Did you finish the whole thing?"). The brainstorm after them (owner 2026-11-30: "Yes I agree good call") asked the deeper question: once the opener has a meaning -- used where "How was the ___?" is -- does the way out reach it by meaning? Version 14 (`scripts/gen_textworld14.py`) is version 10 with "Did you like the {n}?" asked about cooking, outings and rides (36,619 lines, 148 things), after the same setups and answered the same way as "How was the ___?". It never takes the way out, and no "Did you ___ the whole thing?" line exists. Four seeds (pre-registration in `configs/nano1m_textworld14.py`). A new read, `probe_textworld4.py frames`, puts every item into both openers. **P(" whole") after "Hi! Did you like the" is 0.00 for all 8 shows at all four seeds** (version 10, where the opener was untrained: 0.00, 0.02, 0.17, 0.00; version 13, with the shape route: 0.12-0.57). The test's own three gaps read 0.00-0.01. For shows he names a thing instead: a cab, a streetcar, a mall, gumbo. **By the pre-registered call, a shared use is not enough at 1M.** The prediction (0.03-0.15, "not carried, or weakly") was right in direction and too high. Show questions that make sense fall to 2, 2, 3 and 3 of 8 (version 10: 3, 3, 5, 5; version 13: 5, 5, 5, 6); known kinds 14 of 14 at all four, far questions 7, 7, 7, 6. **What the four versions agree on: when he cannot copy the word, he says what that opener is most often followed by in training.** After "How was the", "whole" is 25% of all fillers, ten times the next word, so it wins. After "Did you like the", no filler stands out (each about 2.5%), so he guesses a thing of a nearby kind. An opener with no data of its own borrows from look-alike openers (findings 305-306); one with data follows its own.

**Cost:** 2026-11-30, ~23:10 to ~23:35 by the commit clock: a corpus build on CPU (~2 min), the new frames read run on 12 existing checkpoints for baselines (~1 min), four runs of ~62 s on the 3080, reads and decode (~3 min), a blind read of 120 question replies (~6 min).

**Labelling rule after this finding** (owner 2026-11-30): "Did you have fun at the theater?" after a show counts as sensible; every earlier read marked it wrong. Recounts in `evals/results/textworld_theater_relabel.txt`: twelve runs gain one show question, and no comparison between versions changes direction.

**The question:** once "Did you like the ___?" is used where "How was the ___?" is, does the way out learned in "How was" reach it?

## The read

`python scripts/probe_textworld4.py frames|slot|decode|tally --world 14 --arms nano1m_textworld14,..._seed2,..._seed3,..._seed4 --tag textworld14`;
frames, slot read, replies, blind file, key and labels in `evals/results/textworld14__*` and `textworld14_why__*`.
Baselines from the same `frames` read: `textworld10base_why__frames.json`, `textworld13base_why__frames.json`,
`textworld9base_why__frames.json`.

P(" whole") at the gap, every item forced into each opener (known = the kinds that opener is trained on in version 14:
brownies, pizza, fair, concert, flight, ferry):

| version | "How was the": shows / known | "Did you like the": shows / known | " whole" first, shows in "Did you like" |
|---|---|---|---|
| v10 (opener untrained) | 0.24-0.73 / 0.28-0.45 | 0.00-0.17 / 0.00 | 0, 0, 5, 0 of 8 |
| v13 (+ "Did you finish the whole thing?") | 0.37-0.69 / 0.36-0.43 | 0.12-0.57 / 0.03-0.61 | 8, 5, 8, 5 |
| v9 (all five ways out) | 0.25-0.51 / 0.25-0.40 | 0.46-0.83 / 0.19-0.52 | 8, 8, 8, 7 |
| **v14 (opener shared, no way out)** | **0.40-0.50 / 0.28-0.41** | **0.00 / 0.00** | **0, 0, 0, 0** |

What follows each opener in version 14's training (his lines):

| opener | top fillers |
|---|---|
| "How was the" | whole 0.247, test 0.022, bus 0.012, tram 0.012 |
| "Did you like the" | subway 0.026, trolley 0.026, shuttle 0.026, gondola 0.025, ... (148 things, none over 0.03) |

His pick after "Did you like the" for the 8 shows, by seed: cab, cave, plaza, woods, bookstore, cab, cab, taxi; streetcar
(x4), cliffs, lagoon, valley, concert; sushi, bazaar (x2), mall (x2), beach, arcade, show; boat (x2), farm, tacos, quiche,
gumbo, goulash, taxi. These are things of the opener's trained kinds, mostly not the most frequent ones.

## What it means

**At 1M the way out is a word the opener is followed by, not a decision he makes.** Read every version so far this
way and they agree. Within an opener he copies the word if he can. If he can't, he falls back on that opener's
training habits. "Whole thing" works where it is the opener's single most common follower (findings 297, 301), and it
is selective because copying succeeds for known kinds. An opener he has never seen borrows from openers of the same
shape (305, 306). An opener with uses of its own keeps them, even when another opener used in the same places has the
way out. "Same meaning" (same setups, same answers) was not enough to share it.

**For the brainstorm:** idea 1 (a shared use carries the habit) is ruled out at this size and setting. What is left:
- **Coverage (idea 3):** put the way out in every opener the gap appears in, as that opener's own most common single follower.
- **A decision separate from the sentence (idea 4):** a tag he emits before the reply, which the reply then carries
  out. This is the only design here in which the way out could be one choice instead of one fact per opener.

**For 1.0:** a fallback has to be in the data of every opener that needs it, and must be that opener's most
common single follower. "It means the same" does not move it at 1M. Whether it does at 260M on real text is a
separate question this does not answer.

**What it does not say.** One corpus draw, four seeds; one held kind; one shared opener; one reader, one sample per
point, labels on his questions only. The new opener's uses also cut the "How was/did the whole thing" lines from
31,415 to 24,686. That works against the hypothesis, but it is far from enough to explain a drop to 0.00.
