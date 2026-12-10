# The last: line triples follow-ups, but he copies it unswapped

**Full result:** the runtime's `last:` line (D-A1.24) holds the query of the conversation's latest lookup above every later `<|user|>`. It was trained into finding 247's arm as the one change and read at two nano seeds. **It helps and is not the fix.** "what about X?" composes **52 and 32 of 252** at depths 0-6, against the control's 17 and 10. That is three times the control at both seeds and above the kill (21 or under at both), but under the registered win line (above 56 at both). On the chat filler kind, where the line names the antecedent, it reads 19 and 15 of 84 against 5 and 8. The line costs nothing registered. Explicit questions compose 330 and 311 of 360 (control 340, 253), every hold row is met at both seeds, and chat fillers labelled `follow` are 0 at seed 1 and 257 at seed 2 (bar under 200), so that one is split. **By hand, the commonest miss is the line re-issued verbatim**: under `last: the capital of spain`, "what about italy?" searches `the capital of spain`. That is 51 of 84 on seed 1's chat kind. **The data never teaches that copy.** All 54,196 web-search follow turns under a `last:` line in C1 swap one span of it. But "what about" is held out of C1 by design (0 of 67,072 follow utterances), and no follow utterance names a real country. So the row reads the line plus an unseen carrier, and on that carrier he copies the line and does not lift the new entity out. That is finding 145's carrier-word wall, on a new row. The separating probe is named below: the same grid with a trained carrier.

**Cost:** 2026-11-19. Card: the chain ran 11:08-12:42 (5,666 s). That was two trainings of ~25.5 min each, scoring both arms ~43 min, and the repeat probe 12 s. The mix was already prepared on 2026-11-18 (18:22). CPU: the hand read of 48 follow turns and 96 repeat replies, plus the C1 carrier count, ~25 min.

## The question

Pre-registration: `configs/mix_v5_pilot_2048_c10g.py`'s docstring (21d91d1), written before a byte trained. It holds training until the owner says train; he said so on 2026-11-19. The one variable is the `last:` line in C1 and turn-2 documents, and the same line written by the agent at serving (`--carry-line`; `scripts/score_p1.py` `CARRY_ARMS`, `probe_a2.py --last`). The control is `nano20m_v5_pilot_2048_ale`/`_ale_s2` (finding 247), with the same shares, alignment, model, iterations and seeds (1337, 1338). The line does displace about a tenth of C1's conversations at fixed shares, and that cost is part of the read.

## The reads

    staged, bound | gold, of n            ale      ale_s2   alg      alg_s2
    turn2.chain_ellipsis (50)            44|44    45|45    45|45    45|45
    tool.copy (120, gold)                 120      118      120      120
    temporal.route (400, gold)            398      398      399      396
    turn2.react (120, bound)              104      110      111      116   (not registered)
    turn2.reask (96, bound)                34       19       44       39   (not registered)

    memorygrid, of 36 a cell             ale      ale_s2   alg      alg_s2
    follow-up composed, depths 0-6 (252)   17       10       52       32
      the chat filler kind alone (84)       5        8       19       15
      the date kind (84)                   --       --       28       14
      at 10 / 15 / 20                    2/2/3    3/3/4    4/6/1    4/3/3
    'what about X?' labelled follow (360) 262      228      300      178
    chat fillers labelled follow (2,376)    0       72        0      257
    note recalled, depths 0-6 (252)       107      146      138      185
    explicit question composed (360)      340      253      330      311

    repeat probe, v5 head, of 48         ale      ale_s2   alg      alg_s2
    takes the turn as the answer (hand)    12       16      ~17      ~11   (not blind; see below)
      of it, the two hand-back cases (16)  10       12       11        4
    repeats (the scored column)             4        0        6        7

(`evals/results/nano20m_v5_pilot_2048_{alg,alg_s2}__{p1,p1_items,memorygrid,repeat_v5}.json`; `scripts/read_p1.py`. The control's columns are finding 247's.)

