# On every kind of message he lands a third; misses answer another

**Full result:** Set S is a new ruler: 315 lines by three writers in three voices (a college student, a retired
librarian, a night-shift nurse), 21 in each of fifteen kinds. That is sheet A's twelve kinds plus `banter`, `tone`
(sarcasm) and `small_talk` (plans, opinions, meh). The writers worked from a brief alone and never saw the model, a
deck or another set. The standard model, std/1-3, was decoded as it runs: best of five, his read first, and the
deck's first-word rule. Two blind readers labelled the 922 distinct replies under `evals/situations/READING.md`, and
agreed on the page column for 95.0%. **He is on the same page 35.7% of the time over all fifteen kinds (36.7 / 37.5 /
32.9 by seed).** Garble is about 1%, so his language is fine. **Half of all replies (51%) are `m`: a fluent reply that
fits some other line.** Plain news, which every set since finding 379 measured, is not his strong ground on these
writers' lines either: home 46.8, other people 35.7, and lines that turn on a not or a but 13.5.

| kind | on the page (std/1 / 2 / 3) | mean | guess | clean | `m` | admits |
|---|---|---|---|---|---|---|
| home | 47.6 / 61.9 / 31.0 | 46.8 | 70 | 40 | 40 | 5 |
| feelings | 69.0 / 50.0 / 54.8 | 57.9 | 65 | 53 | 34 | 11 |
| other_people | 40.5 / 33.3 / 33.3 | 35.7 | 60 | 18 | 47 | 2 |
| **not_but** | 7.1 / 19.0 / 14.3 | **13.5** | 45 | 10 | **80** | 2 |
| world_questions | 19.0 / 38.1 / 23.8 | 27.0 | 5 | 37 | 55 | 52 |
| two_things | 16.7 / 19.0 / 26.2 | 20.6 | 30 | 20 | 63 | 0 |
| greetings | 81.0 / 81.0 / 66.7 | **76.2** | 70 | 85 | 10 | 13 |
| about_him | 11.9 / 28.6 / 16.7 | 19.0 | 10 | 23 | 63 | 26 |
| short_answers | 45.2 / 14.3 / 23.8 | 27.8 | 15 | 54 | 42 | 70 |
| follow_ups | 35.7 / 42.9 / 33.3 | 37.3 | 20 | 33 | 61 | 25 |
| open_talk | 33.3 / 33.3 / 33.3 | 33.3 | 25 | 38 | 52 | 21 |
| odd_input | 42.9 / 71.4 / 61.9 | 58.7 | 30 | 69 | 30 | 59 |
| banter | 28.6 / 19.0 / 19.0 | 22.2 | 10 | 24 | 63 | 18 |
| tone | 45.2 / 28.6 / 31.0 | 34.9 | 10 | 29 | 60 | 8 |
| small_talk | 26.2 / 21.4 / 23.8 | 23.8 | 30 | 25 | 58 | 14 |
| **all** | 36.7 / 37.5 / 32.9 | **35.7** | 33 | 37 | **51** | 22 |

On the page, clean, `m` and admits are percentages of each arm's pick, read by both readers. "Guess" is the
pre-registered guess in `KINDS_DOC` (1d89dd98). Clean, `m` and admits pool the three seeds and both readers; admits
is the `u` flag.

**What it says.**
- **The miss is fit, not language.** Across kinds, 37% of replies are clean, 9% awkward, about 1% garbled and 51% fit
  another line. The commonest `m` is a stock pair keyed to a mood ("That's a hit you didn't ask for, how big a blow is
  it?") given to a line whose own content it never touches. That includes his read being right: on home lines the
  read's mood matches the writer's 71-86% (`mood`, a bound with one tagger), while the reply is on the page 47%.
  Reading is ahead of replying, as set Q's flat signed row said (finding 391).
- **Turns are the worst kind (13.5).** On held operator forms built from the deck's parts he reads 78-82% (findings
  388-389). These writers turn a line the way people do: "thought it would cost a fortune but it did not", "the
  dentist was not bad at all actually", "I do not even like coffee but I work at a coffee shop". The read's mood is
  right 28-39% on them. The deck's operators are a closed list of forms, and these are not in it. The deck holds a
  "but" in 0.1% of user lines (counted from one pass; probe only -- not on disk).
- **The kinds the chat moves trained are his best:** greetings 76, odd input 59 (mostly a fitting "I didn't catch
  that"). Follow-ups are 37, sometimes exactly right ("I think I missed the start of that") and sometimes answered with
  a greeting. World questions reach 27 by admitting ("Couldn't tell you, I can't look stuff up") and are otherwise
  answered as news ("How long have you had your dishwasher?").
- **New kinds come out about the same as old ones:** banter 22, tone 35, small talk 24, about him 19. Tone beats its
  guess because sympathy for "oh great, another double shift" counts. Small talk misses mainly by treating a neutral
  plan as good or bad news.
- **Seeds spread wide:** home 31-62 and short answers 14-45. One kind's 21 lines over three seeds is a noisy cell. A
  next arm needs gains of 10+ points on a kind to read outside it.

**The call this set was registered for.** Room times frequency points first at the line kinds people send most,
**news, feelings, other people and turns**, where he is 14-58% and the miss is a stock reply that does not take up the
line. The kinds no deck teaches (banter, small talk, about him, two things) come second, at 19-24%. No arm is chosen
here; that is the owner's pick.

Registered before any line was decoded or read: `KINDS_DOC` in `scripts/probe_wordfirst_kinds.py` (1d89dd98). Set:
`evals/situations/situations_s.jsonl` (`probe_wordfirst_situations.py check --set s`: 0 lines in any deck, 0 equal to
sets A-M, Q, R). Files: `evals/results/wordfirst_parts__replies_nano1m_wordfirst_std_8x128*__s.json` (decode),
`wordfirst_kinds__blind_s.txt`, its key and two label files, `wordfirst_kinds__read.txt` (`read`),
`wordfirst_kinds__mood.txt` (`mood`).

**Cost:** 2026-12-13, about 45 min of wall time, registered 13:55 (1d89dd98) and read by 14:01 (estimate given: 2.5-3 h, about 4x high). Three writers took about 1 min each plus a
replacement round. 55 s of card decoded three seeds. Four blind reader halves took about 3 min each.
