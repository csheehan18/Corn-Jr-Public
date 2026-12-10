# Taking the likeliest word fixes a fifth of his wrong replies

**Full result:** Is a garbled reply the model's, or the dice's (owner 2026-12-03, asked whether to run the greedy re-read now: "Yes")? Finding 340 sorted its wrong replies and more than half were garbled runs -- a sentence that falls apart -- and every read in this line since finding 333 drew each word at temperature 0.7 from the top 50. Here finding 340's four checkpoints answer its 100 read lines twice: once taking the likeliest word every time (greedy), once with a fresh draw at 0.7. Nothing is trained. Each line shows every distinct reply once, greedy and sampled shuffled together, so I marked 633 replies not knowing which was which. **Greedy: 268 clean, 56 awkward, 76 wrong of 400. Sampled: 246, 57, 97.** Greedy is cleaner on 31 lines and worse on 16; resampling lines, the gap of 22 runs from 5 to 40. **Garbled runs: 36 greedy against 47 sampled** -- not halved, which is what I gave 65% odds. Of the 47 sampled garbles 21 are garbled greedy as well, and greedy brings 15 of its own where the draw came out clean. So about a fifth of what he gets wrong is the dice and four fifths is what he would say first; garbling belongs to the line he is on, not to how the word is picked. The other kinds barely move: another thing than the user's 16 against 19, a wrong fact said back 13 against 18, advice that does not fit 11 against 13. Greedy costs him three points more recited (sentences said by heart 50% against 47% on all 1,913 shared lines).
**The question, and its one variable** (the pre-registration is the `sampler` section of `scripts/probe_wordfirst_ring.py`'s docstring, written before anything was decoded). How the next word is picked: `top_k` 1 against a draw at 0.7 from the top 50. Same runs (`nano1m_wordfirst_go226_p100`, `nano1m_wordfirst_wide226_p100`, each at seeds 1337 and 2 -- finding 340's arms A and B), same 100 lines (340's two sheets: 50 from the whole build, 30 from the widened rows, 20 from the describing-word rows). The sampled replies are a new draw (the batched path, seed 5104), not the ones 340 marked.

## The read (`sampler --arms wide`, then `tally --arms wide --sheet3`)

`evals/results/wordfirst_wide226__blind3.txt`: 800 replies, 633 distinct within their line. One mark a distinct reply -- clean, awkward, or a wrong reply by its kind, as 340 sorted them after the fact.

| | clean | awkward | wrong | a garbled run | another thing | a wrong fact said back | advice that does not fit |
|---|---|---|---|---|---|---|---|
| greedy (400) | **268** | 56 | 76 | 36 | 16 | 13 | 11 |
| sampled at 0.7 (400) | 246 | 57 | 97 | 47 | 19 | 18 | 13 |

| run | clean, greedy / sampled (of 100) | garbled, greedy / sampled |
|---|---|---|
| A go226, 1337 | 65 / 59 | 10 / 10 |
| A go226, 2 | 66 / 55 | 7 / 12 |
| B wide226, 1337 | 69 / 65 | 9 / 16 |
| B wide226, 2 | 68 / 67 | 10 / 9 |

| lines | clean, greedy / sampled | garbled, greedy / sampled |
|---|---|---|
| the whole build (50 lines, 200 replies) | 142 / 129 | 11 / 18 |
| the widened rows (30, 120) | 79 / 74 | 11 / 13 |
| the describing-word rows (20, 80) | 47 / 43 | 14 / 16 |

**The same line and run, two ways** (400 pairs): the reply is word for word the same in 148. Clean both ways 218, greedy only 50, sampled only 28, neither 104. Garbled both ways 21, sampled only 26, greedy only 15.

What each way does, on one line:

- *The draw breaks a reply greedy gets right.* "Can you fix my tv?" -- greedy: "I would love to help with fixing your tv. For the tv, let us start with what is not working." Sampled: "I would love to help with fixing your tv. bags the tvBefore the shop where you got it is so new."
- *Greedy walks into a garble the draw steps around.* "Look at my new truck." -- greedy: "Yay, take some time to pick a good spot to keep the bag the bag the night before." Sampled: "Yay, look at your new truck. Enjoy the truck!"
- *Neither helps.* "I lost the final round." -- "Losing the final round the final round the final round?" and "Losing the final round the final round?". "We got new books." -- "Nice, you are so glad you are so happy. around that must be so nice to see you." and "Nice, you are so glad the belt again."

Greedy garbles on 25 of the 100 lines, and on 7 of them in two runs or more. A garble marks a line the model has no reply for; picking the likeliest word does not give it one.

**The describing-word rows stay worst either way** -- 47 clean of 80 greedy, 43 sampled, and 14 and 16 garbled, a third of all garbling on a fifth of the lines. "This restaurant is very cheap." is answered with a book, a drink or "that qualifier one" in four of its eight replies and called expensive in a fifth.

**All 1,913 shared lines, greedy** (`decode --arms wide --greedy --no-write`, `evals/results/wordfirst_wide226__decode_greedy.txt`; beside finding 340's sampled draw):

| run | sentences said by heart, greedy / sampled | thing lines kept (1,181) | thing swaps (same_kind + near) |
|---|---|---|---|
| A, 1337 | 50.5% / 48.1% | 847 / 826 | 47 / 49 |
| A, 2 | 51.4% / 48.2% | 819 / 816 | 24 / 33 |
| B, 1337 | 48.4% / 44.9% | 840 / 823 | 27 / 33 |
| B, 2 | 47.7% / 45.1% | 849 / 828 | 28 / 37 |

He recites more greedy in every run, keeps the user's thing a little more often, and swaps it about as often. B still recites three points less than A, greedy as sampled.

## Two things the read turned up

**The two builds, read a third and a fourth time.** These are finding 340's arms, so each sheet is another read of them: sampled A 114 clean of 200, B 132; greedy A 131, B 137; finding 340's own draw was 122 and 126. B is ahead every time, by 2, 9 and 3 points. Pooled, 367 against 395 of 600, a gap of 28 that resampling lines puts between -14 and +69. So 340's call stands -- *flat* by the rule written before its runs, the arms' seeds overlapping -- and its bound is tighter than it said: somewhere between a loss of two points and a gain of eleven. It is a post-hoc pool over reads that share their lines and runs, and it changes nothing 340 decided.

**A line the data teaches wrongly.** "This car is very old." got "back up anything important" in 6 of its 8 replies, greedy and sampled alike, and I marked each as advice that does not fit. It is not the model's slip: `old_device` holds cars, and the training text says it of an old car in 2 of 5 exchanges in A's build and 3 of 5 in B's (a scratch count, probe only -- not on disk). The fix rounds of PLAN-WORD-FIRST 3.8 did not reach it. He learns what the data says, false lines included -- the same thing finding 340 saw from the other side.

## Predictions, by row

| row | predicted | got | |
|---|---|---|---|
| garbled, greedy at most half of sampled (odds 65%) | 23 or fewer | 36 against 47 | missed |
| clean, greedy 20 or more of 400 above sampled (odds 60%) | +20 | +22 (268 against 246), 5 to 40 by line | as predicted, barely |
| greedy at or above sampled in each of the four runs (odds 50%) | all four | 65/59, 66/55, 69/65, 68/67 | as predicted |
| another thing level, within 5 of 400 (odds 60%) | level | 16 against 19 | as predicted |
| sentences by heart higher greedy in every run (odds 85%) | higher | +2.4, +3.1, +3.5, +2.6 points | as predicted |
| the arms level greedy, pooled clean within 8 of 200 (odds 80%) | within 8 | 131 against 137 | as predicted |

**Could it be read.** The condition was this sheet's sampled replies landing within 32 of finding 340's 248 clean on the same lines and runs: 246. And 166 replies on this sheet are word for word ones I had marked on 340's sheets; all 166 got the same mark again. That second number is consistency and also memory -- I recognised many of them -- so it bounds how much my marks drift, not how right they are.

**What it says.** Most of his garbling is his own. On a message worded in a way he has no reply for, the likeliest word and a drawn word both lead somewhere broken, often the same place. The dice add to it: taking the likeliest word turns about one wrong reply in five into a usable one and is never worse in a run. So the wrong counts of findings 333 to 340 overstate what he does not know by about a fifth, and by the same fifth in every arm -- no comparison in them changes.

**What it does not say.** Which temperature between the two is best: only the two ends were read. That greedy is how he should be served: every repeat of a message would get the same reply, he recites more, and varied speech is a goal of its own. Whether a larger model garbles less (338 says a wider deck does). One hand, which knew the hypothesis; the pairing and the shuffle are the defence, and a greedy reply can still read as "the usual one". 100 lines, 60 of them cut toward rows that read worse than the build.

**Next, as decided before the decode.** Greedy did not halve the garbling, so the garbling is the model's and goes back to the deck's size and the model's (338), not to a decode setting. Two things follow from what it did do. Later reads in this line report greedy beside 0.7 -- it costs a minute now, and it separates what he does not know from what the draw broke. And the old-car line is a generator fix of its own: `old_device`'s back-up advice kept to things that hold data.

## Reproduce

- Finding 340's four runs and its two sheets on disk.
- `python scripts/probe_wordfirst_ring.py sampler --arms wide` (10 s on the CPU); fill `evals/results/wordfirst_wide226__blind3_labels.txt` not knowing which reply is which; `tally --arms wide --sheet3`.
- `python scripts/probe_wordfirst_ring.py decode --arms wide --greedy --no-write` (64 s).

**Cost:** 2026-12-03, 14:46 to 14:56 by the shell clock (~10 min, estimate ~25): the pre-registration and the `sampler` subcommand written by 14:47, decode 10 s for the sheet and 64 s for the greedy pass over all lines, both on the CPU with no card; 633 replies read and marked by 14:51; the tally, the pairing, the by-line resampling and the write-up after.
