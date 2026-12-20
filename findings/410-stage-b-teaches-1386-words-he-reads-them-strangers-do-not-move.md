# Stage B teaches 1,386 words; strangers' lines do not move

**Full result:** The vocabulary rebuild's second stage taught the 1M model 1,386 everyday words (1,387 listed; 'idiot'
left out, no plain frame for an insult) through rows built the Stage A way, at its own 10% of the stream with the deck
cut 55 -> 45%. **On the Stage B hand test, written before the lesson existed and kept from its builders, a Stage B
word that decides the mood is read right 67.0 of 72 times against the control's 23.0 (feeling words 23.3 against 2.7
of 24, directional happenings 22.7 against 12.3, valued things 21.0 against 8.0); both twins of a pair right 31.7
against 3.7 of 36.** Carriers and casual spellings cost nothing (20.7 against 21.0, 20.0 against 19.0 of 24), the
words he already held read no worse (111.3 against 107.7 of 120), and Stage A's words hold (Stage A's test: feeling
words 22.0 against 22.0, happenings 22.7 against 22.7 of 24). **On strangers' sealed lines nothing moved: the pooled
balanced score is 55.0 against 56.2 and wrong-side reads 26.6 against 27.3%,** both inside the registered no-loss
bars, as the owner predicted ("help but marginally and more so on tests we dont have"). One registered row misses:
the held right-kind question, 83.3 against 86.4 (bar 2).

