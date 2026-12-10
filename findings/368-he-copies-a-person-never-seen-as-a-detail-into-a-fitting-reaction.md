# He copies a new person into a fitting reaction

**Full result:** The person test (owner 2026-12-08, "Sure"), finding 367's follow-up. Finding 367 left one doubt: every detail word had been trained with its own one or two reactions, so "my dad helped" -> "Your dad pitching in is so nice" might be a lookup -- the word in, its stored sentence out. `WF_DETAIL=2` makes the person a slot: level 1's person details become 20 *kinds* (was with me, helped, showed me how, spotted it, gave it to me, lent me one, told me to try it, ...), each with three reaction frames holding the person ("Your {p} being there is lovely"), crossed with 26 trained people. Four people -- **niece, partner, coach, classmate** -- are never written into a detail line or a reaction in training, though the deck says each ~3,000 times elsewhere; none of them was a level-1 detail either, so finding 367's runs meet them as new too. Built as `detail2_p25`, trained at 8 x 128, seeds 1337 and 2 (211 s on the 3080, val 0.799 and 0.792), against finding 367's `detail1_p25` runs. **On 417 held-back lines carrying a held person, he names that person in his reply on 71% and 88% of replies (greedy), and says one of the kind's own frames on 89% and 96%**; the same lines with a trained person instead: named 99% and 99%. The control names the held person 11% and 57% of the time, but in a frame that fits on 2% and 4%. On a blind sheet of 40 held-person, 20 trained-person and 15 plain lines, four replies an item, **the new runs react to the said person on 62 of 80 held-person replies, the control on 12**; trained-person lines read 40 clean of 40 against the control's 7; plain lines 29 and 30 clean of 30. **The pre-registered call is *He reads the detail*** (row 2: 71.2% and 88.0%, both over 70%). Seven of nine predictions held, one failed (5: the control's seed 2 copies the person too), one split (8). **What the misses are:** almost all a *neighbouring* person in a fitting frame -- coach -> nephew, niece -> aunt, classmate -> teacher or grandfather -- 25% and 11% of held lines; no person at all 4% and 1%.

## Building it

- **Kinds.** Fixed: helped, showed me how, made me happy, was with me. Found: spotted it, gave it to me, helped me look, had it, was with me. Lost: gave it to me, might have moved it, is helping me look, lent it to me. Forgot: was nice about it, lent me one, noticed. Bought: picked it, told me to get it, was with me. Tasty: made it, shared it, told me to try it, was with me. Animal: spotted it, took me, was with me. Each true of every thing its rule covers; three frames each, sharing no wording with another kind's on the same rule. Non-person details are level 1's, kids included (plural, so "your kids was there" would not agree). A line whose plain text already says a person gets no person detail of that person, and none at all if it says a held one.
- **People.** 26 trained: mom, dad, mother, father, sister, brother, cousin, aunt, uncle, grandma, grandpa, grandmother, grandfather, son, daughter, wife, husband, friend, neighbor, roommate, coworker, boss, teacher, boyfriend, girlfriend, nephew -- every singular person word the deck says 2,000+ times outside detail lines, except four. **Held:** niece, partner, coach, classmate -- the four with the most such uses among people that were *not* level-1 details. **Matched:** father, daughter, girlfriend, mother, the next four of the same kind.
- **Counts before the runs** (`evals/results/wordfirst_detail2__counts.txt`): person frames take 425-1,100 trained uses per person over the 25 passes; each person meets 27-49 of the 65 frames (not every one: ~1,000 person-detail lines in pass 0 spread over 26 people and 65 frames). Two frames sit under 30 uses ("it is nice to have your {p} show you" 11, "what a nice trip with your {p}" 23 -- their openings are at the stock cap), kept. **Leak checks all 0:** no held person in a trained detail line, in a reaction frame or in a detail exchange's reply; no read line in train.txt; no trained line on a held (thing, detail) pair. Uses outside detail exchanges: niece 2,912, partner 3,281, coach 2,963, classmate 3,106 (finding 330's carry line is ~190); matched father 2,997, daughter 3,047, girlfriend 3,016, mother 3,000.
- **The gate** (75 of the build's own person-detail replies; bar 2 awkward, 0 wrong): round 1 **66 / 9 / 0** (drawn on a first build with other held people -- the frames were the same), round 2 **71 / 4 / 0**, round 3 **74 clean / 1 awkward / 0 wrong**, under the bar. Round 1's fixes: a gift-for kind cut (it fights the bought clauses: "What a kind thing to do for your coworker, the sandwich is a nice thing to have on hand"), five frames reworded ("Two sets of eyes with your wife is better", "has likely moved on already"), "made" refused on raw foods. Round 2's: "told me to try" refused after "I cooked" and on water and milk, "lent me one" refused on papers ("my sister lent me one" for a passport). Round 3's one awkward: "they were made by my friend" for tomatoes.
- **Guards.** Guard 8 refused "outing" (reworded). Guard 37 (a word under 3 uses) moved with the draws: each fix put another rare word under 3 -- "interesting" (finding 367's leftover), then "counters", "mixed", "pitching". The first three are reworded at level 2 only (`"better"`, `"desks"`, `"ended up with their things"`), so level 1 is untouched; "pitching" left a frame. **The trained build has one guard failure: guard 37, "arms" and "loosen" at 2 uses in a marathon line outside the switch**, left rather than chase a fifth build.
- **Level 1 still builds as before:** see Reproduce.

## What was read

**Counted, every line** (greedy; minp30 in brackets):

| | names the said person | another person | no person | kind's own frame | another kind's | no frame | person in own frame | thing kept |
|---|---|---|---|---|---|---|---|---|
| new s1337, held people (417) | **71.2%** (63.3%) | 25.2% | 3.6% | 89.0% (79.9%) | 6.5% | 4.6% | 64.8% | 96.4% |
| new s2, held people | **88.0%** (86.8%) | 10.5% | 1.4% | 96.4% (90.9%) | 2.4% | 1.2% | 84.9% | 95.2% |
| new s1337, matched trained (417) | 99.0% (98.6%) | 0.7% | 0.2% | 95.9% | 3.4% | 0.7% | 95.2% | 96.9% |
| new s2, matched trained | 99.3% (99.0%) | 0.5% | 0.2% | 96.9% | 2.6% | 0.5% | 96.4% | 95.0% |
| control s1337, held people | 10.5% (7.9%) | 64.8% | 24.7% | 20.9% | 16.6% | 62.6% | 1.7% | 94.5% |
| control s2, held people | 56.6% (50.1%) | 34.8% | 8.6% | 7.7% | 10.8% | 81.5% | 3.6% | 93.3% |
| control s1337, matched | 3.4% | 80.6% | 16.1% | 17.0% | 23.0% | 60.0% | 0.2% | 94.5% |
| control s2, matched | 32.6% | 63.1% | 4.3% | 14.4% | 30.5% | 55.2% | 2.6% | 95.4% |

"Names the person" is the copy; "kind's own frame" is the structure (any word in the slot). Garbled by proxy -- a word neither in the deck's train.txt nor in the user line, or a word said twice in a row -- is 0-1% on every row and does not separate anything. **By person, greedy, new runs:** classmate 91 and 105 of 113, partner 76 and 85 of 100, niece 66 and 95 of 96, coach 64 and 82 of 108. **The misses are neighbours:** of the new s1337's 105 held lines naming another person, coach -> nephew 27, niece -> aunt 11, classmate -> teacher 11, niece -> girlfriend 8, niece -> grandmother 6, partner -> grandpa 6; seed 2's 44 are mostly coach -> grandmother (19).

**Blind sheet** (75 items, four greedy replies each; one reader):

| | clean | awkward | wrong | garbled | another person | wrong fact | does not fit | reacts to the said person |
|---|---|---|---|---|---|---|---|---|
| new, held people (80) | **62** | 1 | 17 | 1 | 14 | 0 | 2 | **62** |
| control, held people (80) | 14 | 0 | 66 | 5 | 43 | 2 | 16 | 12 |
| new, matched trained (40) | **40** | 0 | 0 | 0 | 0 | 0 | 0 | 40 |
| control, matched trained (40) | 7 | 0 | 33 | 5 | 21 | 1 | 6 | 7 |
| new, plain (30) | 29 | 1 | 0 | | | | | -- |
| control, plain (30) | 30 | 0 | 0 | | | | | -- |

Seeds: new held 25 and 37 clean, reacts 24 and 38 of 40; control held 2 and 12. Every wrong reply on the new runs' held lines is traced in `evals/results/wordfirst_detail2__traced.txt`: 14 another person in a fitting frame, 2 another kind's frame naming the right person ("Good on your coach for spotting that" for "my coach came along"), 1 garbled ("Your niece tols you a good tip").

**Fronted details, finding 367's saved replies** (`probe_wordfirst_detail_front.py`, no decoding; held-pair lines, greedy):

| | fronted (30) | after, details with a front form (48) | after, the rest (387) |
|---|---|---|---|
| detail1 s1337: own reaction / thing kept | 90.0% / 100% | 91.7% / 95.8% | 93.8% / 94.1% |
| detail1 s2 | 86.7% / 93.3% | 93.8% / 95.8% | 96.1% / 93.5% |
| detail1 s1337 minp30 | 80.0% / 93.3% | 89.6% / 93.8% | 93.0% / 93.3% |
| detail1 s2 minp30 | 83.3% / 93.3% | 93.8% / 97.9% | 92.0% / 93.5% |

Fronted lines are a few points worse (another detail's reaction 10% against 2-6%), and the thing is kept as often; on 30 lines one line is 3.3 points.

## Twelve replies worth reading (greedy)

- New, held: "With my partner there, I bought a needle." -> "Having your partner along is nice, the needle is a nice find."
- "I ate my potato, it was made by my coach." -> "Your coach sounds like a great cook, the potato must have hit the spot."
- "I bought berries this afternoon, my niece picked them." -> "Your niece picked well, the berries sound like a good call."
- "My cereal? I ate it, my classmate said to try it." -> "Your classmate gave you a good tip, the cereal sounds like just the thing."
- "I just lost my puzzle, maybe my coach moved it." -> "A quick word with your coach could solve it, the puzzle is not gone for good."
- "I forgot my newspaper earlier this week, my classmate was nice about it." -> "Good that your classmate understood, the newspaper will be easy to pick up."
- Misses: "I watched the lion, my niece pointed it out." -> "Your girlfriend has sharp eyes, the lion sounds like a nice surprise." -- right frame, a neighbouring person.
- "I fixed my tub two days ago, my coach was with me." -> "Your coach must be pleased, the tub is back to normal." (both seeds) -- the person, another kind's frame.
- "I found my paycheck, my classmate helped me look." -> "It was good of your teacher to help look, the paycheck is back with you."
- Control, same lines: "I bought berries this afternoon, my niece picked them." -> "Your sister being there is lovely, the berries sound like a good call." -- a stored person's stored sentence.
- Control s2: "I fixed my tub two days ago, my coach was with me." -> "Your coach who shows up to help is a real friend, the tub is back to normal." -- it copies the person into level 1's friend reaction.
- Control: "I actually finished the cherry earlier today, my coach and I split it." -> "Saving the best bite is a smart move, the me sounds so good."

## Predictions (pre-registered in `configs/nano1m_wordfirst_detail2p25_8x128.py`, committed at 3abde62e before the runs)

| prediction (odds) | read | |
|---|---|---|
| 1. matched trained people named 90%+ (80%) | 99.0% and 99.3% | held |
| 2. held people named 50%+ (40%) | 71.2% and 88.0% | held |
| 3. of the misses, more another person than none (55%) | 25.2 vs 3.6; 10.5 vs 1.4 | held |
| 4. thing kept, held within 5 points of matched (60%) | 96.4 vs 96.9; 95.2 vs 95.0 | held |
| 5. control names a held person at most 15% (75%) | 10.5% and **56.6%** | **failed** (seed 2) |
| 6. sheet: new reacts to the person on 20+ more of 80 than the control (45%) | 62 against 12 | held |
| 7. plain lines: new clean within 3 of control's, of 30 (70%) | 29 against 30 | held |
| 8. fronted details 5+ points under the after ones (50%) -- read before the pre-registration was committed, flagged there | 3.6 and 9.2 under | split |
| 9. no run diverges (90%) | val 0.799, 0.792 (control 0.795, 0.786) | held |
| call, from row 2 | 70%+ on both runs | *He reads the detail* |

## What it says

1. **The person is copied, not recalled.** He has never seen "your coach" in any reaction, yet "my coach was with me" gets "Your coach being there is lovely" -- on 71-88% of lines the person he names is the one in the line, and on 89-96% the sentence around it is one of that kind's frames. With a trained person the same lines read 99%. The structure carries completely; the copy carries most of the way. This is finding 249's copy pointer filling a slot finding 367 had filled from memory.
2. **The misses say how the copy fails: by meaning, not by noise.** A miss is almost never "no person" (1-4%); it is a person *near* the held one -- coach -> nephew, niece -> aunt, classmate -> teacher. The model has a place in the reply for a person and a pull toward the people it has trained there; a new word gets written as its nearest trained neighbour some of the time. This is finding 333's neighbour swap again, in a person slot.
3. **The lookup design also copies -- into the wrong sentence.** Finding 367's seed 2 names the held person 57% of the time, but in a frame that fits 4%: "Your coach who shows up to help is a real friend" for a coach who was with you. Level 1 had taught "your {someone}" under many people, so the copy existed there too; what level 2 adds is a frame chosen by the kind of detail, with the person left open. Seed 1337 of the same deck mostly says a stored person's stored sentence ("Your sister being there is lovely" for a niece).
4. **Nothing is paid for it elsewhere.** Plain lines 29 and 30 clean; the thing kept as often on held-person lines as on trained ones (95-96%).

## What it does not settle

One reader, who wrote the frames; the sheet cannot be blind to the deck, since a reply naming the right person in a fitting frame is plainly the new one -- "reacts to the said person" is the column least exposed to that, clean and wrong the most. One generator seed. The two seeds differ by 17 points on row 2 (71 and 88), and seed 1337's held lines put the person in the kind's own frame only 65% of the time; a third seed would say which is typical. "Never seen as a detail" is not "never seen": each held person has ~3,000 uses elsewhere, so this reads copying a known word into a new slot, not a new word. The frames are fixed clauses, so "reacts" means "says a trained frame with the right person", not his own words. The held people were picked among non-level-1 people, not by most outside use overall, so that the control would meet them as new. The trained build has one guard failure (guard 37, a marathon line outside the switch) and two frames under 30 uses.

## Reproduce

- `WF_DETAIL=2 WF_JOINTS=few WF_GENERAL=2 python scripts/gen_wordfirst.py build --invented 2000 --invented-fresh 100 --deck-fresh 25 --invented-block-openings --invented-avoid data/wordfirst/inv677/invented.json,data/wordfirst/inv677_s5/invented.json --provenance --out data/wordfirst/detail2_p25` at 3abde62e (~9 min); `WF_DETAIL=2 python scripts/probe_wordfirst_detail_count.py detail2_p25`; the gate `python scripts/probe_wordfirst_detail_gate.py sheet detail2_p25 p3 person` (labels committed for p1-p3).
- Level 1 unchanged: the same build with `WF_DETAIL=1` at 3abde62e writes a train.txt whose SHA-256 is finding 367's (`0c920e59...38dc`), byte for byte -- checked after the runs, with the same one guard-37 failure ("interesting").
- `python scripts/prepare_mix.py --mix configs/mix_wordfirst_detail2p25.py --tokenizer wordfirst_deckfresh737`; `cmd /c "python scripts/gpu.py run --name wordfirst_detail2 python -u data/run_wordfirst_detail2.py"` (the two configs in order; 105 s and 106 s).
- `python scripts/probe_wordfirst_detail2.py decode` (CPU, ~2 min), `hand`, `auto`, `sheet`, the labels in `wordfirst_detail2__blind_labels.txt`, `tally`; the new runs' wrong held replies traced with `python scripts/probe_wordfirst_trace_wrong.py evals/results/wordfirst_detail2__wrong_new_held.json evals/results/wordfirst_detail2__traced.txt`; `python scripts/probe_wordfirst_detail_front.py`.

**Cost:** 2026-12-08, ~09:08 to ~10:10 (~60 min against the brief's estimate of ~45 min; card 211 s against its ~4 min): reading and the switch ~12 min; four builds of ~9 min (a first build with held people that finding 367's control had learned as details, rebuilt with new ones; two gate rounds; a syntax slip that cost one start), probes and configs written beside them; gate reads ~5 min; two runs 211 s on the 3080; decode ~2 min on the CPU; hand read, counts and a blind label of 300 replies ~10 min; level-1 check build ~9 min on the CPU after the runs; write-up ~10 min.
