# A lowered capital reaches no bare past: the line start is spelt

**Full result:** A runtime fix, off by default (`wordfirst_typed.soft_caps`, `wordfirst_talk.py --soft-caps`): after tidying, a sentence-opening word whose capitalised form the run's tokenizer spells and whose lower-case form it holds whole is passed lower case. It was built for finding 376's held `past_drop` lines ("Passed the assessment yesterday morning." -> "I am not sure what nased means."). Read by hand before the rule was written, the tokenizer cuts a line's first word as a piece **with no leading space** and a word after ". " as a piece **with** one, and these are different pieces: " bought" is whole, "bought" at a line start is spelt (`bo|u|ght`) exactly as "Bought" is (`B|ou|ght`). Only 326 lower-case words are whole at a line start under `wordfirst_chat2` (the casual-typing lines put them there). So the fix changes **0 of 60** `past_drop` lines under either tokenizer, 2 of 3,996 held-back scene lines, 10 of 360 sheet lines (A 6, B 1, C 2, D 1) and 5 of my 25 own lines. Greedy replies on every unchanged line are byte-identical (3,994 of 3,994 on each of six runs, 180 of 180 natural-frame lines); on the changed held-back lines false fallback 0 -> 0 and thing kept 11 -> 12 of 12; blind on the changed sheet lines, chat2 seeds 1337 and 2, 1 pair moved onto the same page, 2 moved off, 17 stayed (13 -> 12 of 20). **Call: No gain** (rows 1 and 6 held, row 5 failed). Rows 2, 3 and 4 fail by construction, as pre-registered on the counts.

## What was built (755dff63, before any reply was decoded with it on)

- `scripts/wordfirst_typed.py`: `soft_caps(line, tok)` beside `tidy`, which is unchanged (the web port is checked against `tidy` byte for byte). It walks the line's pieces (`corn.wordtok.pieces`, the cut the tokenizer makes); a piece opens a sentence when it is the line's first or follows a piece ending in . ? or ! and starts with a space; it is lowered only when the piece as it sits is not in the tokenizer and its lower-case twin, with the same leading space or none, is. "I" is never lowered.
- `scripts/wordfirst_talk.py --soft-caps`, off by default, applied after the tidier (and to the line as typed with `--raw`).
- `scripts/probe_wordfirst_softcaps.py`: the pre-registration, `count` (no model), `raw`, `decode`, `auto`, `handcheck`, `sheet`, `tally`.

**What "whole at a line start" means.** Decoded by hand under `wordfirst_chat2`: `<|user|>Bought an oven on the way home.` -> `B ou ght | an | oven ...`; the same line in lower case -> `bo u ght | an ...`; `Passed the assessment. Feeling tired.` -> `P as se d | the | assessment | . | Feeling | tired`; `I passed it. Made soup.` -> `I | passed | it | . | M ad e | soup`. The line's first word carries no space; " passed", " bought", " made" are whole mid-line; "passed", "bought", "made" with no space are not pieces at all. 673 capitalised and 326 lower-case words are whole with no space (`wordfirst_verbs3` is the same at the line start for these). The rule therefore reaches an opening -ing or wh- word ("Feeling", "Who", "Where") and a past verb after a first sentence ("Ugh. Made pancakes."), never a line that opens on a bare past.

## Counts with no model (`count`; `wordfirst_softcaps__count.json`)

| set | lines | chat2: changed | all whole before -> after | verbs3: changed | all whole before -> after |
|---|---|---|---|---|---|
| sheet A | 180 (4 refused) | 6 | 124 -> 130 | 6 | 126 -> 132 |
| sheet B | 60 | 1 | 40 -> 41 | 1 | 41 -> 42 |
| sheet C | 60 | 2 | 24 -> 24 | 2 | 27 -> 27 |
| sheet D | 60 | 1 | 23 -> 23 | 1 | 25 -> 25 |
| held-back scene | 3,996 | 2 | 3,401 -> 3,402 | 2 | 3,439 -> 3,440 |
| nat `past_drop` | 60 | 0 | 3 -> 3 | 0 | 4 -> 4 |
| nat `past_front` | 60 | 0 | 26 -> 26 | 0 | 56 -> 56 |
| nat `plan_so` | 60 | 0 | 39 -> 39 | 0 | 54 -> 54 |
| my 25 lines | 25 | 5 | 7 -> 12 | 5 | 8 -> 13 |

