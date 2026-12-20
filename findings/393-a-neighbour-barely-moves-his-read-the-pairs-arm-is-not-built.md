# A neighbour barely moves his read, so side-by-side pairs were not built

**Full result:** Before the opposition-pairs arm was built, a check asked whether he uses a neighbouring exchange at
all. Each of the 1,912 held events was read three ways by events/1-3 (finding 391's arm, the standard deck), greedy,
on the GPU:
- alone;
- after one training exchange about the same thing in the **opposite** direction;
- after one about the same thing in the **same** direction.

The neighbour is a whole training exchange: user line, read and reply.

| way | events reads | direction right among them | event mood right |
|---|---|---|---|
| alone | 89.3 | 85.6 | 84.5 |
| opposite neighbour | 89.2 | 84.8 (-0.8) | 84.1 |
| same neighbour | 89.4 | 86.4 (+0.9) | 85.4 |

Pooled over three seeds. The registered stop rule: if direction moves under 1 point both ways, the neighbour has no
pull in his window and the arm is not built. **Both moves are under 1 point, so the pairs arm (pairs-opp, pairs-mix,
apart) was not built or trained.**

What little pull there is leans toward copying the neighbour's direction, not flipping it: same up, opposite down,
on every seed but one (events/1: 86.9 both ways against 87.0 alone). So the shortcut the pairs-mix arm guarded
against (flip whatever came before) is not what he does in context.

Registered before it ran: commit b296f75b, `scripts/probe_wordfirst_voice.py neighbour` (the command, and
`neighbour_blocks`, which maps 60,023 training event exchanges back to their clause; a block is kept only when its
read's value and direction equal the clause's). Score: `evals/results/dose_gpu/wordfirst_neighbour__score.txt`.

## Why this check came first

The pairs design put an event and its opposite next to each other in the training stream. Training reads random
128-token windows, about four or five exchanges each, with attention running across exchange boundaries
(`corn/data.py` `get_batch`). So adjacency could only teach through what he does with the neighbour in view. A
model that ignores the exchange before barely feels its neighbour, and pairing would change little. That rests on:
- the contrast literature: juxtaposing similar categories helps people discriminate them (Carvalho & Goldstone
  2013);
- packing related text in a window (Zhao et al., ACL 2024);
- counterfactual pairs (Kaushik et al. 2020; Joshi & He 2022).

## Limits

- **In-context use is not the whole mechanism.** A pair in one window also shares one gradient step, and that could
  still shape what he learns even if the trained model ignores neighbours. The stop rule bets that a mechanism with
  no visible pull is unlikely to clear the arm's +3.4-point bar. This is a judgement registered in advance, not a
  proof.
- **One neighbour, greedy.** Several neighbours, or sampled reads, were not tried.
- **The moves sit just under the line** (0.8 and 0.9). The rule was set at 1 point before the run.

## What it means

He treats the exchange before as background: neither a hint nor a distraction worth a point. Two things follow:
- **Opposition pairs are off the list.**
- **The other window lever loses some of its case.** That lever is blocking attention across exchange boundaries
  (Zhao et al.; findings 139 and 244 on the 260M). If neighbours barely move his reads, there is little distraction
  to remove, at least on the event step.

The remaining registered lever is a reaction step in the read. A third route is direct: the direction step is wrong
mostly on bad things being helped (82%, against 85-88% in the other cells). He has to learn that "helped" applied to
a bad thing (a cough getting worse, a price going up) is bad news.

**Cost:** 2026-12-12, design and research about 16:45-17:00, neighbour command written and registered 17:01, check run (34 s of card for three seeds), finding written by 17:15 -- about 30 min (estimate given: 2.5-3 h for the whole arm; it stopped at step 0).
