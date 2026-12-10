# Five billion tokens count into a net in 25 seconds, gaining little

**Full result:** Finding 242's counted net -- how common a word is, what follows one and two words back, what followed each exact run of three and of four words, and a memory of recent words, with no training step -- is built from all of `mix_v4_5b`'s 4,975,011,715 tokens (2,812,008,659 words, from finding 251's cached id stream) in 25.2, 26.1 and 26.6 s on the card over three builds, 339,849,761 stored numbers in 2.11 GB: row B holds, under its 120 s line and under the 60-90 s predicted. The old builder took 37 s for 75M words and cannot hold this stream at all. On 5,000 held-out places of the mix it names the next word 0.291 of the time, against 0.276 for the same builder on an even 38th of the stream: row N is **flat** (within 2 points), where 5 or more were predicted, paired 242 : 167. On the web alone it reads 0.175 against 0.170. The full net keeps a run of three only when met 80 times (the memory cap doubled its threshold twice) where the sample keeps one met 3 times; at the full net's own thresholds the sample reads 0.250 and 0.151, so text is worth 4.1 and 2.4 points at equal thresholds and the higher threshold gives most of it back. Where no run of three or four was met -- 40% of mixed places, 61% of web places -- the net reads 0.15 at either size.

**Cost:** 21:23-21:42 on 2026-11-19, pre-registered at 3194cad after the check stage passed and before the full stream was counted. Card under the lock: 9.7 s (the check), a first full launch stopped by the owner about five minutes in during the 260M's read (the build in it took 26.6 s; nothing it scored was printed), then 39.2 s and 40.4 s for the two nets-only runs, builds and benchmarks together. ETA said about an hour with the writing and under two minutes of card for the build; it took 19 min and 25 s.

**The question** (owner, 2026-11-19: "Can't we compress and turn the book
into a neural net instantly?", then "Let's turn the whole book into a neural
network with no training but optimize this even more so it's quicker since
we have such a large amount of data. Speed is key"). Finding 242 already
turns the book into a net by counting, on 75M words; its builder holds the
whole stream on the card and sorts every place in it, which at 2.8 billion
words is a 22 GB sort on a 10 GB card. The pre-registration is
`scripts/probe_booknet_fast.py`'s docstring.

## The build

    step                                         seconds   what it leaves
    how common each word is, order one and two    4.5      28,258,318 and 45,629,703 pairs
    memory of recent words (first 256M words)     0.6      one number a word
    runs of three and four, pass 1                5.0      two tables of 2^28 hashed counts
    runs of three, pass 2 and merge               8.0      2,413,028 runs, 137,431,212 entries
    runs of four, pass 2 and merge                7.1      8,776,667 runs, 128,530,528 entries
    all                                          25.2      339,849,761 numbers, 2.11 GB on the card

The stream goes through the card in 32M-word pieces and nothing larger than
a piece is ever sorted. Order is a dense count table a distance, filled
piece by piece. A run is counted twice: once into hashed slots, which can
only over-count, so a place whose run's slot is under the threshold can be
dropped without losing a kept run; then the places left are sorted and
merged a piece at a time, and a last merge by key range sums the pieces and
applies the threshold exactly. A run of three is keyed exactly; a run of
four by a 48-bit hash of its 60 bits.

**The check passes**: on the first 1.2M words in three pieces, at threshold
3, the 401,128 and 516,551 order pairs, the 30,039 runs of three and 8,039
runs of four, and every follower count equal a plain loop's.

**Two things the speed was bought with, both named.** The stream keeps the
20,000 commonest words and 168 item words and folds the rest into one id, so
a run holding a rarer word is not filed (finding 242 filed runs over every
word). And the runs of three are kept at 80 meetings or more, not 20: at 20
and at 40 the pieces projected 1,017M and 835M entries, over the 750M
(9 GB) cap registered for this machine's memory.

**The 25 seconds starts from the cached id stream.** Getting from the token
file to that stream is still finding 251's two Python passes, 8.3 minutes,
once. A pass that never makes a Python word is designed and not written.

## The reads

    next word right, 5,000 held-out places          the mix    the web alone
    the full net (2.81 billion words)                0.291      0.175
    an even 38th of the stream, runs met 3 times     0.276      0.170
    the same sample at the full net's thresholds     0.250      0.151
    the head of the file (first 73.64M words)        0.151      0.180

    where the full net / the even sample met ...     a run of four    of three only    neither
    the mix: share of places                         44% / 33%        16% / 23%        40% / 44%
    the mix: next word right                         0.428 / 0.449    0.268 / 0.268    0.151 / 0.150
    the web: share of places                         19% / 11%        20% / 25%        61% / 64%
    the web: next word right                         0.231 / 0.239    0.206 / 0.208    0.147 / 0.143

**N is flat.** 38 times the text moves the next word a point and a half on
the mix and half a point on the web. More text does what it should -- a run
of four is met at 44% of mixed places where it was 33% -- and the gain is
that share moving from one column to the next; inside each column the rate
does not rise.

**The control was amended, and the docstring says so.** The first read used
the head of the file as the 38th, and it read the web better than the whole
stream and the mix at half its rate: `train.bin` is laid down source by
source with the web first, so its head holds no tool transcript at all
(`weekday` 0.00 of a 38th's share, `research` 1.86) where 74 blocks spread
through the stream hold every source at 0.95 to 1.14. The head is kept in
the table under its own name. It is also a small result of its own: a net
counted from web text alone reads the web as well as one counted from 38
times as much mixed text.

**The trained models were not read.** The owner chose the nets alone; the
260M's read of one set took 152 s in the stopped launch and was not
printed. Finding 242's reference, on other text: a counted net 0.253, a
trained 5M 0.337 and a trained 20M 0.366.

## The hand read

    the ice shelf broke ____ (away)                              counted net: off
    organic material that has reached ____ (a)                   counted net: its
    saw a big broccoli ____ (bush)                               counted net: plant
    i'm going to miss you shayla say i'm going to miss ____ (you)   counted net: you
    the simplest technique for optical ____ (microscopy)         counted net: microscopy
    the fractions distill and are collected under reduced ____ (pressure)   counted net: circumstances
    no nation was successful in establishing trade ____ (dominance)   counted net: routes

Its misses are sensible next words that were not the one written, and its
hits are set phrases and recited slices. Writing, it is fluent for a run of
words and has no thread past it:

    THE BEST WAY TO COOK RICE IS the main source of revenue for the government and private sector organizations
    such as the international space station iss astronauts are the other side of the fence he wanted to play with

## What it licenses

* **Counting is no longer the cost.** Every counted table over the 260M's
  whole training text is 25 seconds of card. Any rule that is a count over
  this stream -- other windows, other thresholds, a word and its neighbour
  -- is now a read of seconds, not a build.
* **More text is not what the counted net is short of**, which is finding
  251 again on a second instrument. Its ceiling is its form: it knows what
  follows an exact run of up to four words, and where the text never held
  that run it falls to what two single words and a prior can say, 0.15.
  Text moves places out of that column slowly -- four points of them for 38
  times the words.
* **The threshold matters about as much as the text here.** At equal
  thresholds text is worth 4.1 points on the mix; keeping runs met 3 times
  in place of 80 (of three) and 20 (of four) is worth 2.6 on the sample. A builder that can
  keep rarer runs at full size is the cheap next step for this net, and it
  is a memory problem, not a time one.

**What it does not settle.** How far under the 260M this is on the same
places. Whether the full net at a threshold of 3 would hold N (the pieces
do not fit this machine's memory as built). The token-to-word pass, which
is the remaining eight minutes. And the instrument is unguarded (rule 28):
its checks are the plain-loop comparison above and bench.py's place rule
copied here, so these numbers are bounds through
`scripts/probe_booknet_fast.py`. Summary:
`evals/results/booknet_fast__mix_v4_5b.json`.
