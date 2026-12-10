# Voting rules and rare runs lift the counted net eleven points

**Full result:** Finding 252's counted net, read on 10,000 held-out places of val.bin and 10,000 of val_web.bin (bench.py's rule), each split into a tune half and a confirm half, names the next word on the confirm halves 0.297 (mix) and 0.185 (web) as it shipped; a sequence of changes to how its counts vote, what it counts and how much text it counts, each read on confirm, ends at **0.414 / 0.297** on a 1.2-billion-word slice -- 11.7 and 11.2 points. In order of what each bought: a probability chain in place of equal votes, with the skip tables voting only where no run of three or four was met (+4.3 / +3.0 on the full net, paired 622 : 256); keeping runs met 3 times in place of 80 and 20, which finding 252's memory cap had forced (an even 400M-word slice reads 0.337 / 0.226 under that rule, against the full net's 0.340 / 0.215, at two thirds of its size); copy -- what followed the last word earlier in the passage, reading up to 500 words back (+0.6 to +1.0); a run of two and two gap tables summed out of the runs of three; sixteen conversion values learned by gradient descent, one set for each length of match (0.347 / 0.229 -> 0.350 / 0.243 at 50 words of copy, paired 399 : 316); runs of five and six words (+0.9 to +2.2 on mix, web flat); and more text, which keeps paying once rare runs are kept -- tuned, 400M 0.356 / 0.249, 800M 0.380 / 0.259, 1.2B 0.392 / 0.291, 1.6B 0.404 / 0.308. **That revises finding 252's licence**: "more text is not what the counted net is short of" held only because its runs were thresholded at 80; at a threshold of 3, 4x the text is worth 4.8 points on mix. What did nothing: swapping a similar word into a run (the neighbours are good -- dog: cat, frog, duck; paris: berlin, vienna), low-rank vectors of the tables, copy on three-word matches, and twenty finer match states, which fit the tune half and not confirm; a whole-passage topic pull cost 1.5 to 4.8 points. **The web gain carries recall**: where a run of four met under ten times names the word, it is right 0.32 at 400M and 800M, 0.44 at 1.2B and 0.50 at 1.6B, and those places read by hand are copied pages, so val_web holds text near the training text; by that excess about 2 of 1.6B's web points are recall. Writing, the tuned recipe stays on its subject longer and looped until copy was made to read the prompt only and a repeat penalty added (three-word phrases repeated 8.9% -> 2.0%, the shipped recipe 3.4%); it still leaves its subject within about twenty words.

**Cost:** one sitting on 2026-11-19, after finding 253, on the owner's say-so step by step and **not pre-registered**: the rows below were chosen as the session went, and only the confirm/tune split (fixed before the first rule was scored, `np.random.default_rng(11)`) stands between them and selection. Card under the lock, from each run's own print: rule sets 6 to 17 s each on the slice nets and 247 s for set 4 on the full net; a tuning 30 to 45 s on the 400M and 800M slices, 174 s on 1.6B, 540 s for 1.2B with its runs of five and six built (180 s of it); slice builds 1.4 s (74M words) to 21.2 s (1.6B). Wall clock was not recorded.

**The question** (owner, 2026-11-19, in turn: "Are we able to try a bunch of
rules before we convert it to a neural net to see if we can improve it?";
"Try 25 new rules ... stack ones that were close"; "test 25 more rules and
get creative ... just about connect patterns"; "I think our conversion values
could be tuned with an algo"; "Continue to connect patterns yourself").
Finding 252 built the net by counting and scored it with a recipe nobody had
tuned: every table added a clamped log ratio of seen to expected, equally
weighted, with a hand-set 0.1, -3 and 0.25.

## The instruments

    scripts/booknet/compress.py   token file -> word stream (cached) -> net -> one file; `try` writes with it
    scripts/booknet/rules.py      many guessing rules over a saved net, one pass, tune and confirm halves
    scripts/booknet/tune.py       the conversion values by gradient descent on the tune halves

`rules.py` rebuilds the shipped recipe from the parts it hands every rule
and stops unless it equals `Net.score` (largest difference 3.8e-06 on the
full net, 1.9e-06 on the slices). `tune.py` starts from the hand-set values
and checks they give `rules.py`'s number for that recipe exactly (0.347 /
0.229 on the 400M slice, every time). The runs of five and six
(`rules.build_long`, 48-bit hashed keys) equal a plain loop's on 300,000
words in three pieces. The chunked build of the derived tables gives the
400M numbers unchanged. None of these is a guard (rule 28): every number
below is a bound through these files.

