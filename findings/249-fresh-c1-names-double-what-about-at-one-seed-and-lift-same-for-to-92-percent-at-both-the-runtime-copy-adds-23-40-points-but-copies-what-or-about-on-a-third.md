# Fresh names lift follow-ups at one seed; the copy grabs "what"

**Full result:** both of finding 248's levers, read on a wider grid. The levers are fresh compose names in C1 (the weights) and the runtime's ban-plus-copy (`--follow-copy`). The grid is `harness/memorygrid.py --wide`: 60 place pairs, 420 cases a serve, where the old grid had 12.

**The weights are split.** On "what about X?", a carrier held out of C1, seed 1 composes **246 of 420 against the control's 120** (+30 points; the bar was 15). Seed 2 composes **70 against 107**.

Seed 2's loss is not on the follow-up. That arm sends a third of its *first*, explicit questions to the date tool ("the capital of france" → `resolve_date`). On the cases it can be scored on, it reads 70 of 287 (24%) against the control's 25%. That is flat, not worse.

On a trained carrier ("same for X?") the fresh arm reads **92% and 93% of scorable cases at both seeds**, against 52% and 56%. That carrier was not the registered row.

**The runtime copy is a win with its registered cost.** It lifts the control 120 → 289 and 107 → 204 (+40 and +23 points; the bar was 20). But the copied span is the new place on only 71% and 52% of fires (the bar was 80%). The rest is the carrier's own word, "the official language of about" or "the population of what", on 29% and 48% (the cost line was 10%). **Fixed the same evening, on the owner's word:** a copy that may not start on a common word (one bpe8k holds whole among its first 2,000 ids, a threshold read off C1, not the grid) copies the new place on every fire at all four arms and the carrier on none. It composes **355 and 270 of 420** on the control (+56 and +39 points over no copy), and 328 and 228 on the fresh arm.

**Forced off the old name, his second choice is still mostly not the new place.** It is the new place on 30% and 23% of fires, against the control's 9% and 13%. On seed 1 the commonest second choice is the old name spelled around the ban ("theustria"), where the control invents a generator name ("Halalvmar").

**The holds are split, one per seed, and both are the same misroute: a non-date ask sent to the date tool.**
- Seed 1: "what did I write down first?" is routed to the date tool on 167 of 180 cases. Note recall at depths 0-6 falls from 138 to 83 of 252.
- Seed 2: explicit questions fall from 311 to 205 of 360.

Seed 1338's finding-247 control (`ale_s2`, 253 of 360 explicit) already leaned this way.

**Cost:** 2026-11-19. Card: the chain ran 17:14-19:32 (8,292 s) -- two trainings, score_p1 on both, 15 wide serves of ~2.3 min. CPU: C1 rebuild, render and prepare ~5 min; the smoke serve and its amendment ~10 min; the hand read ~30 min.

## The question

The pre-registration is `configs/mix_v5_pilot_2048_c10h.py`'s docstring, committed before a byte trained (bf050f8). It records one amendment from a smoke serve, made before the arms trained: the copy was made case-exact.

The owner asked what the follow-up is missing. The read had two parts, and he said do both ("Why can't we do both 1 & 2?").

**1. Finding 248's ban showed that C1's follow slot learned a name-shape, not a copy.** C1's compose entities are 4,154 generator names, each seen 260-430 times. That makes them a set to produce, not a span to copy (Song et al. 2020).

The fix is the weights arm, `alh`/`alh_s2` (seeds 1337/1338), with `alg`/`alg_s2` as the control:
- C1 is rebuilt with `--fresh-share 0.5`, so half the compose turns carry a fresh surface: random letters, one ordinary word, or two.
- No grid country or language can be a fresh surface.

**2. Finish the ban as a copy.** That is the runtime arm, `--follow-copy`:
- Once the old name's first piece is masked, the rest of the query is held to a whole word of the person's line, case-exact.
- The frame stays his; only the entity is held.

The wide grid serves each arm on "what about X?" and on "same for X?". `alg` is served twice with the runtime off, for the spread.

## The reads

    wide grid, composed of 420            alg     alg_s2   alh     alh_s2
    "what about", runtime off             120     107      246      70
      served again (the spread)           117      --       --      --
      of the cases turn 1 answered        120/413 107/420  246/420  70/287
    "what about", ban + copy              289     204      301     178
      fires; copied the new place         140: 99  89: 46   62: 39 102: 66
      copied "what" / "about"              41      43       23      36
    "what about", ban, re-pass off        115     109      269      95
      his second choice, of fires: new    16/176  13/102   27/89   32/142
        the old name, spelled around      ~38     ~16      ~33     ~17
        an invented name                  ~106    ~70      ~28     ~93
    "same for" (trained), runtime off     213     237      388     267
      of the cases turn 1 answered        213/413 237/420  388/420 267/287

    score_p1 holds                        alg     alg_s2   alh     alh_s2
    turn2.chain_ellipsis (50)            45|45    45|45    46|46    46|46
    tool.copy (120)                       120      120      120      120
    temporal.route (400)                  399      396      398      398
    explicit question composed (360)      330      311      340      205
    note recalled, depths 0-6 (252)       138      185       83      157
    follow composed, 12-pair grid (252)    52       32       63       17

These come from `evals/results/nano20m_v5_pilot_2048_{alg,alg_s2,alh,alh_s2}__memorygrid_wide_*.json` and `..._{alh,alh_s2}__{p1,p1_items,memorygrid}.json`, read with `scripts/read_p1.py`.

