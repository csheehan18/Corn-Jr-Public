# His data recites a third; his own part is the opening line

**Full result:** Said by heart -- the share of a run's reply sentences, on lines it never trained, that are word for word in its own training text -- has been reported without a floor since finding 336, and finding 342 called it level at 39% in all four 4 x 128 runs and its prediction missed. The floor is the same count on the **gold** replies of the same lines: what the generator itself wrote for lines it held back. Read from the saved replies, nothing decoded (`scripts/probe_wordfirst_ring.py heart`). **Gold recites 23% of its sentences against the base deck's text and 30% against the larger deck's; the 4 x 128 runs recite 39% on both -- 16 points over their data on the base deck and 9 on the larger one** (committed replies; counts probe only -- not on disk). So most of the 39% is the data, and finding 342's larger deck halved the part that is the model's own: its prediction (fewer by heart) held once the count is read against its floor. What is the model's own sits in **the opening sentence**: gold opens with a sentence from training 10-13% of the time, the 4 x 128 runs 30-31%; past the first sentence they recite 52-55% and gold 55% on the larger deck -- level. And in **whole replies**: 434-463 of 2,514 against gold's 64. The 4 x 64 on the larger deck recites *under* its gold (24% and 26% against 30%), and finding 342 read that same model as falling apart: under the floor is not better.
**Why.** A count with no floor cannot say whether the model or the data moved it. The word-first replies are built from pools: an opening tied to the user's thing, then advice or a question drawn from the row (PLAN-WORD-FIRST 3.5). A generator that draws its later sentences from pools will reproduce trained sentences on any line, so a model that wrote exactly as the generator writes would show a large said-by-heart count and be composing perfectly. Asked by the owner on 2026-12-04 ("Yes" to running the check); a rough version over both held-back pools without the tokenizer filter gave 19% and 30% (scratch, not on disk) before this exact one.

**The rule.** The probe's own: `sentences` splits on `.`, `!` or `?` followed by a space; a sentence counts if it is, as a string, a sentence of a trained reply of the run's own build; a whole reply counts if it is a trained reply. Gold is each shared line's `reply` from `exchanges.jsonl`, read against the same text. A line's gold is its own build's held-back reply, so gold against its own build's text has 0 whole replies by construction; against the other build's text it can have some.

## The counts

Set `things` (finding 342's eight runs, 2,514 shared lines, the replies at 0.7 seed 5101 in `evals/results/wordfirst_deck634__replies.json`). Sentences said by heart, against the run's own training text:

| cell | seed 1337 / 2 | gold, same lines and text | over gold | first sentence, run / gold | later sentences, run / gold | whole replies, run / gold |
|---|---|---|---|---|---|---|
| base deck 4 x 64 | 29% / 29% | 23% | +6 | 20% / 10% | 43-44% / 41% | 258, 277 / 45 |
| larger deck 4 x 64 | 24% / 26% | 30% | **-6 / -4** | 17-19% / 13% | 36-40% / 55% | 223, 263 / 64 |
| base deck 4 x 128 | 39% / 39% | 23% | **+16** | 30% / 10% | 53-54% / 41% | 494, 513 / 45 |
| larger deck 4 x 128 | 39% / 39% | 30% | **+9** | 30-31% / 13% | 52-55% / 55% | 434, 463 / 64 |

By origin, the 4 x 128 runs read the same on both halves: the base deck's runs 41% / 41% on its own lines against gold 25%, 38% / 38% on the larger deck's lines against 22%; the larger deck's 39-40% on both against gold 34% and 28%.

**New ground** (finding 342's sheet 2 pool: 1,485 lines the base deck cannot encode, `..._blind2_replies.json`, the larger deck's runs, its own text): gold 29% (first 10%, later 58%); 4 x 128 40% and 41% (first 30% and 32%, later 54-56%), **+11 and +12**; 4 x 64 24% and 24%, -5. The new words carry the same pattern as the old ground.

Set `wide` (finding 340's four 4 x 128 runs, 1,913 shared lines): gold 27% against either build's text; the pools before widening (go226) 48% / 48%, +21; after (wide226) 45% / 45%, +18; first sentence 34-38% against gold 13%, later 59-65% against 46-47%.

## What it says

1. **Most of what was called reciting is the data.** Between a quarter and a third of what the generator itself writes for an unseen line is a sentence it wrote elsewhere -- the later sentences, drawn from pools, 41-58% of them. Every said-by-heart number in findings 336-342 carries that floor.
2. **The model's excess falls as the deck grows.** 4 x 128: +21 on the 226-word decks of finding 340, +16 on the base deck here, +9 on the larger deck, +11-12 on its new ground. Finding 342's row "fewer by heart for the larger deck" missed on the raw rate (39% both) and holds against the floor; the raw rate stayed flat because the floor rose (23% -> 30%: three times the text holds more of any sentence).
3. **The excess is in the opening.** On later sentences the 4 x 128 on the larger deck is at its gold (52-55% against 55%); on the first sentence it is at 30% against 13%. The opening is the sentence written for the user's thing and time, and there he reaches for a whole trained opening two and a half times as often as the generator would. Whole replies say the same: about 17-18% of his replies are a trained reply entire, gold 2.5%.
4. **Under the floor is not better.** The 4 x 64 on the larger deck recites less than its data and was read in finding 342 as unable to fit its own deck, its extra wrong replies garbled runs. A model that cannot hold its pools writes fewer of their sentences whole. So said by heart is read as a distance from the floor in both directions, beside the blind read.

## What it does not say

Whether a recited opening is wrong: a trained opening can fit the line exactly ("Oh no, I am so sorry."), and this count does not read sense -- the blind sheets do. Whether recited and composed replies read differently clean -- the column that would say whether he composes well, and the next sheet's to add. Exact string match is a bound from below on reciting for run and gold alike, so the gaps are closer to right than either rate. One sample at 0.7 per run.

## Reproduce

- `python scripts/probe_wordfirst_ring.py heart --arms things` and `heart --arms wide` (reads the committed replies and `data/wordfirst/<build>/exchanges.jsonl`; decodes nothing, about 10 s on the CPU).
- `decode` and `new` now print the gold count beside every run's (`heart`, `by_heart_of` in the probe).

**Cost:** 2026-12-04, ~35 min: the rough check 5, the probe's `heart` and helpers 10, the run 1, this write-up 15. No card.
