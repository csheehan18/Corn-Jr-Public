# Hand-backs answered again; a chat turn between still blocks follow-ups

**Full result:** finding 246's bundle again with its four named fixes -- C10's tokens taken from the web halves so the unmarked SODA is the control's, the person's hand-back kept and answered from a hand-written pool built from parts (`corn.handback`, 728 dialogues), all-question dialogues dropped (question after his own question 69% -> 27%), and C1's bridge putting a chat turn between 47.5% of follow-ups and their lookup (29.5% before) -- trained at two nano seeds against both 245's follow arm and 246's bundle. **Small talk comes back**: replies that take the person's turn as the answer and go on (blind hand count, one written rule, all 288 replies re-marked together) read 12 and 16 of 48, against 4 and 4 for the bundle and 14 and 14 for the control -- the registered 13+ is met at one seed and missed by one at the other, so split, but the kill (8 or under at both) is far off. **On the hand-back itself it beats the control**: "good, how are you?" and "i'm alright. and you?" get an answer about himself on 10 and 12 of 16, against 5 and 6 for the control and 1 and 2 for the bundle; seed 1 writes `move: self` on 16 of 48 turns and answers in the pool's shape ("Doing fine. What's up?"). **The bridge composes nothing**: "what about X?" composes 17 and 10 of 252 at depths 0-6 -- the kill for fix 4 (21 or under at both) is met; a chat turn between in the data does not teach reading past one at this scale. Acknowledgements stay `chat`. Two hold rows each miss at one seed: recall 107 (bar 113) and explicit composed 253 (bar 270).

**Cost:** 2026-11-18. CPU 13:00-14:55 wall: the four fixes, their guards and the widened pool (C10 rebuilt ~2 min each pass, C1 at 2048 134 s, renders ~1 min, `prepare_mix` 55 s, fast sweep 322-372 s twice). Card: smoke 76 s; the chain 15:08-16:38 -- two trainings of ~24 min, scoring both 40 min, the repeat probe 12 s. The blind hand count of 288 replies ~15 min.

## The question

Pre-registration: `configs/mix_v5_pilot_2048_c10e.py`'s docstring (bbd03a1, the pool widened in ea040ae), written before a byte trained. Still a bundle: a target that moves is credited to its fix only where no other fix could move it. Controls: `nano20m_v5_pilot_2048_alf`/`_alf_s2` (finding 245) and `_ald`/`_ald_s2` (finding 246); same budget, shares, alignment, model, iterations and seeds (1337, 1338).

## The reads

    staged, bound | gold, of n            alf     alf_s2   ald      ald_s2   ale      ale_s2
    turn2.chain_ellipsis (50)            47|47    43|43    43|43    42|42    44|44    45|45
    tool.copy (120, gold)                 120      88       120      120      120      118
    temporal.route (400, gold)            399      398      398      399      398      398
    turn2.react (120, bound)              114      117      108      104      104      110   (not registered)
    turn2.reask (96, bound)                33       39       21       34       34       19   (not registered)

    memorygrid, of 36 a cell             alf     alf_s2   ald      ald_s2   ale      ale_s2
    follow-up composed, depths 0-6 (252)   56        0       21       15       17       10
      the chat filler kind alone (84)      26        0        7        7        5        8
      at 10 / 15 / 20                    7/6/3    2/2/1    3/5/7    1/2/2    2/2/3    3/3/4
    'what about X?' labelled follow (360) 345      143      144      125      262      228
    chat fillers labelled follow (2,376) 1,125     643        0        0        0       72
    note recalled, depths 0-6 (252)       123      167      145      224      107      146
    explicit question composed (360)      348      282      353      337      340      253

    repeat probe, v5 head, of 48         alf     alf_s2   ald      ald_s2   ale      ale_s2
    takes the turn as the answer (hand)    14       14        4        4       12       16
      of it, the two hand-back cases (16)   5        6        1        2       10       12
      'work was a lot' (8)                  8        8        1        0        1        4
    repeats (the scored column)             0        5        0        8        4        0
    `move: self` written                    --       --       --       --      16        0

