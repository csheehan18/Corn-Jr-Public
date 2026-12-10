# A rule for common answers fixes the stock answers, not the score

**Full result:** Two count rules laid over finding 221's book without a re-tally -- A, each label's usual pull (its mean line over every page) taken off every vote; B, each voter heard by how few lines its page holds -- and both together. The first 96 wishes chose B (0.55, level with the count; A and AB 0.53), and at B the registered rows read: `sad` and `long` picked 29 times for 12 asked against the count's 34 (neither holds at 24 nor fails at 30), 49 of the second 96 wishes against 51 (level), 92 of 141 fields against 97. Not deciding, A reads 22 stock picks, 48 wishes, 97 fields, and AB 19, 50, 97: the usual pull takes the stock answers down by a third to a half and the score does not move, because it takes the same amount off the common answers that were asked for -- `social` is picked 0 times for 4 asked, `educational` 3 for 8 where the count picked 9. What A buys is the "not sure": margin AUC 0.78 against 0.67 and the card +0.21 against +0.17. The betting book (`probe_book_bets.py`, chosen cell corrected at 0.05) wins held-out bets at 0.522 against the count's 0.195 and picks `sad` and `long` 10 times, and reads the wishes worse, 44 of 96: it picks `romantic` 50 times for 24 asked. The eight wrong `long` picks left under A are all walks -- a path, a loop, a climb, a valley -- so what is left is the label going with the topic, not with everything.

**Cost:** 00:01-00:05 on 2026-11-16, pre-registered at 66921c4 before an item was scored under either rule. Card under the lock 7.7 s (the two rules, tally included), 15.3 s (the betting book, four cells), and 5.1 s for a first betting run that died before a bet on a freed table (one line, below). ETA said 20 min and a minute of card; it took about 4 min and 28 s.

**The question** (owner, 2026-11-16: "we need to figure out how to figure out
the common word problem ... what if we use the current logic of pairing and
another logic for mass common words"). Finding 221 said where the commonness
bites: silencing the 200 commonest *voters* moved 51 to 53, while a label met
50,759 times has some line to nearly every word. So the second rule was aimed
at the common **answer**. The pre-registration is
`scripts/probe_book_common.py`'s docstring; the betting book's is
`scripts/probe_book_bets.py`'s, written 2026-11-11 and first run here.

## The read

    book                      wishes, 2nd 96   1st 96   fields (141)   sad+long (12 asked)   stock pull   margin AUC   card (attempted)
    count (finding 221)       51  (0.53)       0.55     97  (0.69)     34                    0.27         0.67         +0.17 (0.52)
    B  picky voters  <-       49  (0.51)       0.55     92  (0.65)     29                    0.26         0.67         +0.10 (0.69)
    A  usual pull off         48  (0.50)       0.53     97  (0.69)     22                    0.20         0.78         +0.21 (0.46)
    AB both                   50  (0.52)       0.53     97  (0.69)     19                    0.21         0.71         +0.20 (0.47)
    betting, corrected 0.05   44  (0.46)       0.50     98  (0.70)     10                    0.36         0.79         +0.21 (0.40)

The count's 51 and 97 reproduce on this file's own path, pick for pick
(asserted). `<-` is the cell the settings half chose; A and AB are printed
beside it and decide nothing.

## The pre-registered rows

* **S, neither.** 29 at the chosen cell: under the count's 34, over the 24
  that holds. Predicted for B alone: 28 or more. At A it is 22 and at AB 19
  (predicted under 20 for both; A missed by two).
* **W level.** 49 against 51. Predicted 48-55 at every cell; read 48, 49, 50.
* **F** 92 at B, 97 at A and AB. Predicted 92-99.
* **The chosen cell was predicted A and was B**, on one item of the first 96.
* **The betting book: S holds (10), H holds (0.522 against 0.195, where the
  count was predicted near 0.35), W is worse (44, predicted level).** The
  pure book reads 33 of 96 (predicted 35-45).

## Read by hand: every item that changes side under B, A and AB, ten that stay right, the betting book's 29 changes

* **B makes a line met once louder.** A page with few lines is a rare word,
  and a rare word's lines are the ones met once or twice. `route` votes
  +17.2 for scenic on "a two-day route with a night at a hut halfway" (gold
  long), `unplugged` +9.4 for screen on a laptop "that lasts all day
  unplugged" (gold battery). It also wins that way: `skydiving` +12.9 to
  exciting. Loudest voices: pushchairs, towpath, candlelit; quietest:
  including, whose, etc.
* **A takes the stock answer off and the true common answer with it.** Won:
  "a short level loop that a toddler could manage" long to easy, a
  babysitter getting calls from upstairs sad to scary, a talking dog
  educational to funny. Lost: both walks that are in fact long ("thirty
  kilometres from one village to the next"), both social games in the
  second 96, a guide to how the heart pumps blood. The usual pulls are
  `social` 0.37, `long` 0.28, `cultural` 0.26, `educational` 0.25, `sad`
  0.21 down to `scenic` 0.06; second 96 won 4 and lost 7, fields won 7 and
  lost 7.
* **What is left of `long` is the walk.** Under A `long` is still picked
  wrongly eight times and every one is a walk: a flat path round a pond, a
  paved loop, a punishing climb, cliffs above the sea, a forest path, a
  forgotten track, a valley with no roads. Those words do go with `long`.
  The label is common *for the topic*, which a pull averaged over every
  page does not see.
* **The betting book moves the stock answer; it does not remove it.** Its
  heaviest lines behind `romantic` are `a` +0.7, `the` +0.6, `and` +0.6. A
  label that is rarely the covered word is rarely the rival that wins, so
  it is rarely crossed, and the commonest voters keep a small standing line
  to it. Stock pull rises 0.27 to 0.36. Its most-crossed lines are `the` to
  `the`, `of`, `and`.

## What it licenses

* **A rule for common answers is worth having for the margin, not the
  score.** With the usual pull off, how far the winner is ahead says more
  about whether it is right (0.78), which is the book's usable "not sure".
* **Voter pickiness is not a rule to keep** on a book whose weak point is
  lines met once (finding 221): it turns those up.
* **The next read, one variable:** the usual pull *given the topic* -- take
  off the line from the item's own noun (`walk`, `film`, `game`) instead of
  the mean over every page. It is the ruler's own with-and-without step,
  and the eight walks are its test.

**What it does not settle.** A and AB were not the chosen cell, so their rows
are read after the fact on one ruler. Opposites and senses are untouched, as
predicted. The book still has every ruler word on a page (finding 221's
amendment). One instrument fix was made before the betting book's first bet:
it freed the window's meetings along with the bands and the ruler read needs
them for its evidence column; the line now keeps them (asserted), and no
registered setting moved.
