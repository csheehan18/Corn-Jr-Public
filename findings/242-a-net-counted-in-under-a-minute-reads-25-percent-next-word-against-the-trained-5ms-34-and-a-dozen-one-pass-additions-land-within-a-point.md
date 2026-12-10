# Counting builds a net in a minute that trained ones still beat

**Full result:** Finding 221's count book, given counted word-order tables, exact runs of three and four words and a memory of recent words, becomes a next-word net with no training step: 25.1-25.3% of 5,000 held-out next words right (committed, `evals/results/booknet_bench__mix_v3_webblend.txt`), against 33.7% for the trained 5M and 36.6% for the trained 20M on the same text, and 77-79% on he/she and his/her against 92-93% (probe only -- not on disk). Stored sparsely it is 36M numbers (53M with its correcting layer), 389 MB, and runs on the processor alone. About a dozen further one-pass additions -- word groups, two counted attention heads, a mistake-driven correcting layer, punctuation, borrowing from nearest-neighbour words, a layer solved by least squares -- each land within a point of 25%. Mixed into a trained model's scores it adds 0.9 points to the 5M and 0.2 to the 20M, all of it where the last three words had been met. The one addition that moved the benchmark clearly was the solved layer repeated over 60 passes: 25.1% to 26.7%, 203 places fixed for 125 broken, still climbing when stopped.

**Cost:** 00:07-11:11 on 2026-11-16, in sittings, as scratch reads the owner asked for one at a time ("since it's so quick to test"). Nothing was pre-registered after finding 241 and no card total was kept. The whole net builds in 37 s (34 s to re-read the text, 3 s to count); the committed benchmark is 8.0 s under the lock, 1.7 s of it scoring. The slow reads were the trained-model comparisons: 290 s for five checkpoints, 8 min for the score mix, and 25 min for a five-way correcting-layer fit that was estimated at 7 and overflowed the card's memory.

