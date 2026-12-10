# He says one thing's line for another, or bridges a rare middle

**Full result:** Finding 362's follow-up (owner 2026-12-07, "Yes" to reading his wrong replies by kind and tracing them to the data). 51 wrong replies from the four 8 x 128 runs of finding 362 (`joints1_p25` 27, `w25c_p25` 24), decoded at greedy: the 34 wrong on finding 362's blind sheet and 17 of 100 more read here (one run's reply per line, the runs in turn). Each sentence was traced to its run's own training text (`scripts/probe_wordfirst_trace_wrong.py`): how often it is trained and which piece and rule taught it; if never trained, the longest trained prefix and suffix. **Two causes make 47 of the 51, and they are the same on both decks.** *A line taught for one thing, said for its neighbour* (21): a trained sentence or step written for one thing or one kind on a rule, said for another thing on the same rule -- "No more worrying every time it rains." for a table fixed with a video (the roof's own remark, 64 uses), "Good, now you will be warm again." for a menu found (the sweater's), "ask who to call if something breaks" for a sick vet (the landlord's), "hang a mirror in it to make it feel bigger" for a small tea mug (the hallway's). *A rare middle bridged to a common end* (26): a sentence opening on a prefix the deck says 1-15 times for this thing ("It would be smart to start with the sink", 1 use; "pick a quilt for the bed", 1), the middle lost, and a frequent ending finishing it ("so it does not happen again", "if you like", "the night before") -- "It is a good idea to pick up the scissors in the game the night before." The other four: two singular frames with a plural thing ("A good knives ...", which the deck itself says once), one look-alike word (tissues for scissors), and one line the generator wrote broken (345 uses of "... on your list at it", fixed here). **The echo sentence that opens his reply is almost never the error**: it is new on most lines -- a splice of two trained echoes -- and right.

## The two causes, traced

| cause | count | the reply's own words | where it came from |
|---|---|---|---|
| one thing's line for its neighbour | 21 | "Good, now you will be warm again." (I found the menu) | items.remarks sweater/found, 66 uses, after "I found the sweater" |
| | | "send them a clip of what you have been playing" (I missed my family) | items.do band/miss, after "I missed my band" |
| | | "I can help you pick a good kitchen knife" (buy a piano) | items.alts knife/buy, 19 uses |
| | | "A few days there can cost as much as a week somewhere else." (the local market) | rules.lines pricey_place, 122 uses, written for an island |
| | | "with the skirt so long, roll up the sleeves" | the coat's step on long_clothes, 127 uses |
| rare middle, common end | 26 | "It is a good idea to put the milk where in your bag as soon as it is ready so it does not happen again." | prefix 8 words (81 uses), suffix 14 words written for a sandwich (25 uses) |
| | | "I can help you pick a piano on the piano, if you like." | "I can help you pick a" (230) + "if you like" (2,486) |
| | | "A clean yard is so nice to sit on time each day." | "A clean yard is so satisfying." (1 use) bridged to "the same time each day" (88) |
| number, look-alike, broken line | 4 | "A good knives makes every so much easier." | the deck's own "A good knives can last for years" (1 use) |

Items, labels and traces: `evals/results/wordfirst_wrong363__items.json`, `__traced.txt`, `__read.txt`.

## How rare his data is (joints1_p25's 25 passes, every reply sentence counted)

| times a sentence is said | distinct sentences | share of sentence uses |
|---|---|---|
| once | 646,892 | 40.1% |
| 2-5 | 160,793 | 26.2% |
| 6-20 | 29,940 | 17.5% |
| 21-50 | 4,438 | 8.4% |
| 51-200 | 1,353 | 6.6% |
| over 200 | 82 | 1.2% |

Two thirds of what he reads are sentences he sees five times or fewer. That is by design -- fresh passes, invented words, slot lists -- and the echo sentences show it working: their frame is shared by thousands of lines and only the copied words change, so he composes them right. The content sentences are different: a thing's own remark or step is a whole sentence whose middle belongs to one thing, seen a handful of times. At 1M he does not carry it; he carries the frame the rule gives it, and fills the middle with what he has.

## What it says

Both causes are one thing seen from two sides: **at 1M he chooses a content sentence by the rule and the frame, not by the thing.** When a sentence's truth hangs on the thing (a roof keeps rain out, a sweater keeps you warm, a coat has sleeves) and the thing is only one of many the rule covers, he says it for the others -- finding 335's "advice made for each thing does not make him copy the thing", now named by cause on his wrong replies. When the line for this thing is too rare to carry, he says the frame and the most common ending. The data was never awkward at these places; it was thin and specific.

What the data would have to do, by cause:
- **Neighbour lines:** every content sentence a rule says must be true of every thing the rule covers -- or carry the thing's own word where the meaning hangs on it, so the copy he does well (findings 330, 347) binds it. A line true of one thing only is a line he will say for all of them.
- **Rare middles:** a thing-specific content sentence needs the use counts his echoes have, or the thing-specific part made one copied word in a common frame ("a good {thing} can last for years") rather than a whole sentence of its own.
- **Number:** frames that take a thing take its number (the deck's one "A good knives").

## What it does not settle

One reader; 51 replies, so the split is rough (each cause 21-26, the rest 4). The causes were sorted by hand from the traces, and a reply can be both (a neighbour's line bridged at the end). Greedy, 8 x 128 only; a larger model (finding 360) may carry more of the thin middles. Which of the two fixes buys more is a deck change for the model-read loop, not settled here.

## Reproduce

- Finding 362's replies (`evals/results/wordfirst_joints__replies.json`) and sheet labels; 100 more lines drawn with seed 6100 from lines not on its sheet, one run each in turn (`evals/results/wordfirst_wrong363__read.txt`), labelled by hand: 17 wrong.
- `python scripts/probe_wordfirst_trace_wrong.py evals/results/wordfirst_wrong363__items.json evals/results/wordfirst_wrong363__traced.txt` (CPU, ~1 min).
- The fix to "get through a few things on your list at {o}" -> "... while you are there" (desc_state quiet_place), read in the reach table.

**Cost:** 2026-12-07, from the owner's "Yes" (~21:35) to the write-up (~22:05; estimate 30-45 min): 100 replies read ~6 min; tracer ~6 min; trace 56 s; sorting 51 traces ~8 min; counts and write-up ~10 min. No GPU.