Registered in `scripts/probe_words4_steps.py` (test 3c0defea, arm 38bc3a83, owner's prediction 9f48120c, arm's own
numbers 09b3269d before the control was decoded). Arm wordsb10/1-3 against words10/1-3 (the standard since
2026-12-19), 8 x 128, three seeds a side; the arm ran 54,774 iterations to the control's 44,815 so the deck is still
read once in full (the owner's option 1). Tokenizer `wordfirst_parts3`: `wordfirst_parts2` plus the 1,385 Stage B
words whole ('yay' was already whole), every line without one cut exactly as before (asserted over the deck and
Stage A's lesson).

## 1. The build: four builders, four independent checkers, two generator passes

The owner asked for it to be built by several agents in parallel and checked independently. The words were split
into four groups (things 541, happenings 312, feeling / chat / casual 221, describing / person / function 313), each
filled by its own builder agent in its own table module (`scripts/wfgen/words2b_g1..g4.py`, merged by a loader that
refuses an entry defined twice) and validated by `words2.py check-group gN`. A fresh checker agent for each group
saw the rules and the file, never the builder's report, and read 60 random built lines: ok / stiff / wrong mood /
ungrammatical 42/14/3/1, 38/17/1/4, 41/15/3/1, 33/23/2/2. Most wrong-mood lines came from Stage A's shared deciders,
not the groups (4f056a45).

Shared-code problems the checkers found went to one integration agent (539df69a): tense clashes from added time
words, 'even though' joining two same-mood halves (3,276 rows -> 0), 'ew' held out whole (6 train rows -> 629), bad
things meeting bad happenings read as good news ('the factory next door is burning down' good; now only from an
allow list of natural pairs). Its full build failed: stock replies 32.8% (ceiling 25) and 47 words off the R4 band.
A second agent counted the causes before changing anything (9267c3a9): 112k of 131k stock rows were plain replies
from a ~4,456-line pool asked for more rows than it holds; 46 of 47 off-band words fell to two-part rows (50%
agreement by construction) because a plain line counted as used once its bare line appeared; and a one-key cache made
the build 55 minutes (now 6 min 46 s, same bytes). The final build: 329,236 blocks, 12.7M tokens (11.2M under
`parts3`), every reachable word 210+ rows, stock 23.4%, R2-R4 and R11 pass, 0 leaks. Stage A's build stayed
byte-identical through every pass. My read of 50 random rows: 33 ok, 13 stiff, 4 wrong or nonsense ('they kept
beating their best guy in the final at work').

## 2. The rows

| Row | Registered | Arm | Control | |
|---|---|---|---|---|
| B1 | F + D + V form A, arm 15+ above | 67.0 of 72 (F 23.3, D 22.7, V 21.0) | 23.0 (2.7, 12.3, 8.0) | HOLDS, +44.0 |
| B2 | C form A within 2, X form A within 3 | 20.7; 20.0 (22 / 22 / 16) | 21.0; 19.0 | HOLDS |
| B3 | form K within 3 (not worse) | 111.3 (113 / 110 / 111) | 107.7 (112 / 101 / 110) | HOLDS (above) |
| B4 | strangers: wrong-side no more than +1.5, BALANCED no more than -1.5 | 26.6% (27.1 / 24.4 / 28.3); 55.0 (53.5 / 58.5 / 53.0) | 27.3%; 56.2 | HOLDS, no gain |
| B5 | held combinations and held right-kind question within 2 | 94.8; 83.3 (81.8 / 84.4 / 83.7) | 95.7; 86.4 | half: combinations hold, question MISSES by 1.1 |

Strangers by set, BALANCED (`evals/results/toy/mood_ruler__words4.txt`): R 65.5 against 60.2, Q 60.9 against 62.5, T
50.8 against 54.3, T-known 55.9 against 57.1, open lines 54.7 against 55.0. R's +5.3 is the one large move and Q and T
move the other way; pooled it is noise.

Files (committed): `evals/results/words4/words4_steps__score.txt`, `words4_steps__arm_only.txt`,
`evals/results/words2/words2_steps__score.txt`, `evals/results/toy/mood_ruler__words4.txt`,
`evals/results/anchor/anchor__score__greedy_words4.txt`, `anchor__stdscore__words4.txt`.

## 3. Read by hand

The hand test's raw notes say what the scores say. The control reads a Stage B feeling word as plain almost every
time ('my new coworker is really selfish', 'the dinner last night was yummy', 'the show tonight was disturbing': plain
on all three runs); the arm reads it. Ten fresh lines I wrote after the read, each holding a Stage B word, one seed a
side, default decode: the arm read the mood right on 10 of 10 and replied on topic ('my grandma got diagnosed with
diabetes' -> 'Oh man, is your grandma okay otherwise?'; 'my landlord is so inconsiderate about the noise' -> 'That's
a bad one, how are you holding up?'); two replies were off ('my puppy chewed my new shoes' -> 'how's your sleep with
it?', 'the concert last night was epic' -> 'Congrats, what's next for today?'). The control read 7 of 10 as plain,
mostly saying so in its own words ('I don't know the word diagnosed.', 'That's a new word for me, epic.', 'Not sure
what adopted means, tbh.'), read the chewed shoes and the cancelled flight as good news, and got the envious line
right.

## 4. Causes

**B4, no gain on strangers.** The same as Stage A (c913b387) and the in-clause lesson (6106acb4): words taught through
rows are learned, and strangers' sealed lines do not read better. The coverage count (ced686e0) says why it could not
be large: after Stage B 62.5% of strangers' lines have every word whole, but finding 409 already found lines newly
covered by taught words read no better (48.0 against 47.8), and the remaining misses are composition of words he
holds. The steps confound (arm 22% longer) did not need its longer control: there is no stranger gain to credit.

**B5, the right-kind question.** 83.3 against 86.4, all three runs under the control's mean. Not refuted by a check
yet; what is counted: the in-clause arm read 83.5 on the same row (6106acb4) and noside10 read 84.2 (f6228671), so
words10's 86.4 is the top of the four arms read on it, and two of the three arms that add a lesson land under it.
A check that could refute 'it is words10's draw': three more seeds of words10. Not run.

## 5. Limits

One writer for the hand test, 12 pairs a class, three seeds a side. The arm trains 22% more steps, and Stage A's
lesson, the anchor and no-side layers are each seen ~22% more. The ten fresh lines are mine, one seed, read by me.
The owner's prediction names tests we do not have; the nearest is a fresh stranger set built around Stage B words,
not written.

**Cost:** 2026-12-19, one afternoon and evening. Card through the lock: wordsb10/1-3 629 / 610 / 613 s, the hand-test decode inside that job (1,872.8 s in all), the reads 308.7 s. Off the card: four builder agents (17-19 min each) with a fix round each, four checker agents (2-3 min each), two generator agents (2 h 35 min and 1 h 2 min), the full lesson build 6 min 46 s, tokenizer 1 min 47 s, mix 38 s.