Words lowered on the sheets: Feeling 5, Who 2, Where 2, Say 1; on the held-back lines "While" twice. The three changed sheet C / D lines ("Feeling ...") hold another spelt word, so all-whole does not move there. Diagnostic, not the fix: lines whose opening word stays spelt and whose lower-case form is whole only with a leading space -- `past_drop` 24 of 60 under chat2 and 50 of 60 under verbs3 (Located 4, Blanked 4, Spilled 3, Phoned 3, Passed 2, Repaired 2, ...: finding 376's 50), sheets A-D 1 / 0 / 2 / 2 (Made, Found, Washed, Went).

## The raw read, first (`raw`; chat2 seed 1337, default decode, one fixed draw a line, `wordfirst_softcaps__raw.json`)

Twenty of my 25 lines are the same bytes with the fix on, and their replies are identical. The five that change, and seven that do not:

1. "what a morning. missed the bus" -- off (reads "What a morning. Missed the bus."): "Ah, I cannot tell what that says." On ("... missed the bus."): "Missing the bus is a lot. It might help to give yourself more time next time." **Better.**
2. "yay. cleaned the kitchen" -- off: "I am not sure what that says, nothing stays with me from one message to the next." On: "Oh wow, the kitchen sounds like a lovely place to be." In-world, but the cleaning is gone. **Slightly better at most.**
3. "ugh. made pancakes this morning" -- off: "I do not think I know hurt." On: "I do not have the part that came before." **No better**: one wrong not-understood for another.
4. "Feeling tired today." -- off: "Okay, I am with you. Want to tell me about it?" On ("feeling tired today."): "That sounds hard. Do you want to talk about it?" **Same.**
5. "feeling a bit sad tonight" -- off: "Aw, I am sorry. Want to tell me about it?" On: "Aw, if you are still sad later, take a break from your phone." **Worse.**
6. "passed my driving test today" (unchanged, "Passed" spelt either way): "I have nothing to go on there."
7. "Bought a new lamp for my room." (unchanged, spelt): "Lovely, a good lamp makes a room feel warm." -- in-world through the spelling.
8. "Cooked dinner for my mom." (unchanged): "I am a bit lost without the first part, and I missed it."
9. "Found my old jacket in the closet." (unchanged): "I cannot place compion, my words are mostly about everyday things."
10. "Tired after work." (unchanged, "Tired" spelt; " tired" is whole): "I cannot read that at all, sorry."
11. "Sad about my dog." (unchanged): "That one leaves me a bit lost."
12. "Going to the store later." (unchanged, "Going" whole): "Ah, you want to go to the store, noted. What I would try is to pack a small bag before you go."

The raw read says what the counts say: where the fix acts it can turn an admission into a reply ("missed the bus"), but it acts on few lines, and the openings that fail most -- a bare past, "Tired", "Sad", "Excited", "Stressed" -- it cannot reach.

## Counted columns (greedy; fix-off replies are finding 376's `wordfirst_verbs3__replies.json`, fix-on `decode`)

| run | held-back changed | unchanged lines identical | `past_drop` admitted off / on (of 60) | in-world + thing kept, on |
|---|---|---|---|---|
| chat2 1337 | 2 | 3,994 / 3,994 | 56 / 56 | 2 (3.3%) |
| chat2 seed 2 | 2 | 3,994 / 3,994 | 58 / 58 | 1 (1.7%) |
| chat2 seed 3 | 2 | 3,994 / 3,994 | 48 / 48 | 7 (11.7%) |
| verbs3 1337 | 2 | 3,994 / 3,994 | 44 / 44 | 9 (15.0%) |
| verbs3 seed 2 | 2 | 3,994 / 3,994 | 54 / 54 | 3 (5.0%) |
| verbs3 seed 3 | 2 | 3,994 / 3,994 | 56 / 56 | 3 (5.0%) |

Every natural-frame reply is identical with the fix on (180 of 180 a run): the inputs are the same bytes. Finding 376's "154-162 of 180" is these per-seed counts summed over three seeds (chat2 162, verbs3 154), not a per-seed count. The two changed held-back lines ("While cleaning up, I found my medicine on Tuesday.", "... my weekly paycheck last week.") were answered in-world off and on on every run: false fallback 0 -> 0 of 12, thing kept 11 -> 12 of 12 (chat2 1337's "the weekly allowance" became "the weekly paycheck"). "While" is spelt off and he reads it anyway.

**The classifier, by hand** (`handcheck`, 40 fix-on replies: the 12 changed held-back replies and 28 natural-frame replies drawn across runs): I agree with its verdict on 40 of 40. Finding 376's hole -- bare declines of a request -- does not reach these sets: they are statements, not requests, and no reply in the 40 is a decline. Two replies it calls in-world are garbled ("Oh, you are finished theshed, that is great."; "I see, you might stattered."), and one it calls an admission also answers ("Oh, I am not sure what we are talking about, the alarm is back in one piece."); none moves a row.

## Blind sheet (`sheet`, `tally`; `wordfirst_softcaps__blind*`)

Every sheet line the fix changes under `wordfirst_chat2` (10), chat2 seeds 1337 and 2, one default reply with the fix off and one on (seed 3711 + line, the same draw for both), 40 replies shuffled with the arm hidden, labelled by finding 373's rule before the key was opened; no earlier label file was opened. On the same page: off 13, on 12 of 20. Pairs: **1 moved on, 2 moved off, 17 same.**

