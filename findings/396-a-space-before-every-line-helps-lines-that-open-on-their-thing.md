# A space before every line helps lines that open on their thing

**Full result:** Finding 395 found that a line's first word, which has no leading space, is often spelt in pieces
("Cough" -> C-ou-gh), and that giving it its mid-line piece at decode alone (mid-start) helped. This run made training
match use. Every user line opens on its first word's lower-case mid-line piece, wherever that piece is whole
(`wordfirst_typed.space_start`), in the deck and at decode alike. That covers 94.9% of the deck's user lines, and
whole first words on strangers' lines rise from 68.3% to 88.7%. Three seeds of 44,815 iterations on the who/what deck,
against what/1-3, scored on finding 394's stranger labels.

| row | bar | as typed | mid-start (no training) | space-led | holds? |
|---|---|---|---|---|---|
| S1 lines opening on their thing (93) | 44+ | 29.0 | 39.8 | **44.8** (39.8 / 46.2 / 48.4) | yes, barely |
| S2 all 379 lines | 48.5+ | 43.5 | 47.0 | 47.6 (45.4 / 48.3 / 49.1) | no, by 0.9 |
| S3 after-a-determiner lines | within 3 | 53.6 | 54.8 | 55.1 | yes |
| S3 read mood | within 2 | 61.3 | 62.2 | 60.5 (60.1 / 63.2 / 58.1) | yes |
| S3 who | within 3 | 84.1 | 85.4 | 84.8 | yes |
| S3 the held events' what | within 2 | 91.0 | -- | 93.4 | yes |
| S4 first word written as the thing where it is not | under 3 | 0.1 | 0.1 | 0.7 | yes |

Reported, beside the bars:
- the thing elsewhere in the line: 31.4 -> 27.5;
- lines where the cheap rule is wrong: 28.7 -> 36.8;
- picks recited from the deck: 59.5 -> **49.5**;
- replies reusing a content word of the line: 28.3 -> 35.4;
- giving up: 1.6 -> 1.5.

The fall in recitation is the largest change, and nothing was aimed at it. It is a reported column, not a bar, so
read it as a lead.

**By hand** (seed 2, twelve set R lines): mixed.
- Better: "The neighbours invited us round" now reads 'neighbours' (was 'round'). "The wifi has been down" reads
  plainly bad (was a five-step read that came out good, and a cheerful reply).
- Worse: "My mom found my old laptop charger" now reads 'me, bucked' (was 'my mom, charger') and the reply goes
  wrong. Opening-word changes reach every line, not just the bare ones.
- The seed spread is wide: S1 runs 39.8-48.4 and mood 58.1-63.2. The S1 pass is one seed's worth from the bar, so
  the result is a lead, not a settled gain.

**Call.** S1 and S3 hold: by the registration, "training and use should match", and whether the space rule joins the
deck build and the decode default is the owner's call. Two cautions go with it:
- S2 misses, and the overall gain over mid-start, which needs no training, is 0.6 points.
- The gain over mid-start is on the lines it was aimed at (44.8 against 39.8), and on the cheap rule's misses.

Nothing is adopted.

Registered before any run trained: SPACE_DOC in `scripts/probe_wordfirst_voice.py`, commit d48e4648. Deck:
`scripts/wfgen/space.py build` from partsevwhat_p25. It refuses a line changed beyond its first word. Runs:
configs/nano1m_wordfirst_evspace_8x128*.py. Score: `evals/results/dose_gpu/wordfirst_space__score.txt`
(`what-score --space`).

**Instrument correction (2026-12-13, C0).** Under finding 394's corrected `what-score`: S1 44.8 -> **47.4** (39.8 / 46.2 / 48.4 -> 43.3 / 48.9 / 50.0; as typed 29.0 -> 30.4), S2 47.6 -> **50.7** (49.1 / 51.2 / 51.7; as typed 43.5 -> 45.8). S2 is now over its 48.5, but that bar was set five points above the old as-typed figure and the gain over as typed is 4.9, so read it as at the bar, not past it. Who 84.8 -> 86.1, mood unchanged. Mid-start's caches were not rescored. `evals/results/c0/wordfirst_spacec__score_c0ac.txt`.

**Cost:** 2026-12-13, design and two literature checks about 09:15-09:35, registered 09:40 (d48e4648), deck built in 13 s, 1,815 s of card for training and decoding three seeds, the finding written by 10:15 -- about 1 h (estimate given: about 1 h).
