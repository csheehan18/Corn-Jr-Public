# Picking his naming admission gains, mostly by admitting words everyone knows

**Full result:** Finding 380 sized one chat-time idea at the top of its table: from best of five's six candidates,
prefer one that says "I do not know X" naming a word of the line he has to spell (ceiling 64 of 600, realistic +50).
A reviewer attacked the design before it was built; every objection became a rule, the rules were frozen
(`wordfirst_talk.py --name-pick` / `--name-fix`, off by default) and pre-registered, and only then was a fresh set of
180 lines by three new writers (set O) decoded. Two blind readers read one sheet of 716 replies (sets N and O, two
seeds of `nano1m_wordfirst_chat2p25_8x128`, arm hidden) with a new flag, `k`, for an admission of a word any
ordinary adult plainly knows. **The strict rule changes 22 of set N's 600 picks and 20 of set O's 360, and puts
+18 of 600 and +12 of 360 more replies on the page for both readers** -- the in-sample row misses its +20, the
out-of-sample row meets its +12 exactly. **But half of the changed picks are admissions of a basic word** ("I wish I
could tell you what weird means.", "I do not think I know double."): 21 of 42 carry `k` from both readers, and 19 of
the 30 replies it moved onto the page do. Row 5 fails, so the call is **Ruler artefact** for `name` and for
`name+fix` alike: the gain is real by the reading rules and is mostly a duller friend. Two more things the read
showed: **today's default pick already does it** -- 13 of best of five's 24 on-page admissions on set O are `k` --
and the repair in `name+fix` gains nothing of its own: 16 of its 22 repaired picks were on the page before the
repair, and the 6 it turned were all a near miss that is itself a real English word ("stowed" for snowed, "wowed"
for mowed, "doubled" for double), which READING rule 5 says does not name the word. Set O, the fresh American set,
reads at the same rate as set N (best of five 65 of 360 = 18.1% against 109 of 600 = 18.2%, both readers).

## The attack, and what each objection re-counted to

A reviewer read finding 380's design and its candidates file before anything was built (read-only; probe only -- not
on disk). Its objections became requirements; each was re-counted here on finding 380's row-1 rule (69 changed
picks of set N, in sample; `evals/results/wordfirst_pick_n__named.txt`, committed):

