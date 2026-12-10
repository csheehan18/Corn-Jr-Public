# Turned down, the small wins let counted pages read the message

**Full result:** The owner's question was attention made from the book with no training. One evening of reads on development set C (1,811 reply places at the book's top 1,024) gives this. A perfect pointer into crossturn's counted values is worth only −0.134 fair / +1.4 top-1 from the message. Conditional pages (what a message word predicts given the reply's previous word, counted over 842,387 past exchanges, boost-only) raise that ceiling to −0.208 / +2.8 on the book, and to −0.366 / **+4.25** on the best book system. **No counted rule for choosing the page** -- uniform, information, leave-one-out track record, or agreement among the pages -- **recovers more than +0.4** of it at a strength that does not hurt fair loss. On the 670 places where the message matters to the 260M, the counted chooser reaches +0.7 top-1 against the perfect pointer's +5.2. **The owner's suspicion that the small wins were in the way was right in one sense: they were too loud.** Re-tuning the best system's sharpness, small-book strength and copy strength *together* takes set C from **6.352 to 6.281**. Putting the pages *first* and re-tuning around them reads **6.257 / 0.1215** (bootstrap 95% −0.036 to −0.013 against re-tuned alone), the new best on C. It sits at an interior point of a two-grid search, and once the small wins are turned down the pages carry message signal (+4.5 top-1 on the sensitive places against +3.3) where stacked last they carried none.

**Cost:** 2026-11-21, 20:18 to 21:32 by the clock, every step pre-registered in its script before a number was read. Card time under the lock: attnbound 28 s; condpages build 25 s, reads 52 + 69 + 70 + 91 s; stackpages 15 s; trapcheck t260 14 s, all 18 s (one rerun after a tensor left on the CPU), extension 17 s; one hand-read 10 s. About 800 grid cells were read on set C across the session.

**The question** (owner, 2026-11-21): "The goal for this session is to use the book -> convert it to weights then apply a formula or algorithm to them and create attention straight off of it no training." Later: "is there a new algorithm you could stack on top that chooses which page to trust", then "maybe with our 'big' wins we're locking ourselves out of the jackpot ... what if all of our attention mechanisms are getting over written by current small wins".

## The instruments

    scripts/booknet/attnbound.py    the pointer ceiling into crossturn's Q.K values: none / means / random / highest
                                    idf / oracle single word / oracle pair, each also on another exchange's message
                                    (a derangement, seed 21); the ceiling is oracle(true) - oracle(wrong)
    scripts/booknet/condpages.py    build: c(m, p, y) over knnbook's de-duplicated chat exchanges with up to 48 message
                                    and 64 reply words (842,387 of 993,188; 164.6M triples, 30.1M cells, 6.44M pages);
                                    tokens = distinct message words + first word, first two words, last word.
                                    v_m(y) = log P(y | m, p) - log P(y | p), Dirichlet-smoothed toward the reply bigram
                                    (beta 2 / 8 / 32). read: A (signed values), --boost (B, v floored at 0),
                                    --rely (R, leave-one-out track record), --consensus (C, agreement among the pages
                                    with the page left out, three rounds)
    scripts/booknet/stackpages.py   the pages over the best system's own list (R2: E0 re-fit x 0.866 + small book +
                                    copy head, 6.352 / 0.120), wrong message through confirm_ab.control
    scripts/booknet/trapcheck.py    t260: the 260M scored as finding 273 with the true message and exchange perm[j]'s
                                    (seed 21), a place message-sensitive at a drop of 1 nat or more; ceiling: the
                                    oracle on the book and on R2; sensitive: every system's message gain there and on
                                    the rest; order / extend: pages first, then sharpness, small-book lam and copy
                                    strength re-tuned over one grid, against R2 re-tuned alone over the same cells;
                                    paired bootstrap (2,000, seed 3)

None of this is a guard (rule 28): every number is a probe read on a heavily used development set.

## The reads

    the ceiling on the book alone (true - wrong, best cell)       fair     top-1
      crossturn Q.K values (attnbound, gamma 2)                    -0.134   +1.4   (87 : 62)
      conditional pages, signed (A, beta 2 gamma 2)                -0.205   +2.5   (118 : 73)
      conditional pages, boost only (B, beta 2 gamma 2)            -0.208   +2.8   (114 : 63)

    counted choosers on the book alone, boost-only pages (best cell by true fair; book alone 6.755 / 0.103)
                                    true              true - wrong
      information (KL)              6.724 / 0.108     -0.031 / +0.39  (16 : 9)
      mean                          6.720 / 0.107     -0.036 / -0.11
      track record (rel)            6.727 / 0.106     -0.028 / +0.28  (16 : 11)
      consensus, lift (consl1)      6.746 / 0.107     -0.009 / +0.22  (13 : 9)
      perfect pointer               5.966 / 0.179     -0.208 / +2.82

