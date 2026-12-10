# Three sizes of word kinds bring the counted net near the 260M

**Full result:** Finding 255's 1,024 classes are one size for every job. Two more class sets from the same vectors -- **coarse** (the 32 commonest words alone, 96 classes; 128 in all) with all-class runs of two to six words, and **fine** (256 alone, 3,840 classes; 4,096 in all) with runs of two to four -- each table voting with one learned weight a match state, from zero, lift the counted net on the confirm halves from 0.375 / 0.265 to **0.389 / 0.281** on the 400M-word slice (web +1.6, paired 196 : 115, p 5e-06; mix +1.4) and from 0.435 / 0.338 to **0.486 / 0.412** on 1.2B (web +7.4, 497 : 125, p 2e-53; mix +5.1, 370 : 113). The pre-registered gate holds (web +0.5 with a sign test); the 1.2B gain is five times the 400M one, and +8.3 where no run was met, +9.6 on the rarer words. The coarse runs of five and six took the largest new weights, as predicted; that they would be largest where no run was met did not hold. **On text no read had touched** -- the 39 blocks halfway between the usual forty -- the saved values read 0.482 / 0.421 against 0.479 / 0.415 on the usual blocks, so many reads of the same places did not inflate the result. **On those fresh places, against trained models** (each given the 128 pieces before the place, greedy, its first piece chosen among pieces that start a word, as the net is told a word comes next): the 260M trained on the same text reads **0.521 / 0.373**, the 20M and 5M trained on other text 0.390 / 0.253 and 0.350 / 0.219. The net is 3.9 points under the 260M on mix and 4.8 over it on web, and the web lead lives where the net met a run of three or four (0.487 against 0.385, 0.463 against 0.380); where no run was met the 260M leads, 0.388 against 0.319 on mix and 0.341 against 0.327 on web. Read by hand, part of the web lead is recall of pages that sit in the counted text. The right word is in the net's top 5 at 0.73 / 0.66 of places and its top 64 at **0.90 / 0.85**.

**Cost:** 2026-11-20, one sitting, on the owner's go ("Try several group sizes at once", then "Yes run it on a fresh set", then "let's do it all"). The group sizes were **pre-registered** in `scripts/booknet/patterns.py`'s docstring before either class set was built; the fresh read and the model comparison were not. Card under the lock, from each run's print: row X2 76 s; coarse classes and five tables 31 s and fine 7 s on 400M, 96 s and 74 s on 1.2B; the 400M comparison 247 s; the 1.2B comparison 408 s; each fresh or usual read about 290 s of parts and 15 s a book, the 260M 564 s for two sets, the 20M 65 s, the 5M 18 s.

**The question** (owner, 2026-11-20: "Try several group sizes at once";
"Seems like we've made substantial progress quickly" -- the fresh read was
the check on that -- and, on whether a small attention head over the net
could chat, where it stands against the trained models on the same places).

## The instruments

    scripts/booknet/patterns.py   LEVELS: mid (1,024), coarse (128), fine (4,096); --check is row X2
    scripts/booknet/tune.py       --levels (control: coarse and fine held at zero); --fresh; --values; --models
    scripts/probe_booknet_fast.py held_out(fresh=True); model_read(word_start=True)

Row X2, the gate: every new table equals a plain loop on 300,000 words and two
builds of each class set are identical. It held. The tuning cache keeps whole
counts under 32,768 as int16 and the rest exactly beside them, checked by
reading the first batch of every table group back; the float32 cache of
seventeen tables on 1.2B outgrew host memory and its guard stopped the first
launch. None of this is a guard (rule 28): the numbers are bounds.

