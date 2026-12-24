# Corn-Jr

From-scratch PyTorch language models, evaluation tools, and an open research log of **411 numbered findings** built on a single RTX 3080.

- **Browse the full record:** [csheehan18.github.io/Corn-Jr-Public](https://csheehan18.github.io/Corn-Jr-Public/)
- **Try `v0.11` live in your browser (3.06M float32, verified against PyTorch + 4-Worker Document Swarm):** [Live Chat, Window Swarm, Math & Tool Reader Demo](https://csheehan18.github.io/Corn-Jr-Public/demo.html)
- **Model drops, benchmarks & weights:** [Releases](https://csheehan18.github.io/Corn-Jr-Public/releases.html) · [Roadmap](https://csheehan18.github.io/Corn-Jr-Public/roadmap.html) · [About](https://csheehan18.github.io/Corn-Jr-Public/about.html)

## Latest drop: `v0.11` — Window Swarm, Pocket Stories & Zero-Repeat 1-to-5 Beat Chat

`corn-jr-v0.11` (`3.06M` parameters, 10L × 128d RoPE-512, `wordfirst_parts5`, `11.7 MB` float32) runs completely in your browser with PyTorch-to-JS parity verified on load and parallel Web Workers for multi-page documents:

- **Parallel Document Window Swarm (90.0% on everyday docs & 117.7k-token multi-hop):** Splits uploaded `.txt`, `.md`, `.csv`, or `.log` files across parallel browser Web Workers into ~160-token windows, evicts irrelevant pages in **3 tokens** (`>94%` skip rate), fires a **Wave-2 bridge query** whenever a surviving note points to another entity, performs cross-page addition/subtraction/division, flags conflicting entries, and refuses unanswerable questions honestly. Scores **9 / 10 (90.0%)** on a 10-document everyday stress test in live 4-Worker browser JS (`76.7%` three-seed mean), **88.2%** (`67/76`, **100%** `12/12` on two-wave multi-hop and **100%** `10/10` on unanswerable refusals; `86.4%` three-seed mean, `89.5%` best) on `probe_swarm`, and solves a **117,717-token** (`920`-window) multi-hop dossier across all three seeds (~`1.3s` with pre-skim on GPU).
- **92.0% new replies, zero-repeat in-realm chat, micro-stories, jokes & pocket poems:** Extends 1-to-5 beat dynamic slotting across all conversational slices (`4,331,020` distinct training replies), adds `<|obs|>`-keyed 3-to-5 beat micro-stories (`play. story. <world>`), 96 topic-keyed puns (`self. fun. <key>`), and 2-to-4 beat rhyming pocket poems (`play. poem. <theme>`), and retires `"Echo, echo!"` repeat-scolding in favor of **same-prompt fresh-in-realm replies** backed by a two-phase `<|obs|>`/`<|say|>` sampler and 16-reply anti-repeat memory. Lifts open-chat new replies to **92.0%** across three seeds (**92.3%** new and **91.3%** clean novel on this published seed, **0.0%** stray nouns, **0.0%** mood clashes), Anchor held new replies to **99.4%** (**99.3%** on this seed), everyday casual chat to **90.7%** mean (**94.4%** `68/72` best, **88.9%** `64/72` on this seed with **100%** `8/8` on `E6` same-prompt fresh-in-realm), and achieves **100%** (`16/16`) greeting uniqueness and **100%** (`5/5`) four-turn identical-prompt chats with zero echo scolds.
- **Strong strangers reading (70.1% raw on seed), math, numbers, tools & 5-turn memory:** Lifts unfamiliar real messages (`R/Q/T/TK`) to **69.2%** raw across three seeds (**70.1%** raw and **73.7%** good/bad balanced on this published seed, **72.6%** Set R, **73.8%** Set Q, **21.1%** wrong-side flips mean / **21.2%** seed, **99.8%** 4-part arithmetic purity, **100%** `at least`, **90.0%** `though`, **84.6%** `did not`, **77.8%** `no one`). Holds zero-shot numbers at **94.8%** mean (**94.1%**, `48/51` on this seed, **100%** N2/N3/N4/N5), full PEMDAS math at **93.8%** mean (**94.3%**, `66/70` on this seed, **100%** M1/M3/M4/M5), zero-shot tools at **93.8%** (`122/130`) on this seed (**100%** `24/24` on T2 1-word minimal-pair flips, **97.1%** `68/70` NameCopy, **100%** T3/T5/T7/T8), and **100% / 100%** five-turn topic callbacks (`MT3`, **100% / 75%** cue-free `MT3b`) on this seed.
- **Known limits:** On unfamiliar real messages, balanced four-way accuracy sits at `62.0%` on this seed (`62.7%` three-seed mean) due to `38.8%` okay/shrug recall (`43.8%` mean, `21` plain punts), `48.1%` in-line `then` on this seed (`66.3%` mean), and `50.0%` in-line `thought` (`n=10`, `40.0%` mean). Dense multi-entity decoy tables in long documents can occasionally skip a target window (`86.4%` mean on `probe_swarm`), micro-stories and poems are short pocket pieces (`2` to `5` beats) with occasional pun blends on rarer joke keys, and coding or live-web requests are declined honestly.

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
| [`site/`](site/) | The static GitHub Pages build of [The Record](https://csheehan18.github.io/Corn-Jr-Public/), including downloadable float32 releases (`v0.01`–`v0.11`) and the pure-JS browser port + Web Worker Swarm. |
| [`findings/`](findings/) | All 411 findings in markdown ([`findings/README.md`](findings/README.md)) plus [`GLOSSARY.md`](GLOSSARY.md). |
| [`corn/`](corn/) & [`harness/`](harness/) | Model inference, decoding, tool routing, local studio UI, and runtime code from the 260M assistant line. |
| [`docs/MODEL-CARD.md`](docs/MODEL-CARD.md) | Measured capabilities and limits of the legacy 260M `v0.5` checkpoint. |
| [`VISION.md`](VISION.md) | Original project notes and design direction. |

*Note: Versioned browser releases (`model.bin`, `model.json`, `parity.json`) are published in `site/static/releases/`. Training scripts, synthetic data generators, sealed eval sets, and the legacy 260M checkpoint remain in the private working repo.*

## License

Apache 2.0. See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE).

Built by **Conner Sheehan** — [Website](https://csheehan18.github.io/Corn-Jr-Public/) · [GitHub](https://github.com/csheehan18)
