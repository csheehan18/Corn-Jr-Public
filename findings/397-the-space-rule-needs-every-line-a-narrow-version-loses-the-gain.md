# The space rule needs every line; a narrow version loses the gain

**Full result:** Finding 396's space rule changed the first word of 94.9% of the deck's user lines. Its per-line flips
against what/1-3 (two or more of three seeds changing between right and wrong) were 31 gained and 22 lost. Shuffling
which runs belong to which arm gives about 18 each way (95%: 24), so the gains beat chance and the losses do not. The
losses leaned toward lines opening on a closed-class word ("My", "The", "So": 5 gained, 12 lost). So this run kept the
rule only for lines opening on a real word and left the rest as typed (`wordfirst_typed.space_start_content`,
`SPACE_SKIP`). That moves 12.6% of the deck's lines, and whole first words on strangers stay at 89.4%, the same as the
full rule. Three seeds of 44,815 iterations on the who/what deck, against space/1-3 and what/1-3, scored on finding
394's stranger labels. **Every model row fails.** The narrow rule keeps less than half the full rule's gain on
real-word openings, does not recover the closed-class lines, and reads mood worse than either.

| row | bar | as typed (what) | full rule (space) | narrow (spacec) | holds? |
|---|---|---|---|---|---|
| C1 lines opening on a closed-class word (189) | 49+ | 49.4 | 47.3 | 48.5 | no |
| C2 lines opening on a real word (190) | 46+ | 37.7 | 47.9 | 43.0 | no |
| C3 all 379 lines | 48.5+ | 43.5 | 47.6 | 45.7 (47.2 / 48.3 / 41.7) | no |
| C4 read mood | within 2 of 61.3 | 61.3 | 60.5 | **57.6** (56.7 / 58.1 / 58.1) | **no** |
| C4 after-a-determiner lines | within 3 of 53.6 | 53.6 | 55.1 | 54.1 | yes |
| C4 who | within 3 of 84.1 | 84.1 | 84.8 | 83.5 | yes |
| C4 the held events' what | within 2 of 91.0 | 91.0 | 93.4 | 92.8 | yes |
| C4 first word written as the thing where it is not | under 3 | 0.1 | 0.7 | 0.3 | yes |

Reported beside the bars:
- lines opening on their thing: 29.0 / 44.8 / 38.7;
- **picks recited from the deck: 59.5 / 49.5 / 58.7**;
- replies reusing a content word of the line: 28.3 / 35.4 / 28.5;
- giving up: 1.6 / 1.5 / 3.1.

Per-line flips against the full rule: 12 gained, 19 lost, both inside chance (17 each way, 95%: 23). On real-word
openings the narrow rule's net is 23 seed-reads down.

**Recitation.** The full rule's fall in recitation (59.5 -> 49.5) does not come with the narrow rule (58.7), though
both fix the same first words on strangers. So it came from rewriting the first word of nearly every training line.
That shows up in his output as less verbatim reuse of deck replies, not as reading the first word better. It is a lead
for the recitation work, untested on its own.

**By hand** (all three seeds, the lines from finding 396's flip list):
- The headline gains survive the narrow rule. "Fridge is empty...", "Package says delivered...", "Boiler packed
  in...", "Grumpy and I do not even know why", "Cough's finally gone" and the lake-house line read their thing on
  every seed.
- The full rule's losses read just as badly here, with those lines left as typed. "So I twisted my ankle..." reads
  'cursted' / 'dollarded'. "Jess cancelled our movie night..." reads 'thirdled'. "The electric bill..." reads
  'bill' but good. So those losses were not the full rule's doing. They were hard lines and seed noise, as the shuffle
  said.

**Call.** C2 fails: by the registration, "the narrow rule loses the gain". The full rule (finding 396) stands as the
candidate. Its losses on closed-class openings are within chance, and narrowing it costs real-word lines, mood and the
fall in recitation. Adoption of the full rule stays the owner's call. Nothing is adopted.

Registered before any run trained: SPACEC_DOC in `scripts/probe_wordfirst_voice.py`, commit 252332e2. Deck:
`scripts/wfgen/space.py build --content` from partsevwhat_p25. Runs: configs/nano1m_wordfirst_evspacec_8x128*.py.
Score: `evals/results/dose_gpu/wordfirst_spacec__score.txt` (`what-score --space --spacec`).

**Instrument correction (2026-12-13, C0).** Under finding 394's corrected `what-score` every arm rises two to three points and the order of the arms is the same on every row: closed-class openings what 51.7, narrow 51.1, full 50.1; real-word openings full 51.3, narrow 46.6, what 39.9; all lines full 50.7, narrow 48.9, what 45.8; mood unchanged (57.6). The narrow rule's figures now sit over C2's and C3's bars, which were set from the old instrument's baselines; against the rescored full rule it still keeps under half the gain on real-word openings, and C4's mood row still fails. The call stands. `evals/results/c0/wordfirst_spacec__score_c0ac.txt`.

**Cost:** 2026-12-13, flip read about 11:00-11:20, registered 11:45 (252332e2), deck built in 12 s and tokenized in
18 s, 1,886 s of card for training and decoding three seeds, the finding written by 12:35 -- about 1 h 35 min
(estimate given: about 45 min of mine plus 25 min of card).
