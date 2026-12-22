# Corn-Jr

From-scratch PyTorch language models, evaluation tools, and an open research log of **411 numbered findings** built on a single RTX 3080.

- **Browse the full record:** [csheehan18.github.io/Corn-Jr-Public](https://csheehan18.github.io/Corn-Jr-Public/)
- **Try `v0.06` live in your browser (2.66M float32, verified against PyTorch):** [Live Chat, Math & Tool Reader Demo](https://csheehan18.github.io/Corn-Jr-Public/demo.html)
- **Model drops, benchmarks & weights:** [Releases](https://csheehan18.github.io/Corn-Jr-Public/releases.html) · [Roadmap](https://csheehan18.github.io/Corn-Jr-Public/roadmap.html) · [About](https://csheehan18.github.io/Corn-Jr-Public/about.html)

## Latest drop: `v0.06` — PEMDAS Math & Everyday Chat

`corn-jr-v0.06` (`2.66M` parameters, RoPE-512, `wordfirst_parts5`, `10.2 MB` float32) runs completely in your browser with PyTorch-to-JS parity verified on load:

- **Full P-E-M-D-A-S & multi-step math:** Solves parentheses, exponents, multiplication, division with remainders, negatives, 5–6 number chains, `$A ± $B` price word problems, clock times, and chained follow-ups (`now plus 5`) via step-by-step `read:` scratchpads — **87.1%** 3-seed mean (**88.6%** on the published checkpoint), **100%** on PEMDAS order traps across all 3 seeds (`42/42`), **100%** honest `div0`/`cant` refusals, and **82.4%** on zero-shot numbers on the published seed.
- **Everyday chat & raw casual typing:** No longer rewrites your chat bubble (`"Whats up"` stays `"Whats up"`), handles messy typing/caps/emojis/`&` cleanly, detects user repetition (`"heyyy"` twice), handles follow-ups (`"another one!"`, `"why?"`), open-ended everyday advice, and multi-intent messages — jumping from **34.7% → 75.9%** on 72 held-out everyday chat checks, lifting open balanced mood reading to a new high of **57.5%** (`+6.1` pts), and cutting open reciting to a new low of **44.2%** (`55.8%` novel, `0%` mood clashes).
- **Upgraded zero-shot Tool Description Reader (`tools_v8`):** **100%** off-topic & keyword-trap rejection, **83%** on 1-word description flip pairs, and **92%** on scope flips on the published seed, with the interactive Tools playground right on the [Demo page](https://csheehan18.github.io/Corn-Jr-Public/demo.html).

## Start here

You do not need to read 411 findings. These five show how the research is run:

- **[Finding 53 — Check the measurement](https://csheehan18.github.io/Corn-Jr-Public/finding/53.html):** Two automated checks were grading the harness instead of the model.
- **[Finding 145 — Structure vs. vocabulary](https://csheehan18.github.io/Corn-Jr-Public/finding/145.html):** Reading every failure by hand showed a depth wall was one carrier phrase, not structure.
- **[Finding 170 — Seed noise vs. pass bar](https://csheehan18.github.io/Corn-Jr-Public/finding/170.html):** Retraining across seeds showed 54-item noise against a 3 to 4 item kill band; rewrote the rule and added an automated guard.
- **[Finding 176 — Compositional branching](https://csheehan18.github.io/Corn-Jr-Public/finding/176.html):** Naming both branches in the plan fixed a 60% wrong-action failure on conditional requests (576 of 576).
- **[Finding 390 — Read before you reply](https://csheehan18.github.io/Corn-Jr-Public/finding/390.html):** An intermediate observation step showed 99.9% reply faithfulness, isolating remaining errors to everyday events.

Every experiment pre-registers its pass bar before training, never deletes or edits past results, and audits raw model output by hand before trusting an automated score.

## What is in this repo

| Path | What it holds |
|---|---|
| [`site/`](site/) | The static GitHub Pages build of [The Record](https://csheehan18.github.io/Corn-Jr-Public/), including downloadable 2.66M float32 releases (`v0.01`–`v0.06`) and the pure-JS browser port. |
| [`findings/`](findings/) | All 411 findings in markdown ([`findings/README.md`](findings/README.md)) plus [`GLOSSARY.md`](GLOSSARY.md). |
| [`corn/`](corn/) & [`harness/`](harness/) | Model inference, decoding, tool routing, local studio UI, and runtime code from the 260M assistant line. |
| [`docs/MODEL-CARD.md`](docs/MODEL-CARD.md) | Measured capabilities and limits of the legacy 260M `v0.5` checkpoint. |
| [`VISION.md`](VISION.md) | Original project notes and design direction. |

*Note: Versioned 2.66M browser releases (`model.bin`, `model.json`, `parity.json`) are published in `site/static/releases/`. Training scripts, synthetic data generators, sealed eval sets, and the legacy 260M checkpoint remain in the private working repo.*

## License

Apache 2.0. See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE).

Built by **Conner Sheehan** — [Website](https://csheehan18.github.io/Corn-Jr-Public/) · [GitHub](https://github.com/csheehan18) · [Email](mailto:csheehan118@gmail.com)