**What is on disk and what is not.** One table below is committed: the
benchmark of our own nets, re-run from `scripts/booknet/punct_net.py` on
2026-11-16 after the scripts were moved into the repo. **Every other number in
this finding was read off a script's printed output during the session and not
saved** -- probe only, not on disk. The scripts that printed them are in
`scripts/booknet/` exactly as they ran (each opens "Scratch read, not
registered"); the built nets are in `data/_book/`, which git ignores. Treat the
unsaved numbers as bounds from unguarded instruments, and re-run the script
before quoting one.

**The question** (owner, 2026-11-16: "what if there was a way to convert the
book's results right into weights of a neural net? And we test how it works?").
The session began on finding 241's book and its stock answers, moved through
about thirty re-readings of the same tallies, and then turned the book into a
net and kept adding counted parts to see how far lookups go.

## The committed read

`python scripts/booknet/punct_net.py .` -- our nets only, 5,000 held-out places.

    net                                              all places   opens a sentence (544)   inside (4,456)
    earlier net, no punctuation (36M numbers)        0.253        0.169                    0.263
    earlier net with its correcting layer (53M)      0.250        0.171                    0.260
    with punctuation, runs of 3 and 4 (40M)          0.248        0.167                    0.257
    with punctuation, runs of 3, 4 and 5 (48M)       0.251        0.171                    0.261
    the same, told the answer is a word              0.267        0.215                    0.274

Paired, the punctuation net is right where the earlier one was wrong 176 times
and wrong where it was right 185. Its first guess is a punctuation mark or a
markup tag at 15.2% of word places.

## Against trained models (probe only -- not on disk)

`bench.py`, 5,000 held-out places; a trained model writes word pieces greedily
until a whole word is out and that word is compared. Pronoun chance is 50%.

    model                                    stored numbers   next word   he/she   his/her
    counted net, compact                     53M              25.0%       76.6%    79.2%
    counted net without the correcting layer 36M              25.3%       74.0%    76.0%
    trained 5M, same text                    7M               33.7%       92.2%    92.5%
    trained 20M, same text                   30M              36.6%       93.3%    93.8%
    trained 20M, second seed                 30M              36.0%       93.0%    93.5%
    trained 100M, other text                 92M              39.6%       95.3%    95.2%
    260M pretrain, other text                261M             48.7%       96.5%    97.0%

The 100M and 260M are references only: other text, and they may have seen this
file. Against the 20M on the same places, it was right where the net was wrong
835 times and the net right where it was wrong 256.

**Where the gap is** (`bench2.py`, counted net against the 20M):

    the last few words ...                     places   counted   trained 20M
    all four met before, 3+ times              960      42.4%     50.4%
    three met, four not                        1,760    30.2%     40.5%
    neither; two-word order only               2,280    13.8%     27.8%
    first word after a stop or line break      544      17.1%     37.5%
    the word is one of the 50 commonest        1,916    34.1%     48.5%
    the word is rarer than the 5,000th         349      3.2%      14.9%

48% of the 835 places the 20M won sit in the "neither" line. The gap is 8 to 14
points everywhere, including where the net is at its best.

## What each part was worth (probe only -- not on disk)

Next word out of 20,006, ordinary held-out text, 20,000 places unless said.

    step                                                    next word right
    topic pile only (the book as an exact net)              3.8%
    + order tables, one and two words back                  20.2%
    + exact runs of three and four words (met 3+ times)     25.7%
    + word groups (500, counted then clustered)             20.7% alone, +0.5 stacked
    + memory of recent words                                20.7% alone
    all three                                               26.3%
    topic pile and word groups removed                      26.2%
    counted attention head over the topic votes             26.3% (he/she 74.2%, no head 73.8%)
    six heads picking the latest word of one type           26.6% (he/she 73.8%)
    correcting layer, one pass over mistakes                26.6% (he/she 77.2%, his/her 78.8%)
    borrowing a run through a word's nearest neighbours     25.1% from 25.1% (5,000 places)
    one layer solved by least squares over word vectors     11.3% alone; changes nothing mixed in
    the solved layer as 60 passes on what is still wrong    26.7% from 25.1% (5,000 places)

* **Order and exact runs are the whole net.** Dropping the topic pile and the
  word groups costs nothing (26.2%), and more than halves its size.
* **The correcting layer is the only part that found names.** One pass over
  the net's own mistakes, ticking each earlier word's line to the right word
  and crossing its line to the wrong guess, wrote `amy`, `alice`, `girl`,
  `sarah`, `woman` toward `she` and `ben`, `timmy`, `farmer`, `boy` toward
  `he`, with no word types given. It lifts pronouns 1 to 4 points and next
  word half a point; four gentler fits did no better, and every fit scores
  below the counted net while it is fitting (22.2-25.5% against 26.1%).
* **Borrowing found a run for 397 of the 1,698 places that needed one**, and
  gained a point there (16.4% to 17.4%). The neighbour lists are good (`girl`:
  boy, dog, cat, lady; `tuesday`: thursday, monday, wednesday); when the recent
  words are new they are new as a whole, not one swap from something met.
* **The solved layer aims at the wrong target in one pass and the right one in
  many.** An exact solve makes the numbers close on average; repeated against
  what is still wrong it steers toward the right word on top. Tuning places
  read 25.8, 26.6, 27.2, 27.5, 27.8, 28.1% after 0, 5, 15, 30, 45, 60 passes.
  Pronouns did not move (he/she 72.1% before and after). This is training in
  the ordinary sense, with large exact steps on a frozen counted net.

## Mixed with a trained model (probe only -- not on disk)

`combine.py`: the net proposes its 30 best words plus the word the trained
model would write; the trained model gives each its own odds; the net's score
is added at a strength tuned on 1,000 places and read on the other 4,000.

                                                   with trained 5M   with trained 20M
    counted net alone                              26.0%             26.0%
    trained model writing its own word             33.9%             37.2%
    trained model choosing among candidates        37.1%             40.3%
    trained model plus the counted net             38.0%             40.5%
    net fixed a wrong answer / broke a right one   112 / 77          52 / 42

All of the 5M's gain is where the last three words had been met (43.1% to
44.7%); where they had not it reads 30.1% to 30.2%. **Unexplained:** the
candidate-choosing control beats the model writing on its own by about 3 points
at both sizes. Two things changed at once in that line -- whole words scored
instead of pieces committed one at a time, and a shortlist the net supplied --
and they were not separated. The word that came was on the shortlist at 70% of
places.

## The book itself, before it was a net (probe only -- not on disk)

* **Only the two strongest words voting** is the reading rule that survived a
  large test. On held-out guessing (cover a word, pick it from 16; 157,556
  places) the plain book reads 20.9%, half the usual pull off with two voters
  47.8%, and nearer meetings counted more with the full pull off and two voters
  49.4%. On the 333-item test about thirty variations all land between 98 and
  108 of 166 held-out, inside its noise; the stock picks of `sad` and `long`
  fall from 34 to 14-20 and the margin AUC rises from 0.67 to about 0.75.
* **The book takes a word's opposite for its closest friend, and a counted
  "set against" line fixes it.** On 59 drafted opposites items, "which is more
  like it?" reads 14 by the heavier line and 50 with the word met as "X or Y",
  "X but Y", "X than Y" ruled out. The 50 was recounted by hand from per-row
  output after one inverted line printed 6; it was not re-run.
* **On 60 drafted senses items the ambiguous word does the damage**: 44 with
  it, 51 with it deleted. A word voting only from its meetings near another
  word of the sentence spoke on 24 items and was right on 21, and is silent on
  the rest.
* **The exact net gives the book's own answers** (49.4% on both). Squeezed to
  1,024 numbers a word it keeps 35.6% of that and 88 of 141 fields against 93,
  finding 227's pattern again.

## What it means

1. **A net can be written by counting, and it is a lookup.** It answers from
   the last few words; the trained models answer from the sentence. For "he
   had a mommy a daddy and a sister ____" every trained model said `they` and
   the net said `named`.
2. **One-pass methods land at 25-27% from every side tried.** What the trained
   5M has over it with a fifth of the storage is repeated adjustment toward the
   right word on top, sharing between similar words, and choosing which earlier
   word matters -- the pronoun column is that last one, and no counted part
   moved it past 79%.
3. **The counted net adds little beside a trained model**, and less as the
   model grows.
4. **What stands for the counted side:** built in under a minute, every entry
   named by two words, text added by counting, 87 words a second on the
   processor.

**Not run:** a small trained layer on the frozen counted net, proposed three
times in the session. The 60-pass solved layer was stopped while still rising
and has no level-off.
