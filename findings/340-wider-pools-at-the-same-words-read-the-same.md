# Wider pools at the same words read the same

**Full result:** The first read that holds the words still and moves only how things are said (owner 2026-12-03, asked whether to run the comparison now: "Yes"; his question that morning: "Should we add more in general like not even more words but more ways to say things?"). Two builds of the same 226 counted words, the same fifty a word and the same ring: A is the generator at bdeed44, B at 4eefa6c, three rounds later -- 8-10 more reply lines in each of the 26 thinnest rows, more user shapes in the ten describing-word rows, and two rounds that made scenes true. Trained at 4 x 128, two seeds each, 100 passes. **Blind hand read of 50 shared lines, 25 from each build's held-back lines, all four runs on one sheet: A 33 and 32 clean, B 34 and 32.** Unblinded, that sheet barely reached what changed (43 of its 50 lines sit in rows no round widened), so a second sheet was drawn from the changed rows alone before it was read: **on 30 lines of the widened rows A 21 and 18 clean, B 20 and 19; on 20 lines of the describing-word rows A 6 and 12, B 11 and 10.** Pooled, A 122 clean of 200 replies, B 126. The mechanical counts agree where they can: thing swaps level (49 and 33 against 33 and 37 of 1,181 thing lines), the ring's copy level, own-trained loss level. Two counts moved and the read did not follow them: B says fewer sentences by heart (45% against 48%) and fits unseen replies better (held-back loss 1.15 against 1.24) -- all of it on its own build's lines. Pre-registered call: ***flat***, on the build and on the rows themselves.
**The runs** (`configs/nano1m_wordfirst_wide226_p100.py` holds the pre-registration and the second sheet's odds). A `data/wordfirst/go226/` (default build at bdeed44, rebuilt in a worktree and byte-identical to that round's verified build; 12,850 trained, 1,217 held back; 404,989 tokens a pass; tokenizer `wordfirst_go226`, 1,824 ids). B `data/wordfirst/wide226/` (default build at 4eefa6c; 12,856 trained, 1,253 held back; 406,425 tokens; `wordfirst_wide226`, 1,884 ids). 4 x 128, seeds 1337 and 2, 100 passes (9,887 and 9,922 iters), lr 3e-3, block 128, batch 32, compile on. 322 s on the 3080 for four (13:49:48-13:55:13).

**What the variable is, and how small.** The pools as a whole, wider and truer -- one generator change, two kinds, not separable. Counted on the two builds before any run: reply ideas 6,548 -> 6,818 (+4%), reply sentences as written 16,649 -> 16,741, rows of 40+ where three ideas fill 40% of what he says 26 -> 7, the user's side with the thing masked 6,890 -> 6,818. The build is not much wider; what moved is where the width sits and how true the scenes are. Finding 338's deck nearly doubled its sentences (7,789 -> 13,953) and that paid; this one adds 4% in ideas and 0.6% in sentences.

## The counts (`scripts/probe_wordfirst_ring.py decode --arms wide`)

Shared lines: 1,913 held-back lines of either build that neither trained on and both tokenizers encode (942 from A's build, 971 from B's), 1,181 of them thing lines. All four runs at 0.7, seed 5101. Reply loss in nats a reply token on the 1,892 whose reply both tokenizers encode. Thing swaps are finding 339's `thing_swap`, same_kind + near.

| run | own trained | shared held back | on A's lines | on B's lines | thing lines kept (1,181) | thing swaps |
|---|---|---|---|---|---|---|
| A go226, 1337 | 0.098 | 1.254 | 1.140 | 1.366 | 826 | 49 |
| A go226, 2 | 0.114 | 1.226 | 1.129 | 1.322 | 816 | 33 |
| B wide226, 1337 | 0.107 | 1.173 | 1.176 | **1.170** | 823 | 33 |
| B wide226, 2 | 0.103 | 1.135 | 1.124 | **1.145** | 828 | 37 |

**Home ground, one way in the loss.** On the lines B's build held back B is 0.19 ahead (1.16 against 1.34): those lines carry B's new user shapes and their gold replies carry B's new lines, which A never saw. On A's lines the arms are level (1.150 against 1.135, the seeds overlapping). So B's whole lead on unseen replies is its own wording, and loss, which scores the gold reply's exact words, is the count that sees it.

**Said by heart** (replies to lines a run never saw that are, word for word, in its own training text):

| run | whole replies (1,913) | sentences | widened rows (221 lines) | describing rows (180) | every other row (1,512) |
|---|---|---|---|---|---|
| A, 1337 | 510 | 1,490 of 3,098, 48% | 47% | 35% | 50% |
| A, 2 | 511 | 1,466 of 3,039, 48% | 53% | 31% | 49% |
| B, 1337 | 504 | 1,374 of 3,059, 45% | 42% | 37% | 46% |
| B, 2 | 469 | 1,385 of 3,073, 45% | 45% | 34% | 46% |

B recites three points less, on the widened rows and on the rows no round widened alike (the split by row is a scratch read, probe only -- not on disk). The pools did what they were built to do to the text he writes; it does not make the text read better.