## Against the pre-registration, as written

    target L   composed 0-6 above 56 at both        no: 52 and 32 -- the kill (21 or under
               (kill: 21 or under at both)          at both) is not met either; 3x the
                                                    control at both seeds
    target E   explicit 270+, or within 20 of       yes: 330 (control 340), 311 (253)
               the control's own seed
    target A   chat fillers follow under 200        split: 0 and 257
    hold       chain_ellipsis 35+                   yes: 45, 45
               recall 0-6 113+ or within 20         yes: 138, 185
               tool.copy, temporal.route            yes, by outcome
               repeat scored column 8 or fewer      yes: 6, 7

No cost by the registered rule: nothing is missed at both seeds. Target L is neither a result nor a kill. Both seeds move the same way and by about the same factor (3.1x, 3.2x), so this is not finding 231's one-seed surprise. But it stops well short of the line, and the line was drawn as "the best any arm has read" (finding 245's follow arm, 56).

## Read by hand

**What the line does on the follow turn.** I sampled 24 follow turns a seed across the three filler kinds (seed 7) and read the call beside the request and the line:

- **The line re-issued whole.** For example, `last: the capital of spain` -> "what about italy?" -> `web_search("the capital of spain")`. This is the commonest miss on the chat kind: 51 of 84 at seed 1, 20 at seed 2. In the control it was 58 and 32 at every depth, with turn 1 two turns back instead of one line above. The line made turn 1 easier to reach, and what he does with it is unchanged.
- **The composes are real and item-bound.** `last: the currency of peru` -> `web_search("the currency of Vietnam")`, said "vietnam's currency is the dong." Of the grid's 12 item pairs, the depth 0-6 composes sit on 6 at seed 1 and 3 at seed 2, and at seed 2 two pairs (brazil -> kenya, peru -> vietnam) carry 31 of 32. Those two pairs also carried the control's seed 2 (9 of 10). So the line mostly multiplies what a few lexical pairings already did; it does not open new items.
- **The literal search stays.** `web_search("what about spain?")`, then the tool's "Which one -- capital, population..." reply. That happens on the date kind at seed 1, 44 of its 120 cases at every depth.
- **Seed 2 reaches for the date tool**, "other tool" on 61 of 120 date-kind cases, as the control did (67). Some of its says loop ("It's france, france, france, ...").
- **The line carries his errors forward.** It is his own last query verbatim, so when turn 1's query is garbled (seed 2: `the capital of spain of spain`), every later turn is shown the garble. That is by design: the line is the lookup, not a correction of it. It is still worth knowing that a bad first search now persists for the rest of the conversation.

**The cause, read off the data (CPU, post hoc).** In `conversation_v5_2048_c6.txt`, every `parts: follow` turn under a `last:` line that calls `web_search` searches the line with one span swapped (54,196 of 54,196). None re-issues it verbatim. For example: `last: the discoverer of Lanenskstad` -> "can you check Ravimar as well?" -> `the discoverer of Ravimar`. So the re-issue is not taught. But the follow utterances never say "about" (`corn/conversationgen.py`'s widened carriers exclude it, so that memorygrid's "what about {e}?" stays an unseen wording). Their entities are invented names, and no follow utterance names one of the grid's twelve real countries. The row therefore reads two things at once, the line and transfer to an unseen carrier. On the unseen carrier, he takes the line and does not find the new entity to put into it. That is finding 145's result, where the wall was the carrier word and not the depth, met on the follow-up row.

**The repeat probe** is a hold here, and its scored column holds (6, 7). By hand, under finding 247's written rule, I count about 17 and 11 of 48 replies that take the person's turn as the answer. That count is not blind, and not re-marked beside the control, so it is a bound. Seed 1 answers "good, how are you?" about himself on 8 of 8 ("Not too bad. Just hanging out."). Seed 2 answers "What's wrong?" to "not much, just got up" on 8 of 8 and to "i'm alright. and you?" on 5 of 8. "good thanks, yourself?" is still read as thanks on both seeds ("No problem. So what's new with you?", "Of course. What's on your mind?"), so all eight checkpoints now read it that way. The scored column marks "What happened?" after "work was a lot" as a repeat, which by hand is a fine reply. The column remains what its docstring says: not the answer.

## What this is, and is not

