# Pre-freeze data check: acks fixed, follow-ups unmoved, small talk worse

**Full result:** the 1.0 data as it stood on 2026-11-18 -- C1's ack class split into `thanks` and `ack`, C1's compose wording widened from 24 carriers to 24 + 1,714, C10's dialogue slices (SODA openings and EmpatheticDialogues, 5.32M tokens out of the unmarked SODA share) and the varied read-back ask -- trained as one nano bundle at two seeds against finding 245's follow arm. **Acknowledgements are fixed**: after "got it", "lovely" or "ok cool" his label is `chat` on 2,364 and 2,376 of 2,376 chat-filler turns, against `follow` on 1,125 and 643. **The wider wording composes nothing**: memorygrid's held-out "what about X?" composes 21 and 15 of 252 at depths 0-6, against 56 and 0, and the label it gets falls from `follow` on 345 and 143 of 360 to 144 and 125 -- so part of finding 245's label "generalising" to the unseen wording was the same short-turn default that labelled "got it" `follow`. **Small talk got worse**: on the repeat probe under the v5 head, replies that take the person's turn as the answer to his question (blind hand count) fall from 13 and 14 of 48 to 4 and 3; he turns the question back or changes the subject. Every hold row holds; recall reads 145 and 224 of 252 at depths 0-6, the higher the best any arm has read.

**Cost:** 2026-11-18, 10:13-12:20 wall. Card: smoke 82 s + 4 s; the chain 10:25-11:55 -- two trainings of 1,456 s and 1,462 s, scoring both arms 2,418 s, the repeat probe on four checkpoints 26 s. CPU: the 2048 slice rebuilt 134 s, re-rendered ~1 min, `prepare_mix` 57 s, guards ~3 min. The blind hand count of 192 replies ~10 min.

## The question

Pre-registration: `configs/mix_v5_pilot_2048_c10d.py`'s docstring (59f2a07), written before a byte trained. **A bundle, not one variable**: four corpus changes ride together, because the question was whether the 1.0 data as it stands before the freeze fixes what it was built to fix and breaks nothing. A target that moves is credited to its change only where no other change could move it. Control: `nano20m_v5_pilot_2048_alf` and `_alf_s2` (finding 245), same budget, every other share, alignment, model, iterations and seeds (1337, 1338).

## The reads

    staged, bound | gold, of n            alf     alf_s2   ald      ald_s2
    turn2.chain_ellipsis (50)            47|47    43|43    43|43    42|42
    tool.copy (120, gold)                 120      88       120      120
    temporal.route (400, gold)            399      398      398      399
    turn2.react (120, bound)              114      117      108      104    (not registered)
    turn2.reask (96, bound)                33       39       21       34    (not registered)

    memorygrid, of 36 a cell             alf     alf_s2   ald      ald_s2
    follow-up composed, depths 0-6 (252)   56        0       21       15
      at 10 / 15 / 20                    7/6/3    2/2/1    3/5/7    1/2/2
    'what about X?' labelled follow (360) 345      143      144      125
    chat fillers labelled follow (2,376) 1,125     643        0        0
    note recalled, depths 0-6 (252)       123      167      145      224
      at 10 / 15 / 20                  17/13/15  21/13/6  13/15/14 26/17/10
    explicit question composed (360)      348      282      353      337

    repeat probe, v5 head, of 48         alf     alf_s2   ald      ald_s2
    takes the turn as the answer (hand)    13       14        4        3
    repeats (the scored column)             0        5        0        8

(`evals/results/nano20m_v5_pilot_2048_{ald,ald_s2}__{p1,memorygrid}.json`,
`__repeat_v5.json` for all four; `scripts/read_p1.py`, which gained the
chat-filler line target A names; the hand count blind -- the 192 replies
shuffled with the arm hidden, marked, then unblinded.)

## Read by hand

**The acknowledgement now reads as one.** "ok cool" -> `parts: chat`, `move: ack`, "That sounds fair to me."; "lovely" -> `move: ack`, "Okay, that sounds perfect." No ack turn is labelled `follow` on either seed.

**The follow-up still misses, the same two ways.** "what about italy?" after a date turn and an ack: `parts: ask`, `web_search {"query": "what about italy?"}` -- the literal words. Or `parts: follow` and turn 1 re-issued ("the currency of peru" -> "It's the Belunthdor."). The large `other tool` count is `resolve_date` (142 and 172 cases): the runtime's seed turn is a date turn, and "what about finland?" goes to the date tool on the frame of the nearest call -- the control's second seed did it 82 times on the date kind, so it is not new.

