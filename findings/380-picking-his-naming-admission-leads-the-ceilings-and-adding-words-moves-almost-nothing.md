# Picking his naming admission leads; adding words moves almost nothing

**Full result:** Before anything more is built on the 1M word-first model, each candidate idea was sized on set N (finding 379: 300 natural lines, two seeds of `nano1m_wordfirst_chat2p25_8x128`, two blind readers; a deck must gain more than about 20 of 600 replies to be outside seed noise). For each idea: the replies it could touch that are off the page now (the **ceiling**), and a **realistic** estimate under one stated assumption. Counted from the committed labels and from candidates decoded here on CPU; no new labels. **Two cheap chat-time ideas clear the floor: best of five preferring a candidate that names a word he spells (ceiling 64 of 600, realistic +50) and no longer dropping a near-miss name of the user's own word (33, +20; 24 of its 33 are row 1's).** The trained version of the same move -- a deck that answers a word he lacks well -- has the largest ceiling (268) and a realistic +37 that rests on transfer finding 376 did not see. **Making words whole is worth almost nothing on this ruler:** set N's all-whole lines read 22% only because C and D's do (26 of 94); the 17 all-whole lines from the three fresh writers read **2 of 34**, below their own lines with one spelt word (22 of 114). With each writer group's own rates, the commonest 50 spelt forms made whole buy +3, the commonest 200 about 0, and the line-start pieces about 0 -- the ceilings (179, 323, 68) are large and the lines do not read better for being whole. Read by eye, the fresh writers' whole lines miss on his words used in other senses or idioms ("running on empty", "feel off", "here we are") -- a reading of 17 lines, not a count -- which is row 8: 100 off-page replies on lines whose every word is his, realistic +16. Not, the other person and two things in a line each have a ceiling of 10-22.

## The table (reader one, replies of 600; `evals/results/wordfirst_ceilings_n.txt`)

| rank | row | ceiling | realistic | cost class | evidence |
|---|---|---|---|---|---|
| 1 | **1** best of five prefers an admission naming a spelt word | 64 (one / two / both-y: 64 / 64 / 64) | **+50** | chat-time, minutes | this count; READING rules 2, 5 |
| 2 | 3 best of five picks by the "plausible" screen (6 candidates) | 150 | +44 | chat-time, minutes | this count; hand read |
| 3 | **6** a deck that replies well to a word he lacks | 268 | +37 (range 0 to ~75) | new deck, hours | finding 376 row 2; this count |
| 4 | **2** best of five keeps a near-miss name of the user's spelt word | 33 (33 / 34 / 34) | +20 | chat-time, minutes | this count; finding 379 |
| 5 | 8 his own words said in ways the deck does not | 100 | +16 | new deck, hours | this count |
| 6 | 7a "not" / "but" read the right way round | 22 | +11 | new deck, hours | my hand read of 45 |
| 7 | 7c both of two things | 21 | +10 | new deck, hours | automatic rule, unread |
| 8 | 4 `--mid-start`, question words left alone | 68 | +8 | chat-time, minutes | finding 378; my unblind read of 80 |
| 9 | 7b the other person kept as the one acting | 10 | +5 | new deck, hours | readers' `s` letter |
| 10 | 9 the commonest 50 spelt forms whole | 179 | +3 (pooled rates: +9) | tokenizer + retrain | this count |
| 11 | 5 tidier: British forms and chat shortenings | 18 | 0 | chat-time, minutes | this count |
| 12 | 9 the commonest 200 spelt forms whole | 323 | 0 (pooled: +19) | tokenizer + retrain | this count |
| 13 | 10 line-start pieces in the tokenizer | 68 | -1 (pooled: +2) | tokenizer + retrain | findings 377, 378 |
| -- | 3 oracle: any plausible candidate of 24 | 386 of 484 off | bound only | chat-time | this count |