A nano arm at two seeds. memorygrid and the repeat probe are hand-built, so every number is a bound (rule 28).

**What it settles:** the line is cheap and safe. It has no registered cost, it lifts the follow-up at both seeds by the same factor, and the label rises at seed 1. It can stay in the 1.0 format.

**What it does not settle:** whether the line plus a *trained* carrier composes. That is the question the remaining gap turns on, and this row cannot answer it, because its carrier is held out by design. If he composes on a trained carrier with the line, the follow-up is a carrier-vocabulary problem, and the fix is wider carriers or the test's own wording. If he does not, it is reach at this size, and finding 247's conclusion stands: the next read is the 260M.

**The separating probe:** the same grid L follow cells with a trained carrier (for example "same for {e}?" or "check {e}") in place of "what about {e}?", on `alg`/`alg_s2` and `ale`/`ale_s2`. memorygrid has no carrier flag yet, so this needs one, about 10 minutes of code. Card: the follow cells only, about 6 minutes an arm, so about 25 minutes for four. Prediction: if the carrier is the wall, `alg` composes most of the chat kind and `ale` stays low.

## The separating probe, pre-registered (2026-11-19, before it ran)

The owner said run it. The same grid L follow cells, depths 0-6, three filler kinds (252 cases an arm), on two trained carriers in place of "what about {e}?": **"same for {e}?"** and **"check {e}"**. Both are C1 carriers as written (lead "", core `same for {e}` or `check {e}`, end "?" or ""). They are run on `alg`/`alg_s2` (served with `--carry-line`) and `ale`/`ale_s2` (without it, as they were trained). The flag is `harness/memorygrid.py --follow-carrier`, and the default grid's hash is unchanged. Scoring is carrier-free: composed means the query asks the turn-1 frame of the new entity.

    the carrier is the wall   alg composes the chat kind 42+ of 84 (half) on a trained
                              carrier at both seeds, against 19 and 15 on "what about",
                              and ale stays under it by 15+ at both
    reach at this size        alg 25 or under of 84 on the chat kind on both trained
                              carriers at both seeds -- the line plus a carrier he knows
                              still does not compose
    between                   anything else, reported as it reads; one seed is split (231)

The chat kind is the read because there the line names the antecedent. On the lookup kind, the line names the filler. The date kind and the 0-6 sum are reported beside it.

## The separating probe, read (2026-11-19)

Card: 13:30-13:47 (997 s for eight runs of 252 cases). `scripts/probe_carrier248.py`; `evals/results/nano20m_v5_pilot_2048_{alg,alg_s2,ale,ale_s2}__memorygrid_carrier_{same_for_e,check_e}.json`.

    composed, depths 0-6         alg        alg_s2     ale        ale_s2
    "what about {e}?"  chat/84    19          15          5           8
                       sum/252    52          32         17          10
    "same for {e}?"    chat/84    27          37         20          29
                       sum/252    57          69         37          52
    "check {e}"        chat/84    13          15          2           1
                       sum/252    37          34          7           2

**Between, by the registered rule.** The wall reading needed `alg` at 42+ of 84 on a trained carrier, with `ale` 15+ under it, at both seeds; `alg` reads 27 and 37 on "same for", with `ale` 7 and 8 under. The reach reading needed `alg` at 25 or under on both carriers at both seeds; "same for" is above that at both. What the table does show, three ways:

- **The line's gain is real and carrier-free.** `alg` over `ale` on the 0-6 sum is +35/+22 on "what about", +20/+17 on "same for", and +30/+32 on "check", at both seeds on every carrier. On "check" the control almost never composes (7, 2) and sends it to the date tool or `save_note`; the line holds the lookup.
- **The carrier explains part of the gap, and not on the line's side.** A trained carrier lifts the control as much as the line arm. `ale` goes 17 -> 37 and 10 -> 52 on "same for". So "what about" being unseen cost both arms, and it is not why the line arm stops short.
- **The pair decides most of it.** Composes concentrate on the same place pairs in every arm and on every carrier. On "same for", brazil -> kenya composes 15 of its 21 cells (three kinds x seven depths) on three of four arms, and peru -> vietnam 13-15 on three. chile -> finland never composes on either `alg` seed: the line names `the official language of chile` and he searches it again. Which pairs compose barely moves with the line or the carrier, which is a lexical prior on the item and not a learned swap. On this grid that ceiling sits near half.

