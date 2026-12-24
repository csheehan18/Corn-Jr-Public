# Corn-Jr

From-scratch PyTorch language models, evaluation tools, and an open research log of **411 numbered findings** built on a single RTX 3080.

- **Browse the full record:** [csheehan18.github.io/Corn-Jr-Public](https://csheehan18.github.io/Corn-Jr-Public/)
- **Try `v0.12` live in your browser (3.06M float32, verified against PyTorch + 4-Worker Document Swarm):** [Live Chat, Window Swarm, Math & Tool Reader Demo](https://csheehan18.github.io/Corn-Jr-Public/demo.html)
- **Model drops, benchmarks & weights:** [Releases](https://csheehan18.github.io/Corn-Jr-Public/releases.html) · [Roadmap](https://csheehan18.github.io/Corn-Jr-Public/roadmap.html) · [About](https://csheehan18.github.io/Corn-Jr-Public/about.html)

## Latest drop: `v0.12` — Audited Math, Swarm & Chat

`corn-jr-v0.12` (`3.06M` parameters, 10L × 128d RoPE-512, `wordfirst_parts5`, `11.7 MB` float32, seed 1) runs completely in your browser with PyTorch-to-JS parity verified on load (`3.7e-5`) and parallel Web Workers for multi-page documents. It is a single-stage `80M`-token clean rebuild merging audited upgrades across `num`, `tools`, `namecopy`, `swarm`, `world` (`-176,587` broken refusal, topic-mismatched `play`, and mislabeled `plain`/conflict blocks), and `selfask` (`391` non-live trivia prompts relabeled to `cant. facts`, `101` cross-slice conflicts removed):

- **Document Window Swarm (`98.7%`):** Scores **75 / 76 (`98.7%`, `95.1%` skip)** on `probe_swarm` (up `+10.5 pts` vs `v0.11`'s `67/76`), hitting **100%** on `S1` (`16/16`), `S2` (`16/16`), `S4` (`10/10`), `S5` (`12/12` two-wave multi-hop), and `S6` (`10/10` honest refusals), plus `11/12` on `S3` cross-page arithmetic.
- **Everyday casual chat (`95.8%`) & open reply novelty (`90.9%`):** Scores **69 / 72 (`95.8%`)** on `probe_everyday` (up `+6.9 pts` vs `v0.11` seed, beating its 3-seed best `94.4%`, with **100%** on `E1`, `E3`, `E5`, `E7`, `E8`, `E9`, `E10`). Composes **90.9%** new replies (**89.2%** clean novel, **0.0%** stray nouns, **0.0%** mood clashes, **96.2%** unique) on `OPEN` against `4,228,137` distinct training replies, with **100% / 100%** five-turn topic callbacks (`MT3`) and **100% / 88%** cue-free `MT3b`.
- **Full PEMDAS & 3-digit math (`98.6%` / `89.6%` zero-leak), numbers (`94.1%`) & tools (`93.7%`):** Scores **69 / 70 (`98.6%`)** on `probe_math`, **466 / 520 (`89.6%`)** on zero-leak `math_500` (`M1_ADD 59/60`, `M2_SUB 59/60`, `M3_MUL 58/60`, `M4_DIV_EXACT 56/60`, `M5_DIV_REM 55/60`, `M8_L2R_CHAIN 55/60`, `M9_MESSY 35/40`, `M10_REFUSE 19/20`), **48 / 51 (`94.1%`)** on zero-shot numbers, and **133 / 142 (`93.7%`, `T8 12/12`, `NC 67/69`)** on zero-shot tool reading.
- **Balanced strangers (`66.1%`) & 100% clause purity:** Lifts `POOLED-4` four-way balanced accuracy on unfamiliar real messages (`R/Q/T/TK`) to **66.1%** (up `+4.1 pts` vs `v0.11`), driven by `okay`/shrug recall jumping **`38.8% → 62.5%`**, with **100.0%** (`162/162`) four-part arithmetic purity (`SC3`), **`100.0%`** `did not`, **`90.0%`** `at least`, **`88.6%`** `though`, **`79.5%`** `but`, and **`56.1%`** `OPEN` balanced accuracy (`58.0%` raw).
- **Known limits:** This drop is a single seed (seed 1, not yet three-seed averaged). Raw four-set strangers accuracy sits at `67.4%` (`67.9%` good/bad balanced, `21.4%` wrong-side flips, `39` plain punts) vs `v0.11`'s `70.1%` raw; `math_500` `M7_PEMDAS` reads `40/60` and `M6_POW` `30/40`; external log-likelihood benchmarks score `26.0%` on ArithMark-2.0 and `27.1%` on ArithMark-3.0; `tools` `T4` paraphrases read `7/10`; and coding, long essays, or live-web lookups are still declined honestly.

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
| [`site/`](site/) | The static GitHub Pages build of [The Record](https://csheehan18.github.io/Corn-Jr-Public/), including downloadable float32 releases (`v0.01`–`v0.12`) and the pure-JS browser port + Web Worker Swarm. |
| [`findings/`](findings/) | All 411 findings in markdown ([`findings/README.md`](findings/README.md)) plus [`GLOSSARY.md`](GLOSSARY.md). |
| [`corn/`](corn/) & [`harness/`](harness/) | Model inference, decoding, tool routing, local studio UI, and runtime code from the 260M assistant line. |
| [`docs/MODEL-CARD.md`](docs/MODEL-CARD.md) | Measured capabilities and limits of the legacy 260M `v0.5` checkpoint. |
| [`VISION.md`](VISION.md) | Original project notes and design direction. |

*Note: Versioned browser releases (`model.bin`, `model.json`, `parity.json`) are published in `site/static/releases/`. Training scripts, synthetic data generators, sealed eval sets, and the legacy 260M checkpoint remain in the private working repo.*

## License

Apache 2.0. See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE).

Built by **Conner Sheehan** — [Website](https://csheehan18.github.io/Corn-Jr-Public/) · [GitHub](https://github.com/csheehan18)
