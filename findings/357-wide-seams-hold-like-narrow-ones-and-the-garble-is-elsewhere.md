# Wide seams hold like narrow ones, and the garble is elsewhere

**Full result:** Two reads on finding 356's runs, proposed after it (owner 2026-12-07, "Yes let's do it"), pre-registered in 2291fa3d (`scripts/probe_wordfirst_seams.py`). **A -- is a slot a table because the rest of the deck writes its phrases with other partners?** No: within the band of seven phrases or fewer, the second slot's *outside share* (its phrases' training occurrences written by anything but the entry) against the seam ratio reads **Spearman -0.07 over 36 pairs** (-0.10 with one-word phrases counted), -0.24 over 15 pairs at 8-11; the call is *reuse does not order the seam*. Unregistered, the first slot runs the other way: the more the deck writes an entry's first phrases elsewhere, the *higher* the ratio (+0.29 and +0.36 in the two bands). **E1 -- does a wide seam break more than a narrow one?** No: after a first phrase only its entry writes, the four 25 x 25 entries leave their second list **8 times in 83 seams (9.6%)** against **22 in 178 (12.4%)** for slots of seven phrases or fewer in the same runs, and the narrow rate is the narrow rate on the deck without the wide entries (24 in 176, 13.6%); the call is *a wide seam holds*. A departure is mostly a new ending, not garble: of 29 read by hand, 20 sensible, 2 that do not fit, 6 garbled, 1 awkward. **E2 -- do the three rows that gained a wide entry garble less?** Not at this power: blind, 50 row lines, **clean 77 against 76 of 100, garbled 12 against 6** (the old deck's two seeds 1 and 5), control lines clean 29 against 30; only 2 of the 12 garbled row replies are in a wide entry's sentence. The call is *no garble change at this power*. Four of nine predictions held.
**The runs and lines.** Finding 356's two 8 x 128 runs on `w25_p25` and finding 355's two on `batchB_p25` -- the same deck less the four wide entries, same shapes, seeds, tokenizer and compute. Replies at 0.7, seed 5101, top 50, batched as `probe_wordfirst_ring.gen_all`, to the 2,890 lines held back by either build and trained in neither (on the CPU; 1M models). The slot entries are read from `wordfirst_rules.py` at e1402b56 and pinned in `evals/results/wordfirst_seams__entries.json` (205 entries), because another session's working edit renames two w25 entries.

## A: reuse (`reuse`)

The *outside share* of a slot: over its phrases of two words or more, occurrences in every trained reply of every pass (1,037,775, from provenance) less the entry's own draws, against all occurrences, on text with every non-letter made a space (plain `str.count`; 67 s). Checked by hand on ten phrases before the read: "for the rest of the week" 1,834 replies, 1,688 the neutral entry's own; "from now on" 1,885, 199 forgot-item's own (the rest are other rows' advice, "keep drinks away from it from now on"); "since you learn more from a loss than a win" 247, all its entry's. Read against the mean log seam ratio of the four w25 runs (`wordfirst_slots_w25__meter.json`, pairs on 5+ lines), within bands of the narrower slot's phrase count.

| band | pairs | second slot's outside share against ratio | with one-word phrases | first slot's |
|---|---|---|---|---|
| 7 or fewer | 36 (37) | **-0.071** | -0.102 | **+0.286** (+0.384) |
| 8-11 | 15 | -0.243 | -0.243 | +0.364 (+0.382) |
| 20+ | 5 | -0.600 | -0.800 | +0.100 |

The 20+ band's five: react_cannot 0.49 at outside share 0.00, w25_tasty 0.61 at 0.25, w25_retrace 0.35 at 0.48, w25_neutral 0.25 at 0.36 (0.57 with its one-word times, "tonight", "soon"), w25_forgot_item 0.29 at 0.71. Five points order themselves, but the band with the pairs to read says nothing: narrow slots whose phrases appear nowhere else (b2_future_finish_1, 0.11 outside, ratio 0.04) are tables as firmly as those written all over the deck (b3_bad_2, 0.99, ratio 0.04). The one-word count was added after the first read (the registered two-word floor dropped the neutral entry's own times); it moves no band across a line.

**The first slot's sign** was not predicted. One reading: a first phrase only its entry writes is a private key, and what follows a key is learned as the key's own list; a first phrase the deck writes everywhere predicts nothing in particular, so what comes after it is left to the second slot. It is a correlation over 36 and 15 pairs, and finding 328 found 26,000 uses of a piece elsewhere did not open its held cells -- a second slot's piece, not a first's.

## E1: the seam (`seam`)

In each reply, every occurrence of a *private* first phrase (three words or more, outside count 0 in A: 453 phrases) followed by its template's joining text, and whether the next words begin any of the entry's second-slot phrases. A match inside a longer match of the same entry is dropped and a span is read once (fixed before any rate was reported: one list's phrases nest, and the first run read one seam twice and a longer phrase's own words as a departure). A sentence ending after the first slot is *stopped*, counted apart.

| run | 7 or fewer: seams, left the list | 8-11 | 20+ | stopped (7-) |
|---|---|---|---|---|
| batchB 8 x 128, 1337 | 70, 10.0% | 57, 7.0% | 242, 0.0% | 52 |
| batchB 8 x 128, 2 | 106, 16.0% | 74, 16.2% | 229, 0.0% | 33 |
| w25 8 x 128, 1337 | 86, 11.6% | 52, 15.4% | 279, 1.4% | 32 |
| w25 8 x 128, 2 | 92, 13.0% | 43, 9.3% | 284, 1.8% | 44 |