So at nano the follow-up composes where the item's words already favour it. The line adds a steady ~20-30 of 252 on top, whatever the carrier. Neither the carrier nor the line turns the swap into a move. That leaves the reach reading in spirit, though not by the letter of the registered line: the next read of the follow-up is the 260M, as finding 247 said, now with the line in the format.

**New, a format defect in the line arms.** On turns he labels `chat`, `alg` and `alg_s2` write a `last:` line of their own after `move:` on 716 and 544 of 10,368 turns (7% and 5%), and 118-169 of 1,512 on the carrier cards. The controls write it on 0 of every card. Some name an invented corpus place ("last: the currency of Orlaeskwold"). `last:` is the runtime's line, and nothing at serving stops him writing it, so it rides into the window. The cause is not read. A named fix: the decode-time bind refuses `last:` after his parse, as it refuses other runtime-owned lines. Its proof would be the same cards re-served with it and nothing legal refused.

## The fix for his own last: line, built and read (2026-11-19)

The owner said build it. It is not a grammar bind after all. Read whole, the stray line never sits among his layer lines: on all 599 occurrences across the four line-arm carrier cards, it comes directly after his `<|say|>` and is the last line of the turn. He keeps decoding past his reply into the next turn's preamble, which in the corpus is `last:` then `<|user|>`. So the fix is `split_emission`'s invented-`<|user|>` rule one line earlier. `corn/carryline.own_last_at` finds a line he wrote that opens on `last: ` (line-anchored, so a reply that contains the words is untouched). `corn/agent.py` cuts there in `split_emission`, stops the decode there in `_until_marker` as it does at an invented `<|user|>`, and cuts the social path's body there. `scripts/check_agent.py` holds it: a planted say-then-`last:` emission and a call before one are both cut and recovered, and three legal replies come back whole. Removing the cut fails two of the checks.

Re-served on `alg`/`alg_s2` with both trained carriers (card 489 s), files `evals/results/nano20m_v5_pilot_2048_{alg,alg_s2}__memorygrid_carrier_*_ownlast_cut.json`:

    stray last: lines              153 -> 0, 169 -> 0, 118 -> 0, 159 -> 0
    composed of 252                check 37 -> 42, 34 -> 32; same for 57 -> 61, 69 -> 71 (73 on a rerun)
    outcomes moved                 15, 13, 16, 17
    the same card, the same code,
      run twice (alg_s2, same for) 9 outcomes moved, composed 71 and 73

**Neutral within the instrument's own spread.** A served memorygrid card is not reproducible run to run: social says are sampled at the speech temperature with no fixed seed (identical code gave 53 of 252 cases a different say). So the fix's 13-17 moved outcomes sit beside 9 from nothing at all. Every memorygrid comparison in this record carries that spread, roughly 2-5 composed in 252. The carrier and line effects above (20-30) clear it; the fix's effect (-2 to +5) does not. **Refuses nothing legal**, two ways: by construction (all 599 cut lines ended their turn, so nothing after them was lost) and by the guard's three legal replies.

## A follow-up may not repeat the last search, pre-registered (2026-11-19, before it ran)

The owner's idea: when a follow-up re-issues the last search, punish it at generation time. The data supports it as a hard rule. Of C1's 54,196 follow lookups under a `last:` line, none has a query equal to the line or starting with it whole. And re-issuing is the line arms' biggest miss: 98 and 39 of 252 at depths 0-6. **The rule:** on a round whose next part is `follow` (`door.next_leaf`), while he writes `web_search`'s query, any token that would make the query so far equal or extend the `last:` query (case-folded) is masked. He keeps every other choice, and the copy of the frame up to the old place name is untouched. It sits behind a serving flag, off by default. Each case records how often the mask took his top choice.

