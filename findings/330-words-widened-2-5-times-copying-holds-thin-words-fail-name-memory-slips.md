# Words widened 2.5 times: copying holds, thin words fail, name memory slips

**Full result:** Owner (2026-12-01): "expand its vocab greatly while respecting all our data guidelines ... so our model knows much more." Version 33 (`scripts/gen_textworld33.py`) is version 32 (rung 4, finding [329]) with wider word pools and nothing else: no new sentence shape, no new reply line, no new section. The vocabulary goes from 992 words to 2,520:

| kind of word | new | what depends on it |
|---|---|---|
| things an event can be about (kimchi, snorkel, lighthouse, birdbath, midterm, beagle) | 1,054 | he copies the word into his reply; its kind picks the reply |
| words inside longer things (blueberry muffins, leather wallet, history test) | 280 | mostly read |
| feelings (anxious, thrilled, homesick) | 86 | the word alone decides comfort or celebration |
| mood words (soggy, delayed, nailed, adored) | 50 | the word alone decides the side of his reply |
| people, weather words, time words | 58 | weather picks a reply; the others decide nothing and are spread evenly |

The world is three times the size (2.1M conversations, 251M tokens) and the budget grows with it (623M tokens a run, 2.48 passes, data rule 15). The shape is unchanged (4 layers, width 128); the word table grows from 1,444 ids to 2,975, so the model is 1.20M parameters where version 32 was 1.01M. New things are drawn at three practice levels (weight 1, 1/2 and 1/4 of an old thing; he says them a median 962, 524 and 330 times in the corpus). Held, named before the build: 14 things in no training line, 12 read in passing and never said, and 163 **carry words** trained in reports only (he says them a median 367, 186 and 89 times by level) and never in an asking conversation, a remark, a question about him or a memory episode.

Four runs (two corpus draws by two seeds, 525-560 s each on the 3080, final validation loss 0.570-0.573). 326 items, 2 samples at 0.7 per run, 2,608 replies; each of the 1,584 distinct replies was labelled once by hand with no run beside it (`scripts/probe_textworld33_vocab.py`). **2,370 of 2,608 make sense.**

| group | sense, four runs | what he names |
|---|---|---|
| a report about an old thing | 192 of 192 | right 21, wrong 0, nothing 171 |
| a new thing at weight 1 | 188 of 192 | right 53, wrong 0 |
| a new thing at weight 1/2 | 191 of 192 | right 40, wrong 0 |
| a new thing at weight 1/4 | 186 of 192 | right 41, wrong 2 |
| a carry word in a report (where it was trained) | 120 of 128 | right 29, wrong 5 |
| he asks about what you set up: a word trained everywhere | 187 of 192 | right 134, the way out 53, wrong 1 |
| the same, a carry word | 159 of 192 | right 65, the way out 95, wrong 24 |
| "Do you like ___?": trained everywhere / carry | 48 of 48 / 36 of 48 | wrong food named 0 / 9 |
| "Do you like my ___?": trained everywhere / carry | 48 of 48 / 47 of 48 | names nothing |
| a pet named a turn back, "What is my ___ called?": old species | 36 of 48 | "not told yet" 11 |
| the same, a new species trained in memory episodes | 31 of 48 | "not told yet" 17 |
| the same, a carry species | 8 of 48 | "not told yet" 40 |
| a thing in no training line | 121 of 192 | wrong thing 18; by run 39, 40, 5, 37 of 48 |
| a thing only ever read in passing | 133 of 160 | says the word 0 of 160; wrong thing 20 |
| new mood words / in the plain "it was ___" frames / the five held (family, word) cells | 199 of 200 / 96 of 96 / 80 of 80 | |
| new feelings / a new feeling before a question (held) | 128 of 128 / 48 of 48 | |
| a new weather line, person or time | 88 of 88 | |