## The reads, on confirm (mix / web, next word right)

    the full net (2.81B words, runs kept at 80 / 20)
      the shipped recipe                                         0.297 / 0.185
      only the longest met run votes                             0.328 / 0.201
      a probability chain (Witten-Bell) + skip tables            0.328 / 0.212   paired 495 : 205
      ... the skip tables only where no run met (the gate)       0.340 / 0.215   paired 622 : 256
      gate + further words at 0.4 (best of ten stacks)           0.342 / 0.216   within chance of the gate
      gate + copy at 1.0                                         0.346 / 0.217

    an even 400M-word slice, runs kept at 3
      the shipped recipe                                         0.305 / 0.199
      the gate                                                   0.337 / 0.226
      + copy, run of two as a level, gaps                        0.347 / 0.229
      sixteen values tuned, shared                               0.347 / 0.236   paired 273 : 239
      sixty-four values tuned, a set a match length              0.350 / 0.243   paired 399 : 316
      ... copy reading 200 / 500 / 1,500 words back              0.353 / 0.246, 0.356 / 0.249, 0.357 / 0.249
      ... + copy on three-word matches                           0.356 / 0.250
      ... twenty finer states (tune 0.362)                       0.357 / 0.249
      ... + runs of five and six                                 0.365 / 0.251

    tuned by match length, copy 500 back: more text
      74M  (0.30 GB)  gate only                                  0.310 / 0.190
      400M (1.41 GB)                                             0.356 / 0.249
      800M (2.58 GB)                                             0.380 / 0.259
      1.2B (3.88 GB)                                             0.392 / 0.291
      1.2B + runs of five and six                                0.414 / 0.297
      1.6B, runs kept at 6 (the default memory cap)              0.378 / 0.276
      1.6B (5.01 GB), runs kept at 3 (cap raised to 950M)        0.404 / 0.308

**What did nothing or hurt** (400M slice unless named): similar-word runs
of three and four, 0.337 / 0.225 against the gate's 0.337 / 0.226; low-rank
votes at 1-6 back, 0.334 to 0.337; the -3 floor (1 place in 10,000); trust,
discount size and skip smoothing; a Kneser-Ney base, decaying further
weights and every stack holding either; two back as a chain level (-1.3 on
web, full net); memory at 1.0 (-1.4); a whole-passage topic pull, -1.6 to
-4.8 at 0.5 and worse at 1.0. The neighbours that fed the swaps read well
by hand (river: valley, lake, creek; three: four, two, six; quickly: slowly,
rapidly); the net already holds the exact run wherever a swap would find
one.

**What the tuning learned.** Copy's weight climbs as the match shortens --
copy one word 1.36 where a run of four was met, 2.4 to 2.6 where none was --
and with a run of three met the far skip tables still earn 0.23 to 0.43, so
the gate was too strict there; with four met the near ones go to zero.
Matches more than fifty words back earn their own copy weight (0.8 to 3.3).
Cross-entropy falls 7 to 9 % with every tuning while the top guess moves a
point or less: the counts were close to their best first guess already, and
the tuning mostly fixes how sure the net is.

## The recall in the web number

    where a run of four met under ten times names the word (web, confirm)
      400M   7.4% of places, right 0.32      1.2B  10.5%, right 0.44
      800M   9.3%,           right 0.32      1.6B  11.5%, right 0.50

Runs met ten or more times stay at 0.29 to 0.30 across all four. Twelve of
the 1.6B places, read by hand, are passages a page would carry verbatim: a
rights declaration ("whether of ____" himself), a quote, a textbook's
"divergent thinking involves creative generation of multiple answers to a
____", a form's "fill in the non binding form at the top and we will ____".
So val_web holds pages near pages the slice holds, the larger slices meet
more of them, and the excess over 0.32 -- about 1.3 points at 1.2B and 2.1
at 1.6B -- is recall, not reading. The mix gains do not show the jump. This
is one indirect read; a direct one would look up val_web's long runs in the
training text.

## The writing

On six prompts, by hand: the tuned recipe stays on its subject where the
shipped one leaves it within ten words ("the best way to cook rice is" ->
"cooked perfectly" against "the first stage of labour force";
photosynthesis -> "use energy from the sun ... chloroplasts" against "the
battle of gettysburg"), and it loops, because copy read its own output
("km mi mph miles km mi mph"). Copy now reads the prompt only and a word
loses 1.0 x log(1 + times written). On twenty prompts of forty words:

    three-word phrases repeated / distinct words
      the shipped recipe                         3.4% / 82.1%
      tuned, copy reading its own words          8.9% / 70.4%
      tuned, copy reading the prompt only        2.9% / 72.1%
      ... + the repeat penalty at 1.0            2.0% / 80.7%

Every way of writing still leaves its subject within about twenty words,
often for the story and chat register a slice of this mix is full of.

## What it licenses

* **How counts vote was worth as much as the text.** One rule -- a weak
  table may not outvote an exact match -- bought four points for nothing.
* **Finding 252's licence is revised.** More text pays as long as rare runs
  survive: the threshold, not the text, made 252 flat. At 1.6B the default
  cap takes runs to 6 meetings and costs more than the 400M words buy.
* **Counting does not generalise across similar words; copy does carry.**
  Every rule that moved a pattern to a word it was never met with added
  nothing; reading what this passage already said added a point, and
  matters most where the net has least.
* **The ceiling is the places with no run**, 11 to 23 % of them, which read
  0.13 to 0.21 under every recipe.

**What it does not settle.** How far under the trained 260M any of this is
on these places (the owner chose the nets alone). The 1.6B net with runs of
five and six (not run). How much of the mix number is recital of the
generated slices, which the mix gains suggest less of than web but no read
separated. The writing beyond eleven prompts read by hand. Every row was
chosen in the session, without a pre-registration, and read through
unguarded instruments: the numbers are bounds.