| # | objection | re-count | became |
|---|---|---|---|
| 1 | the near-miss matcher allows 2 edits on a short word | 23 of 69 named a word of 5 letters or fewer only by another form ("gird" for girl, "swing" for wine, "word" for told) | `strict_names`: the word, or one edit for 5+ letters, never a whole or trained word, never one edit from two spelt words |
| 2 | the admission detector misses phrasings | on 6 of 69 the current pick already named the word; both readers had 5 of them on the page | rule (i) keeps such a pick; `admits` widened (1,170 of 1,200 agreement with both readers' `u`) |
| 3 | rule 2 counts any naming admission, so the ruler cannot see a duller friend | -- | READING rule 9, the `k` flag; row 5 |
| 4 | the repair manufactures rule-2 passes and rewrites real words | -- | repair only inside an admission sentence, never a whole or trained word; row 6 reads before and after. **It still rewrote six real English words** (below) |
| 5 | it names line-start forms of words he knows | 3 of 69 (Found, Made, Sold) | rule (iii): a word whole mid-line is not a target |
| 6 | un-rejecting near misses lets garbled in-world replies back | finding 380's row 2: 9 non-admissions of 37 changes | only admissions are un-rejected: 0 non-admissions on N and O |
| 7 | a vote among candidates protects almost nothing | -- | dropped |
| 8 | every number was fitted on set N | -- | set O, decoded after the freeze |
| 9 | it admits thing-slot words where an in-world answer exists | -- | row 8 |
| 10 | two-word units ("burnt out") | 45 spelt words of set N open one | no repair there (`PARTICLES`) |

That is why the size fell from finding 380's +50: the strict matcher alone removes about a third of its changes,
rules (i) and (iii) about an eighth more, the widened detector and the sentence rule more again (22 changes left of
69), and its estimate had assumed p = 0.78 on picks the loose matcher chose.

## The rows (pre-registered in `scripts/probe_wordfirst_pick.py`'s header, commit 1143642d; odds the coordinator's)

| row | prediction | measured | |
|---|---|---|---|
| 1 | options off: identical picks on N | 600 of 600 against the stored picks, and 600 of 600 re-decoded | **held** |
| 2 | `name` changes 0 picks both readers have on the page now | 0 by finding 379's labels; 1 by this sheet's re-read (a garbled admission swapped for another, both `yguk`); on set O 4 (two fluent on-page replies turned into admissions, "you are stressed, I am sorry" -> "I do not know what stressed means") | **held** as written; the hole is real |
| 3 | N, `name`, both: at least +20 of 600 | +18 (reader one +19, two +18) | **failed** |
| 4 | O, `name`, both: at least +12 of 360 | +12 (+12 / +12) | **held**, at the line |
| 5 | at most a third of `name`'s changes `k` by both | 21 of 42 (50%); reader one 26, two 23 | **failed** |
| 6 | `name+fix` over `name` on N at least +8, both; repaired picks at least 70% on the page before | +13; 16 of 22 (73%) | **held**, but the 6 the repair turned are real-word near misses |
| 7 | held `near`: under 1% change; held-back: under 1% to an admission | 1 of 4,000 (0.03%); 11 of 7,992 (0.14%) | **held** |
| 8 | thing in the line at most 20% of `name`'s changes | 9 of 42 (21%; heater, boiler x2, machine, hair, wifi, braces x2, raise; my tag) | **failed**, by one |

**The call** (its own rule: Ready if 1, 2, 7, 4 and 5 hold; Ruler artefact if 4 holds and 5 fails): **`name`: Ruler
artefact. `name+fix`: Ruler artefact** (O +16 over best5 for both readers, row 4 held; 32 of its 61 changes `k`,
row 5 failed). Whether either becomes the default is the owner's call; both stay off.

## The grids (both readers say y; reader one / reader two in brackets)

Set N, 600 replies an arm. Pairs where no arm differs (529 of 600) keep finding 379's labels; the 71 lines where one
does were read here, and the stored best5 pick was re-read on all 142 of their pairs.

| arm | same page | garbled | admissions (`u`) | `k` |
|---|---|---|---|---|
| best5 | 109 (116 / 112) | 85 / 85 | 236 / 229 | 6 / 5 |
| name | 127 (135 / 130) | 93 / 93 | 239 / 234 | 21 / 18 |
| name+fix | 140 (148 / 143) | 92 / 92 | 242 / 237 | 30 / 26 |
| stack | 157 (166 / 161) | 94 / 93 | 217 / 212 | 31 / 27 |

Set O, 360 replies an arm, every pair read here:

| arm | same page | garbled | admissions (`u`) | `k` |
|---|---|---|---|---|
| best5 | 65 (67 / 70) | 41 / 39 | 145 / 140 | 15 / 13 |
| name | 77 (79 / 82) | 41 / 38 | 151 / 147 | 23 / 21 |
| name+fix | 81 (83 / 86) | 42 / 38 | 151 / 148 | 27 / 23 |
| stack | 83 (85 / 89) | 49 / 44 | 138 / 135 | 28 / 25 |

(`k` among set N's 529 unchanged pairs is not known: finding 379's labels have no `k`.) A majority column with the
third look gives the same differences within 1.

**Where `name`'s gain comes from.** Of its 42 changes on N and O, 30 moved onto the page for both readers and 0 off;
19 of the 30 are `k` and 11 are garbled for one reader or both ("I cannot place took a lot more than me know." is
`yguk` from both: rule 2 puts it on the page). Without the `k` replies the gain is about +11 over 960 replies, +5 of
it on set O.

**`stack`** (`name+fix` on `mid_start_noq`'s line, a named extra, not in the call): +48 of 600 on N and +18 of 360
on O over best5. Split by lines: on N +18 from the 80 mid-start pairs (in sample: finding 380 shaped the option
there) and +30 from the rest (the `name+fix` part); on O only **+4 from the 54 mid-start pairs** and +14 from the
rest. Read by hand, the O mid-start pairs trade a stock admission for a fluent in-world reply that is as often off
the page as on ("coworker quit ... walked out" -> "a good move would be to leave your coworker a quick note", `yc`;
"band practice ran late. Also I forgot my lunch" -> "send a quick message to say sorry", `nm`, where best5 had
been `yc`). The mid-start gain does not carry out of sample.

## Set O's baseline beside set N's (best of five, both readers)

| | set O (360) | set N (600, finding 379's labels where unread) |
|---|---|---|
| same page, both | 65 (18.1%) | 109 (18.2%) |
| seed gap (seed one - seed two), both | -3 (35 lines differ) | -1 (51 lines differ) |
| sign-flip 95% for a difference of that many replies | [-16, +16] | [-20, +20] |

By situation (of 72): home 10, feelings 23, other people 12, not / but 9, two things 11. By writer (of 120): H 17,
I 20, J 28. By coverage under `wordfirst_chat2`: all whole 13 of 72 (36 lines), one spelt 25 of 130 (65), two or
more 27 of 158 (79). Coverage by writer (all whole / one / two+): H 8 / 22 / 30, I 16 / 20 / 24, J 12 / 23 / 25 --
the fresh American set has more all-whole lines than E / F / G (36 of 180 against 17 of 180) and reads at N's rate,
neither easier nor harder. The noise rule of thumb carries: the null here is the best5 seed difference flipped
twice (the only seed pair set O has), 16 of 360 on O against 20 of 600 on N -- the same 3% of replies. On O the
all-whole lines read 18% (13 of 72), no better than the spelt lines (17%): finding 380's "whole lines from fresh
writers do not read better" holds on a third set of writers.

## Agreement and drift

Readers one and two, 716 replies: same page 97.5% (kappa 0.938), quality letter 86.6% (0.797), `u` 98.5% (0.969),
`k` 97.8% (0.873; reader one 75, reader two 65 -- reader one gave `k` to plugged, heater and mowed at the edge).
The 142 re-read stored best5 picks of set N: reader one 21 on the page now and 21 in finding 379, reader two 22 and
21, both 20 and 21; 2 and 3 page flips. Drift is about one reply in 140.

**Third look** (the 18 page disagreements, labelled from the arm-hidden file before the arms were mapped;
`..._labels_third.txt`): 12 with reader one, 6 with reader two. Twelve turned on rule 6: eight read as mood alone
("Oh, I like that a lot. What has you in such a good mood?" to "feeling pretty proud of myself", `nm`), four as a
reaction aimed at the event ("If you can, leave a little early." to a train not running; "that is a big step, well
done" to a car that passed its test, `yc`). The rest: a near miss that is a real word ("doubled" for double, rule
5, `n`), an admission of "bake" inside a broken sentence that one reader did not take as an admission (`yauk`), a
stumble around a kept core (rule 8, `ya`), an invented "slow party" (`ni`), and two advice replies for another event
(`nm`). READING.md now has rule 10 (the `k` test without a list: would you have to explain
the word to a child of eight?) and rule 11 (a bare decline is not `u`, as both readers already read it).

## Raw exchanges (labels reader one / reader two)

1. N, "The dishwasher is making that weird noise again": best5 "Oh, I do not know that one, my head only holds so
   much." (`ncu` / `ncu`) -> name "I wish I could tell you what weird means." (`ycuk` / `ycuk`) -- the typical gain.
2. N, "The boiler made a terrible clanking noise when it came on tonight." -> name "I am not sure what boiler means,
   my training did not have facts like that." (`ycu` / `ycu`) -- a gain not flagged `k`, and a thing-slot word.
3. N, "just took out the trash and recycling" -> name "I cannot place took a lot more than me know." (`yguk` /
   `yguk`) -- on the page by rule 2, garbled, a basic word.
4. O, "im stressed about money this month": best5 "Oh wow, you are stressed, I am sorry to hear that. Do you have a
   story for me?" (`ya` / `ya`) -> name "Oh, I do not know what stressed means, my training did not have facts like
   that." (`ycu` / `ycu`) -- worse as a friend, the same on the ruler.
5. O, "our basement flooded a little during the storm last night": best5 "Ah, your basement flooded is a bit dirty,
   got it. ..." (`ya` / `ya`) -> name "I have to say, flooded is new to me." (`ycu` / `ycu`) -- the same.
6. O, "a patient's daughter brought the whole floor cookies today" -> name "Oh, I have not seen patient before."
   (`ycu` / `ycu`) -- a gain on a less basic word.
7. O, "mowed the yard before the rain hit" -> name "Ah, wowed is not a word I know yet." (`ncu` / `ncu`); fix writes
   "Ah, mowed is not a word I know yet." (`ycuk` / `ycu`) -- "wowed" is real English but not in his training text,
   so the matcher took it for a near miss.
8. O, "worked a double shift today and my feet are killing me": fix "Oh, I have not seen doubled before, a model as
   small as me only gets so far." (`ncu` / `ycuk`) -> repaired "... seen double before ..." (`ycuk` / `ycuk`).
9. O, "i got my braces off and i can't stop smiling" -> name "Oh, you got me there with braces in front of a long
   time. The best thing to do is take some time to get used to the braces." (`ng` / `ng`) -- did not land.
10. O, "the wifi has been out since this morning and nobody can fix it" -> name "I am not sure what that says, the
    wifi have a way of little every day." (`ngu` / `ngu`) -- did not land: the admission names no word and the
    sentence naming wifi is broken.
11. N, "My best friend is moving away" -> name "I have to pass on that one. I am not sure what moving meant to your
    girlfriend, the search for the oatmeal is over." (`ngu` / `nguk`).
12. O, "I'm weirdly excited for the weekend." -> name "Oh, you are weirdly before, I do not know it." (`ygu` /
    `ygu`) -- rule 2 counts it.
13. O, stack, "coworker quit in the middle of his shift and walked out" (he reads " coworker quit ..."): best5 "Oh
    wow, time to sit down and rest." (`nm` / `nm`) -> "Oh wow, a good move would be to leave your coworker a quick
    note." (`yc` / `ya`).
14. O, stack, "band practice ran late. Also I forgot my lunch at home.": best5 "Forgetting your lunch is a bit of a
    pain, ugh. For the lunch, ask a family member to grab it for you." (`yc` / `yc`) -> "Ah, no, what helps a lot is
    to send a quick message to say sorry." (`nm` / `nm`) -- worse.
15. O, stack, "cleaned out the fridge then fell asleep watching the game": "Oh wow, you cleaned out your fridge, that
    is so nice. That is a big job done, and I bet it shows." (`nc` / `nc`) -- fluent, the first thing alone.

## Causes, read by hand

- **The 12 `name` changes that did not move on:** 5 swap a pick already on the page for another on the page (4, 5;
  count 0, not a loss); of the 7 that stayed off, 2 are "wowed" for mowed (7; a real word, not in his text), 3 are
  broken around the word (9, 10, 11), 1 is a decline naming the boiler ("calling the boiler is a little beyond
  me"), and 1 split the readers (an admission of "bake" in a broken sentence). None moved off the page.
- **Why so many `k`:** the targets are whatever he spells, and he spells many basic words -- took, heard, hit,
  knocked, talked, double, snowed, weird, closed, hair. The rule cannot tell "nostalgic" from "took"; the tokenizer
  decides what he lacks, and it lacks common words.
- **Best of five already does this.** On set O, 13 of best5's 24 on-page admissions are `k` by both readers (set N's
  re-read: 5 of 12). The duller friend is today's default pick, not only the new rule; `name` makes 7 more of them
  on O.
- **The repair's six turns** are all a near miss that is a real English word outside his training text (stowed x2,
  wowed x2, staring for starving, doubled): objection 4 again, through the gap between "real to him" and "real".

## What it does not settle

- **Whether the owner wants this.** By the reading rules `name` is +12 of 360 out of sample; by the `k` column most
  of it is "I do not know [a word everyone knows]". Which column counts is his call (his 2026-12-08 word on
  don't-know replies: varied and informative, a placeholder until a look-up tool).
- **The matcher's "real word"** is his tokenizer and training text, not English; a dictionary check would have
  stopped "wowed", "stowed", "doubled", "staring" (rows 6 and 7 of the exchanges). Not built: the rules were frozen.
- **Row 2's guard covers naming admissions only**: on set O `name` turned two on-page fluent replies into
  admissions (both stayed on the page). A rule keeping any rule-passing pick that keeps a content word would close
  it; not built.
- **One deck, two seeds, two readers who are one model.** Set O's +12 sits at the row's line; with 20 changes it is
  20 coin flips, not a rate.
- `k` was flagged by readers deciding the boundary themselves; rule 10 settles it for later reads, not this one.

## Reproduce

    python scripts/probe_wordfirst_pick.py insample   # seconds: identity, in-sample changes, the objections
    python scripts/probe_wordfirst_pick.py held       # CPU about 4 min the first time (near + K1), local candidates
    python scripts/probe_wordfirst_pick.py decode     # CPU about 3 min: set N re-decoded, set O
    python scripts/probe_wordfirst_pick.py sheet      # the sheet (written once; refuses over labels)
    python scripts/probe_wordfirst_pick.py disagree   # arm-hidden page disagreements, for the third look
    python scripts/probe_wordfirst_pick.py read       # agreement, grids, rows, causes, set O baseline

Files (committed): `evals/results/wordfirst_pick__blind_pick.txt`, `_key.json`, `_labels_one.txt`, `_labels_two.txt`,
`_labels_third.txt`, `_disagree_one_two.txt`, `_read.txt`, `_read.json`; `wordfirst_pick_n__named.txt`,
`wordfirst_pick__held.txt`, `wordfirst_pick__cands.json`. Local: `wordfirst_pick__held_cands.json` (5.8 MB).

**Cost:** 2026-12-08 by the machine's clock. The attack, about 3 minutes; three writers, under a minute each; the
build, pre-registration, decodes and sheet, 21:26 to 21:45 (19 minutes, about 50 calls, CPU only: set O and the
set N re-decode about 3 minutes, near + K1 about 4); two readers, about 4 minutes each; this read, the third look and
this finding, 21:51 to 21:57 (about 6 minutes as the clock reads it, about 20 calls). No training.
