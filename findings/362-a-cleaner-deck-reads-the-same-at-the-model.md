# A cleaner deck reads the same at the model

**Full result:** The awkward cleanup's deck at the model (owner 2026-12-07, "Let's train this deck on the 8x128 two seeds and see how it does"). `joints1_p25` -- seven cleanup rounds (~1,300 pieces) plus the fewer-joints switch (`WF_JOINTS=few`: no reason after advice, advice or a question but not both, no stock question from a row's pool) -- read 69 clean / 6 awkward / 0 wrong of 75 at its gate (G5) against the current deck `w25c_p25`'s 53 / 22 / 0. Two 8 x 128 runs on it at finding 353's compute, beside the current deck's two, decoded at greedy on the 3,630 lines held back by either build and trained in neither, read blind on 50 lines never on a sheet, four replies an item, 100 a cell. **The new deck's runs read 70 clean of 100 against 73. The pre-registered call is *no difference*.** Awkward is 11 against 12 -- the deck's own awkwardness, cut from 22 to 6 at the gate, does not show at the model -- and garble is 12 against 7, at the edge of the noise. Clean replies holding no sentence of their run's training text are 29 against 27, and the runs say 36.6% of their sentences by heart against 34.2%: the fewer joints cost little composition. **At greedy, neither model asks a question: 1-2% of replies end on one, on a deck where 13% or 46% do.** Two of six predictions held.

## The sheet (`evals/results/wordfirst_joints__blind*`)

| deck | clean | awkward | wrong | garbled | another thing | wrong fact | does not fit | clean, no training sentence |
|---|---|---|---|---|---|---|---|---|
| new (`joints1_p25`) | **70** | 11 | 19 | 12 | 2 | 0 | 5 | 29 |
| old (`w25c_p25`) | **73** | 12 | 15 | 7 | 0 | 0 | 8 | 27 |

By seed (s1337 / s2), clean: new 32 / 38, old 35 / 38; awkward new 9 / 2, old 9 / 3. The seed spread (6 and 3) is as large as the deck gap.

## Counted on all 3,630 lines, no reader (`evals/results/wordfirst_joints__auto.json`)

| run | whole reply trained | sentences trained | distinct replies | ends on a question | words |
|---|---|---|---|---|---|
| new s1337 | 20.4% | 36.5% | 93.2% | 1% | 19.2 |
| new s2 | 19.0% | 36.8% | 93.2% | 1% | 19.4 |
| old s1337 | 17.7% | 33.1% | 93.3% | 2% | 19.5 |
| old s2 | 17.3% | 35.2% | 93.3% | 1% | 19.7 |

The decks' own replies end on a question 13% (new) and 46% (old) of the time, and run ~18 and ~21 words. At greedy both models stop after the main part: a question is never the likeliest next sentence, so cutting them changed nothing he says.

## Predictions, by row (pre-registration in `configs/nano1m_wordfirst_joints1p25_8x128.py`, 9eb62de3)

| | prediction | odds | read | held |
|---|---|---|---|---|
| 1 | new 10+ clean of 100 above old | 55% | 70 against 73 | no |
| 2 | new at least 8 fewer awkward | 60% | 11 against 12 | no |
| 3 | garbled within 5 | 60% | 12 against 7 | yes (at the edge) |
| 4 | by heart, new 5+ points above | 55% | +2.4 | no |
| 5 | clean and not in training, new under old | 55% | 29 against 27 | no |
| 6 | no run diverges | 90% | val 0.80 both | yes |

## What it says

The gate and the model read different things. G5 reads the deck's replies as written, rare pieces and all; at greedy the 1M model says each kind of line's likeliest reply, which is built from the pieces the deck says most. The cleanup cut rare pieces (rounds 1-7 read every piece reaching five kinds of line or fewer) and the joints greedy never takes (questions, reasons), so most of what it removed was never on his likeliest path. Finding 361's cost was different in kind: the widened frames were common -- about a fifth of that deck's replies -- so they *were* the likeliest path, and he said them. **A deck's awkwardness reaches the 1M model at greedy when it is frequent, not when it is there.** The model's own wrong replies -- garbled splices, wrong things, advice that does not fit the scene (32 of 200 here, both decks) -- are what holds him, as finding 352 found: the generator's replies read clean and the gap is his.

On composition: the fewer-joints deck took away the joints where findings 354-358 measured him composing, and he recites 2.4 points more and writes as many clean new replies. At greedy, at 1M, those joints were not where his new sentences came from.

**Consequence, as pre-registered:** *No difference* -- the generator's awkwardness is not what limits him at 1M. The cleanup's gate (G5 at 73 / 2 / 0) does not predict the model at greedy beyond frequent frames; a deck change is worth a GPU read only where it moves what he says most.

## What it does not settle

One reader, who wrote the cleanup, and one sheet; cells of 100, where 10 is the line. Greedy only: at temperature 0.7 (finding 359) the rare pieces and the questions are drawn, and the cleanup may show there. The decks differ in seven rounds and the switch at once, so this says "the cleaned deck", not "fewer joints". 8 x 128 only; a larger model that carries more of the deck's tail may show the tail's cleaning.

## Reproduce

- `WF_JOINTS=few python scripts/gen_wordfirst.py build --invented 2000 --invented-fresh 100 --deck-fresh 25 --invented-block-openings --invented-avoid data/wordfirst/inv677/invented.json,data/wordfirst/inv677_s5/invented.json --provenance --out data/wordfirst/joints1_p25` at 857f2ebc; `python scripts/prepare_mix.py --mix configs/mix_wordfirst_joints1p25.py --tokenizer wordfirst_deckfresh737`.
- `cmd /c "python scripts/gpu.py run --name wordfirst_joints --detach python -u data/run_wordfirst_joints.py"`.
- `python scripts/probe_wordfirst_joints.py decode` (CPU) -> `evals/results/wordfirst_joints__replies.json`; `auto`; `sheet` (seed 5900); label `_blind_labels.txt`; `tally`.

**Cost:** 2026-12-07, from the owner's "Let's train this deck" (~20:58) to the write-up (~21:25; estimate ~30 min): configs and probe ~8 min; mix 12 s; two runs 212 s on the 3080; decode 146 s on the CPU; blind label of 200 replies ~6 min; write-up ~6 min.
