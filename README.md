# Corn-Jr

From-scratch PyTorch language models, evaluation tools, and an open research log of **411 numbered findings** built on a single RTX 3080.

- **Browse the full record:** [csheehan18.github.io/Corn-Jr-Public](https://csheehan18.github.io/Corn-Jr-Public/)
- **Try `v0.02` live in your browser (2.66M float32, verified against PyTorch):** [Live Chat Demo](https://csheehan18.github.io/Corn-Jr-Public/demo.html)
- **Model drops, benchmarks & weights:** [Releases](https://csheehan18.github.io/Corn-Jr-Public/releases.html) · [Roadmap](https://csheehan18.github.io/Corn-Jr-Public/roadmap.html) · [About](https://csheehan18.github.io/Corn-Jr-Public/about.html)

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
| [`site/`](site/) | The static GitHub Pages build of [The Record](https://csheehan18.github.io/Corn-Jr-Public/), including downloadable 2.66M float32 releases (`v0.01`, `v0.02`) and the pure-JS browser port. |
| [`findings/`](findings/) | All 411 findings in markdown ([`findings/README.md`](findings/README.md)) plus [`GLOSSARY.md`](GLOSSARY.md). |
| [`corn/`](corn/) & [`harness/`](harness/) | Model inference, decoding, tool routing, local studio UI, and runtime code from the 260M assistant line. |
| [`docs/MODEL-CARD.md`](docs/MODEL-CARD.md) | Measured capabilities and limits of the legacy 260M `v0.5` checkpoint. |
| [`VISION.md`](VISION.md) | Original project notes and design direction. |

*Note: Versioned 2.66M browser releases (`model.bin`, `model.json`, `parity.json`) are published in `site/static/releases/`. Training scripts, synthetic data generators, sealed eval sets, and the legacy 260M checkpoint remain in the private working repo.*

## License

Apache 2.0. See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE).

Built by **Conner Sheehan** — [Website](https://csheehan18.github.io/Corn-Jr-Public/) · [GitHub](https://github.com/csheehan18) · [Email](mailto:csheehan118@gmail.com)