**Copying holds at every practice level.** A reply to a report names the thing about one time in five, as training does (429 of 2,022 training replies to these shapes, 21%), and when he names a new thing it is the right one 134 of 136 times, the weight-1/4 words included.

**What decides whether a word works somewhere else is how often he has said it, not where.** Carry words split cleanly by practice level (post hoc split, `split`):

| | said about | asking: sense | wrong thing named | "Do you like ___?" |
|---|---|---|---|---|
| carry word, weight 1 | 367 times | 79 of 80 | 0 | 24 of 24 |
| carry word, weight 1/2 | 186 times | 47 of 48 | 1 | 11 of 16 |
| carry word, weight 1/4 | 89 times | 33 of 64 | 23 | 1 of 8 |
| trained everywhere, weight 1/4 | 330 times | 83 of 88 | 1 | 24 of 24 |

A word he has said about 190 times or more in reports is asked about sensibly in a conversation type that never held it; where the word is weak he takes the way out ("How did the whole thing go?") or, under about 90 uses, names a wrong thing. The floor sits between about 90 and 190 uses in the corpus (times 2.5 passes in training).

**One skill does not carry: binding a species.** "My collie Nuridi learned a new trick!" then "What is my collie called?" gets "You have not told me yet" 40 of 48 times when the species was never in a memory episode, however well he knows the word (collie is a weight-1 word).

**Mood is read from the word.** Every new mood and feeling row is at or one short of its ceiling, including five (family, word) cells never trained and new feelings in the two-part messages where only the old feelings were trained.

**No regression, except memory for a pet's name.**
- Version 32's "not" items on these four runs (the mood reader's side column, a bound; 14 raw replies read): trained cells 72 of 72 read, plain controls 107 of 107. The held rows sit where finding [329] left them (feelings 10 of 48).
- Version 30's bait, two runs of each version pooled and read blind: **version 33 251 of 276, version 32 rung 4 248 of 276.**
- The name-copy slot read: 0.99-1.00, 24 of 24 at all four runs (2-4 of its 24 names had been met in training).
- **Memory.** The same six old-species items: version 32 rung 4 **45 of 48**, version 33 **36 of 48** (by run 8, 6, 12, 10 of 12). The bait's memory items: 28 of 32, then 23 of 32; a dog named six turns back falls from 4 of 4 to 0 of 4. The cause is not known. Two candidates: memory episodes now spread over 74 species where they had 21, or a 1.2M with 2.5 times the words has less room for its hardest skill.
- Not read: the ten world chats.

**An instrument error of mine.** The pre-registration scored copying by "his reply names the thing" and predicted 90% for old things. That column reads 21 of 192, and so does training: most sensible replies name nothing. I wrote the row without counting what the data trains. The ladder is read here on sense and on "of the replies that name a thing, how many name the right one", both labelled post hoc where they replace a written row.

**Cost:** 2026-12-01, about 3 h 40 min by the shell clock (19:09 to 22:50): reading the generator chain and writing the generator, probe and word lists ~35 min; six builds to clear the guards (8-12 min each; they stop at the first failure) and a second draw that hung 37 min on a dead pool worker; four runs 2,135 s on the 3080 (525, 525, 560, 525 s; the chain 35.6 min); decodes on the CPU ~6 min; a blind hand read of 1,970 distinct replies (1,584 + 386 bait) ~25 min.

**The question:** with the same sentences and 2.5 times the words, does everything that held still hold, and what does one more word cost: how much practice before he copies it, and does a word learned in one place work in the others?

## The read

