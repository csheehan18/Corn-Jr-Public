# Counting runs of word kinds lifts the counted net where runs fail

**Full result:** Finding 254 left the counted net reading 0.13 to 0.21 where none of the last two to four words were ever met together, and every rule that moved an exact run to a similar word added nothing. Counting runs over **classes** does what those could not. The 256 commonest words keep a class of their own, the other 19,912 kept words go into 768 classes by k-means on the one-back table's vectors, and six tables count what exact word followed the last two, three or four words as classes (c2-c4), or the last word exact and the one to three before as classes (h2-h4); each votes with one learned weight a match state, from zero. On finding 254's best recipe for the 400M-word slice, tuned the same way with the six weights held at zero (control) and free (arm), the confirm halves read **0.365 / 0.251 -> 0.375 / 0.265** (mix / web): web +1.4 (paired 198 : 127, sign test p 9.7e-05), mix +1.0 (143 : 91), and +3.1 where no run was met (0.180 -> 0.212), with nothing where a run of four was met. On the 1.2B slice with its runs of five and six: **0.414 / 0.297 -> 0.435 / 0.338**, web +4.0 (318 : 116, p 8e-23), mix +2.1 (218 : 114), +7.2 where no run was met. Both pre-registered gates hold (web +1.0 with a sign test; no-run places +2.0); the web gain sat under its predicted +1.5 to +3.0 on 400M and over it on 1.2B. The gain is in the rarer words (+1.6 against +0.9 for the 256 commonest, 400M), as the pre-registration claimed. The tuning gave almost all the new weight to the all-class runs, largest for c3 and c4 and smallest where a run of four was met; the exact-word-plus-classes tables (h2-h4) took weights near zero or below. Two things went wrong on the way and are recorded below: the classes were first built on the card, where two builds of one net differ, and the first 400M read was on classes that no longer exist; and the 1.2B build ran 926 s because the card was full, which led to tuning from cached parts (`tune.py`, 634 s -> 65 s for the 400M comparison, identical to the paired count).

**Cost:** 2026-11-20, one sitting, on the owner's go ("okay lets build the patterns for the book"), **pre-registered** in `scripts/booknet/patterns.py`'s docstring (committed 9243275 before any pattern table was counted). Card under the lock, from each run's print: classes and six tables 15 s on 400M on the card, 80 s rebuilt on the CPU; 926 s on 1.2B with the card full, 103 s for the tables once the build ran with the net off the card; the 400M comparison 634 s, then 65 s from cached parts; the 1.2B comparison 227 s.

**The question** (owner, 2026-11-19 to 20: "My first instinct is asking what
is the books net bad at?"; "Is there a world we figure out how to tune these
weights to also pick up the pattern of words"; "okay lets build the patterns
for the book"). Finding 254: the places where no run of two, three or four
was met are 11 to 23 % of all places and the ceiling of every recipe.

## The instruments

    scripts/booknet/patterns.py   classes, the six tables, their parts at a batch of places; --check is row X
    scripts/booknet/tune.py       --patterns: control (six weights held at zero) and arm (free), same batches

Row X, the gate: on the first 300,000 words in three pieces every pattern
run met 3 times and every follower count equals a plain Python loop's, for
every table, and two builds of the classes from one net are identical. Both
held. The tuning is finding 254's (Adam on the tune halves, 12 passes, the
same seed and batch order for both); the control is checked against 254's
number for its recipe. None of this is a guard (rule 28): the numbers are
bounds through these files.

## The reads, on confirm (mix / web, next word right)

    400M slice, re-run of record (classes on the CPU)
      control, pattern weights held at zero                0.365 / 0.251   = finding 254 on this recipe
      arm, six pattern weights free                        0.375 / 0.265   paired web 198 : 127, mix 143 : 91
        no run met (19 % of places)                        0.180 -> 0.212
        a run of four met (32 %)                           0.453 -> 0.452
        the 256 commonest words as targets (54 %)          +0.9
        the rest (46 %)                                    +1.6

    1.2B slice, runs of five and six (classes on the CPU)
      control                                              0.414 / 0.297   = finding 254's best
      arm                                                  0.435 / 0.338   paired web 318 : 116, mix 218 : 114
        no run met (14 %)                                  0.166 -> 0.238

    against the pre-registration
      X  builder against a plain loop, every spec          holds
      P  web +1.0 or more with a sign test                 holds   (+1.4, p 9.7e-05; predicted +1.5 to +3.0)
      N  no run met +2.0 or more                           holds   (+3.1; predicted +3 to +6)
      W  the gain in the rest, the commonest within a point  as claimed (+1.6 / +0.9)
      M  mix                                               +1.0    (predicted +0.5 to +1.5)
      S  classes and six tables on 400M                    80 s on the CPU (predicted 30-90 s)
      L  1.2B                                              web +4.0, mix +2.1

Classes read by hand before a number was quoted: they are what they should
be, so one 1,024-class sample reads "used, known, done, covered, seen,
given, available, developed". Ten changed guesses were read in each run,
and the wins are mostly grammar (a verb form, a preposition after a verb).

## What went wrong, and what was done about it

* **The first classes were not reproducible.** Built on the card, the sums
  behind the vectors are atomic adds in no fixed order, and two builds of
  one net gave different classes. That was found after the first 400M read
  (web +1.04, mix +0.9, no-run +3.1), and the first 400M classes had already
  been deleted, so that read was on classes that no longer exist -- a
  deletion made before looking. The classes are now built on the CPU in
  double precision, `patterns.py --check` asserts two builds equal, and the
  re-run of record above replaces the first read. The first 1.2B read
  (0.438 / 0.332) was also on card-built classes; the CPU rebuild reads
  0.435 / 0.338 and is the one to quote.
* **A faster tuning did not reproduce the slow one.** Training on each
  place's candidate words (`tune.py --fast`) read control 0.363 / 0.246 and
  arm 0.371 / 0.255 against 0.365 / 0.251 and 0.375 / 0.265; it is labelled
  screening-only and nothing here uses it.
* **The card was full.** With every table resident the 400M tuning peaked
  at 9.66 of 10 GB, where Windows spills into system memory without an
  error: a batch's score took 164 ms with the tables resident and 34 ms
  with them freed. `tune.py` now works out every batch's parts once, a
  table group at a time, keeps them in host memory and tunes with no table
  on the card, and stops early when the card or host memory is near full
  (commit 90d3675). The 400M comparison reads identically to the paired
  count in 65 s.

## What it licenses

* **Counting can generalise when what it counts is a kind, not a word.**
  Finding 254's "counting does not generalise across similar words" was
  about swapping words into exact runs; classes pool the evidence instead,
  and the gain sits where exact runs have none.
* **It grows with the text.** +1.4 web on 400M words, +4.0 on 1.2B.
* **The class side carries it.** The tables keyed on the last word exact
  barely voted; the all-class runs did, the longest most.

**What it does not settle.** Whether better classes pay more -- one size,
one k-means, vectors from one side of a word (finding 256 tries sizes).
Where the net stands against a trained model on these places (finding 256).
Anything about writing: no text was generated with the pattern tables.
