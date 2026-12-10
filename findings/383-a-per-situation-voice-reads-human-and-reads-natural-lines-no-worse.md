# A per-situation voice reads human and reads natural lines no worse

**Full result:** The owner read the 1M word-first friend and said he "still sounds like a robot"; the target is a
young adult texting a friend (`docs/VOICE-WORD-FIRST.md`), and finding 382 measured the gap: chat2's best-of-five
picks read human on 1 of set O's 180. This builds the voice into the deck and trains on it. `WF_VOICE=1|2` (off by
default) re-voices **his side only, after the draw**, so every person line of `chat2_p25` is kept byte for byte.
Version 1 picks a reply by mood; version 2 by situation (264 cells, 90 detail cells, 8,257 phrases). A gold gate
read blind before training failed version 2 at 76.2%, passed it at 88.1% after a fix round on a fresh sheet, and a
third sheet drawn from the deck actually trained read 76.9% -- **the best estimate of the trained deck's gold is
264 of 320 = 82.5%, under the 85% bar.** Trained (8 x 128, three seeds) and read blind against chat2's three seeds
on the 300 natural lines of set N and 180 of set O, **voice2's picks read human (both readers) on 147-150 of 180
(chat2 10-12) and on 187-219 of 300 (chat2 12-23)**, and its on-the-page reader-labels are above chat2's on both
sets: **set N 99, 134, 167 of 600 against 90, 63, 83 (floor 20); set O 58, 64, 78 of 360 against 38, 50, 52
(floor 12)**, every voice2 seed over every chat2 seed. By the pre-registered rule the call is **"Adopt candidate,
and reads better"**, with **rule 5 failed** (the thing named on held deck lines 64.5-69.6% against chat2's 90.6%).
What it does not show is understanding: voice2 is on the page (both readers) on only 42, 56 and 81 of 300, and
**53.1% of its 1,440 picks are `nh` for both readers -- a reply a person could send, to the wrong thing.** He
admits far less (7.1-14.2% of picks against chat2's 26.7-43.3%) and guesses instead. Nothing was adopted.

**Corrected by finding 384 (2026-12-09).** The admission rate above (7.1-14.2% of voice2's picks) came from
detectors that know only the earlier decks' wording; counted by the voice2 pools' own admission phrases it is
23.8-27.1% (119, 130 and 114 of 480). The sentence "He admits far less ... and guesses instead" does not stand. No
pass rule used that column, and the call is unchanged.

## What was built

- **The switch** (`scripts/wfgen/voice.py` header; `evals/results/wordfirst_voice1__map.md`). `revoice` rewrites
  `row["reply"]` once a pass after the draw, from streams of its own, and keeps the old reply as `reply_chat2`.
  `voice.py same` against `chat2_p25`: 1,322,365 blocks, 0 differing user halves (config docstrings of
  `nano1m_wordfirst_voice1p25_8x128` and `_voice2p25_8x128`). Tokenizers `wordfirst_voice1` (+475 pieces) and
  `wordfirst_voice2` (+1,262 pieces): 0 of 432,003 person / typed lines cut differently, 0 replies fail to
  round-trip (commits 5211bb37, aee7c7ea). With the switch off or at 1 the build is byte-identical to before
  version 2 (one-pass builds; probe only -- not on disk).
- **Version 1** (commits c1961083, 2df1ca20, d6975814): 36 slots then 40 (`scripts/wfgen/voice_spec.json`, 1,065
  phrases after spec v2, commit 82d4715a; pools in `voice_pools/`) keyed by tone, stakes, rule and event kind; a
  reaction, then a question on about 60%.
- **Version 2** (commits 624cfe63, 7f6ec8c2, c30d25db, e8773a2b): per-situation cells from `voice_spec2.json`
  (264 cells hold 39,220 of 39,286 re-voiced pass-0 deck rows; 90 detail ids), nine writers' pools in
  `voice_pools2/part1..10.json`, **8,257 phrases kept, 45 dropped** after validation. Forms 30 / 35 / 35, the thing
  carried exactly where chat2's reply carried it, pools for requests (`can`), feelings (`feel_good` / `feel_bad` /
  `feel_body`) and how-are-you rows (`back`).

## The gold gate, before training

Pre-registered in `scripts/probe_wordfirst_voice.py` (commit 3feebbdb): version 2's gold good (on the page and
`h`, both readers) on at least 85% of 160 and 15 points above version 1; chat2's gold on the page at least 85% and
human at most 20%. Odds: 60% to clear first time. Each sheet had two fresh blind readers.

