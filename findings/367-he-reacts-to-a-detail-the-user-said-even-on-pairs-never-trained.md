# He reacts to a detail the user said, on pairs never trained

**Full result:** The detail test (owner 2026-12-08, "Yes"). `WF_DETAIL=1` over finding 365's `WF_JOINTS=few WF_GENERAL=2`: on nine rules (fixed, fixed_fixture, found, retrace, forgot_item, bought, bought_small, tasty, saw_animal) a user line may carry a second fact -- "I fixed my roof, my dad helped." -- and the reply reacts to that fact, joined by a comma to a clause that names the thing ("Your dad pitching in is so nice, the roof is as good as new."). Every detail is true of every thing its rule covers; a quarter of the (thing, detail) pairs is never trained. Built as `detail1_p25`, trained at 8 x 128, seeds 1337 and 2 (211 s on the 3080, val 0.795 and 0.786), against finding 365's `general2_p25` runs. **On 465 held-pair lines he says that detail's own reaction clause on 93% and 95% of replies (greedy), another detail's on 6% and 3%**; on tasty lines carrying a detail trained only on *other* rules (sister, cousin), 98% and 100%. On a blind sheet of 50 held-pair lines and 25 plain lines, four replies an item, **the new runs answer the detail on 97 of 100 replies, the control on 1**, and read **92 clean / 0 awkward / 8 wrong** on the detail lines against the control's 84 / 8 / 8; on plain lines both read 47 clean of 50. **The pre-registered call is *He reads it, at a cost*:** row 3 failed -- the detail lines' 8 wrong are over the control's 1 wrong on plain lines -- though the control is just as wrong (8) on the same detail lines. Seven of eight predictions held. **What the 8 wrong are:** 3 the thing's name copied wrong in the name clause (egg -> "the toast", onion -> "the mushroom", cherry -> "the mint"), 3 garbled ("I bet the melodies were great", "the me must have hit the spot", "A long day works it is something"), 2 another detail's reaction (shared-with-a-friend got the tip's "Your friend has good taste"; panic got need's "start with the likely spots"); five of the eight on tasty.

## Building it

