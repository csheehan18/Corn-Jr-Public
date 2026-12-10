# He copies the word better as his held-out loss gets worse

**Full result:** Word-first stage 2, the pilot (PLAN-WORD-FIRST section 8; owner 2026-12-02: "Yes" to "Should I set up and run the stage-2 pilot?"). A ~274k model (4 layers x 64, 1,203 word ids) on the three-layer generator's pilot build (102 words, 5,100 trained exchanges, 508 held back), one seed, at 10, 30 and 100 passes. The seen-against-unseen loss gap, the pre-registered memorise meter, opened as predicted (+0.10, +0.22, +0.58 nats a reply token) and held-back reply loss was lowest at 30 passes -- by that meter 100 passes memorises. By hand the 100-pass model is far better: 28 clean, 8 awkward, 14 wrong of 50 held-back replies against 13/15/22 at 30 passes, and it says the user's word back on 90% of held-back lines against 73%. Split the reply's loss in two and the conflict goes: on held-back lines the word he says back got easier (0.93 -> 0.68) while the rest of the wording got harder (0.69 -> 0.75). The one-number gap mixes understanding (which word) with recall (which of the stock phrasings this line was given), and read alone it would have sized stage 3 wrong.
**The question.** The word-first plan (section 5) sizes its models by one meter: if his loss on exchanges he trained on is no better than on exchanges held back, he is not memorising. The pilot is the first run on the generator's data, and its job is to see whether that meter and the plan's other reads behave before the 16-run grid leans on them.

**The runs** (`configs/nano250k_wordfirst_pilot_p10.py` holds the pre-registration; `_p30`, `_p100` differ only in `max_iters`). Data `configs/mix_wordfirst_pilot.py`: the 190,461-token training file read twice so the val tail comes off the second copy and every trained exchange is in the stream whole; the held-back file never enters it. Tokenizer `tokenizers/wordfirst_pilot.json` (`gen_wordfirst.py vocab`), built from both files; 5 pieces occur only in held-back text (" breaths", " golf", " grades", " soft", "Pizza"). Run times 40, 19 and 40 s on the 3080.

## The gap, three ways (`scripts/probe_wordfirst_pilot.py gap`)