**The ring's copy** (each build drew its own held-back ring lines; right of all): tier A 56 and 62 of 70 for A, 45 and 44 of 57 for B (84% against 78%; A's own seeds are 9 points apart); tier B 34 and 41 of 47, 44 and 51 of 59 (80% against 81%); tier C 21 and 20 of 28, 20 and 21 of 30; carry 14 and 22 of 34, 18 and 18 of 35; never-seen 0 of 29 in every run.

## Read by hand

**The first sheet** (`evals/results/wordfirst_wide226__blind.txt`: 50 clean shared lines, 25 from each build, four replies an item -- both seeds of both arms -- shuffled, labelled with no run beside them, joined only by `tally --arms wide`):

| run | clean | awkward | wrong | on A's lines (25) | on B's lines (25) |
|---|---|---|---|---|---|
| A, 1337 | 33 | 5 | 12 | 17 / 2 / 6 | 16 / 3 / 6 |
| A, 2 | 32 | 9 | 9 | 16 / 4 / 5 | 16 / 5 / 4 |
| B, 1337 | 34 | 6 | 10 | 20 / 3 / 2 | 14 / 3 / 8 |
| B, 2 | 32 | 8 | 10 | 14 / 6 / 5 | 18 / 2 / 5 |

**The no-effect spread is on the same sheet.** Two seeds of one arm land 1 and 2 lines apart in the total and disagree, clean against not, on 19 (A) and 24 (B) of the 50 lines; two runs of different arms disagree on 19 to 26. Which lines a run gets right is mostly the seed. Nine lines are clean in all four runs and two in none: "I came in so wet." and "At school, I finally bought a charm." ("Buying a mug sounds lovely.", "Buying a balm sounds great.").

**Why a second sheet.** Unblinded, 4 of the 50 lines are in the 26 widened rows and 3 in the describing-word rows -- a uniform draw, since those rows hold 221 and 180 of the 1,913 shared lines. The first sheet answers "is the whole model better" and hardly asks "does a widened row read better". `focus --arms wide` draws from the replies already decoded: 30 clean lines of the widened rows and 20 of the describing-word rows, half from each build, the first sheet's lines left out. Its odds were written into the config before it was drawn (both B seeds above both A seeds: 40% on the widened rows, 35% on the describing rows). It is post-hoc, and I had seen the by-heart split above.

**The second sheet** (`evals/results/wordfirst_wide226__blind2.txt`, `tally --arms wide --sheet2`):

| run | clean | awkward | wrong | widened rows (30) | describing rows (20) | on A's lines (25) | on B's lines (25) |
|---|---|---|---|---|---|---|---|
| A, 1337 | 27 | 9 | 14 | 21 / 5 / 4 | 6 / 4 / 10 | 13 / 4 / 8 | 14 / 5 / 6 |
| A, 2 | 30 | 4 | 16 | 18 / 3 / 9 | 12 / 1 / 7 | 17 / 1 / 7 | 13 / 3 / 9 |
| B, 1337 | 31 | 9 | 10 | 20 / 6 / 4 | 11 / 3 / 6 | 13 / 4 / 8 | 18 / 5 / 2 |
| B, 2 | 29 | 5 | 16 | 19 / 3 / 8 | 10 / 2 / 8 | 11 / 3 / 11 | 18 / 2 / 5 |

Flat on the widened rows (21, 18 against 20, 19). On the describing rows A's own seeds are six lines apart of 20, so that column carries no gap. **Home ground shows in the read here, both ways:** on B's lines B reads 18 and 18 against 14 and 13; on A's lines A reads 13 and 17 against 13 and 11. Where the two builds word things differently each model is better on its own build's lines, and the two cancel. A comparison of two builds drawn from one build's held-back lines would have read as a win for that build.

**What he gets wrong is not what the rounds fixed.** Every reply marked wrong on the two sheets, sorted by hand (`evals/results/wordfirst_wide226__wrong_kinds.txt`), 97 of 400:

| kind | A (two runs) | B (two runs) | |
|---|---|---|---|
| a garbled run | 28 | 28 | "Could you dry your dog with a bit wet?" |
| another thing than the user's | 10 | 10 | "This restaurant is very cheap." / "Ah, that book is very cheap, nice." |
| a wrong fact said back (time, verb, state) | 8 | 4 | "The picnic is next weekend." / "Okay, the picnic is this weekend." |
| advice that does not fit | 5 | 4 | "I forgot my winter coat again." / "How about you keep the receipt for the winter coat just in case?" |

The fix rounds removed false scenes from the data -- a machine line on a paper, a loved-one line on a dentist. **Those fixes arrive in the model:** on the 44 shared lines about a boss, a coach, a dentist, a doctor, a nurse or a teacher, "must have been so happy to see you" is said 5 and 4 times by A's runs and 1 and 0 by B's (a scratch count, probe only -- not on disk). He stops saying what the data stopped saying. But such a line is a few in a hundred and reads as awkward, not wrong; the wrongs are garbled runs and another thing, and more ways to say a thing changed neither count by one.