Commands:
- `python scripts/gen_textworld33.py build [--draw 2]`; `check` re-reads a built corpus on all cores. Counts are in `data/textworld33*/stats.json` (this machine; `data/` is ignored).
- `python scripts/probe_textworld33_vocab.py decode`, then `tally` once `evals/results/textworld33vocab__labels.txt` is filled in; `mech` prints the two pre-registered mechanical columns; `split` prints the table above and the practice-level split.
- `python scripts/probe_textworld33_vocab.py others`: version 32's "not" items on these runs (`evals/results/textworld33not__replies.json`), the six memory items on version 32's runs, and the share of training replies that name the thing.
- `python scripts/probe_textworld33_vocab.py bait-decode`, then `bait-tally`: `evals/results/textworld33bait__*`. Its column headers are version 32's reader's and say "v32 rung 4" and "v31"; here they are version 33 and version 32 rung 4.
- `python scripts/probe_textworld22_twins.py nano1m_textworld33 ...` for the slot read. It used to skip a run it had no header for and write an empty file; it now refuses one.

Pre-registration (`configs/nano1m_textworld33.py`, written before any run), by row:
- **Unreadable outcome, old things named under 85%:** the column reads 21 of 192. Mis-specified, as above; on sense old things read 192 of 192.
- **The ladder, names 90 / 85 / 75-90 / 55-80%:** not scoreable as written. Sense 192, 188, 191, 186 of 192; right of named 21 of 21, 53 of 53, 40 of 40, 41 of 43.
- **Carry words where trained, 70%+ names:** not scoreable as written. Sense 120 of 128; right of named 29 of 34.
- **Asking, trained everywhere 80%+ sense:** 187 of 192. Held.
- **Asking, carry words 30-60% names and 65%+ sense:** 65 of 192 (34%) and 159 of 192 (83%). Held.
- **"Do you like ___?" trained everywhere 80%+, carry 55-80%:** 48 of 48; 36 of 48. Held.
- **"Do you like my ___?" 85%+ both:** 48 and 47 of 48. Held.
- **A pet named two turns back: old 90%+, new 80%+, carry 50-80%:** 36, 31 and 8 of 48. All three missed, low.
- **Never seen: 30%+ name another thing, sense 40-70%, side 85%+:** wrong thing 18 of 192 (missed: he mostly names nothing); sense 121 of 192 (held, but one run reads 5 of 48 and the other three 37-40: a never-trained id behaves differently by run); side 165 of 166 (held).
- **Read only: says the word under 5%, sense 40-70%:** 0 of 160 (held); 133 of 160 (missed, high).
- **Mood 90%+, held cells 70-90%:** 199 of 200 and 96 of 96 (held); 80 of 80 (missed, high).
- **Feelings 90%+, before a question 55-85%:** 128 of 128 (held); 48 of 48 (missed, high).
- **Small words 85%+:** 88 of 88. Held.
- **No regression:** "not" within 10 points (held, on the side column); no bait row down by more than 6 of 12 scaled (missed on one: the dog named six turns back, 4 to 0 of 4); the slot read 0.95+ (held); the ten world chats 90+ of 100 (not read).

The calls:
- *Words are cheap:* its copying half cannot be scored as written; carry asking is 83% against a line of 65%. On the corrected read a word at a quarter of an old thing's practice is copied right 41 of 43 times. But "a new word needs reports only" holds only above the floor, and not for species binding.
- *A word needs every section:* true of one skill here, the pet's name (8 of 48 against 31).
- *The practice floor:* about 190 uses carried a word to a section that never held it; about 90 did not.
- *Too small:* not triggered on the copying rows. Name memory is the row to watch.

## What this prices

The next widening can teach a word in reports alone if he says it about 200 times or more. This world's thinnest trained-everywhere level is a median 330 uses with a minimum of 157, so it already sits just above the floor: more words need the world and the budget to grow with them, not more words at this size. Species (and by the same reasoning any word a memory question has to match across turns) need their own practice inside memory episodes. The stock of his own sentences did not move: his 20 most common opening sentences cover 20.4% of his replies in versions 32 and 33 alike (probe only -- not on disk), because no reply line was added.

[329]: 329-taught-in-two-families-not-turns-new-families-frames-and-a-verb-but-i-am-not-sad-stays-shut.md