With the signed values of variant A, every non-oracle chooser read *above* the book alone (KL 6.812). A page's
value for every word it never met is log(beta / (n + beta)), so absence was read as evidence; boost-only fixed it. At
strong gamma every chooser shows +2 to +3 top-1 true minus wrong, but only because the wrong message collapses
further, with both rows under the book's own top-1 (consensus at b2 g4: 0.071 true, 0.047 wrong). That is not a gain.

    on top of the best system (R2, 6.352 / 0.120; wrong message 6.590 / 0.103)
      stacked last (stackpages), best: mean g0.5 6.341 / 0.120 -- more places worse than better (779 : 820), and the
        pages help the wrong-message system more than the true one (their own message gain +0.012 to +0.018 fair)
      ceiling (trapcheck test 1, beta 2 gamma 2)                   -0.366   +4.25  (154 : 77, p 5e-07)

    670 of 1,787 places message-sensitive to the 260M (37.5%; its fair gain there +2.89 nats)
                                    message gain, sensitive    rest
      book alone                    +0.000 / +0.0              +0.000 / +0.0
      book + pages (KL)             +0.098 / +0.7              +0.002 / +0.3
      R2                            +0.511 / +4.0              +0.064 / +0.1
      oracle on the book            +0.431 / +5.2              +0.037 / +0.4
      oracle on R2                  +0.789 / +9.1              +0.103 / +1.2

    re-tuning (trapcheck test 3 and extension; s x lam x copy, plus gamma for the pages)
      R2 as shipped (s 0.866, lam 0.2, copy 0.5)                   6.352 / 0.120
      R2 re-tuned alone (s 0.75, lam 0.1, copy 0.3)                6.2808 / 0.1198
      pages first, KL gamma 1.0, same three                        6.2568 / 0.1215;  wrong message 6.4617 / 0.1082
      pages first - re-tuned alone                                 -0.0240 (95% -0.0363 to -0.0126); better : worse
                                                                   620 : 967; top-1 +0.17
      message gain on the sensitive places                         pages first +0.444 / +4.5; re-tuned +0.386 / +3.3

The extension pushed every knob past test 3's low corner: s to 0.5, lam and copy to 0, gamma to 3. Both bests came
back to the same cell, so across the two grids it is interior on every knob, and removing the small book or the copy
head costs. By hand, the information chooser picks the topical page ('painting', 'exam', 'doctor'), while the page
that lifts the gold is often another ('i sold' -> art, -7.29 -> -0.22; 'said' -> saying). Consensus weights land on
pages that agree because they push common words ('today', 'my', 'the'). On the sensitive places the pages-first gain
is sparse: median 0.00, 95th percentile +0.56. There is one large win ("i'm so nervous for the tonight" -> "you've
____ (practiced)": -7.16 -> -4.80) and 3 of 14 golds ('balcony', 'flashcards', 'ice') off the book's 1,024 under
every system.

## What it licenses

* **The message's word values can be counted; choosing among them is what counting has not done.** Conditional, boost-only pages hold +2.8 top-1 from the message on the book and +4.25 on the best system for a perfect pointer. Four counted choosers built from the pages themselves reach at most +0.4. This is finding 242's "choosing which earlier word matters", now with its price on it.
* **The small wins were too loud, not in the way.** Tuned one on top of another, the sharpness, small book and copy head each over-weighted. Re-tuned together they gain 0.071, and the pages, put first, gain 0.024 more and carry message signal they did not carry stacked last. **The best system on set C is 6.257 / 0.1215**, owed a confirm on a new fresh pair.
* **Averages over every reply place, and a gate that counts places better against worse, hide the message.** The message matters at 37.5% of places, and almost entirely there. A message-reading gain looks like many tiny losses and a few large wins. Read message work on the sensitive places, and gate it on a bootstrap of the mean, not on a sign count.

## What it does not license

* Anything off set C. The new best was chosen there among about 800 cells, and the bootstrap prices none of that search. Sets A and B were spent at 12eec30, so a new pair has to be written before any confirm.
* That a counted chooser cannot exist. Four were read, not the space.
* Exact top-1 comparisons inside trapcheck's oracle rows, which take the single best entry where fastbench sums a word's duplicate entries.
* The sensitive-place split as anything but the 260M's view: a place is sensitive because the 260M said so, through finding 273's word alignment (1,802 of 1,811; 15 more dropped where seed 21's permutation maps an exchange to itself).
