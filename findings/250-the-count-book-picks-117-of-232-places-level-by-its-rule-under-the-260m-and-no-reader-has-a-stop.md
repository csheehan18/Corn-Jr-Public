# Choosing among places, the count book is no clear win; nothing stops

**Full result:** On loop's own batches -- a wish and two or three place descriptions, one of which may answer it -- finding 221's book of tallied lines, its cell chosen on the even concepts and read once on the odd, picks the answering place on 117 of 232 batches (0.50; chance 0.41). The two 20Ms that read the book's own tokens pick 102 and 101 by the lift (0.44), so the book is 15 and 16 batches ahead and not readably so paired (69 : 54 and 64 : 48, p 0.21 and 0.16): row P is **level**, under its 0.55 line and under the prediction (0.60-0.72). The 100M picks 128 (0.55) and the 260M 145 (0.62), the 260M ahead of the book 74 : 46 (p 0.013). The book's best score does not tell a batch that holds the answer from one that holds none (AUC 0.51 within batch size): row S is **dead**, and so is every model's stop in its best direction (0.48 to 0.57), a read finding 196 had left unmade. Its margin separates right picks from wrong at 0.59 (row M, between its lines; the models 0.50 to 0.62), and told none under its threshold it gets 0.61 of whole decisions right where always saying none gets 0.63. Over all 436 answer batches, settings half included, the book reads 238 (0.55) -- the 100M's lift, eleven points over the 20Ms' 0.44-0.45, eight under the 260M's 0.63. The cause read by hand is the pages, not the costume: with the venue noun and the neutral tail silent the book reads 129 of 232 (0.56), no better than its best cell, because a page holds a word's commonest sense in this text -- `buzz` goes with hive, bee and honey, `date` (met 181,553 times) with the date tool's own transcript words, and `candlelit` was met 5 times.

**Cost:** 20:35-20:56 on 2026-11-19, pre-registered at 8429a39 after the settings half and before a read-half batch was scored. Card under the lock: 10.1 s (settings half), 158.5 s (the read: tally, book, five models at 16, 16, 23, 37 and 50 s), 32.5 s (cause reads), 7.1 s (pages). A first launch of the read was stopped by the owner during the third model and re-run whole; the book's and the first two models' numbers came back identical. ETA said about five minutes of card; it took 3.5 min of card (the stopped launch not counted) and 21 min in all.

