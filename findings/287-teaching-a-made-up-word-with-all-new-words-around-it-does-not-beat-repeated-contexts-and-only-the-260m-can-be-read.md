# All-new words around a made-up word do not teach it better

**Full result:** The owner's teaching rule -- every sentence of a word's lesson uses meaning words no other
sentence uses, with the word in a new place each time -- was tested on one made-up word, "blick", standing in
for "cold" in 32 real web sentences the models never read. The control lesson is 32 sentences chosen to repeat
each other ("hot and blick water" in 26 of them). **The question can only be asked of the 260M.** With real
words in blick's place on the untouched models, "chilly" lands nearest "cold" on 24 of 24 frames at 260M and on
0 to 2 at 5M and 20M; the base's own "cold" fits 22 of 24 test pairs at 260M and 10 to 16 at the small sizes.
So the 5M rounds (1 and 2) read nothing, and the read is the 260M's. **At ten sightings on the 260M, the rule
does not win.** The repeated lesson leads on both scores (fit +0.52 against +0.10 to +0.12; blick reading
closer to cold than to six other adjectives, margin +0.06 against -0.08), but most of its fit lead sits on the
4 of 24 test pairs that share its words (drink, water, milk, heater). A blind hand-read of 240 free
continuations, labelled before unblinding, finds **the repeated lesson writes blick as cold more often (46 of
120 against 34) and as something else more often (17 against 10)**; the rule's copy says nothing about the
word more often (76 against 57). When either copy commits, it is right about three times in four (77% and
73%). Neither recites a lesson line at ten sightings; both do at twenty-five. Pre-registered guess: the rule
ahead in what he writes. Wrong. One base, so the two "seeds" are two teaching orders, and 172 of the 240 lines
are identical across them: this is one replicate.

**Cost:** 2026-11-30, 16:32 to 17:05 by the clock. GPU 600 s in six jobs through `gpu.py` (5M rounds 46 s and
68 s, instrument checks 47 s and 65 s, the 260M curve 280 s, the blind decodes 95 s); mining 7 s a draw, eight
draws while the sense filter was fixed by hand; the blind read of 240 lines ~10 minutes.

**The question** (owner, 2026-11-30): "each new word we try to teach has to have completely new words and
different positions of that word". If the taught word is the only thing a lesson's sentences share,
memorising the sentences should cost more than learning the word, and the word should be what he keeps.
GENERATORS.md D11 is the same idea at five forms a meaning; this pushes it to its limit, on a word with no
prior at all. Jean Berko's 1958 "wug" test is the same move with children.

## What was built

`scripts/probe_blick.py`, its docstring the design and every round's pre-registration.

* **The word.** "blick" is two pieces in bpe8k (" bl" + "ick"), both known only inside other words. "cold" is
  one piece.
* **The lessons** (`evals/results/blick__lessons.json`). Sentences with "cold" in its temperature sense, from
  the web_plain file past 2.0 GB (the blend read about the first 130 MB), "cold" swapped for "blick". Four
  rounds of hand-reading kept finding a new idiom ("the trail goes cold", "cold selling", "a bad cold"), so a
  sentence must also carry a temperature cue of its own; under the rule each cue is a meaning word and may
  appear once, so the idea recurs while no word does. No sentence holds "colder" or "coldness".
  * spread: 32 sentences, 206 meaning words, **0 repeated**, the word evenly first, early, late and last
    (8 each), 14.9 words a sentence.
  * clustered: each sentence the one sharing most with those already chosen; 274 meaning words, 180 distinct
    (water in 32 sentences, hot in 26), the word mostly late (6 / 6 / 14 / 6), 17.8 words a sentence.
* **The teaching.** A copy of the base per lesson; each step 8 ordinary 512-token windows from the 5M blend
  plus the whole lesson in a fresh order, AdamW at the base's own end-of-run rate (3e-4 at 5M, 3e-5 at 260M),
  equal weight. A no-lesson copy beside them from round 2.
* **The reads**, hand-written before anything trained, everyday words:
  * fit: 24 minimal pairs, a frame where cold belongs and its twin where it does not; log P(blick | fits)
    minus log P(blick | not), both pieces summed.
  * after: 24 frames with a slot; the next-word distribution after blick against after cold and six other
    adjectives (hot, loud, bright, empty, heavy, sweet). Hits: frames where cold is nearest (chance 1 in 7);
    margin: mean distance to the six minus distance to cold.
  * recite: loss on the lesson's own sentences. damage: validation loss, arm minus the no-lesson copy.
  * The test words touch the lessons unevenly: 32 of 126 appear in spread once each, 21 in clustered 68 times.

## Round 1-2: the 5M reads nothing