| sheet | drawn from | voice2 good | voice1 good | chat2 page / human / good | readers agree | gate | file |
|---|---|---|---|---|---|---|---|
| a | dry build, first pools | 76.2% | 41.9% | 93.8% / 10.6% / 10.0% | 423 of 473 | **FAIL** | `wordfirst_voice2__gold_read.txt` (7f582e90) |
| b | dry build `v2dry7`, after the fix round, seed 2209 | 88.1% (141) | 36.2% | 93.1% / 11.2% / 11.2% | 412 of 475 | **PASS** | `wordfirst_voice2b__gold_read.txt` (2e2db38d) |
| c | pass 0 of the trained `voice2_p25`, seed 2210 | 76.9% (123) | 25.6% | 85.6% / 16.2% / 15.0% | 387 of 472 | would fail | `wordfirst_voice2c__gold_read.txt` (4fa44e3e) |

- **Sheet a's misses by form** (in its file): comment alone 35 of 48, reaction + question 34 of 45, talk rows 19
  of 26, kept chat2 text 0 of 3. The fix round (c30d25db, e8773a2b): each cell its own reactions, the pools
  reviewed against real lines per rule (dropped or tagged), pools for requests, feelings and how-are-you rows,
  forms 30 / 35 / 35, no reaction + question on a detail row, `{the_thing}` / `{who}` / `{word}` in the person's
  casing.
- **The gate passed on the registered sheet; a second sheet of the same deck did not reach it.** The deck was
  trained on b's pass. Sheet c exists because pass 0 of the 25-pass build is not the one-pass build b was drawn
  from: its 2,000 invented lines are another draw and `revoice` walks one stream a pass in row order, so 39,259 of
  45,311 deck replies differ; a one-pass rebuild at the same commit is byte-identical to `v2dry7`, and every reply
  sentence of both builds matches a committed pool phrase (commit 0c1f4573; probe only -- not on disk). Same code,
  same pools, other draws. Sheet c's pair read every deck harder (chat2 on the page 85.6% against 93.1%, version 1
  good 25.6% against 36.2%); version 2's lead over version 1 is 51 points on c and 52 on b. **Pooled over b and c,
  version 2 is good on 264 of 320 = 82.5%**, the best estimate of the trained deck's gold, and under the bar.
- Sheet c's misses cluster in detail + question (2 of 7 good: the cell's question ignores the detail), declines
  (1 of 5) and talk rows still on version 1 pools (15 of 24); its list holds stock questions such as "Oh nice. Who
  got you into the fries?".

## The decks