**The question** (owner, 2026-11-19: "If the Count book can produce the
meaning in a way that the small model copies the right one then you have a
functioning understanding and speech combined", then "Knowing when its
unsure was important and should factor into our equation as well. Lets test
this with that experiment of choosing"). Three findings name a join nobody
had run: the book reads word meaning above the 20M and level with the 260M
(221); loop collapses because the 20M cannot say which place fits a wish
(196); and when the runtime writes the menu in order he picks from it 864 of
864 (180). The join -- the book reads, the runtime orders, he picks -- needs
the book to rank descriptions against a wish and to know when none fits. It
had only ever been asked to choose among six fixed labels. The
pre-registration is `scripts/probe_book_pick.py`'s docstring.

## The items, counted before a score

`evals/funcworld_loop.jsonl`: 508 requests, 1,200 batches, 436 holding the
answer and 764 holding none; 24 wishes, three wordings each of 8 concepts;
401 distinct answering descriptions over 190 distinct words. **The 436 are
not 436 facts**: each answering description is one of about eighty cue
phrases ("a crackling fire", "oak beams and stone floors") in a costume -- a
venue noun and a neutral tail ("by the market square"). Every rate below is
therefore a count of costumes, and the by-cell table is the honest width.

The settings half is the even concepts (quiet, cosy, view, kids: 575
batches, 204 with the answer); the read half the odd (lively, outdoors,
romantic, historic: 625 batches, 232 with the answer, 393 without). No wish
and no cue of the read half was seen when the cell was chosen. The cell:
**window 10, the mean vote, pull off** (121 of 204 on the settings half).

## The read (read half, once)

    reader                          P right of 232   S stop AUC   M margin AUC   D whole decision
    book, chosen cell                 117 (0.50)       0.51         0.59           0.61
    book, finding 221's own cell      102 (0.44)       0.51         0.47           0.63
    20M, the book's tokens, seed 1    102 (0.44)       0.56         0.62           0.61
    20M, the book's tokens, seed 2    101 (0.44)       0.51         0.57           0.63
    20M, loop's start                  98 (0.42)       0.48         0.50           0.60
    100M                              128 (0.55)       0.55         0.59           0.60
    260M                              145 (0.62)       0.57         0.60           0.63
    chance / always none                   0.41        0.50         0.50           0.63

    P   the place picked is the answering one (models: the lift, "<Place>.
        People would call it <wish>", finding 196's read)
    S   a batch's best score, batches with the answer against batches
        without, compared only within a batch size
    M   top score minus second, right picks against wrong
    D   told none under a threshold set on the settings half, else the top
        place; right when the batch holds none, or the pick is the answer

The models' reads reproduce finding 196 over all 436 (plain pick 0.45, 0.46,
0.56 and lift 0.45, 0.55, 0.63; asserted), so the columns are his path.

**P is level.** The book is under its 0.55 line. It is ahead of both
same-token 20Ms -- 69 : 54 and 64 : 48 paired -- but neither is under p 0.05,
and it is over the better control's count, so the row is neither held nor
dead: a bound. Against loop's 20M start it reads 65 : 46 (p 0.09); against
the 100M 50 : 61 (p 0.34); against the 260M 46 : 74 (p 0.013).

**S is dead, for everyone.** The book's best score reads 0.51, and no model
has a stop either: 0.48 to 0.57 with the lift calibrated against a bare
"A place." D says the same in one number -- nobody beats always saying none.
The pull (finding 241's rule A) lifts the book's stop to 0.54-0.58 in the
cells that were not chosen, still inside the dead band or just over it.

**M is between.** 0.59, and the pass threshold set on the settings half was
minus infinity: answering every batch was the best card there.

**No cell of this book does better.** On the read half the twenty-four cells
run 96 to 129 right; the best three (mean at window 5, max at windows 5 and
10) read 129, 0.56.

    by concept and cue family, right picks (n; chance)     book   20M s1   20M s2   100M   260M
    lively    packed / crowded          (31; 12.2)          14       7       14      16     19
    lively    loud / noisy              (25; 10.3)           8      19       15      21     16
    lively    bustling / busy           (23; 10.0)          14      10        4      12     19
    outdoors  garden                    (17;  7.0)          10       5        7       4      7
    outdoors  terrace / patio           (18;  7.2)          12       7        9       8     11
    outdoors  courtyard / trees         (19;  7.8)          11       6        9       8      5
    romantic  candlelit                 (15;  6.2)           3      10        7      13      8
    romantic  intimate / tables for two (17;  7.2)          12      12        9      10     12
    romantic  roses / violinist         (14;  6.2)           9       7        5       8     11
    historic  medieval / chapel         (17;  6.8)          11       8        8      12     13
    historic  oak beams / since 1720    (20;  8.2)           6       5        7      13     16
    historic  mill / town walls         (16;  5.8)           7       6        7       3      8

The book is above chance in 9 of 12 cells and ahead of all four readers in
the table on all three outdoors cells (loop's 20M start, not shown, reads 11
on the garden cell). It is under chance on `candlelit` (3 of 15), on
loud / noisy (8 of 25) and on oak beams (6 of 20). One-word wishes read 49
of 84 (0.58: `outdoors` 15 of 19), phrases 68 of 148 (0.46: `with some
character` 5 of 20, `good for a date` 5 of 14, `with a buzz` 9 of 25), as
predicted in direction.

## The hand read

Twelve answer batches and six without, every place's score and its heaviest
voters. Two things show at once.

    MISS wish [historic]
       *  +0.31  a hostel in a medieval building, a short walk from the bridge   building +1.8 (46), bridge +1.7 (12), medieval +0.2 (1)
       >  +0.61  an inn with tables for two                                      inn +3.7 (12), two +0.0 (47)
    MISS wish [good for a date]
       >  +2.73  a hotel that hands out crayons                                  a +3.3 (1,302,368), that +3.1 (505,738), out +3.0 (99,403)
       *  +2.57  a candlelit boarding house with velvet booths                   a +3.3 (1,302,368), boarding +3.2 (333), house +3.0 (33,462)

The venue noun votes, on a handful of meetings (`inn` to `historic`, 12);
and a phrase wish is voted for through its common words (`a`, `for`,
`good`). That reads like costume noise drowning the cue -- and the cause
reads say it is not the main thing.

## Cause reads (after the registered read; not gated)

    read half, right of 232                                   P            S      M
    as registered                                            117 (0.50)   0.51   0.59
    costume silent (46 words: venue nouns, tails, articles)  129 (0.56)   0.55   0.60
    cue silent (144 words)                                   109 (0.47)   0.49   0.54
    200 commonest words silent, wish and place               120 (0.52)   0.56   0.58
    lines met under 3 times dropped                          112 (0.48)   0.51   0.58
    lines met under 10 times dropped                          97 (0.42)   0.49   0.52
    words outside the 20,000 commonest silent (35)           123 (0.53)   0.51   --

**With only the cue left to vote the book reads 0.56** -- its best cell's
number, and on the settings half 115 of 204 (0.56) against the registered
121 (0.59). Silencing the costume is worth twelve batches on one half and
costs six on the other. What is left is what the pages hold:

    buzz       met 814      hive, bee, hoppy, honey, bees, flower, ant, fly
    date       met 181,553  spoken, resolve, expression, weekday, recall, call, arguments, obs
    romantic   met 959      comedy, poets, baroque, suspense, romance, composers
    lively     met 706      blake, gossip, energetic, upbeat, ballet, vibrant
    candlelit  met 5        cocktails, mansion, beams, ceremony, bar, tables
    outdoors   met 1,445    hiking, indoors, biking, camping, hikes, exploring, nature
    historic   met 1,697    preservation, landmark, battlefield, sites, monuments, buildings, ruins

**A page is a word's commonest sense in this text.** `buzz` is the bee's.
`date` is the date tool's: its heaviest lines are the tool transcript's own
words, 181,553 meetings of them, so "good for a date" is read as a calendar.
`romantic` is the comedy and the poets. Where the page's sense is the
wish's -- `outdoors`, `historic` -- the book reads well (15 of 19 on
`outdoors`); where it is not, no rule over the same tallies can find the
other sense, which is finding 221's "what a plain count cannot hold" met on
a task that needs it. And the cues are thin: `candlelit` was met five times
in 74,727,866 words, so its line to anything is one meeting. Dropping lines
met under ten times takes the read to chance (97), so what the book has here
it has on a few meetings, as finding 221 found on the ruler.

## What it licenses

* **The join is not supported on this book, and not killed.** A 20M picking
  from a menu this book ordered would pick at about the 100M's level on
  these items (0.55 over all 436; 0.50 on the registered half), not the
  260M's. The ruler read of finding 221 -- level with the 260M -- did not
  carry whole to ranking descriptions: over all 436 the book stands 8 points
  under the 260M here.
* **Nothing on this page has a stop.** Not the book, not a 20M, not the
  260M. "Knowing when it is unsure" is two things, and they came apart: the
  margin says a little about which picks are right (0.59), and nothing says
  whether any place is good enough (0.51). Finding 196's recommendation
  stands for loop: a stop the runtime can check.
* **Where the book wins it wins on the one-sense words.** Ahead of the 20Ms,
  the 100M and the 260M on every outdoors cell, with no weights. That is the split the
  owner named -- content words in the book -- holding where a word has one
  home and failing where it has two.
* **The next read is the book, not a fine-tune.** Two repairs are named by
  the cause, each a count and neither tried: a page keyed on the word *and a
  neighbour*, so that `date` beside "good for a" is not `date` beside
  "resolve" (a sense is a second word); and more text, since the cues stand
  on single meetings and halving the book costs it (finding 233). The read
  half here is spent: a repaired book is read on batches generated fresh,
  with wishes and cues this file has not shown.

**What it does not settle.** Whether he would in fact take the first place
of a book-ordered menu -- finding 180's 864 of 864 was a branch pick, and no
fine-tune was run here. Whether a book of more text, or of the 260M's own
text, closes the 8 points. The British wishes (`cosy`, `snug`, `homely`, `al
fresco`), which sit in the settings half and outside the 20,000 commonest:
the web writes `cozy`. And the instrument is unguarded (rule 28): its checks
are the tally's selfcheck, the batch counts, and the six model rates
reproduced from finding 196, so these numbers are bounds through
`scripts/probe_book_pick.py`. Per-batch results:
`evals/results/book_pick__loop_mix_v3_webblend.json`.