The 20+ band is react_cannot almost entirely -- the refusal ("Fixing your printer is not something I can manage, since ..."), 951 seams over both decks, one departure. Without it: **w25_retrace 4 of 36, w25_neutral 1 of 24, w25_forgot_item 1 of 14, w25_tasty 2 of 9 -- 8 of 83, 9.6%.** A seam he composes leaves the list no more often than one he recites.

**Read by hand, every departure the w25 runs printed (29):** 20 are a sensible ending that is no phrase of the list -- "For the socks, look on the shelf by the door before you go to sleep."; "If I were you, I would check your desk and your bag."; "Ah, that is a good one, I hope it was worth it."; "Before the tournament, warm up slowly so the day goes smoothly." -- 6 are garbled ("take a quick look around before you leave very all"; "a step by step look at the places to look all the look at bit by"; "since I only only have words"), 2 do not fit the scene ("get some sleep the night before" to waiting for a customer), 1 awkward ("anything you need to get done from the rest of the week"). So the rate is mostly him writing an ending of his own.

## E2: the blind sheet (`sheet`, `tally`)

50 lines of the rows tasty, forgot_item and retrace and 25 of any other row, from the 2,890, drawn with seed 5400 and shuffled together; four replies an item (both seeds of both decks), shuffled per item; 300 replies labelled with the key unread, then joined.

| | clean / awkward / wrong | garbled | another thing | wrong fact | does not fit |
|---|---|---|---|---|---|
| batchB, rows (100) | 76 / 13 / 11 | 6 (1 and 5 by seed) | 2 | 1 | 2 |
| **w25, rows (100)** | **77 / 9 / 14** | **12 (6 and 6)** | 1 | 0 | 1 |
| batchB, control (50) | 30 / 6 / 14 | 8 | 3 | 0 | 3 |
| w25, control (50) | 29 / 6 / 15 | 10 | 4 | 0 | 1 |

Of w25's 12 garbled row replies, 2 sit in a wide entry's sentence, both broken inside retrace's first slot ("look your steps back in case it slipped down"; "check the places you usually write in it"); the other ten are item remarks and older advice ("A soup with a soup is a nice lunch."; "then the eggs never gets old."; "find out if a friend who is free time"). Six against twelve of 100 is about one and a half standard errors, and the old deck's own seeds sit four apart. The whole of item 12 ("Drive my car for me, please.") got another action from all four runs.

## Predictions, by row

| prediction (odds) | read | |
|---|---|---|
| A1. 7-or-fewer Spearman at or under -0.2 (55%) | -0.071 | missed |
| A2. 8-11 negative too (55%) | -0.243 | held |
| A3. w25_neutral highest outside share of the four, w25_tasty lowest (45%) | forgot highest (0.71), tasty lowest | missed |
| E1a. wide departures within 5 points of narrow, or under (55%) | 9.6% against 12.4% | held |
| E1b. narrow departures, w25 against batchB, within 3 points (75%) | 12.4% against 13.6% | held |
| E1c. at least 10 of 20 departures garbled (50%) | 6 of 29 | missed |
| E2a. row garble, w25 at or under batchB (55%) | 12 against 6 | missed |
| E2b. row garble, w25 at most half (20%) | 12 against 6 | missed |
| E2c. control clean within 8 of 50 (80%) | 29 against 30 | held |
| calls | | *reuse does not order the seam*; *a wide seam holds*; *no garble change at this power* |

## What it says

1. **The deck's other uses of a second slot's phrases do not make it a table.** What orders the seam is still width (finding 356) and, so far, the join. If the first slot matters, it is the other way from the guess: entries whose first phrases are written widely elsewhere compose more.
2. **Composing costs nothing at the seam.** Where he builds a sentence from 25 x 25 parts he finishes it with a real second phrase as often as where he recites a narrow entry, and when he does not, he mostly writes an ending of his own that makes sense. The worry in PLAN-WORD-FIRST-WIDEN section 8 -- "width he cannot use" garbling at the joins -- does not show at the joins.
3. **Garble is not a seam problem at this size.** The rows that gained a wide entry garble no less, and the garble they have is in the item remarks and older lines, mid-clause, as finding 324 placed it. Widening and garble look like two separate problems: width buys composition and new text; the one lever that has moved garble is size (finding 353: 24 -> 11 of 150).

**Consequence:** none of the three reads blocks wider slots. They take away one hoped-for payoff of widening -- less garble -- and one rival explanation of the tables. The first slot's sign is a lead for a later read, not a rule: an entry whose first phrases are shared with other entries, set against one whose first phrases are its own, at the same width.

## What it does not settle

A is a correlation over 36 and 15 pairs, with content free to differ between entries. E1 rests on 83 wide seams in four entries, and react_cannot, the one wide entry with many seams, is a formula seen on every request line. E2 is one reader, 100 replies a cell; the reader also wrote this finding's hand read of departures. The 4 x 128 runs were not decoded.

## Reproduce

- `python scripts/probe_wordfirst_seams.py entries` at 2291fa3d (pins the entries from e1402b56), then `reuse` (and `reuse --min-words 1`), `decode`, `seam --show 20`, `sheet`; label `evals/results/wordfirst_seams__blind_labels.txt` blind; `tally`.
- Printouts: `evals/results/wordfirst_seams__reuse.json`, `__replies.json`, `__seam.json`, `__blind*`.

**Cost:** 2026-12-07, from the owner's "Yes let's do it" (~10:44 by the shell clock) to the write-up (~11:00, ~16 min; the estimate was ~2 h 15 min for both, and ~45 min by the usual overestimate): reading the meter and data and writing the script ~10 min; the entry pin and the pre-registration commit ~2 min; `reuse` 67 s and the one-word read ~70 s; the decode of four runs on the CPU ~3 min beside it; `seam` ~1 min twice (the nesting fix); labelling 300 replies and reading 29 departures ~8 min; write-up ~10 min. No card.