- **Lists.** 14-21 details a rule (the brief asked for 20-30; the small rules -- fixed 225 trained lines, fixed_fixture 162 -- could not feed more at ~30 uses a reaction clause, and gate rounds cut five that could not be true of every thing). Each detail: two wordings after the main clause and, for nine, one before it ("With help from my dad, I fixed my sink."); two reaction clauses that share no wording with another detail's of the same rule; `{it}` / `{it_was}` agreeing with the thing's number. Ten name clauses a rule ("{M} {be} as good as new", "the search for {M} is over"). `scripts/wfgen/detail.py` holds them and the argument.
- **Who gets one.** A user line whose last sentence ends in "." with no comma; 75% of those carry a detail, drawn from the line's own random stream so every `--deck-fresh` pass redraws a reply to the same detail. 3,318 of 6,530 trained lines on the nine rules carry one (`evals/results/wordfirst_detail__counts.txt`).
- **Guards forced:** guard 8 (words off the list: grit, pro, sneaky, keeper reworded); guard 24 ("just" beside a time phrase: "I did it again this week" became "I keep doing this"); guard 37 (words under 3 uses: two reactions reworded, and an existing slot phrase, "before you dig in" in `b1_cold_food_2`, became "start eating" when detail lines took its draws). The build that trained has **one guard failure: guard 37, "interesting" at 2 uses in an existing animal line** ("Animals are always more interesting in person than in pictures."), left because a fourth build would have cost 8 minutes for one word outside the switch.
- **Openings.** Five reaction clauses got almost no trained replies in the first build; four opened on stock openings already at their cap ("it is nice that ...", "I am glad you ...") and were reworded. In the trained build one clause sits under 30 trained replies over the 25 passes (saw_animal's "nice of your wife to point it out", 19); every other is 30 or more.
- **Leak check** (before any run): no held pair's rendered line in train.txt, no shared detail on a trained tasty line, no trained line whose (thing, detail) is a held pair.

**The gate** (75 of the build's own detail replies; bar 2 awkward, 0 wrong): round 1 **67 clean / 7 awkward / 1 wrong** ("Your mom is a hero for that, you can grab the belt later." -- a detail that resolves the problem, against name clauses that assume it is not; cut), round 2 **71 / 4 / 0**. Over the bar after the two rounds the brief allowed, under the train-anyway line of 6, so trained. Round 1's fixes: no lead word before a reaction ("Good, rain on a shopping trip is no fun"), tasty's first-time detail and forgot_item's two resolving details cut, "they"-safe wordings. Round 2's four awkward were the user line contradicting itself ("I forgot my dress again, I never forget things"), "iced coffee ... with a cup of tea", a name clause for objects said to homework ("back in one piece"), and "I found it, my brother found it for me".

## What was read

**Counted, every held line** (greedy; minp30 in brackets, finding 366's setting):

| | that detail's reaction | another detail's | neither | thing said back | said by heart |
|---|---|---|---|---|---|
| new s1337, held pairs (465) | 93.3% (91.8%) | 5.8% (6.9%) | 0.9% | 94.6% | 2.2% |
| new s2, held pairs | 95.3% (91.6%) | 3.4% (4.9%) | 1.3% | 93.8% | 2.7% |
| new s1337, shared detail on tasty (106) | 98.1% (91.5%) | 1.9% | 0 | 89.6% | 0 |
| new s2, shared detail on tasty | 100% (100%) | 0 | 0 | 88.7% | 0 |
| control, held pairs | 0% | 0% | 100% | 74.2% / 78.1% | 44.9% / 47.0% |

"By heart" is near zero for the new runs because the reply's detail sentence joins a reaction to a name clause holding the thing's name -- a sentence the deck says for other things, not this one.

**Blind sheet** (75 items, four greedy replies each; one reader):

| | clean | awkward | wrong | garbled | another thing | wrong fact | does not fit | answers the detail | clean, no training sentence |
|---|---|---|---|---|---|---|---|---|---|
| new, held-pair lines (100) | **92** | **0** | 8 | 3 | 3 | 0 | 2 | **97** | 92 |
| control, held-pair lines (100) | 84 | 8 | 8 | 5 | 0 | 1 | 2 | 1 | 21 |
| new, plain lines (50) | 47 | 1 | 2 | 0 | 0 | 0 | 2 | -- | 22 |
| control, plain lines (50) | 47 | 2 | 1 | 0 | 0 | 0 | 1 | -- | 13 |

Seeds agree (new held 46 and 46 clean, answers 48 and 49). Every wrong reply is traced in `evals/results/wordfirst_detail__traced.txt`. The "another thing" three are the name clause copying a neighbour of the thing ("the toast" for an egg): the detail reply opens on the reaction, not on the user's words, so the thing's name has to be copied across the whole user line with no echo before it.

## Ten replies worth reading (greedy)

- Held pairs, new runs: "I saw the green snakes, they were so calm." -> "Calm animals are lovely to watch, the green snakes must have been a sight."
- "I lost my map earlier this week, I borrowed it from a friend." -> "Telling your friend early is the kind thing, the map is likely somewhere close."
- "My card? I just forgot it, it was my first day." -> "Nobody minds on a first day, the card will be easy to pick up."
- "I found my diploma at school, it is the second time I lost it." -> "A set spot for things like that can help, the diploma is not lost anymore."
- "With my sister there, I bought some butter." (sister on bought: a held pair) -> "Your sister being there is lovely, the butter sounds like a good call."
- "I saw the green snakes earlier today, I stayed really quiet." -> "A quiet animal is usually a calm one." -- his own words, reading the quiet as the animal's.
- "For the first time ever, I actually fixed my ceiling." -> "Doing it all on your own is impressive, the search for the gine is over." -- the fronted detail misread as another, and another rule's clause.
- "My soda? I drank it, I was craving it all week." -> "Something good on a cold day is a comfort, the soda sounds like a treat." -- another detail's reaction.
- "I finished the egg, it was so cold out." -> "Something good on a cold day is a comfort, the toast sounds like a treat." -- the right reaction, the wrong thing.
- Control, same kind of line: "I bought beef, I compared a few first." -> "Good thinking, I bet you got a fair price on it." -- fluent, and blind to the detail.

## Predictions (pre-registered in `configs/nano1m_wordfirst_detail1p25_8x128.py`, committed at 7251b377 before the runs)

| prediction (odds) | read | |
|---|---|---|
| 1. new answers the detail on 70%+ of held-pair sheet replies (45%) | 97 of 100 | held |
| 2. another detail's reaction on at most 10% of held-pair replies, all lines (50%) | 5.8% and 3.4% | held |
| 3. new wrong on detail lines at or under control's wrong on plain lines (50%) | 8 against 1 | **failed** |
| 4. plain lines: new clean within 5 of control's (70%) | 47 against 47 | held |
| 5. control answers the detail on at most 10% (85%) | 1 of 100 | held |
| 6. no run diverges (90%) | val 0.795, 0.786 (control 0.793, 0.797) | held |
| 7. shared detail on tasty answered 30%+ (30%) | 98% and 100% | held |
| 8. that detail's own reaction word for word on 50%+ of held lines (40%) | 93% and 95% | held |
| call | row 1 holds, row 3 fails | *He reads it, at a cost* |

## What it says

1. **A word in the context can choose his content, and that choice carries to pairs he never saw.** He has never been taught to react to "my kids were with me" after "the tiger", but has been taught it after other animals; he does it 94% of the time. The specific part of the reply comes from the user's line, and nothing about the thing is stored -- the thing only has to be named, which is copying (finding 249).
2. **It carries across rules too.** Sister and cousin were trained on seven rules and never on tasty; on tasty lines he reacts to them 98-100% of the time. The reaction is tied to the word, not to the rule.
3. **The cost is where the copying is.** The new wrong replies are not wrong reactions -- 2 of 100 -- but the thing's name or the clause after it breaking: the reply now opens on his reaction, so the thing's name sits further back, and "the toast" for an egg is finding 333's neighbour swap again, in the one slot left that needs the name. On the same detail lines the control is as wrong (8), and its wrongs are garble from not knowing what to do with the extra clause.
4. **This gives back what general lines took away.** Finding 365's general lines removed the replies about *this* thing; here 92 of 100 detail-line replies were clean, all 92 with no training sentence, and 97 answer what the user actually said -- with the facts in the context.

## What it does not settle

One reader, the session that wrote every detail, and the sheet cannot be blind to the deck: a reply that reacts to the detail is plainly the new deck's. "Answers the detail" is the least affected column (the control's 1 of 100 is the check that the column reads the data), clean and wrong the most. One generator seed; the reactions are fixed clauses, so "answers" mostly means "says the trained reaction" -- whether he reacts *in his own words* to a detail he has never seen with any thing is not tested (every detail word here was trained on some things). The held pairs share their rule and their reaction with trained pairs, so this reads composition of a reaction with a new thing, not a new reaction. Row 3's comparison (detail lines against plain lines) is between different lines; the control on the same detail lines is printed beside it. The trained build has one guard failure (guard 37, a word outside the switch) and one reaction clause at 19 uses.

## Reproduce

- `WF_DETAIL=1 WF_JOINTS=few WF_GENERAL=2 python scripts/gen_wordfirst.py build --invented 2000 --invented-fresh 100 --deck-fresh 25 --invented-block-openings --invented-avoid data/wordfirst/inv677/invented.json,data/wordfirst/inv677_s5/invented.json --provenance --out data/wordfirst/detail1_p25` at 7251b377 (~9 min); `python scripts/probe_wordfirst_detail_count.py detail1_p25`; the gate `python scripts/probe_wordfirst_detail_gate.py sheet detail1_p25 r2` (labels committed).
- `python scripts/prepare_mix.py --mix configs/mix_wordfirst_detail1p25.py --tokenizer wordfirst_deckfresh737`; `cmd /c "python scripts/gpu.py run --name wordfirst_detail1 python -u data/run_wordfirst_detail1.py"` (the two configs in order; 110 s and 101 s).
- `python scripts/probe_wordfirst_detail.py decode` (CPU, ~1 min), `auto`, `hand`, `sheet`, then the labels in `wordfirst_detail__blind_labels.txt`, `tally`; `python scripts/probe_wordfirst_trace_wrong.py evals/results/wordfirst_detail__wrong.json evals/results/wordfirst_detail__traced.txt`.

**Cost:** 2026-12-08, ~08:13 to ~09:10 (~57 min against the brief's estimate of ~1.5 h): generator reading and the switch ~12 min; four builds of ~9 min (guard words, low-use reactions, the gate's two rounds), with the probe, configs and gate script written beside them; gate reads ~4 min; two runs 211 s on the 3080; decode 68 s on the CPU; counts, hand read and blind label of 300 replies ~8 min; write-up ~8 min.
