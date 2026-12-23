# Corn-Jr

From-scratch PyTorch language models, evaluation tools, and an open research log of **411 numbered findings** built on a single RTX 3080.

- **Browse the full record:** [csheehan18.github.io/Corn-Jr-Public](https://csheehan18.github.io/Corn-Jr-Public/)
- **Try `v0.09` live in your browser (3.06M float32, verified against PyTorch):** [Live Chat, Math & Tool Reader Demo](https://csheehan18.github.io/Corn-Jr-Public/demo.html)
- **Model drops, benchmarks & weights:** [Releases](https://csheehan18.github.io/Corn-Jr-Public/releases.html) · [Roadmap](https://csheehan18.github.io/Corn-Jr-Public/roadmap.html) · [About](https://csheehan18.github.io/Corn-Jr-Public/about.html)

## Latest drop: `v0.09` — Unique Voice & Open Recall

`corn-jr-v0.09` (`3.06M` parameters, 10L × 128d RoPE-512, `wordfirst_parts5`, `11.7 MB` float32) runs completely in your browser with PyTorch-to-JS parity verified on load:

- **74.7% new replies & high-entropy compositional voice:** Rebuilds Corn-Jr's speaking voice across `3,469,784` distinct training replies while preserving open-vocabulary user-phrase copying and expanding grounded topic focus to `717` concrete nouns. Cuts open-chat copying from `44.2%` down to **25.3%** across three seeds (**74.7%** new replies, **72.0%** clean novel, **93.5%** unique, **4.4%** top-10 share) and reaches **75.2%** new replies (**24.8%** copied, **0.0%** stray nouns, **0.0%** mood clashes, **93.7%** unique) on this published seed (**88.1%** new / **11.9%** copied on Anchor held).
- **Open-vocabulary multi-turn recall & isolated chat windows:** Trains with conversation-boundary attention masking (`doc_mask`) and `925` taught + synthetic carry nouns (`0/33` overlap with held-out multi-turn eval nouns), lifting long-range topic callbacks (`MT3`) from `25%` to **96.0%** (**100%** mood and **100%** focus on this seed, **75%** cue-free `MT3b`, and **0.0%** 6-turn live self-play repeats).
- **Stronger numbers, PEMDAS math & zero-shot tools (`obs_say` skill loss):** Lifts zero-shot numbers from `78.4%` to **94.1%** across three seeds (**90.2%**, `46/51` on this seed; **96.1%**, `49/51` best), lifts full PEMDAS math to **93.3%** (**97.1%**, `68/70` on this seed, **100%** on M1/M3/M4/M5/M6), scores **83.8%** three-seed mean on the 72-check everyday chat suite (**81.9%** on this seed, **88.9%** best), and lifts the zero-shot Tool Description Reader to **92.8%** (**93.8%**, `122/130` on this seed, **94.0%** NameCopy `63/67`, **70.0%** zero-overlap paraphrases, **91.7%** T10 scope, and **100%** on T3/T5/T7/T8/T9).
- **Unfamiliar real messages & negation:** Averages **69.1%** raw / **63.2%** balanced (**71.6%** good/bad balanced, **74.3%** Set R, **73.5%** Set Q) across three seeds on strangers, while lifting bare negation (`not`) to **73.9%** (**59.5%** three-seed mean), `is not` to **70.0%**, `did not` to **100.0%**, and 4-part clause purity to **100.0%** (`180/180`) on this published seed.
- **Known limits:** On unfamiliar real messages, this seed scores `67.9%` raw / `63.2%` balanced (`75.6%` Set R, `58.9%` two-clause Set T, `23.9%` wrong-side flips, `50.0%` okay/shrug recall, `18` plain punts; seed 2 reaches `70.7%` raw / `65.3%` balanced). Explicit expectation cues (`thought`, `n=6` in-line) split `50.0%` on this seed (`66.7%` three-seed mean), cue-free long-range callbacks average `58%` across three seeds, and creative writing requests (full stories, poems, code) are still declined honestly.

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
| [`site/`](site/) | The static GitHub Pages build of [The Record](https://csheehan18.github.io/Corn-Jr-Public/), including downloadable float32 releases (`v0.01`–`v0.09`) and the pure-JS browser port. |
| [`findings/`](findings/) | All 411 findings in markdown ([`findings/README.md`](findings/README.md)) plus [`GLOSSARY.md`](GLOSSARY.md). |
| [`corn/`](corn/) & [`harness/`](harness/) | Model inference, decoding, tool routing, local studio UI, and runtime code from the 260M assistant line. |
| [`docs/MODEL-CARD.md`](docs/MODEL-CARD.md) | Measured capabilities and limits of the legacy 260M `v0.5` checkpoint. |
| [`VISION.md`](VISION.md) | Original project notes and design direction. |

*Note: Versioned browser releases (`model.bin`, `model.json`, `parity.json`) are published in `site/static/releases/`. Training scripts, synthetic data generators, sealed eval sets, and the legacy 260M checkpoint remain in the private working repo.*

## License

Apache 2.0. See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE).

Built by **Conner Sheehan** — [Website](https://csheehan18.github.io/Corn-Jr-Public/) · [GitHub](https://github.com/csheehan18)