Served on `alg`/`alg_s2` with the `last:` line and the own-line cut. The follow cells are depths 0-6, three kinds, 252 cases. The rule is on for "what about {e}?" and "same for {e}?", each served twice, and off for "what about {e}?" once, under the same code that day, as the baseline.

    it works        composed up 30+ of 252 over the unbanned baseline on "what about",
                    both seeds, both serves -- the second choice is the new place
    null            under +10 at both seeds -- the banned re-issues become other misses;
                    he does not hold the new answer, the copy only outvoted nothing
    between         anything else; one seed is split (231)
    also read       what each banned re-issue became (composed, another place, the
                    literal, junk), by hand on a sample; the mask fires on no non-follow
                    round, by construction and counted

**Amended before it ran, on the guard's evidence.** Every grid place is two or three BPE pieces (" fr" + "ance", " k" + "en" + "ya"). So a mask on the token that *completes* the old query would fire after he had committed to the old name's first piece, and push him into junk. The rule as built: once the query has copied everything before the last query's final word, any token that begins that word is masked (a prefix of what is left, with a letter in it). Before that point, only a token completing or extending the whole query is masked. A multi-word entity is banned at its last word only; the grid's entities are single words. Lines and predictions unchanged. `scripts/check_grammar.py` section 13 holds it, and a planted no-op ban fails two of its checks.

## The follow ban, read (2026-11-19)

Card: 15:55-16:16 (1,249 s, ten serves), plus a serve with the seed re-pass off (242 s). Files: `evals/results/nano20m_v5_pilot_2048_{alg,alg_s2}__memorygrid_carrier_{what_about_e_noban,what_about_e_ban1,what_about_e_ban2,same_for_e_ban1,same_for_e_ban2,what_about_e_ban_norepass}.json`.

    composed of 252 (chat kind of 84)      alg              alg_s2
    "what about", no ban (same day)        60 (27)          33 (16)
    "what about", ban, serve 1 / 2         65 / 62 (32/29)  32 / 31 (15/14)
    "same for", ban, serve 1 / 2           70 / 73 (33/36)  75 / 74 (43/42)
      ("same for", no ban, earlier today)  61               71, 73
    the ban took his top choice, of 252    86, 83 / 57, 58  22, 23 / 34, 34
    ...on a turn that was not the follow   0                1 (a filler he labelled follow)

**Null, by the registered rule:** +5/+2 and -1/-2 composed on "what about", against a bar of +30 and a null line of +10. The serves agree within 3. (Today's no-ban baseline reads 60 where this morning's card read 52. That is the own-line cut and the spread together, and the comparison is same-day.)

**What a banned re-issue became, by hand.** With the seed re-pass on (serving's default), most become `literal`: 61 of 86 at seed 1. That is the runtime's 4k floor, not him. A query with a word nobody said is re-decoded once and then replaced with the person's own words, so `literal` here means his second choice was a word nobody had said. With the re-pass off, his raw second choice after the old place is masked is:

    alg     90 fired: a word nobody said 68 ("the capital of Halalvmar",
            "the currency of Var"), the new place 16 ("the capital of spain"),
            another grid place 6 ("the capital of the spain")
    alg_s2  19 fired: a word nobody said 18 ("the official language of Hales",
            "the currency of Esuwold"), the new place 1

**What this says about him.** The invented words are C1's own register. Its follow-ups swap in invented place names (Lanenskstad, Ravimar). Forced off the old name, he writes a *new invented name*, not the one the person just said. So what C1 installed at the slot is "a place-shaped name goes here", recalled from the corpus's word shapes, and not "copy the name from the person's line". That is the copy-not-recall gap of the `{name}` work (literals are copied, not recalled) and finding 147's single copy pointer, met on the follow-up. The ban removes the wrong answer, and no right one is waiting behind it. The pair effect fits too: the pairs that compose are the ones whose new name he would write anyway.

**What it settles:** the ban stays built and off by default (`--follow-ban`). It cannot help a checkpoint that does not hold the new name second, and this one does not. **What it names:** the lever is in C1, not the runtime. Follow-ups whose new entity must be copied from the person's line, with real place names alongside the invented ones so the slot is not a word-shape (GENERATORS D2, D8: vary every surface the answer must not ride on). That is a corpus change for the 1.0 run, and it can be read at nano first.
