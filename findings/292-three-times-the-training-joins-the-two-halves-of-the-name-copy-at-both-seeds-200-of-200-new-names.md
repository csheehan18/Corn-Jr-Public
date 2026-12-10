# Three times the training gives one model the whole name copy

**Full result:** Finding 291's two text-world 1Ms each learned half of copying a spelt name: seed 1337 started
names right and lost the third syllable, seed 1338 continued them right and wrote "Le" for the first. Trained
three times as long (7,287 steps, 59.7M tokens, ~1.37 passes over the same generated file), **both seeds write
all 200 never-seen three-syllable names exactly**, and all 100 met three-syllable and 100 met two-syllable
names: first syllable and later syllables right 200 of 200 at both (J1 and J2 hold at both). The halves were a
budget, not a fork. A third seed at finding 291's budget (1339) has neither half settled: first syllable right
6 of 200 ("Gugeto" for Fogeto, "Biminu" for Naminu, its wrong openers spread over Gu, Bi, Do, Zu, Ra), later
syllables 154 (J3, one half complete, fails). The attention says what joined. **At the short budget the
missing half is a missing look**: seed 1338 has no head attending to the name's first syllable at the step that
writes it (strongest 0.34), nor does seed 1339 (0.41), while the heads that continue a name attend 0.92-0.96.
Seed 1337's third-step head attends 0.94 to the right piece and still writes it wrong 38% of the time. **In
both long models one head points at the next piece of the name at every step** -- layer 1 head 0 at 0.89,
0.98 and 0.92 for the three syllables at seed 1337, layer 1 head 3 at 0.82 and 0.96 with layer 3 head 0 at
0.97 for the third at 1338. The long models still answer the world: 24 of 24 seen messages at both seeds,
read by hand. They have lost variety in their first sentence: every good-news reply but the pets' opens "That
is so good to hear!" (14 of 16) at one seed and "That is wonderful!" (14 of 16) at the other. Prediction right on
seed 1337, wrong on seed 1338 (I expected it to keep "Le") and on J3.

**Cost:** 2026-11-30, 19:21 to 19:30 by the commit clock. Training 25 s (seed 1339), 57 s and 58 s (the long
seeds) on the 3080, uncontended; the name probe and the attention read seconds on CPU across five models; the
48 seen replies read by hand in ~3 minutes. Registered ETA ~2 minutes a long seed and ~20 minutes of reading:
inside both.

**The question** (finding 291): is the split -- one seed starts names, the other continues them -- a budget,
each half learned and the other on its way, or a fork, whichever move a seed finds first it keeps? The owner
said go on a third seed and a longer run.

## The arms

`configs/nano1m_textworld3_long.py` (its docstring is the pre-registration for all three) and
`nano1m_textworld3_long_seed2.py`: finding 291's shape, lr, data and tokenizer, 3x the steps on
`configs/mix_textworld3_long.py`, which reads the generated file to 59.7M tokens with `repeat=True`, so a
three-syllable name is met about twice. Their validation tail is inside the repeated file and the val loss is
not read. `nano1m_textworld3_seed3.py`: seed 1339 at finding 291's budget. The probes read each run's best
checkpoint as findings 289-291 did; seed 1338's long run kept step 5,500 of 7,287.

## The read

`scripts/probe_textworld_why.py copy3 <arms>` (finding 291's name probe; `evals/results/textworld3_why__copy292.json`):

| | new 3-syllable exact (200) | first syllable right | later syllables right | met 3 (100) | met 2 (100) |
|---|---|---|---|---|---|
| 291, seed 1337 | 123 | 200 | 123 | 57 | 100 |
| 291, seed 1338 | 5 | 5 | 200 | 3 | 3 |
| seed 1339 | 6 | 6 | 154 | 6 | 2 |
| long, seed 1337 | 200 | 200 | 200 | 100 | 100 |
| long, seed 1338 | 200 | 200 | 200 | 100 | 100 |

`look3 <arms>` (`textworld3_why__look292.json`): the same 200 new names, the reply forced through the name, and
at the step that writes each syllable the mean attention to that syllable's place in the message, the strongest
head and, beside it, how often the step's top choice is right.

| | start: right / strongest head | 2nd: right / head | 3rd: right / head |
|---|---|---|---|
| 291, seed 1337 | 200 / L0H2 0.92 | 199 / L2H3 0.93 | 124 / L3H2 0.94 |
| 291, seed 1338 | 5 / L3H0 0.34 | 200 / L1H2 0.93 | 200 / L3H0 0.92 |
| seed 1339 | 6 / L1H3 0.41 | 197 / L3H2 0.94 | 170 / L3H2 0.96 |
| long, seed 1337 | 200 / L1H0 0.89 | 200 / L1H0 0.98 | 200 / L1H0 0.92 |
| long, seed 1338 | 200 / L1H3 0.82 | 200 / L1H3 0.96 | 200 / L3H0 0.97 |

Raw greedy names were read before the counts: the long seeds write "Binima", "Fogeto", "Naminu" back as given;
seed 1339 writes "Lenige", "Gugeto", "Biminu".

## What it means

**Copying a never-seen name is learnable by a 1M in about 60M tokens of a world built for it, at two seeds of
two.** The short budget left each seed partway, on different sides; both finish.

**Starting a name is the late move.** Two of three short seeds have no head that finds a name's first piece:
nothing written yet points at it, so it must be found by what it is (the capitalised piece after the species)
rather than by what came before. The continuing move -- look at the piece after the one just written -- appears in
all three short seeds. The long models do both with one head, which suggests the start became a case of the
same pointer once that head learned where a name begins.

**The cost was variety.** Each long seed collapsed its good-news opener onto one of the seven it was taught.
That is a second budget effect running the other way, and it matters for what the owner wants of the voice:
longer training sharpened the copy and flattened the speech.

**What it does not say.** Whether the joining needs the repeats (the long runs met each name about twice;
finding 291 found met names copied no better than new ones, at the short budget). Whether one head truly does
both moves or a second carries part (the second-strongest heads read 0.22-0.91). Two long seeds.

**Corrected by finding 293 (same day):** the single opener is greedy decoding, not lost variety. The long
models' odds over the opening pool are as even as the short models', and sampled at 0.7 they open with 15
distinct phrases while copying 200 and 199 of 200 new names.
