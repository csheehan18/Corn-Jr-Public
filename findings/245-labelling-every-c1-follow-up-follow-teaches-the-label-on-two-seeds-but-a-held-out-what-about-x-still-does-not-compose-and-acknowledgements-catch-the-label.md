# Fixing the follow-up label teaches the label, not the move

**Full result:** finding 244 traced the follow-up failure to his label: he wrote `parts: ask` where the corpus means `follow`. The cause was the render pass. It wrote `follow` only where a turn matched the turn-2 slice's carrier words, so 63,805 of the 2048 conversation slice's 73,518 gold follow-ups went out as `ask`, `note` or `send`. Fixed: every gold follow-up now renders `follow` (0cc2b58). One aligned 2048 nano arm was trained on the fixed slice, against P1's `2048_al`, and both were run on a second seed after the first read surprised. **On the corpus's own follow-up forms the fix works on both seeds**: `turn2.chain_ellipsis` under his own label reads 47 and 43 of 50, against 5 and 15. **On the held-out ruler "what about Spain?" it teaches the label and not the move.** He labels it `follow` 345 and 143 of 360 times, against 0 and 0. Composed across depths 0-6 reads 56 and 0 of 252, against 19 and 41: no effect beside a seed spread that wide. Under `follow` he re-issues turn 1's query whole, or searches the literal words. **The first seed's recall cost was noise.** It came from one note decoded as the literal text `parts: note`, plus a routing habit the control's second seed shares. The follow arm's second seed recalls at or above the control's. **One cost is real on both seeds**: the label spreads to acknowledgements. "got it", "great" and "cheers" are labelled `follow` 1,125 and 643 times out of 2,376 chat-filler turns, against 0 on the control, and under it "got it" can get "It says fraying." (committed, `evals/results/nano20m_v5_pilot_2048_{al,alf}{,_s2}__*.json`; `scripts/read_p1.py`).

**Cost:** 2026-11-17, 14:46-17:10 wall. Card: training 1,431 s (follow arm), then a seed-2 chain of 5,288 s (two trainings plus scoring both); scoring the first follow arm 1,187 s. CPU: the re-render and the old-render comparison ~3 min, one corpus build ~1 min.

## The question

Pre-registration: `configs/mix_v5_pilot_2048_c10f.py`'s docstring (0cc2b58), written before a byte trained. One variable: the conversation source is the re-rendered `conversation_v5_2048_c6.txt`. Checked before training (probe only -- not on disk): rendering the slice with the old `corn/rendergen.py` and removing every `parts:` line from both renders gives identical files (798,511 lines each). 57,218 of the 204,188 `parts:` lines differ. The token budget, every share, the seed, alignment and the model are `nano20m_v5_pilot_2048_al`'s.

## The reads

    staged, bound (his label) | gold, of n     2048_al  al_s2   2048_alf  alf_s2
    turn2.chain_ellipsis (50)                    5|46   15|43     47|47   43|43
    tool.copy (120, gold)                        104     118       120      88
    temporal.route (400, gold)                   396     399       399     398

    memorygrid, cases of 36 a cell              2048_al  al_s2   2048_alf  alf_s2
    follow-up composed, depths 0-6 summed (252)    19      41        56       0
      at 10 / 15 / 20                            5/8/6   8/6/8     7/6/3   2/2/1
    'what about X?' labelled follow (360)           0       0       345     143
    note recalled, depths 0-6 summed (252)        206     144       123     167
      at 10 / 15 / 20                         21/15/18 14/15/15  17/13/15  21/13/6
    explicit question composed, all depths (360)  344     350       348     282
    chat-filler turns labelled follow (2,376)       0       0     1,125     643

The two controls' recall at depths 0-6 sums to 206 and 144: **finding 244's 28-30 of 36 for aligned 2048 is the high seed**. Unaligned 2048's 81 sits below both, so its direction stands.

## Hand-read

**The held-out follow-up, labelled right, still misses** (`--explain`, seed 1). "the capital of france", two chat turns, "what about spain?" -> `parts: follow`, then `web_search {"query": "the capital of france"}` -> "It's Paris." He re-issues turn 1 and never substitutes the new entity. At depth 10: `web_search {"query": "what about spain?"}`, the literal words. **On the lookup filler** he composes from the *nearest* lookup's frame: "the currency of peru", then "what about italy?" -> `the currency of italy` -> "italy's currency is the euro." That is a defensible reading, and the instrument scores it "composed off a filler" (40 cases on seed 1, 12 on the control). Seed 2 of the follow arm is a weaker model across the board. It sends "the population of japan" to `resolve_date` (the 60 turn-1 failures), and its explicit control reads 282 against 344-350. Under `ask` it sends "what about spain?" to `resolve_date {"expression": "the spainty"}`.

**The surprise that triggered seed 2 was two things, neither of them recall:**
- **One note, seed 1 only.** "note down fix the kitchen tap" saved its text as `parts: note`, copying the line above. That is 60 cases.
- **A routing habit both arms show.** "what did I write down **first**?" was routed to `resolve_date` 90 times on seed 1, and 77 times on the control's seed 2.

**The label on acknowledgements.** The 1.0 conversation slice holds no "got it", "great" or "cheers" at all. Its `chat` turns are SODA lines, note read-backs and "Thank you." After the fix, `follow` is the slice's commonest label: 73,518 of 204,188, 36%. On a short turn he has never seen, after a question, he now reaches for `follow`. On seed 1, "got it" -> `parts: follow` -> "It says buy oat milk.", and in another case "It says fraying."

**`tool.copy` is item noise.** The misses cluster on "the discoverer of penicillin", read as "Danandming" on the control's seed 1 and as "Orlosk" on the follow arm's seed 2. Runs range from 0 to 32 misses with no arm pattern.

## Against the pre-registration, as written

    target  composed 12+ of 36 at depths 0-6     no: seed 1 at depth 0 only (15); seed 2 0 everywhere
            above control at 10/15/20             no
            chain_ellipsis bound 25+               yes, both seeds (47, 43 against 5, 15)
    kill    composed within 4 everywhere AND       not met: chain_ellipsis is far above 15
            chain_ellipsis under 15
    cost    recall down >5 at 3+ depths            seed 1 by the letter; seed 2 not. Traced to one
                                                   note and a shared routing habit -- not a cost
    copy    unchanged by outcome                   yes: item-clustered misses on both arms

**The fix is right and keeps**: the corpus now says what its generator meant, and he learns it, on the corpus's own forms. **The prediction that a right label would carry an unseen wording to the composed call is wrong.** The label generalises to "what about X?"; the substitution does not. The next lever is the one finding 244 named, now with the label out of the way: variety of follow-up *wordings* ("what about X?", "and X?", "how about X?", a bare "X?") so the substitution is learned on more than the slice's few carriers. **A second lever the fix opened**: acknowledgement turns labelled `chat` mid-conversation, so the commonest label is not the default on a short unseen turn (memory: diversity denies shortcuts).

## What this is, and is not

Two seeds an arm, nano, one fix. Both instruments (`probe_a2.py`'s staging and memorygrid through a v5 server) are hand-built, so these are bounds (rule 28). The seed spread is wide: the controls differ by 62 recalled notes and 22 composed follow-ups at depths 0-6. Any one-seed read in this family needs its partner (finding 231).
