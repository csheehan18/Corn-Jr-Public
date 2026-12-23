# Corn-Jr

From-scratch PyTorch language models, evaluation tools, and an open research log of **411 numbered findings** built on a single RTX 3080.

- **Browse the full record:** [csheehan18.github.io/Corn-Jr-Public](https://csheehan18.github.io/Corn-Jr-Public/)
- **Try `v0.10` live in your browser (3.06M float32, verified against PyTorch):** [Live Chat, Math & Tool Reader Demo](https://csheehan18.github.io/Corn-Jr-Public/demo.html)
- **Model drops, benchmarks & weights:** [Releases](https://csheehan18.github.io/Corn-Jr-Public/releases.html) · [Roadmap](https://csheehan18.github.io/Corn-Jr-Public/roadmap.html) · [About](https://csheehan18.github.io/Corn-Jr-Public/about.html)

## Latest drop: `v0.10` — Dynamic 1-to-5 Beat Flow

`corn-jr-v0.10` (`3.06M` parameters, 10L × 128d RoPE-512, `wordfirst_parts5`, `11.7 MB` float32) runs completely in your browser with PyTorch-to-JS parity verified on load:

- **91.3% new replies & permuted 1-to-5 beat flow:** Replaces fixed three-sentence templates with `80` permuted 1-to-5 beat conversational blueprints, natural mid-reply spoken transition glue (*"Plus,"*, *"Still,"*, *"Honestly,"*, *"For now,"*), practical advice and dilemma guidance (`ask. advice`), nine concrete event-aspect detectors, and a revoiced world-knowledge layer across `4,217,751` distinct training replies. Cuts open-chat copying from `25.3%` down to **8.7%** across three seeds (**91.3%** new replies, **89.7%** clean novel, **0.1%** stray nouns, **0.0%** mood clashes, **95.3%** unique; **89.9%** new with **0.0%** stray nouns on this published seed) and lifts Anchor held to **99.1%** new replies (**98.7%** clean novel with **0.0%** stray nouns and **0.0%** duplicate echoes on this seed).
- **100% five-turn topic callbacks & live-chat resilience:** Holds **100%** five-turn topic callbacks (`MT3`) across all three seeds (**58%** cue-free `MT3b`, **62%** on this seed) with **0.0%** 6-turn live self-play repeats, adds clean turn-boundary mode resets (preventing prices inside stories from hijacking into math and preventing prior-turn topics from bleeding into coding or unseen-topic switches), exact-case inline name recall, and disaster sarcasm & expectation-reversal reading (**94.6%** three-seed mean on a 31-check live-chat gap suite, **93.5%** on this seed, **96.8%** best), alongside **87.5%** on the 72-check everyday casual chat suite (**88.9%**, `64/72` on this seed).
- **All-time high PEMDAS math (96.2% mean / 98.6% on seed) & zero-shot tools (95.4% on seed):** Lifts full PEMDAS math to **96.2%** across three seeds (**98.6%**, `69/70` on this published seed, **100%** on M1/M2/M3/M4/M5/M6) with unified chunked two-digit division, holds zero-shot numbers at **93.5%** (**96.1%**, `49/51` on this seed; **100%** on N3/N4/N5 across all three seeds), and scores **95.4%** (`124/130`) on this published seed on the zero-shot Tool Description Reader (**93.3%** three-seed mean, **96.8%** NameCopy `60/62`, **80.0%** zero-overlap paraphrases, **91.7%** T2 minimal-pair flips, and **100%** on T5/T6/T7/T8/T9).
- **Unfamiliar real messages:** Averages **68.4%** raw / **63.4%** balanced (**59.3%** balanced on `OPEN`, **21.5%** wrong-side flips, **99.8%** 4-part clause purity) across three seeds; this published seed scores **68.8%** raw / **63.7%** balanced (**71.2%** good/bad balanced, **72.6%** Set R, **66.0%** two-clause Set T, **92.5%** `though`, **90.9%** `did not`, **83.3%** `even though`, **77.4%** `but`, **65.0%** `not`).
- **Known limits:** On unfamiliar real messages, this seed has `22.0%` wrong-side flips, `48.8%` okay/shrug recall (`20` plain punts), and noisy explicit expectation cues (`thought`, `n=7` in-line at `28.6%`, `45.0%` three-seed mean). Cue-free five-turn callbacks average `58%` across three seeds (`62%` on this seed), and creative writing and coding requests (full stories, poems, code) are still declined honestly.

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
| [`site/`](site/) | The static GitHub Pages build of [The Record](https://csheehan18.github.io/Corn-Jr-Public/), including downloadable float32 releases (`v0.01`–`v0.10`) and the pure-JS browser port. |
| [`findings/`](findings/) | All 411 findings in markdown ([`findings/README.md`](findings/README.md)) plus [`GLOSSARY.md`](GLOSSARY.md). |
| [`corn/`](corn/) & [`harness/`](harness/) | Model inference, decoding, tool routing, local studio UI, and runtime code from the 260M assistant line. |
| [`docs/MODEL-CARD.md`](docs/MODEL-CARD.md) | Measured capabilities and limits of the legacy 260M `v0.5` checkpoint. |
| [`VISION.md`](VISION.md) | Original project notes and design direction. |

*Note: Versioned browser releases (`model.bin`, `model.json`, `parity.json`) are published in `site/static/releases/`. Training scripts, synthetic data generators, sealed eval sets, and the legacy 260M checkpoint remain in the private working repo.*

## License

Apache 2.0. See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE).

Built by **Conner Sheehan** — [Website](https://csheehan18.github.io/Corn-Jr-Public/) · [GitHub](https://github.com/csheehan18)