The second-choice classes come from a crude suffix test, so the `~` counts are bounds; the `new` counts are exact. Copied-span counts are taken over fires whose query held a span. A fire that ended the query without one is counted in neither column.

## Against the pre-registration, as written

    weights win     +63 of 420 at both seeds        seed 1 yes (+126); seed 2 no (-37):
                                                    SPLIT (finding 231: two more seeds
                                                    before it is called real)
    weights null    under spread (3) + 5 points     seed 2 only
    weights also    second choice the new place     no: 30% and 23% (control 9%, 13%)
                    on most fires
    runtime win     +20 points at both, and the     composed yes (+40, +23); the 80% no
                    new place on 80%+ of fires      (71%, 52%)
    runtime cost    a non-entity span on 10%+ of    MET at both: 29%, 48%
                    fires at both
    holds (alh)     as finding 248's, a cost if     each falls at one seed: explicit at
                    missed at both                  seed 2, recall at seed 1 -- SPLIT

## By hand

**The fresh arm's follow-up, when it composes, is the plain move.** Under `last: the capital of brazil`, "what about kenya?" searches `the capital of kenya`. All 246 of seed 1's composed calls on "what about" are exactly the frame with the name swapped; none adds a word. A sampled read across depths matched: the misses there were the line re-issued unswapped.

**The copy's misses are the carrier.** In "what about romania?", the words "what" and "about" are word-bounded spans of the person's line just as "romania" is. When his first piece after the frame is " what" or " about", the mask allows it.

The case-exact amendment closed his capitalised-name route (" W" + "hat"). It cannot close this one: the carrier is lower-case like the name.

**Where the copy misses, the weights still pick the carrier word.** Seed 1 copies the carrier on 23 of 62 fires; the control does on 41 of 140. The copy constrains which span, never which word; that is still his choice. Finding 187 says the same: he learns to copy one, never which.

**The date-tool misroute** is one shape on both seeds. The tool call is `resolve_date` with the ask as its expression, or a fragment of it ("a couple of days", "last"), and the reply is "Sorry, what date was that?".
- Seed 2 does it on turn 1 after the grid's `what day is it` seed turn, on 19 of the 60 old places in every depth.
- Seed 1 does it on "what did I write down first?".

The fresh pool has 29 date words in its 964 (`today`, `tomorrow`, `monday`, `weekend`). That puts "what about tomorrow?" into a compose turn that searches, beside C1's own date follow-ups that resolve. **That is a suspect, not a cause.** The control seed 1338 (`ale_s2`) misroutes turn 1 too, at 30 of 36 per cell on score_p1's follow rows. The check that would separate them is to rebuild with the date words held.

## The copy, fixed (after the read, owner: "Fix the copy")

The miss was which span, so the rule is about the span: the copy may not
*start* on a common word -- a word bpe8k holds whole, space-led, among its
first 2,000 ids (`corn/grammar.py` `COPY_COMMON_RANK`). No word list: "about"
is held out of C1, so no list of trained carrier words could have named it.
The threshold was read off C1 before any serve: on its 53,594 follow lookups
(54,524 in the fresh build) the rule refuses the true name's first word on
0.58% (1.47%) and covers 78.9% of the line's other words; 1,000 covers 57.7%,
3,000 refuses 6.75% of names. The cost is a name that begins with one ("new
zealand" copies from "zealand"). `check_grammar.py` holds that " what" and
" about" cannot start the copy and that "Kenya" still can; a planted
threshold of 0 fails it. One serve per arm, "what about", wide grid:

    "what about", composed of 420         alg     alg_s2   alh     alh_s2
    runtime off                           120     107      246      70
    plain copy (above)                    289     204      301     178
    copy, no common start                 355     270      328     228
      copied span the new place           every fire, all four; the carrier on none
      of the cases turn 1 answered        355/413 270/420  328/420 228/287

Against the runtime rows as registered, now: win (+56 and +39 points, bar
20; the new place on 100% of fires, bar 80%), cost not met (0%, line 10%).
This is a second serve of the same grid after reading the first, so it is a
fix read on its instrument, not a fresh test; the rule was set from C1 alone
to keep it honest, and the next ruler it meets should be one it has not seen.
By hand, a sample of nine across depths and frames: each is the frame with the
new place ("the currency of switzerland"), and the say reads the answer back.
What is left on the control is the misses the copy never sees: the line
re-issued unswapped before the ban can bite (12 and 16), a literal search
(15 and 62), another tool (18 and 49). Not read: the trained "same for"
carrier with the copy on.

## What it licenses

1. **The fresh names are the first C1 change that moves the held-out carrier at all, on one seed: 120 → 246.** The trained carrier reaches 92-93% at both seeds where the control sits at half.

   Not licensed: calling the weights a win. That needs two more seeds of each (finding 231) and the date-word suspect held.

2. **The runtime copy is the largest single lift on the row: +40 and +23 points on the control.** But a third to a half of its fires copy the carrier. *Superseded the same evening by the section above: refusing a common-word start takes it to +56 and +39 with no carrier copies.*

   The next version is the copy minus the person's line's carrier. Name the span that is not the frame the old query already shares, or allow only a span absent from the `last:` line's words and the ask's first word. Either one is a rule about the line, not a word list. **It is unbuilt and needs the owner's choice**, because each one decides what counts as an entity.

3. **The ban-without-copy second choice moved from invented names to the old name spelled around the mask.** He is reading the line more, and copying the right word no better. The copy pointer is still the bind's, not his (finding 147).