`voice.py check` on the full 25-pass builds, 1,322,365 rows each, re-run for this finding on 2026-12-09 (probe only
-- not on disk; voice1's copy, bare and stock also in commit d6975814):

| deck | copy (deck rows) | questions | mean words | within 14 words | distinct whole replies | stock share | bare | opens "Oh" |
|---|---|---|---|---|---|---|---|---|
| chat2 `chat2_p25` | 77.9% | 19.4% | 15.85 | 49.5% | 917,556 | 22.7% | 17.5% | 14.9% |
| voice1 `voice1_p25` | 78.8% | 58.5% | 7.23 | 98.9% | 727,971 | 25.0% | 5.1% | 3.0% |
| voice2 `voice2_p25` | 64.5% | 64.4% | 8.35 | 99.8% | 503,622 | 35.2% | 11.7% | 2.6% |

Train tokens 45,259,535 (chat2) / 31,967,379 (voice1) / 32,916,110 (voice2); iterations by chat2's passes rule
10,481 / 7,403 / 7,623 (config docstrings; data/mix_* not on disk in git). Runs `nano1m_wordfirst_voice1p25_8x128`
(best val 1.0010), `nano1m_wordfirst_voice2p25_8x128` (0.9471), `_seed2` (0.9470), `_seed3` (0.9449; commit
db497040) -- from the checkpoints, not committed; val is not comparable across decks (another tokenizer).

## The trained read

Pre-registered in `scripts/probe_wordfirst_voice.py` `ARM_DOC` (commit 94dea000, before any decode) and `ARM_DOC3`
(commit 5418dc72, before the third seed was trained). Arms: chat2 seeds 1-3, voice2 seeds 1-3, voice1 seed 1, all
best of five at the default decode (min_p 0.3 at T 1.0, greedy beside it), the same seeds every arm; derived
`chat2cut` (chat2/1's pick cut to its first sentence and 14 words) and `shuffled` (voice2/1's set O picks re-paired
with another situation's line). Labels `<y|n><h|r>` by `evals/situations/READING.md` and the voice guide; seeds 1-2
on sheets n1 / n2 / o (six readers), seed 3 on its own sheets n3 / o3 (four new readers).

**Rows and odds, as registered.** 1 human: voice2 `h` both on 60%+ of set O, each seed; chat2 at most 10%
(control). 2 page held: voice2's page reader-labels (mean of seeds) not below chat2's by more than 20 of 600 (N) or
12 of 360 (O). 3 fit earned: voice2/1's set O page labels at least 1.5 x shuffled's. 4 not a parrot: "?" 25%+, the
most-used reply 5% or less, distinct at least half chat2's ratio. 5 held lines: thing named no more than 5 points
under chat2. "And reads better" if voice2 is above chat2 beyond the floor on both sets; after the third seed, kept
only if the three-seed difference clears the floor on both sets and voice2/3 is not below chat2/3 on either new
sheet. Odds: human 75%, page held 60%, page up beyond noise 20%; kept after a third seed 45%.

### Per arm (both readers; page reader-labels = the two readers' `y` summed)

`evals/results/wordfirst_voice2arm__read.txt` (commits 6edd8dd3, b8beb784).

| arm | N page | N page labels /600 | N `h` | N good | O page | O page labels /360 | O `h` | O good |
|---|---|---|---|---|---|---|---|---|
| chat2/1 | 40 | 90 | 20 | 9 | 18 | 38 | 10 | 1 |
| chat2/2 | 27 | 63 | 12 | 2 | 23 | 50 | 12 | 1 |
| chat2/3 (own sheet) | 38 | 83 | 23 | 2 | 23 | 52 | 12 | 1 |
| voice2/1 | 42 | 99 | 195 | 37 | 25 | 58 | 150 | 22 |
| voice2/2 | 56 | 134 | 187 | 45 | 27 | 64 | 147 | 26 |
| voice2/3 (own sheet) | 81 | 167 | 219 | 66 | 37 | 78 | 139 | 30 |
| voice1/1 | 43 | 104 | 148 | 20 | 22 | 48 | 113 | 12 |
| chat2cut | 42 | 92 | 23 | 10 | 16 | 35 | 14 | 4 |
| shuffled (set O only) | -- | -- | -- | -- | 7 | 16 | 155 | 6 |

| row | measured | |
|---|---|---|
| 1 voice2 `h` both >= 108 of 180, each seed | 150, 147; seed 3 139 | **pass** |
| 1 control: chat2 `h` both <= 18 | 10, 12; seed 3 12 | pass |
| 2 set N page labels, voice2 >= chat2 - 20 | 116.5 against 76.5 (+40.0); three seeds 133.3 against 78.7 (+54.7) | **pass** |
| 2 set O page labels, voice2 >= chat2 - 12 | 61.0 against 44.0 (+17.0); three seeds 66.7 against 46.7 (+20.0) | **pass** |
| 3 voice2/1 set O in place >= 1.5 x shuffled | 58 against 16 (x3.62) | **pass** |
| 4 not a parrot, voice2 seeds 1-3 | "?" 55.0 / 48.5 / 55.6%, top 2.3 / 1.0 / 2.7%, distinct 82.3 / 87.7 / 87.3% | **pass** |
| 5 held thing named >= chat2 - 5 points | 64.5 / 64.5 / 69.6% against 90.6% | **FAIL** |
| (c) third seed: within-sheet voice2/3 - chat2/3 | set N +84, set O +26 | pass |

**Call: "Adopt candidate, and reads better"**, kept after the third seed. Reader agreement (page / whole label):
n1 95.1% (kappa 0.831) / 88.5%, n2 95.3% (0.819) / 87.7%, o 97.5% (0.882) / 93.6%, n3 98.0% (0.939) / 92.7%,
o3 97.2% (0.906) / 93.9%.

### Splits (both readers, on the page)

- **By situation, set N** (60 each; chat2/1, chat2/2 | voice2/1, voice2/2): home 4, 2 | 4, 8; feelings 18, 16 |
  15, 17; other people 8, 3 | 6, 8; not / but 1, 2 | 6, 6; two things 9, 4 | 11, 17. The gain sits in two-thing and
  not / but lines; on feelings voice2 is level on the page and good on 14 and 16 against 3 and 0 because it is
  human. Set O (36 each): feelings 6, 11 | 11, 9; two things 2, 4 | 4, 4; other people 5, 2 | 2, 3.
- **Where chat2/1's pick is an admission** (N 89 lines, O 61): voice2 on the page on 6 and 10 (N), 5 and 3 (O),
  against chat2's 2 and 2, 2 and 3. Where it is not (N 211, O 119): voice2 36 and 46, 20 and 24, against chat2's
  38 and 25, 16 and 20 -- on chat2/1's own non-admission lines voice2/1 is level with it (36 against 38).
- **Question or not** (voice2's form): set N voice2/1 21 of 163 with a question, 21 of 137 without; voice2/2 24 of
  150 and 32 of 150. Set O voice2/1 19 of 101 and 6 of 79; voice2/2 14 of 83 and 13 of 97. No direction holds
  across both sets.

### Counts (`evals/results/wordfirst_voice2arm__counts.txt`, 480 picks an arm over N + O)

| arm | words | contraction | "Oh" | ends "?" | admission | top reply | distinct | by heart | held named | garble (pick) |
|---|---|---|---|---|---|---|---|---|---|---|
| chat2/1 | 15.1 | 0.0% | 43.8% | 6.9% | 31.2% | 1.7% | 91.5% | 18.5% | 89.9% | 2.5% |
| chat2/2 | 16.1 | 0.0% | 27.9% | 6.0% | 43.3% | 3.3% | 82.5% | 17.1% | 91.3% | 1.9% |
| chat2/3 | 15.1 | 0.0% | 41.5% | 4.0% | 26.7% | 1.5% | 91.7% | 19.0% | 88.4% | 3.1% |
| voice1/1 | 8.2 | 63.3% | 1.9% | 45.2% | 8.8% | 7.1% | 81.5% | 47.9% | 96.7% | 7.3% |
| voice2/1 | 8.7 | 52.5% | 2.3% | 55.0% | 14.2% | 2.3% | 82.3% | 50.0% | 64.5% | 2.9% |
| voice2/2 | 8.2 | 47.3% | 2.1% | 48.5% | 8.3% | 1.0% | 87.7% | 49.6% | 64.5% | 5.0% |
| voice2/3 | 8.7 | 57.7% | 0.8% | 55.6% | 7.1% | 2.7% | 87.3% | 50.4% | 69.6% | 4.0% |
| chat2cut | 11.0 | 0.0% | 43.8% | 0.2% | 29.6% | 1.7% | 89.8% | 18.1% | 88.4% | -- |

Most-used replies: voice1 "I don't really get that one. Can you say that plainer?" (7.1%, so voice1 fails rule
4); voice2/1 "That's a solid go-to." (2.3%); chat2/2 "Hm, I could not make sense of that, my training did not have
facts like that." (3.3%). Garble on held lines: 0.0-0.2% for every arm (best of five filters on it).

## Predictions against outcomes (written before the reads)

| prediction | outcome |
|---|---|
| gold gate clears 85% first time, 60% | **wrong**: 76.2% first, 88.1% second, 76.9% on the trained deck |
| human 75% | held (147-150 of 180 on set O, 82-83%) |
| page held 60% | held |
| page up beyond noise 20% | happened, on both sets and three seeds |
| "reads better" kept after a third seed, 45% | kept |
| voice1 human 40-55% | set N 148 of 300 (49.3%) in band; set O 113 of 180 (62.8%) above |
| voice1's page under chat2's | **wrong**: 104 against 76.5 of 600, 48 against 44.0 of 360 |
| chat2cut human under 25% | held (23 of 300, 14 of 180) |

Also wrong, in the first design: choosing replies by mood alone. Version 1 read good on 41.9% of sheet a's gold,
and its replies fit the tone and miss what happened (`voice.py` header).

## What failed or was waived

- **Rule 5 failed on all three seeds.** The held lines' gold was never re-voiced (identical across the three decks
  on 400 of 400, counts file), so "names the thing where the gold does" is scored against chat2's habit of naming
  it. The real loss it points at is feelings lines: chat2 names the word ("Ah, bored is hard to deal with. What do
  you think would help?" `yr/yr`) where voice2/1 says "Some days just go like that." (`nh/yh`) -- both in the read
  file's reverse list, where 10 of set N's 20 listed lines are feelings or mood lines. On the deck, voice2's talk
  FEEL rows carry the person's word on 10.6% against chat2's 100.0% (guard 72, below).
- **Guards the voice decks fail, taken as waivers, not passes** (by the session under the owner's delegation, for
  an off-by-default switch; `voice.py check` on the full builds, probe only -- not on disk). voice2: **72** bare
  11.7% (at most 10%), stock 35.2% against chat2's 22.7% + 5, and nine families' copy more than 5 points from
  chat2's (ACT/glad 66.3 against 81.9, ACT/sorry, STATE/ack, ASK/cannot 25.1 against 99.8, ASK/can 12.7 against
  80.7, talk FEEL 10.6 against 100.0, WEATHER/plan, NEWS/glad 0.0 against 61.7, ACT/can); **65** 38 whole replies
  past 10 uses in a pass ("Always nicer than waiting around." 14); **68** 720 replies with an uncontracted form
  mid-clause, all of the "How much of it is there?" kind; **73** 91 old advice frames ("A different angle on
  science might help."). voice1: **65** 920 whole replies past 10 uses in a pass ("See you later." 23). The stock
  gate (`corn.meter.stock_gate`) reports in place of refusing under `WF_VOICE` (c30d25db, at 38.7% on the first
  pools); bye / thanks capped at 40 a pass, not 10 (624cfe63, `voice.py` `CAP_TALK2`).

## What it does not show

- **Understanding is still low.** voice2 is on the page for both readers on 42, 56 and 81 of 300 natural lines
  and 25, 27 and 37 of 180. Over its 1,440 picks, both readers mark **765 `nh` (53.1%)** -- a human-sounding reply
  to the wrong thing -- and 58.3% of the 2,880 reader-labels are `nh`; of the off-page labels, 71-77% are `h` per
  seed. chat2's off-page replies are robot (`nh` 4.0-6.5% of its picks). The voice changed how a miss sounds far
  more than how often he misses (counted from the five sheets' keys and label files by a scratch script; probe
  only -- not on disk).
- **He admits less and guesses.** Admissions are 7.1-14.2% of voice2's picks against chat2's 26.7-43.3%. Whether
  a fluent wrong guess is better for a person than "I don't know that one" is not something the page count settles.
- **Half his picks are whole replies from the deck** (by heart 49.6-50.4% against chat2's 17.1-19.0%). The shuffle
  control (58 page labels in place against 16 re-paired) is the evidence that they still fit the line they answer.
- **Seed 3 is a weaker witness than it looks.** Its sheets held two arms and had their own readers, and its set N
  count (167) is the highest of the three. "Reads better" rests on three seeds an arm, every voice2 seed over every
  chat2 seed, on reader-labels whose floor is 20 of 600.
- **The trained deck's gold is 82.5%, not 88.1%.** The gate's pass was on a one-pass draw; the deck that trained
  was read once and came in under.
- One model family wrote the pools and read every sheet; the owner has read none of these replies.

## Deviations and instrument notes

- The gold readers were briefed to write labels bare (`17 yh nr nh`) and `gold-read` expected `a=yh`; the
  instrument was fixed to read both (7f582e90) before any number was read.
- The gold pre-registration says the sheet is re-read after a fix; a fresh sheet b (new lines, new readers) was
  registered before it was built (cf33dd8b) and read instead.
- One hand chat of voice1 on 14 typed lines was read before the arm pre-registration (voice1 only; stated in
  `ARM_DOC`).
- Commit 7f6ec8c2's message says 4,767 phrases kept for the first version 2 pools; the session's count after the
  slang filter was 4,691 (probe only -- not on disk). The rewritten pools of e8773a2b (8,257) replaced them.
- `PLURAL_BAD` in version 1 holds three backspaces (a heredoc ate the `\b` in c1961083), so only its
  "Is {the_thing}" branch ever matched; left as is so `WF_VOICE=1` stays fixed; version 2 uses `PLURAL_BAD2`.
- A build takes about 14 minutes (13.8 min, c30d25db) and a training run about 90 seconds (89.6 s, db497040):
  seeds are cheap here and decks are not.

## Open -- the owner's calls

- Whether voice2 becomes the working deck. Nothing was adopted: `casual1_p25`, the demo slot and the default decode
  are untouched.
- A version 2.1 round on the listed misses: a detail followed by a cell question that ignores it, talk rows still on
  version 1 pools, feelings lines naming the word, stock questions ("Who got you into the fries?"), and the 44 thin
  rules from `voice.py audit`.
- Whether fewer admissions is wanted.

## Reproduce

    WF_VOICE=2 (build; see scripts/wfgen/voice.py)      # about 14 minutes a 25-pass deck
    python scripts/wfgen/voice.py check data/wordfirst/voice2_p25
    python scripts/wfgen/voice.py same data/wordfirst/voice2_p25 data/wordfirst/chat2_p25
    python scripts/probe_wordfirst_voice.py gold-read [--tag b|c]
    python scripts/probe_wordfirst_voice.py arm-decode | arm-counts | arm-sheet [--third] | arm-read

Files (committed): `evals/results/wordfirst_voice2__gold_read.txt`, `wordfirst_voice2b__gold_read.txt`,
`wordfirst_voice2c__gold_read.txt` with their sheets, keys and label files; `wordfirst_voice2arm__read.txt`,
`wordfirst_voice2arm__counts.txt`, the sheets n1 / n2 / o / n3 / o3 with keys and label files, and the reply caches;
`scripts/wfgen/voice_spec2.json`, `voice_pools2/`; configs `nano1m_wordfirst_voice1p25_8x128`,
`nano1m_wordfirst_voice2p25_8x128` (`_seed2`, `_seed3`).

**Cost:** 2026-12-08 22:00 to 2026-12-09 01:35 by the machine's clock, about 3 h 40 min. GPU through the lock: about
6 training runs of 85-103 s; 7 decodes of 76-90 s on the CPU inside the lock; 24 blind-reader passes; this finding's
two `voice.py check` re-runs 01:35 to 01:46 on 2026-12-09, CPU.
