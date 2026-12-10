# Thirty-eight times the text leaves the count book's choosing flat

**Full result:** Finding 221's book rebuilt on the 260M's own training text -- `data/mix_v4_5b/train.bin`, 4,975,011,715 tokens against 130,279,713, 97,592,788,527 meetings filed -- and read at finding 250's cell, unchanged, picks the answering place on 128 of 232 read-half batches (0.55) where the small book picked 117 and the 260M 145: row T is **flat** (129 or fewer), one batch under its line and two under the prediction, paired 42 : 31 over the small book (p 0.24) and 49 : 66 under the 260M (p 0.14). On the settings half it reads 105 of 204 where the small book read 121, so over all 436 it is 233 against 238 and the 260M's 273. The stop is still dead (AUC 0.51). On the understanding ruler at finding 221's cell it reads 44 of the second 96 wishes against the small book's 51 and the 260M's 50 -- row R **worse** by its line -- with the first 96 up nine (62 against 53), all 192 level (106 against 104), and the fields 94 against 97 and 101. What the text did buy is not in those rows: the lines stopped being thin (dropping every line met under ten times moves the pick 128 to 126, where it took the small book to chance), and with only the cue left to vote the book reads 146 and 119 on the two halves, 265 of 436 (0.61) against the small book's 244 (0.56) and the 260M's 273 (0.63). The knowledge of the cue is in the big book at about the 260M's level; the rule that every word votes throws it away, and no rule for who votes that needs no label recovers it on both halves.

**Cost:** 20:57-21:15 on 2026-11-19, pre-registered at 2e478cb before the first pass ran. Two CPU passes over 9.95 GB on 16 processes, 244 s and 247 s (495 s); card under the lock 74.1 s (the tally 47 s, and every read) and 77.3 s (the same with the hand read and two more cause reads). ETA said about ten minutes of CPU, a minute of card and 30 min in all; it took 8.3 min, 2.5 min and 18 min.

**The question** (owner, 2026-11-19: "The book that benchmarked
understanding wasn't our best book in my opinion either showing it could be
even higher", then, to rebuilding it on more text, "Yes, more text").
Finding 250 named two repairs for the book's pick: more text, since its
cues stood on single meetings and halving a book costs it (finding 233), and
a page keyed on a word and its neighbour. This is the first. It also puts
the book and the 260M on the same tokens for the first time, which is
finding 221's own question at the 260M's size. The pre-registration is
`scripts/probe_book_text.py`'s docstring.

**Nothing read here is fresh.** The batches' read half was read in finding
250 and the ruler's second 96 wishes and fields by every book since finding
221, so every number is a bound and a first look. **And two things moved
together**: 38 times the tokens, and another recipe -- `mix_v4_5b`'s web is
46% of it and all FineWeb-Edu, where the small book's text was the half-Edu,
half-everyday blend that finding 189 chose because it teaches word meanings.

## The book

    stream   4,975,011,715 tokens, 2,812,008,659 words, 2,225,397 distinct
    passes   244 s to count every word, 247 s to write the id stream (16 processes)
    tally    5,430 pages x 20,168 possible lines, 97,592,788,527 meetings in 47 s

`probe_book.selfcheck` passed on the first 200,000 words, and the second
pass counted every kept word exactly as the first did (asserted).

## The reads

    finding 250's batches, its cell (window 10, mean, pull off)
                               read half (232)     settings half (204)   all 436
    this book (5B tokens)      128 (0.55)  S 0.51  105 (0.51)  S 0.56     233 (0.53)
    finding 250's book (130M)  117 (0.50)  S 0.51  121 (0.59)  S 0.54     238 (0.55)
    the 260M's lift            145 (0.62)  S 0.57  128 (0.63)  S 0.56     273 (0.63)

    the understanding ruler, finding 221's cell (window 10, ppmi, direct)
                               wishes 2nd 96   1st 96   all 192   fields (141)   margin AUC   stock pull
    this book (5B tokens)      44              62       106        94            0.65         0.36
    finding 221's book (130M)  51              53       104        97            0.67         0.27
    the 260M                   50              54       104       101            0.70         0.20

**T is flat and S is dead.** The two halves moved opposite ways -- eleven up
on the read half, sixteen down on the settings half -- and that swing is the
width of the instrument for a change of book: 117 against 128 is inside it.
**R is worse by its line** and level over all 192, by the same kind of
swing between the two halves of the wishes. The bigger book has *more* of a
stock answer than the small one (0.36 of its misses on two labels against
0.27), which is finding 221's own cause -- a common label has a line to
everything -- growing with the text.

On the read half the window-5 cells read 140 to 145, the 260M's count. That
is a cell picked after the fact on a half already read twice, and the
settings half at those cells is not in the record; it is named, not quoted.

## The pages, and the hand read

    buzz       met 23,447      hive, bee, armstrong, neil, bees, honey, apollo, buzzing
    date       met 10,704,528  spoken, resolve, weekday, recall, expression, call, arguments, obs
    romantic   met 27,001      comedy, poets, composers, getaway, baroque, attraction, poetry, movie
    lively     met 20,203      upbeat, upon, named, loved, once, spot, vibrant, discussions, debate
    candlelit  met 81          floats, ceremonies, laughter, decorated, drinks, feast
    outdoors   met 52,048      hiking, biking, indoors, camping, hikes, kayaking, hobbies
    historic   met 64,080      preservation, landmark, register, landmarks, monuments, designated

More text sharpened each page's commonest sense and added no second one.
`date` is the date tool's on ten million meetings. `buzz` is the bee's and
now also the astronaut's. `candlelit` has a real page.

The same twelve batches finding 250 read, with the heaviest voters:

    MISS wish [lively]   (the 260M: ok)
       *  +0.03  a busy wine bar that serves till late, cash only        a +0.3 (24,991), busy +0.0 (60), wine +0.0 (13)
       >  +0.11  a pub in a medieval hall                                a +0.3 (24,991), pub +0.2 (3)
    MISS wish [historic]   (the 260M: ok)
       *  +0.35  a hostel in a medieval building, a short walk from the bridge   building +1.6 (1,320), bridge +1.5 (344), medieval +1.1 (137)
       >  +0.51  an inn with tables for two                              inn +3.1 (60)
    MISS wish [good for a date]   (the 260M: miss)
       >  +2.86  a hotel that hands out crayons                          a +3.3 (47,594,196), out +3.2 (3,280,747), that +3.2 (18,707,836)
       *  +2.65  a candlelit boarding house with velvet booths           a +3.3 (47,594,196), house +3.1 (1,091,176), with +2.8 (11,743,343)

Three different losses, none of them thin evidence. `busy` was met near
`lively` 60 times in 2.8 billion words and the line is nothing: a busy bar
*is* lively, and people do not write the two words side by side -- what a
description implies is not what it sits near. `medieval` now has its line to
`historic` (+1.1 on 137 meetings) and is outvoted by `inn`, whose line is
true ("historic inn") and beside the point. And a phrase wish is voted for
through its own function words: 47 million meetings of `a` with `a`.

## Cause reads (after the registered reads; not gated)

    right picks, settings half of 204 / read half of 232        this book      finding 250's book
    as registered                                               105 / 128      121 / 117
    costume silent -- the cue and the rest vote                 119 / 146      115 / 129
    cue silent -- the costume and the rest vote                  87 / 100       91 / 109
    costume and the 200 commonest words silent                  116 / 150       96 / 129
    the 200 commonest words silent, wish and place              108 / 135      108 / 120
    lines met under 10 times dropped                            107 / 126      105 /  97
    voters weighed by their page's pickiness (241's rule B)     103 / 126          --
    voters weighed by rarity among the places on offer          102 / 137          --
    both weights                                                101 / 132          --