(`evals/results/nano20m_v5_pilot_2048_{ale,ale_s2}__{p1,memorygrid,repeat_v5}.json`;
`scripts/read_p1.py`. The hand count is blind: all 288 replies of the six
checkpoints shuffled with the arm hidden, marked under one rule written before
unblinding, then unblinded. The control and bundle re-mark 14/14/4/4 where
finding 246's first pass read 13/14/4/3 -- that pass had marked two identical
replies differently. **The rule:** marked when the reply takes the person's
line as the answer to his question and goes on; not marked when it repeats his
question ("I'm good. How are you?"), misreads the line ("No, you're not"),
takes it as thanks ("No problem"), leaves the topic, or asks a question that
does not follow ("What did you see?").)

## Read by hand

**Seed 1 answers in the pool's voice.** "good, how are you?" -> "Doing fine. What's up?" four times, "Pretty good. What's up?" once, each under `move: self`; three draws say "I'm good, thanks. How are you?" -- SODA's shape, re-asking, which the pool never does. "i'm alright. and you?" -> "No, nothing. I'm fine." three times. **Seed 2 never writes `move: self`** and answers in SODA's voice instead: "Not too bad. Just a little tired.", "Good. Just hanging out." -- so on seed 2 the gain is the restored unmarked SODA (fix 1), not the pool; seed 1 shows the pool installs. The two fixes cannot be separated further in a bundle.

**"good thanks, yourself?" is read as thanks on every checkpoint, all six**: "No problem. So, what's up?", "You're welcome. You're a great person." The word "thanks" in the person's line wins over the hand-back. 0 of 48 across all arms, so nothing here moved it.

**"work was a lot" is still where he interrogates.** Seed 1 says "What did you have in mind?" on 7 of 8; seed 2 "What was it?" and "Oh, wow! Congratulations!" The control said "Yes, it was a lot of work." Dropping all-question dialogues did not bring that back; one case, eight draws.

**The follow-up misses as before, mostly by re-issuing turn 1.** On the chat filler kind the commonest outcome is `reissued turn 1` (58 and 32 of 84 at every depth), then `other tool` (the date tool on the date seed turn, as 246 read). The label moved -- `follow` on 262 and 228 of 360, up from 144 and 125 -- and the composition did not.

## Against the pre-registration, as written

    target S   hand count 13+ at both seeds         split: 12 and 16 (kill, 8 or under at
               (control 14/14, bundle 4/4)          both, far off)
    target F   composed 0-6 above 56 at both        no: 17 and 10 -- and the kill is met
               (kill: 21 or under at both)          (a chat turn between in the data does
                                                    not teach reading past one here)
    target A   chat fillers follow under 200        yes: 0 and 72
    hold       chain_ellipsis 35+                   yes: 44, 45
               recall 0-6 113+                      split: 107 and 146
               explicit composed 270+               split: 340 and 253
               tool.copy, temporal.route            yes, by outcome

No hold row is missed at both seeds, so by the registered rule there is no cost; two are missed at one seed each, which finding 231's spread does not let me call. The control's own two seeds differ by 66 on explicit and 44 on recall.

## What this is, and is not

A nano bundle at two seeds; memorygrid and the repeat probe are hand-built, so every number is a bound (rule 28), and the hand count is one reader's. **What it settles for the freeze:** the small-talk fall of finding 246 was the data, and these fixes undo most of it -- the hand-back move is now taught (seed 1 writes the pool's move and voice) and the unmarked SODA carries it on seed 2. Fixes 1-3 keep. **What it does not settle:** whether the bridge costs anything -- it bought nothing measured, and the two one-seed hold misses could be it or the spread. The follow-up past a chat turn is now ruled out as a data-shape problem at nano scale, twice (246: wording; 247: a chat turn between at 47.5%); what is left is reach at the model's size, which findings 208-209 say a nano under-reads -- the next read is the 260M, not another nano bundle. "good thanks, yourself?" read as thanks is new and unaddressed.