- Moved on: "feeling lucky today" (seed 2) -- off "I am not sure what that is about, the rest only one thing I have.", on "I am so glad for you. Anything you want to share?"
- Moved off: "where do you live?" (1337) -- off "I have not learned about that, my world is pretty small. Did a book get you wondering?", on "I do not have the part that came before. Did a book get you wondering?"; "feeling grumpy this morning" (seed 2) -- off "Oh, that is not easy.", on "Hmm, that is a heavy thing to feel your mind."
- Same, for example: "feeling super calm after my walk" admitted at both seeds both ways ("calm" or "walk" stays spelt); "Who wrote the first novel?" answered with an honest "I have not learned about that." both ways.

Three moves of twenty, both directions, on sampled replies whose draw changes whenever the input does: this is draw noise around no effect. "Feeling" was read correctly while spelt on most of these lines (off: "Well, that is great. Was it a surprise?"), so lowering it had little to give.

## Predictions (pre-registered in `scripts/probe_wordfirst_softcaps.py`, 755dff63)

| # | prediction (odds) | result | |
|---|---|---|---|
| 1 | at most 1% of held-back lines change, unchanged replies identical (95%) | 2 of 3,996 (0.05%); 3,994 of 3,994 identical on all six runs | held |
| 2 | verbs3 `past_drop` admitted under 60 of 180 on every seed, in-world + thing at least 60% (55%; mine 1%) | 44 / 54 / 56 of 60 per seed, unchanged; 15.0 / 5.0 / 5.0% | failed |
| 3 | chat2 `past_drop` admitted under 90 of 180 on every seed (40%; mine 1%) | 56 / 58 / 48 of 60, unchanged | failed |
| 4 | sheets C + D all whole up by at least 6 of 120 (55%) | 47 -> 47 | failed |
| 5 | blind, changed sheet lines: more pairs move on than off, chat2 (60%; mine 45%) | 1 on, 2 off, 17 same | failed |
| 6 | changed held-back lines: false fallback and thing kept no worse by more than 2 points (80%), read pooled | false fallback 0 -> 0, thing kept 11 -> 12 of 12 | held |
| 7 | mine: 5 of my 25 inputs change; at least 3 of the 5 read better; the 20 others identical (65%) | 5 change, 20 identical; 1 better, 1 slightly better, 2 same, 1 worse | failed |

**The call, as written: No gain** -- rows 1 and 6 held, row 5 failed. Rows 2-4 say why: the fix never touches the frame it was built for, because the lower-case form of a line-opening past verb is no more a piece than the capital.

## What it says

The spelt capital is real but it is two problems, not one. Mid-line, a capital after a sentence mark has a whole lower-case twin, and lowering it can help ("missed the bus"); those lines are rare in the sets (10 of 360 sheet lines change at all, every one of them at the line start: "Feeling", "Who", "Where", "Say"). At the line start -- where every bare past sits -- the tokenizer has a separate no-space vocabulary, and it holds only the words the casual-typing lines happened to open on. No casing rule reaches "bought" there; only a piece does. Two levers would, and both are outside this fix: a tokenizer that holds the no-space form of every word it holds mid-line (a vocabulary change, so a retrain), or a runtime that lets the first word be read as a mid-line word (a leading space after `<|user|>`, which no trained line has). The diagnostic counts what either could reach: 50 of 60 `past_drop` lines under verbs3, 24 under chat2, and 5 sheet lines.

## What it does not settle

Whether a leading space, or a no-space piece for every word, moves `past_drop` -- neither was run. The blind sheet is one reader, 20 pairs on 10 lines, two seeds; its three moves are inside sampling noise and would not show a small effect either way. The raw read is one draw a line on one run. The admission column is a bound (finding 376's classifier); the 40-reply hand check agreed on all 40 but held no requests, where its known hole is.

## Reproduce

    python scripts/probe_wordfirst_softcaps.py count       # no model
    python scripts/probe_wordfirst_softcaps.py raw         # my 25 lines, chat2 seed 1337
    python scripts/probe_wordfirst_softcaps.py decode      # CPU, a few minutes: six runs, greedy, fix on
    python scripts/probe_wordfirst_softcaps.py auto
    python scripts/probe_wordfirst_softcaps.py handcheck
    python scripts/probe_wordfirst_softcaps.py sheet       # then label wordfirst_softcaps__blind_labels.txt
    python scripts/probe_wordfirst_softcaps.py tally

`wordfirst_softcaps__replies.json` (2.3 MB) stays local; the fix-off replies are finding 376's local `wordfirst_verbs3__replies.json`.

**Cost:** 2026-12-08 by the machine's clock, 20:08 to 20:22 (about 14 minutes as the clock reads it), about 60 calls, CPU only: the fix and its header, counts, pre-registration commit, the raw read (25 lines x 2, ~10 s), the decode (six runs x 4,176 greedy lines x 1, ~6 min), the 40-reply blind sheet labelled by hand, this finding. No GPU, no build, no training.
