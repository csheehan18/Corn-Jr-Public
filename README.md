# Corn-Jr

From-scratch PyTorch language models, evaluation tools, and an open research log of **411 numbered findings** built on a single RTX 3080.

- **Browse the full record:** [csheehan18.github.io/Corn-Jr-Public](https://csheehan18.github.io/Corn-Jr-Public/)
- **Try `v0.08` live in your browser (3.06M float32, verified against PyTorch):** [Live Chat, Math & Tool Reader Demo](https://csheehan18.github.io/Corn-Jr-Public/demo.html)
- **Model drops, benchmarks & weights:** [Releases](https://csheehan18.github.io/Corn-Jr-Public/releases.html) · [Roadmap](https://csheehan18.github.io/Corn-Jr-Public/roadmap.html) · [About](https://csheehan18.github.io/Corn-Jr-Public/about.html)

## Latest drop: `v0.08` — Deeper Model & Real-Chat Reading

`corn-jr-v0.08` (`3.06M` parameters, 10L × 128d RoPE-512, `wordfirst_parts5`, `11.7 MB` float32) runs completely in your browser with PyTorch-to-JS parity verified on load:

- **Deeper 10-layer backbone & real-chat reading:** Scales from 8 layers (`2.66M`) to 10 layers (`3.06M`) with unified 4-part mood composition, oversampled negative examples, 116 extra taught words, authentic human conversation phrasing mined from real dialogue datasets (`real_skel_v2` and `real_skel_v3`), and a balanced all-1.00× Stage-2 replay mix. Sets new all-time highs on unfamiliar real messages: **72.7%** good/bad balanced and **70.2%** raw across three Stage-2 seeds (**74.2%** good/bad balanced, **71.5%** raw, **80.7%** Set R, **99.0%** 4-part clause purity, and **18.4%** wrong-side flips on this published seed; **19.6%** flip mean, down from 23.4% in `v0.07`).
- **Full PEMDAS math & everyday chat:** Lifts full PEMDAS math to **91.9%** (**94.3%** on this seed, 100% M1/M3/M6) and scores **81.9%** on the 72-check everyday chat suite with **44.2%** open reciting / **55.8%** novel replies.
- **Zero-shot Tool Description Reader:** Holds at **90.8%** (**89.2%** on this seed, **88.6%** NameCopy 62/70, **100%** on T6 off-topic rejection, T7 info/utility, T8 meta/status, and T9 description negation), with the interactive Tools playground right on the [Demo page](https://csheehan18.github.io/Corn-Jr-Public/demo.html).
- **Known limits:** Zero-shot numbers have higher seed variance (`72.5%`, 37/51 on this seed; `78.4%` 3-seed mean; alternate Stage-1 seed reaches `82.4%` with `95.7%` math). Bare negation (`not`) stays the weakest operator at `47.1%`, okay/shrug recall sits at `46.2%` (37/80), and creative writing requests are declined honestly.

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
| [`site/`](site/) | The static GitHub Pages build of [The Record](https://csheehan18.github.io/Corn-Jr-Public/), including downloadable float32 releases (`v0.01`–`v0.08`) and the pure-JS browser port. |
| [`findings/`](findings/) | All 411 findings in markdown ([`findings/README.md`](findings/README.md)) plus [`GLOSSARY.md`](GLOSSARY.md). |
| [`corn/`](corn/) & [`harness/`](harness/) | Model inference, decoding, tool routing, local studio UI, and runtime code from the 260M assistant line. |
| [`docs/MODEL-CARD.md`](docs/MODEL-CARD.md) | Measured capabilities and limits of the legacy 260M `v0.5` checkpoint. |
| [`VISION.md`](VISION.md) | Original project notes and design direction. |

*Note: Versioned browser releases (`model.bin`, `model.json`, `parity.json`) are published in `site/static/releases/`. Training scripts, synthetic data generators, sealed eval sets, and the legacy 260M checkpoint remain in the private working repo.*

## License

Apache 2.0. See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE).

Built by **Conner Sheehan** — [Website](https://csheehan18.github.io/Corn-Jr-Public/) · [GitHub](https://github.com/csheehan18) · [Email](mailto:csheehan118@gmail.com)