**The describing-word rows read worst of anything here:** 39 clean of 80 replies and 31 wrong, against 78 of 120 and 25 on the widened rows and 131 of 200 and 41 on the first sheet. It is where "another thing" lives: "The dumbbell is cheap." / "The cheap necklace, nice."; "This restaurant is very cheap." got another thing from three runs of four. A describing word is said of every noun in the book, so each noun meets it a handful of times.

## Predictions, by row

Written in `configs/nano1m_wordfirst_wide226_p100.py` before any run; the last two before the second sheet was drawn.

| row | predicted | got | |
|---|---|---|---|
| blind clean: both B runs above both A (odds 50%) | above | 34, 32 against 33, 32 | missed; the arms overlap |
| the arms' means 3 or more apart, B above (odds 45%) | +3 | +0.5 | missed |
| on A's own lines B within 1 of A or above (odds 65%) | no worse | 17.0 against 16.5 (B's seeds 20 and 14) | as predicted |
| said by heart, whole replies: lower in B at both seeds (odds 50%) | lower | 504, 469 against 510, 511; sentences 45% against 48% | as predicted, by a little |
| own-trained loss: B above A at both seeds (odds 40%) | above | 0.107, 0.103 against 0.098, 0.114 | missed; level |
| held-back loss, home ground both ways (odds 70%) | both | B ahead by 0.19 on its lines; level on A's | half |
| held-back loss on all shared lines within 0.05 (odds 55%) | within | 1.154 against 1.240 | missed; B lower by 0.09 |
| thing swaps level, ranges overlapping (odds 70%) | level | 33, 37 against 49, 33 | as predicted |
| ring tier A within 6 of 100 (odds 75%) | within | 78% against 84% | missed by a hair; A's seeds are 9 apart |
| second sheet, widened rows: both B above both A (odds 40%) | above | 20, 19 against 21, 18 | missed |
| second sheet, describing rows: both B above both A (odds 35%) | above | 11, 10 against 6, 12 | missed |
| call | | ***flat***, on the build and on the rows | |

The outcome that could not be read -- the two seeds of an arm 8 or more apart of 50 -- did not happen: 1 and 2 on the first sheet, 3 and 2 on the second.

**What it says.** At this size and these words, giving the thin rows more lines and making the scenes true leaves him reading the same on messages he never saw. The data itself got better -- its own strict hand read rose from 83% to 87% clean across these rounds (PLAN-WORD-FIRST 3.8) -- and he repeats a little less of it by heart, and he drops the false lines the data dropped. None of that reaches the two things he gets wrong, a run that falls apart and a thing that is not the user's. Those are not wording problems, so wording does not move them.

**What it does not say.** That variety does not matter: finding 338's deck was twice as wide and paid; this one is 4% wider in ideas. That truer scenes are wasted: a person reading the data sees them, a larger model may, and he does stop saying them. A bound, not a zero: 200 replies an arm, read by one hand that knows both builds' lines -- a gap of about ten points either way would not show. Two seeds; one draw a build; the describing-row column is 20 lines; the second sheet is post-hoc; each sheet's "A's lines" include scenes B's build removed on purpose ("This evening, I am going to drink my tea."), which B is then tested on.

**Next, as decided before the runs.** *Flat*: no more widening rounds at this size; the effort goes to words or to the second turn (PLAN-WORD-FIRST-CHAT). What this read adds to that choice: the describing-word rows are where he reads worst and where the thing is swapped, and that is the copy question of findings 333-339, which wants practice per thing and not more ways to say it.

## Reproduce

- `python scripts/gen_wordfirst.py build --out data/wordfirst/go226` at bdeed44 and `--out data/wordfirst/wide226` at 4eefa6c; `vocab --out data/wordfirst/<name> --tok wordfirst_<name>`; `python scripts/prepare_mix.py --mix configs/mix_wordfirst_<name>.py --tokenizer wordfirst_<name>`.
- `python scripts/gpu.py run --name wordfirst_wide226 python -u data/run_wordfirst_wide226.py` (the four configs in turn).
- `python scripts/probe_wordfirst_ring.py decode --arms wide --per-line` (13 min 43 s; the flag is this finding's own sample -- the batched default, 67 s, draws another: losses identical, sentences by heart 47% and 47% against 44% and 44%, thing swaps 52 and 37 against 47 and 38 -- `evals/results/wordfirst_wide226__decode_batched.txt`); fill `evals/results/wordfirst_wide226__blind_labels.txt` blind; `tally --arms wide`. Then `focus --arms wide`, fill `..__blind2_labels.txt`, `tally --arms wide --sheet2`.

**Cost:** 2026-12-03, 13:44 to 14:29 by the shell clock (~45 min, estimate ~40): two builds staged, tokenizers, mixes, configs and pre-registration ~5 min; four runs 322 s on the 3080; decode 13 min 43 s CPU (11 min 13 s to generate and score four runs one line at a time, 2 min 30 s for the clean-line filter -- estimate 8 min, and the owner's question while it ran was why it was not batched: it was not); two blind reads of 200 replies each, the second sheet's subcommand, the sort of the wrongs and the write-up ~15 min; the fast guard sweep 386 s.
