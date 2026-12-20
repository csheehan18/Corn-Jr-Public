# Training bare openings teaches spellings word by word; mid-start fixes more

**Full result:** Finding 394 found him naming the thing far less often on strangers' lines that open on it ("Cough is
finally gone", 29.0%) than where it follows "my" / "the" (53.6%). The bare-openings deck dropped the opening "my" /
"the" on 9% of the who/what deck's thing-lines, in every mood alike. Three seeds of 44,815 iterations, against
what/1-3, scored on 394's stranger labels.

| row | bar | what/1-3 | bare/1-3 | holds? |
|---|---|---|---|---|
| B1 lines opening on their thing (93) | 44+ | 29.0 | 32.3 (29.0 / 33.3 / 34.4) | **no** |
| B2 all 379 lines | 48.5+ | 43.5 | 42.8 | **no** |
| B3 after-a-determiner lines | within 3 | 53.6 | 51.5 | yes |
| B3 read mood | within 2 | 61.3 | 61.4 | yes |
| B3 who | within 3 | 84.1 | 83.6 | yes |
| B3 the held events' what | within 2 | 91.0 | 91.7 | yes |
| B4 first word written as the thing where it is not | under 3 | 0.1 | 0.3 | yes |

Reported: thing elsewhere 31.4 -> 30.0 (no carry-over); replies reusing a word of the line 28.3 -> 28.8; giving up
1.6 -> 2.6; picks recited 59.5 -> 57.7.

**Why the gap is partly the token.** A line's first word has no leading space, and his vocabulary stores words with
one (" cough"). So a word that opens a line is often spelt in pieces: "Cough" is C-ou-gh. Of the 93 lines opening on
their thing, 73 spell it at the start, and 71 have a whole mid-line form. Row M, added to the registration before
anything ran, decoded what/1-3 again with `--mid-start`, which gives the first word as its mid-line piece. With no
training:

| where the thing sits | as typed | mid-start |
|---|---|---|
| opens the line (93) | 29.0 | **39.8** |
| after a determiner (217) | 53.6 | 54.8 |
| elsewhere (69) | 31.4 | 31.9 |
| all 379 | 43.5 | **47.0** |

Mood 62.2 and who 85.4 held. Mid-start closes about 11 of the 24.6-point gap. That beats the trained deck, and it
costs nothing at training time.

**What the bare deck taught.** Split by whether the stranger's opening thing was one the deck moved to the start 50+
times:

| opening thing | lines | what/1-3 | bare/1-3 |
|---|---|---|---|
| trained bare at the start 50+ times | 55 | 31.5 | **46.7** |
| not trained bare at the start | 38 | 25.4 | **11.4** |

He learnt the start-of-line spelling of the words the deck spelt there, one word at a time. On words it never spelt
there he got worse, likely reading unfamiliar start pieces as one of the spellings he now knows. That is the copying
pattern again (literals are copied, not recalled): a spelt form generalises only to itself. The token fix, by
contrast, reaches every word that has a whole mid-line piece.

**Call.** B1 fails, so position alone, taught by data, is not the lever at this size. The registered next step is to
read what else these lines share, and it is answered: about half of the gap is the first-word token, which mid-start
fixes with no training. The other half is unexplained; it may be sentence shape (a bare noun subject that he has
seldom seen). Whether `--mid-start` becomes the decode default is the owner's call. Its earlier read (finding 378)
was on reply quality, before the read existed. Nothing is adopted.

Registered before any run trained: BARE_DOC in `scripts/probe_wordfirst_voice.py`, commit d2094845, row M included.
Deck: `scripts/wfgen/bare.py build` from partsevwhat_p25; it refuses unless the dropped words, put back, give the
source byte for byte. Runs: configs/nano1m_wordfirst_evbare_8x128*.py. Scores:
- `evals/results/dose_gpu/wordfirst_bare__score.txt` (`what-score --bare`);
- `evals/results/dose_gpu_ms/wordfirst_what_midstart__score.txt` (row M).

**Instrument correction (2026-12-13, C0).** Under finding 394's corrected `what-score` (six digit lines out of the denominators, his two-word what split as the labels are): B1 32.3 -> 33.3 against what/1-3's 30.4 (bar 44, still no), B2 42.8 -> 45.0 against 45.8 (bar 48.5, still no). Row M's mid-start caches were not rescored. `evals/results/c0/wordfirst_spacec__score_c0ac.txt`.

**Cost:** 2026-12-12, design and research 22:50-23:00, registered 23:00 (d2094845), deck built in 10 s, row M about 2 min of card, 1,916 s of card for training and decoding three seeds, the finding written by 23:30 -- about 1 h (estimate given: 1.5-2 h).
