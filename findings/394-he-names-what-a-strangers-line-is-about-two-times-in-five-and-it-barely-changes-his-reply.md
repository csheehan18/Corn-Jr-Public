# He names a stranger's thing two times in five; replies barely change

**Full result:** He wrote who the line is about and what it is about after his mood read ('good. my sister, job'),
on the standard deck with only that added. The control is events/1-3. Three seeds of 44,815 iterations each,
decoded on the GPU, scored on sets R + Q (379 stranger lines). The "what" was labelled blind by two readers before
any decode.

| row | bar | result | holds? |
|---|---|---|---|
| W1 'what' right on strangers | 65+ | **43.5** (41.9 before the two-word fix below) | **no** |
| W1 on the lines where the cheap rule is wrong (145) | 10+ | 28.7 | yes |
| W2 'who' right (341 agreed lines) | 85+ | 84.1 | no, by 0.9 |
| W3 mood read, against events 61.8 | within 2 | 61.3 | yes |
| W5 on the page AND fits only its line (blind, set R) | +10 over events | 1.2 against 0.8 (readers); 13.2 against 10.5 (my 40) | **no** |
| W6 on the page (blind) | within 3 | 53.1 against 52.5 | yes |
| W7 about a wrong thing (blind) | within +3 | 3.2 against 2.4 | yes |

The cheap rule is "the word after the first my / the / a ..." (right in 70% of training rows). It is right on 61.7% of
the strangers' lines, so he does worse than the rule overall. He is not running that rule, though: on the 145 lines
where it is wrong he is right 28.7% of the time, and writes the rule's word on only 6-9 of them a seed.

**The headline (W5) does not move.** The blind readers almost never judged a reply to fit only its own line: about 1%
in either deck. They read echo templates such as "That's a tough break on the presentation, rough day overall?" as
generic. On my own blind read of 40 items, the readers and I agree on page 93% and on swap only 83%, because I counted
those echoes as specific. Even on my read the gain is +2.7, not +10. So the W5 numbers are a bound: on the readers'
strict standard the floor is too low to move.

Read beside the bars (three-seed means, what against events):
- reply reuses a content word of the line 28.3 against 25.5;
- giving up 1.6 against 4.0;
- picks recited from the deck 59.5 against 63.0;
- names the line's thing (blind, '+') 27.5 against 24.8.

On the held events, where the gold is the deck's own, he names the thing on 91% and the person on 99%. **He has
learnt the read on the deck's lines; strangers' lines are where it fails.**

**Where the 'what' goes wrong** (379 lines x 3 seeds):
- a word that is not in the line, 30.0%: "Cough is finally gone" -> spots; "Parking ticket on the windshield" -> flies;
- 'something', 9.7%;
- another word of the line, 9.4%: "Flight is delayed" -> delayed; "Check-up came back all clear" -> clear;
- a near spelling of the right word, 7.2%: sourdough -> coeddough; Grandma -> glundma;
- nothing written, 1.8%.

By where the thing sits in the line:

| where | lines | right |
|---|---|---|
| right after a determiner ("my cough") | 211 | 52.9 |
| first word, with no determiner ("Cough is finally gone") | 88 | 30.7 |
| elsewhere | 80 | 32.9 |

The deck nearly always writes "my" or "the" before its thing; strangers' texting style often opens bare.

**Does a right read make a better reply?** In what/1-2's set R replies, both readers pooled:

| his read | replies | reply names the line's thing | a wrong thing | on the page |
|---|---|---|---|---|
| right | 204 | 42.9 | 0.7 | 67.2 |
| wrong | 184 | 12.2 | 6.2 | 41.0 |

He uses a right read less than half the time, and a wrong read seldom becomes a reply about the wrong thing: he
falls back to a generic reply instead. This is a correlation: lines that are easy to read may also be easy to answer.

**Call.** None of the registered calls fits exactly. W1 fails, but not on the shortcut column, so it is not "he copies a
position". The nearest is "he can say what it is about on the deck's lines, not on strangers'". Two levers follow:
- deck lines that open with their thing, or carry it without a determiner, in the texting style strangers use;
- a reply that must carry the read's thing.

Nothing is adopted.

**Instrument notes:**
- A labeller sometimes wrote two words where the rules asked for one ('study group', 'movie night'). Each part now
  counts too, a fix made on the first read, before the blind sheet: 35 lines gained a word, and W1 went 41.9 -> 43.5.
  It refuses nothing a one-word label allowed.
- The two blind readers agree on 97-99% of labels, more than two independent people usually do. They are the same
  model with the same rules, so read their agreement as consistency, not as truth.
- The labellers' 'what' sets share a word on 378 of 379 lines, and they agree on 'who' on 341.

Registered before any run trained or any line was labelled: WHAT_DOC in `scripts/probe_wordfirst_voice.py`, commit
654b9b8c. The stranger labels and instruments were committed before the decode was looked at (88987992). Deck:
`scripts/wfgen/reads.py build --what` from partsevents_p25. With the who/what removed, it equals partsevread_p25 byte
for byte. Runs: configs/nano1m_wordfirst_evwhat_8x128*.py. Scores:
- `evals/results/dose_gpu/wordfirst_what__score.txt` (what-score);
- `evals/results/wordfirst_what__read.txt` (what-read);
- the sheet's key and both readers' label files beside it.

**Instrument correction (2026-12-13, C0 of the multi-turn roadmap).** Two holes in `what-score` were fixed; `--as-394` reproduces every number above byte for byte. (a) Six set R lines hold a digit, which the tokenizer refuses, so they were never decoded and were counted as misses; they now leave the denominators (373 lines). (c) A labeller's two-word label was split into its words but his own two-word what ("lab report") was compared whole; a part of his now counts too (3+ letters, no stop or generic word). Rescored: W1 43.5 -> **45.8** (bar 65, still no), on the cheap rule's misses 28.7 -> 30.8, W2 84.1 -> **85.3** (bar 85: now holds), by where after a determiner 53.6 -> 55.6, first word 29.0 -> 30.4, elsewhere 31.4 -> 35.3; W3 unchanged. Scores: `evals/results/c0/wordfirst_spacec__score_c0ac.txt` (every group; `_c0a`, `_c0c` each fix alone).

**Cost:** 2026-12-12, registered 22:05 (654b9b8c), deck built in 30 s, 1,502 s of card for three seeds, 400 s of GPU decodes, four Sonnet agents (two labellers, two readers, about 350k tokens), scoring and the write-up by 22:45 -- about 40 min of work after the design (estimate given: about 4 h).