Round 1 (100 sightings, both 5M seeds) fired its own unreadable clause: validation loss up 0.065-0.070 on all
four copies, and both lessons recited at 0.02 nats by 25 sightings. The hand-read showed lesson lines pasted
into new prompts ("I took the hood off my coat and wore it") and a base that does not know the real word ("The
water was cold, so the water was very hot"). Round 2 found the three causes:

| hole | probe | read |
|---|---|---|
| damage | no-lesson copy | +0.023 and +0.026 by step 10 against +0.061 to +0.076 with a lesson: two thirds of it is the lesson at equal weight |
| dose | reads at 1, 2, 3, 5, 10 | recite 5.0 to 1.1-1.4 nats by 10: the memorise line is inside the first ten sightings |
| instrument | real words in blick's place, untouched base | freezing 5 and 1 of 24 nearest cold, chilly 1 and 0; the base's cold fits 16 and 10 of 24 pairs. Under the registered 8 and 16: **the reads cannot see meaning at 5M** |

## Round 3: only the 260M passes the instrument

| trunk | cold fits (of 24) | chilly | freezing | icy | warm (the opposite) |
|---|---|---|---|---|---|
| 5M, two seeds | 16, 10 | 1, 0 | 5, 1 | 16, 13 | 10, 8 |
| 20M, two seeds | 15, 11 | 2, 2 | 9, 2 | 13, 13 | 14, 11 |
| 260M | **22** (+1.57 nats) | **24** | **17** | **19** | 11 |

"after" hits shown for the four words: frames of 24 where the word lands nearest cold. At the small sizes
"warm" scores like the synonyms, so the read finds "a temperature word" and not "cold"; at 260M it separates
them (warm 11 at margin +0.17, the synonyms 17-24 at +0.50 to +0.63).

The 260M, two teaching orders (1337, 1338):

| sightings | spread fit | clustered fit | spread margin | clustered margin | damage spread / clustered (order 1337) |
|---|---|---|---|---|---|
| 0 | -0.035 | -0.035 | -0.234 | -0.234 | -- |
| 3 | +0.094 / +0.099 | +0.332 / +0.329 | -0.175 / -0.181 | -0.118 / -0.118 | 0.000 / 0.001 |
| 10 | +0.115 / +0.097 | **+0.521 / +0.521** | -0.084 / -0.084 | **+0.060 / +0.068** | 0.015 / 0.015 |
| 25 | +0.054 / +0.040 | +0.553 / +0.585 | -0.012 / -0.019 | +0.068 / +0.065 | 0.027 / 0.023 |

Damage stays under 0.05 against the no-lesson copy, so the round is readable. It lands on the registered row
"clustered above on both", against my guess. The repeated lesson also moved the trunk's own word: cold's fit
went from +1.57 to +2.02 under it and stayed at +1.52 under spread.

**The fit lead is mostly four pairs.** On the 4 pairs whose frames share 3 or more uses of clustered's words
(ice in a drink, milk in the fridge, the heater, a glass of something), clustered gains +1.9 to +2.3 over the
no-lesson copy and spread +0.7 to +1.0. On the other 20, clustered +0.26 to +0.35 and spread about 0, with
item wins 8-9 to 11-12: a mean lead, not a broad one.

## Round 4: the blind read

The twelve decodes after round 3 disagreed with the scores. In spread's: "It was so blick outside that I
didn't want to go out", "When it is blick, people are more likely to stay inside", "In winter, it is very
blick and snow is very deep". In clustered's: "The opposite of hot is blick", but also "I felt blick, so I
decided to drink some water". So the text was read properly. Thirty new prompts, each copy at ten sightings,
two samples a prompt at 0.8; 240 lines shuffled with the arm hidden, each labelled before unblinding: C (blick
as cold, in words not copied from a lesson), W (as anything else), R (recites a lesson line), N (says nothing
about it). Labels and key in `evals/results/blick__blind*`.

| copy | C | W | N | R | C / (C + W) |
|---|---|---|---|---|---|
| spread, order 1337 | 18 | 5 | 37 | 0 | 0.78 |
| spread, order 1338 | 16 | 5 | 39 | 0 | 0.76 |
| clustered, order 1337 | 24 | 9 | 27 | 0 | 0.73 |
| clustered, order 1338 | 22 | 8 | 30 | 0 | 0.73 |
| **spread** | **34** | **10** | **76** | 0 | **0.77** |
| **clustered** | **46** | **17** | **57** | 0 | **0.73** |

What the W lines are differs by lesson. Clustered's wrong ones lean on its words: "everyone was blick and
sweaty", "too blick to swim, so we asked Dad to bring us some ice-cream", "blick and hot". Spread's are fewer
and scattered ("turn the blicker off", "her hands were blick, so she had to keep wiping them"). The registered
read named "C share" without saying of what: of all lines, clustered leads (38% against 28%); of committed
lines, the two are level. Neither is the rule winning.

## What it means

**The rule took away the repeated frame and did not put a stronger signal in its place.** "hot and ___ water"
twenty-six times is a definition by contrast: a 260M that knows "hot and cold water" can only fill it one way,
so the repeated lesson pins the word fast (fit at 3 sightings already +0.33). Spread's sentences each carry a
weaker, different hint, and a hint that is never repeated is never confirmed; its copy commits less often and
is no more accurate when it does. What varied between the arms was the overlap, but what decided the read
looks like **how strongly each context forces the meaning** -- which the selection did not hold equal. That is
D13's warning in a new place: a feature already in the network (here, the trunk's own "hot and cold" pair) fits
the teaching, and the lesson that offers it wins.

**What it does not say.** Not that variety is useless: the scores are one word, one base, one replicate, and
ten sightings. Not that repetition teaches meaning in general: clustered's mistakes are its own words, the
memorised-feature signature GENERATORS §5 names. And not that the small models cannot learn a word: they
cannot be *read* on one by these instruments.

**The instrument result stands on its own.** Synonym substitution on an untouched base is a minute-long check
of whether a meaning read can see meaning at all; at 5M and 20M it cannot (a synonym scores no closer to cold
than "warm" does). Any word-meaning probe at nano owes this check first.

**Next, if the owner wants it:** the same two lessons with the strength of each context held equal -- each
sentence scored by how much the untouched 260M expects "cold" in its slot, both lessons drawn to the same
spread of that score -- so overlap is the only thing that differs. Mining reuses this script's pool; about five
minutes of GPU.