Mean loss a token, nats. "Clean" = held-back exchanges whose user line shares under 80% of its words with every trained line (342 of 508); "near" = the other 166, scored apart. (The meter's own near-copy count on the card was 26 -- a stricter test; the 0.8 word-overlap line here is looser and catches the same scene with one word changed.)

| passes | reply: trained | near | clean | gap | user line: trained | clean | gap |
|---|---|---|---|---|---|---|---|
| 10 | 1.975 | 1.937 | 2.074 | +0.099 | 2.154 | 2.276 | +0.122 |
| 30 | 0.472 | 0.545 | 0.696 | +0.224 | 1.446 | 1.737 | +0.291 |
| 100 | 0.170 | 0.582 | 0.751 | +0.582 | 1.304 | 1.966 | +0.661 |

The reply split (added after the hand read contradicted the row above; written into the probe's header): the reply tokens that are the counted word, and every other reply token.

| passes | the word: trained | clean | the rest: trained | clean |
|---|---|---|---|---|
| 10 | 3.790 | 4.111 | 1.896 | 1.986 |
| 30 | 0.573 | 0.931 | 0.467 | 0.686 |
| 100 | 0.101 | 0.681 | 0.173 | 0.754 |

## Saying the word back (decoded, 1 sample at 0.7, `decode`)

Every gold reply carries the user's word (508 of 508). Share of his held-back replies that do, and how many put a different book word the user never said in its place:

| passes | word kept | another word put in | physical offers | identical to gold |
|---|---|---|---|---|
| 10 | 15 (3%) | 472 | 2 | 0 |
| 30 | 372 (73%) | 125 | 0 | 2 |
| 100 | 459 (90%) | 42 | 0 | 8 |

## The hand read (50 clean held-back lines, the same 50 at both lengths)

Labelled by me with the run known -- **not blind across runs**, so the difference is a bound on the order of the two, not an exact size. Clean = right word, right kind of reply, advice that fits; awkward = right sense with a slip or an invented detail; wrong = wrong thing, wrong tone, or nonsense.

| passes | clean | awkward | wrong |
|---|---|---|---|
| 30 | 13 | 15 | 22 |
| 100 | 28 | 8 | 14 |

At 30 passes the wrong ones are mostly a swapped thing in his echo, the same kind as the user's: phone -> computer, tired -> nervous, mom -> rabbit, coffee on a book -> juice on a phone, a medal -> a free meal. At 100 passes those mostly go (16 of the 22 wrong ones at 30 are clean or awkward at 100); what is left is the same swap more rarely (burger -> pizza, boss -> teacher, train -> night bus, books -> umbrella), garbled advice ("what sure they have so your steps falls be next week"), and one reply running on into a second `<|say|>`. One tone slip survives at both lengths: "I am so happy your rabbit is very nervous." The gold replies for the 50 are clean; one held-back user line is the generator's slip ("We worry about my grades.").

## Fill the blank (`blank`)

In each user line the counted word is swapped for every other book word of its part of speech in the same form, and the whole line scored; 154 lines skipped (139 whose base form is two parts of speech, 15 plurals). Top-1 = the true word scores best.

| passes | held back: noun | adj | verb | trained: noun | adj | verb |
|---|---|---|---|---|---|---|
| chance | 2% | 6% | 3% | 2% | 6% | 3% |
| 10 | 29% | 18% | 33% | 31% | 18% | 36% |
| 30 | 36% | 26% | 69% | 49% | 48% | 75% |
| 100 | 39% | 30% | 70% | 64% | 52% | 87% |

Top-1 is a strict bound: by hand, 19 of 22 sampled misses at 30 passes put a sensible word first ("I have to plan the [party]", "My [cat] is new", "This [umbrella] is cheap"); the three that did not ignored a cue word ("Yay, I lost my new cat"; "Tonight, rain is really busy"). The "weakest words" list (bike, cat, dog, computer: 0 of 5) is where many rivals fit the slot, not where he knows the word least.

## Predictions, by row

Written in `configs/nano250k_wordfirst_pilot_p10.py` before any run.

| row | predicted | got | |
|---|---|---|---|
| unreadable unless trained reply loss at 100 is below 10's | below | 0.170 against 1.975 | readable |
| clean reply gap at 10 passes | under 0.1 | +0.099 | held, but 10 passes barely trained (word kept 3%) |
| clean reply gap at 100 passes | over 0.1 | +0.582 | held -- and misleading (below) |
| near copies between trained and clean | every length | 30 and 100 yes; 10 no (1.937, below trained) | partly |
| blank, nouns and adjectives at 30 | 2x chance or more | 18x, 4x | held |
| blank, verbs weakest | weakest | strongest (69%) | missed: the tense form and the object narrow a verb's slot more than a noun's |
| blank, few-use words worst | headache, weather worst | not so: the worst are words with many fitting rivals | missed (instrument) |
| hand read at 30 | 35+ of 50 sensible, 0 physical | 28 sensible (13 + 15), 0 physical | missed; 0 physical held |
| call | -- | none of the three as written | see below |

**The call.** None of the three as written: the gap behaved as registered but the hand read missed at 30 passes, nothing memorised early by the gap's own line, and the data was not the cause (the golds read clean). The registered meter is the thing that failed: it ranks 30 passes above 100 and the replies say the opposite. Before stage 3 sizes anything by it, **the gap is read in two columns -- the word he says back, and the rest -- and only the first decides the size.** The "rest" column rising is expected on a generator whose openings, advice and questions are drawn from stock lists: once he has seen a line often he learns which list entry it was given, and that is the recall a held-back line cannot reward. The pilot's own evidence that this recall is harmless is the hand read; whether it costs anything on stranger messages is for the stranger set.

**Where this sits.** Finding 330's copying result at 1M (copying holds when the world widens) on a different generator: here copying is what more passes buy, and the loss row hid it. The rule in CLAUDE.md -- score structure and vocabulary in separate columns -- applied to a loss rather than a label.

**What it does not say.** One seed, one size; the hand read is mine and not blind across the two lengths; nothing here is a stranger set, so every row is in-generator. Whether 100 passes is the best length is open (no 200- or 300-pass run); whether the 5,000-word grid shows the same split is stage 3's.

## Reproduce

- `python scripts/gen_wordfirst.py build`, then `vocab`; `python scripts/prepare_mix.py --mix configs/mix_wordfirst_pilot.py --tokenizer wordfirst_pilot`.
- `python scripts/gpu.py run --name wordfirst_pilot --detach python -u data/run_wordfirst_pilot.py` (the three configs one after another).
- `python scripts/probe_wordfirst_pilot.py gap`, `blank`, `decode` (`evals/results/wordfirst_pilot__*`; the hand-read sheet is `wordfirst_pilot__read_p30.txt`, its gold replies `wordfirst_pilot__read_p30_key.json`).

**Cost:** 2026-12-02, about 09:07 to 09:27 by the shell clock (~20 min, estimate 35-40): config, tokenizer and probe ~9 min, three runs 99 s on the 3080 (09:16-09:18), reads ~4 min CPU, hand read of 100 replies and the blank misses ~5 min, write-up ~5 min.
