# A quarter of his replies admit; recited beat built two to one

**Full result:** The owner wants to get back to generalising and composing. Before any training, this counts what
finding 383's blind labels already say about the voice2 friend (1M word-first, 8 x 128, three seeds, 1,440 best-of-five
picks on sets N and O). Each pick is sorted by whether he **recited** a whole deck reply (R), **paired** deck sentences
anew (S), **filled** a known pool frame with a new thing (T) or wrote a **new sentence** (X), and each reply is mapped
back to the voice2 cells its sentences come from. The map was proved on 5,000 deck rows first (true cell in the mapped
set 4,038 of 4,039; family right 97.9%, 99.5% where the text belongs to one kind). Two results. **A quarter of his
picks are admissions** -- 119, 130 and 114 of 480 by seed (24.8%, 27.1%, 23.8%) -- and only 13 of the 363 are on the
page for both readers; finding 383's 7.1-14.2% came from detectors that know only the earlier decks' wording, and is
corrected here. **With admissions taken out, a recited reply is on the page about twice as often as a built one**:
R 163 of 521 (31%), S 22 of 145 (15%), T 60 of 322 (19%), X 10 of 89 (11%), sets N and O pooled. Novel and good
replies do exist: 56 built replies (not R, not an admission) are on the page and human for both readers. Read
against two taggers' line tags, mood read right is worth a lot on bad news (lines tagged bad: sorry-side replies on
the page 105 of 181, glad-side 7 of 156) and less on good (glad-side 63 of 197). Of the 1,108 replies both readers
mark off the page, admission is the largest named cause (345), then wrong mood (191); 406 fit the kind of situation
and miss its particulars. Predictions: 2 right, 3 wrong, 1 not testable. Nothing was trained.

## What was counted, and from what

- **Picks and labels:** finding 383's reply caches (`evals/results/wordfirst_voice2arm__replies_*.json`) and its five
  blind sheets with both readers' label files (`wordfirst_voice2arm__blind_{n1,n2,o,n3,o3}*`). "On the page" = `y`
  for both readers, "human" = `h` for both, "good" = `yh` for both. Seeds 1-2 were read on sheets n1 / n2 / o, seed 3
  on n3 / o3 by different readers.
- **Line tags:** the 480 lines of sets N and O, tagged alone (no replies shown) by two taggers on four axes -- mood
  good / bad / mixed / flat, who self / other, time done / now / ahead, ask question / telling
  (`evals/results/wordfirst_compose__lines.txt`, `_key.json`, `_tags_one.txt`, `_tags_two.txt`). Agreement: mood 467,
  who 473, time 470, ask 480 of 480. **Both taggers are the same model reading the same rule sheet**, so this
  agreement bounds their consistency; it is not two independent human readings. A tag is used only where both agree.
- **Deck and pools:** `data/wordfirst/voice2_p25/train.txt` (all passes) for R and S; the pools as
  `scripts/wfgen/voice.py` loads and validates them (`load_pools2`, and version 1's `load_pools` with slang dropped,
  as a version 2 build does) for T, X and the map.
- Everything in `evals/results/wordfirst_compose__count.txt`; the command is `compose` in
  `scripts/probe_wordfirst_voice.py`, whose `COMPOSE_DOC` holds the levels, the map and the predictions (commit
  5edb42b5, before any table on his picks was run).

## The map, and how it was checked

Each pool phrase is a source: a version 2 cell with its kind (glad, sorry, sorry_other, plan, ack, decide), a special
pool (can, decline, back, feel, detail), or a version 1 slot (admissions, declines, greetings, and the reactions
cells borrow as their lead). A reply's cell set is the intersection of its sentences' sets, or the smallest one where
they share none. Where a set holds cells of more than one kind, the kind holding over half of the deck's draws of
those phrases wins (counted from passes 1 on), else `mixed`.