**Small talk turns the question back.** "good, how are you?" -> "It's really nice out today.", "Yeah, it's pretty cold out today." where the control answers "Not too bad." "work was a lot" -> "What? Why?", "What did you see?" where the control says "Yes, it was a lot of work." On seed 2 all eight scored repeats are one: "work was a lot" -> "What happened?", his own turn-1 question again. The likeliest source is change 3: C10's screens remove every line where he says `I` (the listener rule, `gen_chat_dialogue_v5.py`'s docstring says so), and 62% of the slice's says are questions back -- a habit taught at 3.7% of the stream. It is a bundle: change 1 or 2 could carry part of it, and this read does not separate them.

## Against the pre-registration, as written

    target F   composed 0-6 60+ at both seeds      no: 21 and 15 -- and the kill is met
               (kill: at or under 56 on both)       (wording was not the lever)
    target A   chat fillers follow under 200        yes: 0 and 0
    target R   hand count arm +10 over control,     no, reversed: 4 and 3 against 13 and 14;
               repeats 5 or fewer                   repeats 0 and 8
    hold       chain_ellipsis 35+                   yes: 43, 42
               recall 0-6 113+                      yes: 145, 224
               explicit composed 270+               yes: 353, 337
               tool.copy, temporal.route            yes, by outcome

Not registered and noted: `turn2.react` falls 6-13 under both controls' 114-117 at both seeds, the same direction as target R.

## Cause read, post hoc (CPU only, owner's question the same day)

Counted over the files the two streams read (probe only -- data/raw is not
in git), against the record:

    the person hands the question back       hand-backs   next line answers about self
    unmarked SODA (conversational.txt)       0.08 a dialogue        40%
    chat_day_v5, chat_dialogue_v5, _ed_v5    0 of 175,919 user lines (the listener
                                             screen drops any user line with "you")
    self_v5 (C4)                             0 wellbeing hand-backs ("how are you
                                             supposed to help me" is the nearest)

    unmarked SODA in the stream              control 5,918,923 tokens   bundle 591,825

    question after his own answered question   chat_dialogue_v5 69%, _ed 40%;
                                               every say a question in 44% and 26%

**Two causes, both in change 3's share swap, not in the slices' words alone.**
(1) **The only evidence of answering "and you?" was cut by 90%.** No
turn-format file in the 1.0 data has a hand-back on the person's side, by the
listener screen's construction (2026-11-12), and C4 has none of the wellbeing
kind; the one place he saw "good, you?" answered was the unmarked SODA text,
and the bundle took C10's tokens out of it (4.09% -> 0.41%). That reads the
"good, how are you?" and "i'm alright. and you?" cases: the control says "Not
too bad.", the bundle talks about the weather or says "You're alright."
(2) **The dialogue slices teach interrogation.** Screened to listener turns,
a SODA opening's later says are questions after questions (69%); at 3.5% of
the stream that is the commonest multi-turn chat shape he reads, which reads
the "work was a lot" case ("What? Why?", "What did you see?", seed 2's eight
"What happened?") -- on top of "What? Why?" being the small model's stock
fallback (finding 205). Changes 1, 2 and 4 are not candidates: the compose
wording and the read-back ask touch tool turns only, the ack split's "No
problem." to "thanks" is in both arms alike, and EmpatheticDialogues is 0.2%.
**The root is a screen built for single replies applied to dialogue**: the
listener rule (`conversationgen.listener`) keeps a reply he could have said,
and over several turns it removes exactly the moves a conversation needs -- the
person turning to him, and him answering. Findings 208-209 bound all of it:
the 260M answers one-off messages far better than any nano, so the size of
this fall at 260M is unknown.

**The one test that separates them** (~1.5 h of card): the bundle again with
C10's tokens taken from the web share instead, so the unmarked SODA is the
control's. Small talk recovers -> cause 1; it stays down -> cause 2.

## What this is, and is not

A nano bundle at two seeds; memorygrid and the repeat probe are hand-built instruments, so every number is a bound (rule 28), and the hand count is one reader's. **What it settles for the freeze:** the ack split keeps -- it does what it was built for at both seeds and costs no hold row. The wide compose wording costs nothing measured and buys nothing; it can ride or not. **What it does not settle:** which change turned his small talk into questions back. The one-step test is the bundle without C10's dialogue slices (and, if that is clean, with SODA's openings only, since EmpatheticDialogues is 0.2% of the stream) -- one more pair of nano runs, ~1.5 h of card. **The follow-up move is now the next suspect's**: with the label right and the wording varied, "what about X?" over a chat filler still composes at 3-17% where the adjacent turn-2 row composes at 84-86% -- the turn between is what he cannot read past, which finding 244 named reach.
