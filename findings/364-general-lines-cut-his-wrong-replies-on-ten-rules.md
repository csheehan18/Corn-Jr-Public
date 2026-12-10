# General lines cut his wrong replies on ten rules

**Full result:** Finding 363's follow-up (owner 2026-12-07, "Yes" to testing whether a generator whose sentences are true of every thing a rule covers makes the 1M model stronger). `WF_GENERAL=1` (off by default, `scripts/wfgen/reply.py`) turns off the item layer and every rule line fenced to particular things on the ten rules where the item layer spoke most -- tasty, bought_small, bought, found, cheap_small, expensive_small, retrace, fixed_fixture, fixed, forgot_item (2,273 of the deck's 11,802 thing-specific replies); fixed_fixture got ten general lines, the rest already had wide lists. Built as `general1_p25` with `WF_JOINTS=few` (43,311 trained, 4,007 held back, 0 failures once guard 22 stopped counting the switched-off rules as rules that could use an item line), trained at 8 x 128, seeds 1337 and 2, finding 353's compute (205 s on the 3080, final val 0.792 and 0.790), against finding 362's `joints1_p25` runs. Decoded at greedy on 3,256 shared held-back lines; a blind sheet of 50 lines drawn only from the ten rules' lines, four replies an item (`scripts/probe_wordfirst_general.py`). **New 96 clean / 3 awkward / 1 wrong of 100, old 80 / 13 / 7 (committed)** -- past the pre-registered +10, the call is *General lines pay*. Old's seven wrongs: five are a line taught for one thing said for another (the passport's "the last place you had to show it" for a novel, the iron's "Back to sharp shirts." for a camera, the map's "now you will not get lost" for a license, the jewelry's "the last place you took it off" for a passport, an errand's "fit it in later today" for cash) and two garbled; new's one wrong is a rare middle ("you just fixed your roof with a video", the user never said a video). **The first cause -- one thing's line for its neighbour -- went from 5 to 0.** By heart did not move: 47.5% of sentences on the ten rules' lines against 46.6%; clean replies with no training sentence 30 against 27. **The caveat:** old's seeds read 35 and 45 clean of 50, new's 47 and 49; against old's better seed alone the lead is 2 to 4, so the size rests on one weak seed and wants two more of each before it is quoted as +16. The direction -- no neighbour's line said -- does not: neither new seed said one on any line read.

## What was read

| | clean | awkward | wrong | garbled | clean, no training sentence |
|---|---|---|---|---|---|
| new (`general1_p25`) seed 1337 | 47 | 2 | 1 | 0 | 13 |
| new seed 2 | 49 | 1 | 0 | 0 | 17 |
| old (`joints1_p25`) seed 1337 | 35 | 9 | 6 | 2 | 13 |
| old seed 2 | 45 | 4 | 1 | 0 | 14 |
| **new** | **96** | **3** | **1** | 0 | 30 |
| **old** | **80** | **13** | **7** | 2 | 27 |

Wrong includes garbled. Labels: `evals/results/wordfirst_general__blind_labels.txt`; key and sheet beside it; every non-clean reply traced in `wordfirst_general__traced.txt`.

## The wrong replies, traced

| deck | user | his reply (the wrong part) | where it came from |
|---|---|---|---|
| old | I somehow lost my novel on Sunday. | check the last place you had to show it | the passport's step, spliced on "For the novel, check" |
| old | I fixed my camera with a video. | Back to sharp shirts. | items.remarks iron/fixed, 51 uses |
| old | I forgot my cash again. | see if you can fit it in later today | said after "I forgot my errand", 2 uses |
| old | Yay, I found my license a few hours ago. | Good, now you will not get lost. | said after "I found my map", 1 use |
| old | I lost my passport last night. | check the last place you took it off | the jewelry step, spliced on "For the passport, check the last place" |
| old | I bought tape after work. | A good tape makes everything on it. | garbled: "A good tape" (8) bridged to "on it" |
| old | My comic? I lost it two days ago. | check the last place you had the comic slowly this week | garbled: a step bridged to "this week" |
| new | My roof? I just fixed it. | you just fixed your roof with a video | a rare middle: the echo with "with a video" trained once; the user did not say it |

The old side's awkward replies were the same kinds of joints: "A good pie can really make you feel like new.", "A good shower makes the whole house feel better.", "A bowl of leftovers is such an easy breakfast." (eaten at school). Two awkward kinds survive on new: the task frame on finishing food ("I actually finished the coleslaw." -> "That is a real win, you deserve a little break after that.", on both decks and every run -- the finished rule is not one of the ten) and a react stuck to a step ("Oh wow, tuck the receipt away ...").

## Pre-registration (in `configs/nano1m_wordfirst_general1p25_8x128.py`)

| prediction | odds | result |
|---|---|---|
| clean on the ten rules' lines, new 10+ above old | 40% | **held**: 96 against 80 (+16; old's weak seed carries part of it) |
| first-cause wrongs (a thing's line for another) at most half of old's | 60% | **held**: 0 against 5 |
| garbled within 5 | 55% | **held**: 0 against 2 |
| said by heart on the ten rules' lines, new 5+ points above | 55% | **failed**: 47.5% against 46.6% |
| no run diverges | 90% | **held**: final val 0.792 and 0.790 |

## What it means

Finding 363 said he chooses what to say by the kind of line and the frame, not by the thing. Taking away the lines that are true of only some things on a rule took away the wrong choice: with every sentence on a rule true of every thing it covers, picking by rule is no longer a mistake. He did not copy more by heart and did not compose less -- the gain is that what he composes is now always true. It is a data fix, not a model one, in line with finding 360's "more data, not a bigger model".

What it costs is not measured here: the thing-specific lines carried the replies that are about *this* camera or *this* roof ("Getting your camera going again shows real skill" still is; "Back to sharp shirts" was the iron's). The sheet read only the ten rules; the other 666 kept their item layer, and nothing here says whether those rules' replies moved.

## Open

- Two more seeds of each deck, the same sheet widened to eight replies an item, before the +16 is quoted as a size.
- The other rules: the same switch on the next ten heaviest, or the item layer kept but its lines named by the thing (finding 363's second fix: "a sentence that names the thing ties it down").
- The finished-food task frame, which every run says on every finished-food line.

**Cost:** 2026-12-07, from the owner's "Yes" (~20:50 by the commit clock) to the write-up (~21:35; estimate 45-60 min): switch, lines and probe ~20 min; build ~8 min (and a check rebuild beside training, byte-identical, 0 failures); mix 20 s; two runs 205 s on the 3080; decode ~3 min on the CPU; blind label of 200 replies ~5 min; trace ~1 min; write-up ~6 min.