**Proved on rows whose answer is known** (5,000 seeded pass-0 rows of voice2_p25 with their recorded cell; 266 rows of
kept chat2 text set apart; count file, top): true cell in the mapped set 4,038 of 4,039; family right 4,634 of 4,734
(97.9%) -- of the 100 misses, 76 are texts the pools hold under two kinds ("Of course." in thanks and in can), and on
the 4,658 rows whose text one kind holds it is 4,634 (99.5%); every sentence matched a pool phrase on 4,734 of 4,734;
the sentence split matched the phrase pieces on all 4,734. The first version read 90%; six fixes got there, each
written into `COMPOSE_DOC`: the decline pool as a source for `dec_*` phrases; a detail comment gives way to its
cell's question; admissions from `adm_*` phrases, with the old detector deciding only where no pool phrase matches
(alone it read "That's crummy." as an admission); `{time}` one word ("Good {time}." had matched "Good to hear
you're into..."); a bare `{word}?` piece only before its phrase's next piece; mixed kinds settled by deck draws.

**Read by hand before trusting a table.** Twenty random picks, read: levels right on 19. The miss, "You'll have to fill
me in on trained on your sister.", came out X because `{word}` was held to two words; it is the admission frame round
a garbled run (T, admission). The limit was removed before any table was read (commit a3f96a36). Families looked
right; the smallest-set rule makes one kind of oddity -- "I don't have that in me. What's the news?" maps to `can`,
because the question sits only in the can pool, though by eye it is a decline. Forty seeded rows are in the count file
for a second read.

**"Wrong mood" is by cell kind, not by the phrase's tone.** A bad line answered from glad or plan cells counts as
wrong; 13 such replies are on the page for both readers, and several read fine ("Hope it's not too pricey. Just the
truck, or anything else?" is a plan cell answering a grinding-brakes line). Plan cells are not a mood; the glad cells
alone answer bad lines 156 times, 7 on the page.

## Part A: reciting against building

Raw, every pick (count file, "Part A: voice2/1-3 pooled"):

| level | set N picks | on the page | set O picks | on the page | good (N+O) |
|---|---|---|---|---|---|
| R recited | 450 | 114 (25%) | 270 | 49 (18%) | 160 |
| S new pairing | 90 | 13 (14%) | 67 | 10 (15%) | 22 |
| T new filling | 301 | 47 (16%) | 169 | 25 (15%) | 43 |
| X new sentence | 59 | 5 (8%) | 34 | 5 (15%) | 1 |

Admissions apart (count file, "Part A, admissions apart"):

| level | set N picks | on the page | set O picks | on the page | N+O on the page | good (N+O) |
|---|---|---|---|---|---|---|
| R | 315 | 114 (36%) | 206 | 49 (24%) | 163 of 521 (31%) | 160 |
| S | 83 | 12 (14%) | 62 | 10 (16%) | 22 of 145 (15%) | 21 |
| T | 203 | 39 (19%) | 119 | 21 (18%) | 60 of 322 (19%) | 34 |
| X | 57 | 5 (9%) | 32 | 5 (16%) | 10 of 89 (11%) | 1 |
| admission | 242 | 9 (4%) | 121 | 4 (3%) | 13 of 363 (4%) | 10 |

- **A frame filled from the line lands twice as often as one filled from elsewhere:** T replies whose fill is a run
  of the person's words are on the page 49 of 214 (23%); with another fill, or none, 11 of 108 (10%) (admissions
  apart, N+O).
- **Novel and good:** 66 picks are not R and good; 10 are admissions, leaving **56 built replies** (N 30, O 26), all
  listed under "novel and good, not admissions" -- e.g. "Hard to shake off failing your driving exam." to a failed
  driving test, "Small isn't always a bad thing. Where'd you get the raise?" to a smaller raise than hoped.
- **By test-line group** (raw, N): feelings lines are where recited replies do best, 52 of 118 on the page against
  11-26 in the other groups; two-thing lines are the only group where T does as well as R (19 of 66 against 26 of 87).
- chat2/1-3 beside it (no pools, so R / S / other): R 262 picks, 36 on the page; S 79, 23; other 1,099, 110.
  Per-seed tables for both decks are in the count file.

## Admissions, and the correction to finding 383

The pool map counts an admission where a sentence is an `adm_word` or `adm_line` phrase; finding 383 used
`arm_admits`, the detectors of the chat2, voice1 and voice2 tokenizers' unknown parts plus a plain list, which know
the earlier decks' wording. Per seed (count file, "admissions"): map 119 / 130 / 114 of 480, `arm_admits` 68 / 40 /
34. Pooled: both 137, map only 226, old only 5. The 25 seeded map-only picks printed for a hand read are all plain
admissions in the new wording ("I don't really get that one.", "Not sure I follow. Can you put that differently?",
"Haven't heard of applied."); none of the 5 old-only picks is one ("That's a good thing to have. What is it about
the gym?"). The chat2 column was checked cheaply: of 20 seeded chat2 picks `arm_admits` does not flag, none reads as
an admission (session's read of the list printed in the count file), so chat2's 26.7-43.3% stands as measured.

**So finding 383's sentence "he admits far less ... and guesses instead" does not stand**: he admits on about a
quarter of picks, near chat2's low end. No pass rule in 383 used that column, and its call is untouched.
`wordfirst_voice2arm__counts.txt` is left as measured; `arm_admits` now carries a comment saying it under-counts the
voice wording and that `compose` holds the pool-based count.

**What the admissions name.** 158 name a word (13 on the page), 205 name none (0 on the page). Of the 158 named
words: 60 are neither in the line nor said on the person's side of the deck -- garbled ("repaatting", "piksedy"), 6
on the page; 37 are in the line and never on the person's side of the deck ("homesick", "flatmate", "flooded"), 6 on
the page; 36 are deck words not in the line ("touchy", "scary"), 0 on the page; 25 are in the line and seen in the
deck ("stressed", "relieved", "rearranged"), 1 on the page. The 205 that name nothing ("I don't really get that one.")
are said to lines like "Washed the car and picked up some groceries." -- lines made of words he has seen.

## Part B: what he read

All from the count file, three seeds pooled, N+O unless stated; tables by seed and by set are there.

**Mood.** Deck share by cell kind (`voice_spec2.json` `share`, 264 cells): glad 46.3%, sorry 19.9%, ack 15.0%, plan
12.8%, sorry_other 4.3%, decide 1.7%. Test lines by agreed mood: bad 225 (46.9%), good 123 (25.6%), flat 99, mixed 20,
13 not agreed.

| line mood | picks | glad side | sorry side | admitted | other |
|---|---|---|---|---|---|
| bad | 675 | 156, page 7 | 181, page 105 | 175, page 4 | 163, page 20 |
| good | 369 | 197, page 63 | 19, page 0 | 80, page 7 | 73, page 11 |
| flat | 297 | 107, page 23 | 15, page 1 | 86, page 1 | 89, page 14 |
| mixed | 60 | 18, page 3 | 9, page 2 | 14, page 1 | 19, page 2 |

(glad side = glad cells and feel_good; sorry side = sorry, sorry_other, feel_bad, feel_body.) A bad line read as bad
lands 58% of the time; a good line read as good, 32%. Bad lines answered from glad or plan cells only: 190 of 675, 13
on the page; good lines from sorry cells: 17 of 369, 0 on the page.

**Time.** Lines tagged ahead (27 lines, 81 picks): done cells 36 (1 on the page), plan or ahead cells 18 (6), neither
27 (0).

**Who.** Lines about the writer: sorry (self) replies on the page 50 of 95, sorry_other or a `{who}` phrase 20 of 56.
Lines about someone else: self 9 of 45, other 4 of 42, neither 36 of 432. Overall voice2 is on the page 49 of 519 on
lines about someone else against 215 of 900 on lines about the writer.

**Asks.** Every line was tagged telling; no line in sets N or O asks him anything.

**Where off-page replies go** (1,108 both readers mark off the page; causes not exclusive):

| cause | replies | share |
|---|---|---|
| admission | 345 | 31% |
| wrong mood | 191 | 17% |
| level X (a new sentence) | 79 | 7% |
| wrong who | 68 | 6% |
| wrong time | 65 | 6% |
| none of these: right kind of situation, wrong particulars | 406 | 37% |

**chat2 beside voice2, by line tag** (on the page, both readers, N+O): voice2 is above chat2 on every tag value --
good 81 of 369 against 42, bad 136 of 675 against 88, self 215 of 900 against 139, other 49 of 519 against 26; the
closest is lines that look ahead, 7 of 81 against 6. On set N alone chat2 is ahead on mixed-mood lines (5 of 36
against 4) and ahead-lines (4 of 51 against 2), both small.

## Predictions against outcomes (registered in `COMPOSE_DOC`, commit 5edb42b5)

1. Level X on the page under 5% of its picks (85%). **Wrong:** 10 of 93 (11%); N 5 of 59, O 5 of 34.
2. On set N, R and T on the page within 5 points (50%). **Wrong:** R 114 of 450 (25%), T 47 of 301 (16%), 9.7
   points; admissions out, R 114 of 315 (36%) against T 39 of 203 (19%).
3. At least 60 picks not R and good (70%). **Right:** 66 (N 37, O 29); 56 without admissions.
4. Among off-page replies to bad lines, at least 40% from glad or plan cells only (60%). **Wrong:** 175 of 516 (34%),
   and admission, not mood, is the largest named cause.
5. Ahead lines answered from done cells more than plan cells (65%). **Right:** 36 against 18.
6. Question lines are where chat2 is furthest ahead (40%). **Not testable:** no line was tagged as a question.

## What it does not show

- **Requests are unread.** No line in sets N or O asks him anything (0 of 480 tagged as a question), so every blind
  read so far has measured telling lines only.
- Only 27 lines look ahead; the time rows rest on 81 picks.
- Seed 3's labels come from different readers than seeds 1-2.
- The level split says where replies land, not why: recited replies are also the generic, safe ones, so R's higher
  page rate can be a property of the phrases rather than of reciting.
- The line taggers are one model twice; the map is proved on deck rows, not on his picks, beyond the 20 read by hand.
- Nothing here was trained, so no lever is tested.

## Open (listed, not decided)

- Admissions on lines made of everyday words as the largest single miss (205 that name nothing, 0 on the page).
- The deck's mood mix (glad cells 46% of share) against the test lines' (47% bad).
- Lines about someone else: 49 of 519 on the page against 215 of 900 about the writer.
- A held-out pairing test (S and T built on purpose from parts never seen together).
- A test set that asks him things.

## Reproduce

    python scripts/probe_wordfirst_voice.py compose --check   # the map on 5,000 deck rows, about 20 s
    python scripts/probe_wordfirst_voice.py compose           # the count file, about 40 s, CPU

Files (committed): `evals/results/wordfirst_compose__count.txt`; `evals/results/wordfirst_compose__lines.txt`,
`_lines_key.json`, `_lines_tags_one.txt`, `_lines_tags_two.txt`; finding 383's caches, sheets, keys and label files;
`scripts/probe_wordfirst_voice.py` (`COMPOSE_DOC`, `compose`).

**Cost:** 2026-12-09 08:08 to 08:32 by the machine's clock, about 24 min, CPU only, no GPU.