* **The text went into the cue.** Cue-only, the big book reads 265 of 436
  (0.61); the small book 244 (0.56); the 260M, reading whole descriptions,
  273 (0.63). The heaviest voter of a place stands on under ten meetings in
  49 of 591 places where it was 146.
* **And the stop appears there.** With the costume and the commonest words
  silent the best score tells a batch with the answer from one without at
  0.64 and 0.65 on the two halves -- at the line row S needed -- where the
  registered read is 0.51 to 0.56.
* **But the costume list was read off the items' own labels** (a word in the
  answering descriptions of five or more concepts), so it is a cause and not
  a rule. The two rules that need no label -- how picky a voter's page is,
  how rare a word is among the places on offer -- lift the read half a
  little (to 137) and the settings half not at all.

## What it licenses

* **More text is closed for this book.** By the consequence registered
  before the build: the book's shape, not its size, is what choosing needs.
  38 times the tokens is worth nothing at the registered cells on either
  instrument, and on the ruler's gated half it costs seven.
* **What the big book lacks is which words to weigh, not what they mean.**
  Given the cue it reads the wish about as well as the 260M reads the whole
  description. Choosing the words that matter for a question is what a
  model's attention does and a tally of neighbours cannot.
* **That hands the join a different cut.** Not "the book reads the
  description and he picks", but **he marks the span that answers and the
  book weighs it** -- cutting and copying a span is his reliable skill
  (findings 138, 147), and weighing its meaning is the book's. Untested: the
  cue-only reads here took the span from the labels.
* **The second repair of finding 250 stands**, and this finding sharpens why
  it is needed: `date` and `buzz` did not gain a second sense from 38 times
  the text.

**What it does not settle.** Amount against recipe -- a 130M sample of this
stream would say whether the settings half's fall of sixteen is the all-Edu
web (finding 189) or noise; that half holds the British wishes (`cosy`,
`snug`, `homely`). Whether a 20M can mark the answering span, and whether
the book then holds on batches generated fresh. Window 5. The instrument is
unguarded (rule 28): its checks are the tally's selfcheck, the pass-1
against pass-2 counts, and the committed per-item files it pairs against, so
these numbers are bounds through `scripts/probe_book_text.py`. Per-item
results: `evals/results/book_text__mix_v4_5b.json`.
