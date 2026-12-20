# Practice words shaped like English lift unseen real-word copy eleven points

**Full result:** He copies a made-up word he has never seen better than a real one he has never seen (finding
401: 87 against 68 exact), and 401 traced it to the letter steps: his made-up practice words are built from the
tokenizer's pieces at random, so the steps real English words take ("gr" then "am" then "o") are steps he has rarely
practised. This arm changes only that. The same practice rows, the same count, the same frames -- but the 19,237
made-up words are redrawn by walking the piece-to-piece steps that real English words take. **Unseen real words:
79.1 exact against 67.8, +11.3, all four runs above the control's best. His old-style made-up words drop 4.6, inside
the bar. Nothing is lost on his single-message reads. All five rows hold.**

Registered as ENGCHUNK_DOC in `scripts/probe_wordfirst_copy.py` (e98e7ed3) before the decks were built; it replaced
the roadmap's C3 (tempting-word practice) on the owner's word, 2026-12-13. Arm eng/1-4 (two draws, two seeds each)
against shift/1-4, the standard deck's runs; train tokens equal to the token (55,928,356 / 55,925,965). The test is
COPY2's 320 never-seen words in the practice's four frames, five samples a word, exact copy.

| row | bar | control | arm (four runs) | holds? |
|---|---|---|---|---|
| E1 unseen real words, exact | +6.0, 3+ runs above 69.6, bootstrap above 0 | 67.8 | **79.1** (78.6 / 77.5 / 82.5 / 77.7): **+11.3**, 4 of 4 above, [+7.2, +15.4] | yes |
| E2 made-up words like the old practice | 82.2+ | 87.6 | 83.0 (81.8 / 85.2 / 85.4 / 79.8): -4.6, [-7.0, -2.3] | yes |
| E3 made-up words shaped like English | rise over 10.9, bootstrap above 0 | 58.2 | **69.3** (69.6 / 69.0 / 73.8 / 64.8): +11.1, [+5.6, +17.0] | yes |
| E4 the gain sits on words whose steps moved | moved minus unmoved 5+ | -- | **+18.2** (moved +25.6 on 108 word-runs; unmoved +8.1 on 264 with a step still unpractised, +6.1 on 140 all practised) | yes |
| E5 set T read whole | within 3 of 52.2 | 52.2 | 53.2 (51.7 / 46.4 / 56.9 / 57.9) | yes |
| E5 held combinations | within 3 of 97.5 | 97.5 | 97.2 | yes |
| E5 set R read mood | within 3 of 59.6 | 59.6 | 62.4 | yes |
| E5 set Q read mood | within 3 of 60.3 | 60.3 | 58.9 | yes |

Dropping any one arm run leaves E1 at +10.1 to +11.8 and E2 at -3.5 to -5.3: no call flips. By draw, E1 is +10.0
(draw A) and +12.6 (draw B).

Reported, no bar:
- **By cell**: real plain 77.0 against 67.0, real tempting 81.2 against 68.7; made-up plain 76.2 against 82.5, made-up
  bait 89.8 against 92.7.
- **Structure apart from vocabulary** (`engchunk__classes.txt`, the five samples pooled): he names a thing in the
  slot 99.0% / 99.6% of the time on real words against 98.9 / 97.9, so the gain is which letters, not whether he
  tries; exact among attempts 77.8 / 81.5 against 67.8 / 70.1. 'Started' replies (right first letters, wrong finish)
  fall from 20% to 14% on real words and rise from 6.2% to 10.3% on made-up plain words: the cost is the same fault
  moving to the words whose steps he now practises less.
- **The cheap probe** (9647a0db), 4,000 more iterations from one finished run: real +6.9, made-up -3.8, English-shaped
  +9.7. It predicted the direction and the cost of every row, at about 60% of the size.
- **By hand**, 22 real-word replies of shift/1 beside eng/1: the sentence around the word is the same kind of
  sentence in both; where they differ it is the word ("gramolipone" against "gramophone", "wrastistle" against
  "whistle", "doughnata" against "doughnut"). Three went the other way ("hoeh", "note hoped", "micrope" for
  microscope in both).

**What surprised me.** The size: I predicted +4 to +12 at odds of 45% and it landed at the top. And the words whose
steps did not move still gained 6 to 8 points: the new practice words also look like English in ways the step count
does not see, which the registration named as a confound. E4 says the moved steps carry most of it (+25.6 against
+8.1), not all of it.

**What this is not.** It is exact copy in four frames, not conversation: the single-message reads are level, not
better. It is one tokenizer and one way of drawing English-shaped words (a walk over piece trigrams of 16,156 common
English words). The 4.6-point cost on old-style made-up words is real (the bootstrap stays below zero), and whether
anyone types words like those is a fair question -- strangers' unseen words are real words.

**Call.** The arm does what finding 401's count said it would, at no cost to the reads: the practice words in the
standard deck should be the English-shaped ones. That is an adoption and the owner's call. Untested together: this
swap with the who / what read (finding 403) or with a two-turn layer (finding 404); the swap touches only the
practice words, so I expect no interaction, and expect is all it is.

**Owner, 2026-12-14: adopted.** ("Adopt it"). The standard 1M deck is `partsevreadshiftspaceeng_p25` (draw B
`partsevreadshiftbspaceeng_p25`; docs/COMMANDS.md), and eng/1-4 is the control for the next arm on the standard
deck. Arms already registered against other controls (M3B on the who / what decks) keep theirs.

Registered: ENGCHUNK_DOC in `scripts/probe_wordfirst_copy.py` (e98e7ed3). Layer: `scripts/wfgen/engchunk.py`; decks
`data/wordfirst/partsevreadshiftspaceeng_p25` (19,237 words swapped), `partsevreadshiftbspaceeng_p25` (19,231). Runs:
eng/1-4 = nano1m_wordfirst_eng_8x128, _seed2, nano1m_wordfirst_engb_8x128_seed3, _seed4. Scores:
`evals/results/engchunk__score.txt`, `engchunk__score_probe.txt`, `engchunk__classes.txt`,
`wordfirst_shifts__t_score_eng.txt`, `__tk_score_eng.txt`, `__lost_eng.txt`, `__held_score_eng.txt`. Decodes:
`evals/results/copy2__decode_nano1m_wordfirst_eng*`, `wordfirst_parts__replies_nano1m_wordfirst_eng*`.

**Cost:** 2026-12-13 18:40 to 2026-12-14 09:35 with a night's pause, about 2 h of work and 3,434 s of card: the layer, its verify and the registration by one agent plus my map-back check; the probe pair and its decodes 277 s; four runs and their decodes 3,157 s (slowed by agents sharing the processor); scoring, the hand read and this finding 20 min. Estimate given: 65-70 min of card.