## The reads, on confirm (mix / web, next word right)

    400M slice
      control, coarse and fine held at zero         0.375 / 0.265   = finding 255's arm
      arm, all fourteen pattern weights free         0.389 / 0.281   web 196 : 115, mix 183 : 112
        no run met                                   0.212 -> 0.239
        the commonest 256 / the rest                 +1.0 / +2.1

    1.2B slice
      control                                        0.435 / 0.338   = finding 255's arm
      arm                                            0.486 / 0.412   web 497 : 125, mix 370 : 113
        a run of four met (41 %)                     0.498 -> 0.534
        a run of three, not four (25 %)              0.369 -> 0.448
        a run of two only (19 %)                     0.279 -> 0.365
        no run met (14 %)                            0.238 -> 0.321
        the commonest 256 / the rest                 +3.4 / +9.6

    against the pre-registration
      X2  builders and class sets                    holds
      G   web +0.5 with a sign test                  holds (+1.6; predicted +0.5 to +1.5, larger on 1.2B)
      N2  no run met                                 +2.7 (predicted +1 to +3)
      M2  mix                                        +1.4
      L2  1.2B                                       web +7.4, mix +5.1
      coarse long runs over fine tables              held (k5, k6 0.32-0.46 in every state)
      weights largest where no run met               did not hold

Read by hand: coarse classes are broad (tree, plants, forest, leaves; disease,
infection, virus, vaccine; sun, earth, star, planet), fine ones narrow (legal,
executive, administrative, judicial, regulatory; boiling, boil, chill). Two
coarse classes are the invented place names of the generated slices. The
changed guesses read are mostly grammar ("the colonists ____ that", "we're
all ____ getting", "spot spot ____ loved").

## Fresh text

Every place of both halves (10,000 a set), the saved values, no tuning:

                                       usual blocks     fresh blocks
    finding 254's best                 0.412 / 0.294    0.410 / 0.298
    + 1,024 classes (finding 255)      0.434 / 0.335    0.435 / 0.342
    + coarse and fine                  0.479 / 0.415    0.482 / 0.421

On fresh text the coarse and fine levels add +4.7 / +7.9 (748 : 277,
1029 : 241), against +4.5 / +8.0 on the usual blocks. Fresh blocks rule out
fitting the places; they do not rule out recall, since copied web pages sit
in both the counted text and every part of the held-out file.

## Against trained models, fresh places

    the net (1.2B, three levels)                          0.482 / 0.421
    corn_jr_260m_v4 (this text), first piece a word start  0.521 / 0.373   mix 1703 : 1308, web 1276 : 1760
      the same, unrestricted                               0.500 / 0.351
    nano20m_v3_webblend (other text), word start           0.390 / 0.253
    nano5m_v3_webblend (other text), unrestricted          0.350 / 0.219

    by the net's match state, the 260M with word starts (net / 260M)
                        a run of four    three, not four    two only       no run
      mix               0.561 / 0.619    0.441 / 0.413      0.365 / 0.415  0.319 / 0.388
      web               0.487 / 0.385    0.463 / 0.380      0.350 / 0.370  0.327 / 0.341

The net's web lead is where it met a run of three or four. Read by hand, some
of those wins are recitals ("parnell's irish party won seats exactly the
____ (separation)"); others are plain sense ("it uses a ____ (radioactive)"
after "internal radiotherapy"). Where generalisation is all there is -- no
run met, or only a run of two -- the 260M leads on both. The models see 128
pieces (about a hundred words) and the net's copy reads 500 words back; with
word starts the 260M still had no word at the place at 72 and 167 of 10,000
(the 20M 208 and 362), unread.

## What it licenses

* **Class size is a ladder, like run length.** Coarse classes carry long
  runs, and those runs carried the gain; it grows steeply with the text.
* **The counted net is near the 260M on the 260M's own text, by this
  measure.** Under it by 3.9 on mix, over it by 4.8 on web, built from
  1.2B of the 5B tokens in minutes.
* **The trained model still owns generalisation.** Where the net met no run
  it is 7 points under on mix and 1.4 on web; part of its web lead is
  memory of pages.
* **A chooser over the net's shortlist has room.** The right word is in its
  top 64 at 0.90 / 0.85, against 0.48 / 0.42 for its first guess.

**What it does not settle.** Conversation: no chat text was read and nothing
was generated. How much of the web lead is recall, place by place. The 260M
with its full 512-piece view. Better classes than k-means on one side's
vectors. Whether a small attention model choosing from the net's shortlist
gets near the 260M (owner's next question, 2026-11-20).