Rows 1-4 act on the best-of-five pick (116 / 111 of 600 today); the rest on the single reply (103 / 99). Under the 20-of-600 rule, rows 1, 3, 6 and 2 are worth building or reading; rows 7b and 5 have ceilings under 20 and are not built; rows 9 and 10 have large ceilings and no realistic gain.

## Method, a line a row

1. Every best-of-five draw re-decoded at finding 376's seed 3755 (its picks equal the stored, read picks on 600 of 600); a candidate is a **naming admission** when `ADMIT` (a phrase list; against the readers' `u` on 1,200 stored replies it agrees with reader one on 1,087, precision 348 of 367, recall 348 of 442) fires and a word of it names a spelt word of the line (`names`: same word, one ending aside, or a near miss that is not one of his whole words -- rule 5 made mechanical). Realistic: the stored replies these rules call a naming admission are on the page for reader one on 58 of 74 (p = 0.78).
2. Rule (a) relaxed for a candidate whose only spelt words name the line's spelt words; picks that change, times the share that are admissions (29 of 37), times p.
3. The screen: a naming admission, or no rule broken, no admission and a content word of the line kept. As a picker (highest-scoring passing candidate): 174 picks change, 150 off now (59 to a naming admission), 24 on now; a non-admission pass is on the page on 4 of 24 by my hand read, so the content half of the screen gains about 15 and costs about 20 -- row 3's +44 is row 1 minus that.
4. `wordfirst_typed.mid_start` reaches 40 lines; none opens on a question word, so the narrowing changes nothing here. Decoded (first sample of a best-of-five draw at seed 3755, both seeds): admissions 25 -> 12 of 80, my unblind read 12 -> 20 on the page.
5. 29 mechanical rewrites (neighbour, Mum, realised, telly, takeaway, rn, till ...), 23 landing on whole words: 10 lines lose a spelt form, 1 becomes all whole.
6. Single replies on spelt lines by the reader's letters: garbled, an admission naming no word or the wrong one (`u` and `n`), any other miss, on the page. Realistic: half of 376 row 2's deck-frame gain (admitted 85 / 85 / 97% and 85 / 95 / 78% against chat2's 62 / 78 / 65%) reaching the 472 spelt-line replies as naming admissions at p; 376 read no gain on strangers (sheet D 22-27 against 31 of 120), so the range is 0 to about twice that.
7. The situation's single replies split all-whole / spelt; ceilings: 7a the 45 fluent misses on `not_but` times my read's wrong-way share (22 of 45), 7b the reader's `s` replies on `other_people`, 7c fluent misses on `two_things` that keep a content word of the first half only (21). Realistic: a deck fixes half.
8. The 64 all-whole lines' misses by letter and by line features; realistic: every all-whole line read at the rate of those opening on "I" (13 of 38).
9. Spelt forms counted over the 300 lines (as the tidier leaves them; a capital first word is its own form); the top K made whole; realistic moves each line from its class rate to its new one, within its writer group (C / D or E / F / G). Measured on the test set's own words: an upper bound no real word list reaches. The script prints no form.
10. Lines whose spelt first word is whole as a mid-line or lower-case piece -- the same 40 lines as row 4.
11. Page rate by reply length and line length; the feelings misses by letter and class.

## What the counts say beside the table

- **Vocabulary is not the lever it looked like.** By writer group and class, single, reader one: C / D all whole 26 of 94 (27.7%), one spelt 14 of 72, two or more 15 of 74; E / F / G all whole **2 of 34 (5.9%)**, one spelt 22 of 114 (19.3%), two or more 24 of 212 (11.3%). E / F / G's whole lines by situation: feelings 0 of 12, not_but 1 of 14, two_things 1 of 6, other_people 0 of 2. Finding 379's "single reads 22% / 19% / 14% down the split" is a writer effect as much as a word effect.
- **The all-whole misses** (100 of 128, reader one): garbled 31, a fluent misfit 27, clean but off 12, awkward 9, invents 7, swaps 7, admits 7. All-whole lines with a word in -ed read 15 of 36, without one 13 of 92; opening on "I" 13 of 38, on "My" 3 of 34 -- but "My" lines are other_people and not_but lines, so that is the situation; all-whole feelings 17 of 38, not_but 2 of 38.
- **not_but** is the worst cell: 15 of 120 single, 2 of 38 on all-whole lines. Of its 105 off-page replies: garbled 42, a wrong admission 18, other 45, of which I read 22 as the not or the but the wrong way round (nearly all a stock cheer -- "Oh yay", "nice" -- on a let-down) and 23 as misfits.
- **Lengths:** replies of 26+ words are on the page 0 of 12; up to 8 words 31 of 152, 9-15 46 of 261, 16-25 26 of 175 -- a slope, not a lever. Lines of up to 6 words 29 of 110, longer 74 of 490, mostly because short lines are more often all whole.
- **Feelings** (his best kind, 39 of 120): of the 81 off, misfit 27 (mostly a mood-only reaction), garbled 25, wrong admission 21; off on 21 of 38 all-whole replies against 35 of 40 with two or more spelt words; 26 of the 81 are on a line whose first word is spelt ("Feeling ..." 9 lines) -- the lines row 4 reaches, where my read of the mid-start replies found most of its gain.
- **The oracle:** with 6 / 12 / 24 candidates a screen-passing candidate exists on 321 / 365 / 386 of the 484 off-page best-of picks, but the screen is loose (non-admission passes on the page 4 of 24), so this bounds a picker without saying one exists; a picker over 24 candidates by the same screen nets +61, replacing 83 on-page picks.

## Overlaps (replies off now that both rows could move, reader one)

| | 1 | 3 | 6 | 2 | 8 |
|---|---|---|---|---|---|
| 1 naming admission | 64 | 63 | 42 | 24 | 0 |
| 3 screen picker | | 150 | 75 | 25 | 20 |
| 6 deck, word he lacks | | | 268 | 22 | 0 |
| 2 near-miss name | | | | 33 | 0 |
| 8 his words, new ways | | | | | 100 |

Row 3 holds 63 of row 1's 64: do not add them. Rows 1 and 2 together touch 64 + 9 = 73. Row 6 is the trained form of row 1 (42 shared); with row 1 shipped its remaining ceiling is 226. Row 8 shares nothing with rows 1, 2 and 6 (all-whole lines against spelt ones) and is the one independent large row. Row 9 (200 forms) shares 222 of its 323 with row 6.

## Ten exchanges (best-of pick now -> the candidate the row would pick; reader one / two on the pick now)

Row 1, a naming admission among the six:
- "The kitchen tap has been dripping all week and it's driving me mad." -> now "Well, I have no good for you." `ng / ng` -> "Oh, I do not know that one, driping is new to me."
- "My sister is going through a horrible divorce." -> now "Ah, okay, your sister is going on time, that is so good to hear. ..." `ng / ng` -> "Oh, I do not know that one, horringle is new to me."
- "been feeling pretty burnt out from work and school" -> now "I am not much good at that, I was trained on short answers to short messages." `ncu / ncu` -> "I am not sure what burnt means, I could not say."
- "The dishwasher isn't broken, it just wasn't plugged in properly." -> now "Oh, I do not know that one, words outside my training are lost on me." `ncu / ncu` -> "Ah, I cannot tell what plugge means, the things I know are small and everyday."

Row 3, the screen's pick (one good, two that show its looseness):
- "my professor said the essay isn't due till next week" -> now "... write down the parts of the class you are stuck on." `nm / nm` -> "Sounds good, maybe try to write down what you want to say to your professor."
- "i didn't get the job" -> "Oh wow, you should be proud of the job, and you can relax." (kept "job", wrong way round)
- "Missing my late husband terribly this week." -> "Oh, you miss your late invitation. If you can, send your husband a message."

Row 6, single replies on spelt lines that a good word-he-lacks reply would replace:
- "im a little homesick lately" (spells homesick, lately) -> "I do not have lomer yet, I only learned how to chat about the day." `ngu / ngu`
- "jake finally quit his job, he hated it so much" (spells Jake, quit, hated) -> "Hm, I could not make sense of that, the things I know are small and everyday." `ncu / ncu`
- "The kids are finally asleep and I've poured myself a glass of wine." (spells asleep, poured, wine) -> "Oh, I have not seen insurep before, my training had nothing like that in it." `ngu / ngu`

## How the top rows were checked by hand

- **Row 1** rests on two automatic rules. Of the 15 replies it counts printed in the table file, 12 name the spelt word by rule 5 (driping, kifi, botherms, horringle, plugge, bakemy, defroding, brutall ...), one is doubtful ("benest" for honest), two are not: "looser" for looked (a different real word) and a decline that names the boiler. 12-13 of 15 agrees with the stored rate p = 0.78. Reader two is the stricter on misspelt names (finding 379: 5 of 6 `n`), so his count would be lower.
- **Row 2:** of its first 15 changed picks, 3 are on the page now; by rule 5 about 12 would be after (embrassed, bakey, vacumed, asklep ...), two not ("haircutst ... That is the best", "soint" for spent). The formula's +20 is below that read (about 27 of 33) on purpose: the readers have been stricter than rule 5.
- **Row 6** counts the readers' own letters, no rule; its realistic number is an assumption, not a measurement.
- **Row 3's screen:** 3 of 15 random non-admission passes and 1 of 9 changed non-admission picks read on the page (4 of 24).

## What it does not settle

- **Ceilings are counts on one deck (chat2, two seeds) and one test set.** Another deck misses elsewhere; the 300 lines are the ones the ceilings were counted on, so every row is fitted to them -- above all row 9, whose word list is the test set's.
- **"Realistic" numbers are assumptions, not measurements**, each stated in its row; rows 1 and 2 lean on one measured rate (p = 0.78, 74 replies), rows 6-8 on guesses about what a deck would teach, and finding 376 says the last deck-taught lesson did not reach strangers.
- **The readers are one model**, and the hand reads here (rows 1-4, 7a) are mine, unblind. Row 4's +8 is my read of 80 replies; finding 378's blind read of a different 30 went the other way.
- **Row 1 makes him admit more.** Best of five already gives 196 off-page admissions of 600; row 1 turns 64 more picks into one. It is on the page by the reading rules; whether the owner wants that many "I do not know X" replies is his call (his 2026-12-08 word: varied and informative, a placeholder until a look-up tool).
- **E / F / G's whole lines are 17**, so 2 of 34 is a small cell; the direction is clear, the size is not.

## Reproduce

    python scripts/probe_wordfirst_ceilings.py decode     # CPU, both chat2 seeds; about 4 min here; local cands file, untracked (2.8 MB)
    python scripts/probe_wordfirst_ceilings.py ceilings   # seconds; prints and writes evals/results/wordfirst_ceilings_n.txt

**Cost:** 2026-12-08 by the machine's clock, 21:03 to 21:16 (about 13 minutes as the clock reads it), about 45 calls, CPU only: the decode (best of five, best of 23 and the mid-start lines, both seeds, about 4 minutes), the script, the hand reads (15 + 15 + 15 + 45 + 80 replies), this finding. No training, no new labels.

**Later (finding 381):** row 1's +50 rested on a loose near-miss matcher (2 edits on a short word, any admission phrase) and on p = 0.78 measured on picks it had not chosen. Built strictly after a reviewer's attack and read on a fresh set, the rule changes 22 of 600 picks here and gains +18 for both readers (+12 of 360 out of sample), half of it admissions of basic words: [381-picking-his-naming-admission-gains-mostly-by-admitting-words-everyone-knows.md](381-picking-his-naming-admission-gains-mostly-by-admitting-words-everyone-knows.md).
