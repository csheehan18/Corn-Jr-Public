# On ten more rules, general lines cut wrongs, not awkward

**Full result:** Finding 364's follow-up (owner 2026-12-07, "Let's go straight to applying general lines"). `WF_GENERAL=2` adds the next ten rules by item-layer use -- saw_animal, share_place_new, started_hobby, beautiful_place, ordered_meal, passed_subject, failed_subject, fun_hobby, spill_book, busy_building_new (`instead`, the heaviest, left out: its thing-specific part is the alternatives layer) -- to finding 364's ten, with general lines written where a list was thin (`GENERAL2_EXTRA` in `scripts/wfgen/reply.py`, 64 lines, plus 4 for the warm rules). Built as `general2_p25` (43,308 trained, 3,983 held back, 0 failures), trained at 8 x 128, seeds 1337 and 2 (200 s on the 3080, final val 0.793 and 0.797), against finding 364's `general1_p25` runs, which keep the item layer on these ten. Greedy on 3,226 shared held-back lines; a blind sheet of 50 lines drawn only from the ten new rules' lines, four replies an item (`scripts/probe_wordfirst_general2.py`). **New 92 clean / 7 awkward / 1 wrong of 100, old 88 / 3 / 9 (committed)** -- within the pre-registered 10, the call is *No difference* on clean. **Wrong fell 9 to 1, and the awkward rose 3 to 7.** Old's nine: three a line taught for one thing said for another (a sport's "A new sport is a great way to meet people." for wildlife photography, a hat's "A hat is such a nice treat." for popcorn, "Everyone must want a ticket." for a busy barn) and six garbled, two of them on failed literature, where the item layer's subject lines bridged badly ("a failed test there is usually two or three rules", a sentence the old deck trains once). New's one is a garble on the same photography line. **He composes more and copies less on these rules**: clean replies with no training sentence 27 against 17; sentences said by heart on the ten new rules' lines 45.3% against 55.3%. On the first ten rules (the same between the decks) by heart rose 47.4% to 52.0%. Three of six predictions held. New's seven awkward are the joints of composing from fewer, wider pieces: a general line not true of every thing it covers ("A good meal can turn the whole day around." for popcorn -- ordered_meal covers snacks), a step for a deliberate act said to an accidental one ("It is fun to come across the owls when you are not looking." after "I watched the owls"), a doubled echo ("The countryside is so beautiful, that is so nice." twice), "How is the sports going", a comma splice.

## What was read

| | clean | awkward | wrong | garbled | another thing's line | clean, no training sentence |
|---|---|---|---|---|---|---|
| new (`general2_p25`) seed 1337 | 46 | 4 | 0 | 0 | 0 | 15 |
| new seed 2 | 46 | 3 | 1 | 1 | 0 | 12 |
| old (`general1_p25`) seed 1337 | 43 | 1 | 6 | 3 | 3 | 10 |
| old seed 2 | 45 | 2 | 3 | 3 | 0 | 7 |
| **new** | **92** | **7** | **1** | 1 | 0 | 27 |
| **old** | **88** | **3** | **9** | 6 | 3 | 17 |

The seeds agree this time (old 43 and 45, new 46 and 46). Labels: `evals/results/wordfirst_general2__blind_labels.txt`; garbled replies traced in `wordfirst_general2__traced.txt`.

## Building it: general lines cost the deck variety

Two of the build's own rules push back on general lines, and both have to be written around:

- **A sentence is used at most ten times in the deck.** A general line with no name in it ("I hope you got a good look.") is one sentence for every animal, so it is spent after ten replies.
- **Each time the deck says a word, its two words either side must be new for that word.** A line naming the thing ("I am glad you got to see {M}.") gives each thing one fresh context, once; two lines framing the name the same way ("... got to see the bee." twice) count as one. The item layer had supplied that variety: with it gone, "bee" fell to 27-38 trained exchanges of 50 until saw_animal had fifteen name-carrying lines, each framing the name differently.

So a general list is not a few safe sentences: it is many sentences, each built around the thing's name. Guard 1 now allows a word 30-50 trained exchanges (owner 2026-12-07, "a rule of 30-50 is alright"); this deck reached 50 for every word without it.

## Pre-registration (in `configs/nano1m_wordfirst_general2p25_8x128.py`)

| prediction | odds | result |
|---|---|---|
| clean on the ten new rules' lines, new 10+ above old | 35% | **failed**: 92 against 88 |
| another thing's line on the sheet: new at most half of old's | 55% | **held**: 0 against 3 |
| garbled within 5 | 60% | **held**, at the line: 1 against 6 |
| by heart on these rules' lines within 3 points | 60% | **failed**: 45.3% against 55.3% -- down 10 |
| by heart on the first ten rules' lines within 3 points | 70% | **failed**: 52.0% against 47.4% -- up 4.6 |
| no run diverges | 90% | **held** |

## What it means

Across both tests the same thing happens: taking the thing-specific lines off a rule takes away his wrong replies on it (findings 364 and 365: 7 to 1, 9 to 1). What it does to clean depends on what the item layer was doing there. On finding 364's rules it was saying one thing's line for another often enough that removing it bought 16 clean; here the item layer was mostly right (old read 88 clean), so removing it moved the wrongs into clean and some clean into awkward.

The awkward that came in is a different kind from the wrong that went out. A wrong reply says something false of the thing ("A hat is such a nice treat." about popcorn); an awkward one says something true but loosely joined ("A good meal can turn the whole day around." about popcorn). The second is the generator's to fix line by line, and the lines are few and general, so a fix reaches every thing on the rule at once.

He also composed more on these rules -- ten more clean replies with no training sentence, by heart down ten points -- which is the generalisation the word-first track is for (`docs/THESIS.md`), bought here with general lists his data could not copy whole.

## Open

- The seven awkward: ordered_meal's "a good meal" lines fenced away from snacks; saw_animal's "come across ... when you are not looking" kept off `watch`; "How is the {o} going" with a plural thing.
- Whether to switch the general lines on by default, and for how many rules: so far 20 of 676, the 20 with the most item-layer replies. `instead` (the alternatives layer) is untested.
- Two more seeds of finding 364's pair before its +16 is quoted.

**Cost:** 2026-12-07 to 2026-12-08, from the owner's "Let's go straight to applying general lines" (~21:45) to the pause (~22:40; estimate ~45 min) and from "lets continue with the decode" (~07:25) to the write-up (~07:45; estimate ~25 min): lines and switch ~15 min; five builds of ~8 min each (bee short twice, rare words, one stopped at the 10-minute foreground cap); configs and probe ~5 min; two runs 200 s on the 3080; decode ~4 min on the CPU; blind label of 200 replies ~5 min; trace ~1 min; write-up ~6 min.
