# Taught turns did not hurt lines that keep one mood

**Full result:** Finding 399 reported a cost of the shifts layer: strangers' two-part lines that keep one mood
("X and then Y", both bad) read whole right 64.8 before the layer and 50.0 after. That cell is set T's 18 control
lines. Before building the fix the owner's roadmap asked for (item M1: more same-mood controls), the cost was
checked on a larger cell made from sets R, Q and S, which the std and shift runs had already decoded. A written rule
(`two_part`) takes 247 of their 694 lines as two-part. Two blind taggers, who saw only the lines, gave each part's
mood and the whole's. **On the 107 decoded lines whose two parts share a mood, the read's whole is right 64.2 without
the layer (std/1-3) and 65.2 with it (shift/1-4). The cost does not replicate.** On the 27 lines that turn, the layer
reads 51.1 against 20.3.

| lines (sets R + Q + S) | n | std/1-3 | shift/1-4 |
|---|---|---|---|
| same mood in both parts: whole right | 107 | 64.2 (67.3 / 60.7 / 64.5) | **65.2** (70.1 / 62.6 / 68.2 / 59.8) |
| same mood: a multi-step read written | 107 | 45.2 | 60.3 |
| same mood: the read names "then" | 107 | 0 | 36.0 |
| turned: whole right (23 with an agreed whole) | 27 | 20.3 (17.4 / 30.4 / 13.0) | **51.1** (52.2 / 52.2 / 47.8 / 52.2) |
| turned: the read names "but" | 27 | 0 | 39.8 |
| set T's same-mood controls (finding 399) | 18 | 64.8 | 50.0 (runs 44.4-61.1) |

Structure and mood are separate columns. The layer changed the structure of his read on same-mood lines (he now
writes `bad, then, bad` on a third of them) and left the whole where it was.

**How often strangers keep one mood.** Of 136 two-part lines where both taggers gave both parts a mood, 109 keep it:
**80.1%**. By the joining word, same against turned: "and" 63 / 4, a comma 36 / 5, "but" 0 / 16, "so" 5 / 0, the
"then" family 4 / 1. On every same-mood line the whole is the shared mood; on the turned lines it is the last part's
on 17 of 23. Newswire counts agree for "and" (81.7% of conjoined adjective pairs share their polarity; Hatzivassiloglou
& McKeown 1997, ACL). The layer's own two-clause rows keep one mood 13.5% of the time, and in it the template decides:
"but", "though", "even though" and "at least" rows always turn, "and" rows never do, "then" is a coin. A reader who
knows only "and / then keep, but / though turn" is right on 90.2% of the layer and 91.9% of the strangers' 136 lines,
so that shortcut is also how people write.

**What his misses on same-mood lines are** (20 raw reads and replies of shift/1, read by hand): mostly a mood word
misread inside a clause, not "and" read as a turn. "Kitchen tap is dripping and it is driving me round the bend"
reads `good, then, good`; "Laptop crashed and ate the whole presentation" reads `good, hurt, bad` and gets a fitting
sorry; "My daughter has been made redundant, poor love" reads `good`. The feared reading shows once in twenty: "Boss
yelled at me and then the vending machine ate my dollar" reads `bad, then, good`. A word-counter trained on the
layer's rows reads these lines 67.9% right (a scratch count by the agent, not on disk), above the runs' mean. The cap is the clause's mood (finding 390), as on
one-part lines.

**The weak run.** shift/4 is low here too (59.8), and it is the seed, not the draw: shift/3 shares its draw and
reads 68.2 here and set R's mood 61.3 against shift/4's 53.9. Two seeds of one draw differ by 7.5 and 8.4 points on
this 107-line cell. An 18-line cell moves by more than that from seeds alone.

**Call.** The same-mood cost in finding 399 is an 18-line cell inside its seed spread; on six times the lines there
is nothing to recover. The arm the roadmap asked for was still designed, built and registered so the owner can choose
with it in front of him (`M1_DOC`): raising the layer's same-mood share to the natural 80% takes 524,603 more rows a
draw, 37.6% more training tokens (2.39 passes against 3.28 at the same iterations), and the registration gives its
primary row 25%. It has not been trained. Whether it runs is the owner's call. Nothing is adopted.

**Instrument notes.**
- This read was not registered before the decodes existed: it re-reads caches finding 399 made, on labels made blind
  afterwards. The rule for a two-part line was fixed before any tagging; the taggers saw no model output.
- The taggers agree on whether a line has two parts on 227 of 247, and on the 216 both kept, 93.5 / 95.8 / 94.9% on
  part A, part B and the whole. They are the same model under one rule sheet, so read that as consistency.
- 107 of the 109 same-mood lines are decoded: two hold a digit the tokenizer refuses (finding 394's correction).
- The layer's position gate (`shifts.py gates`) is now judged on rows whose parts differ, since on a same-mood row
  first, last and whole are one mood; today's deck reads 39.8% on that rule and passes, and the old all-rows figure is
  still printed.

**Closed by the owner, 2026-12-13.** Asked "Close M1 on finding 400 without training the controls arm", he
answered "Yes go ahead on 1 to 3". Roadmap item M1 ends here: the controls arm (shiftc/1-4) stays registered and
untrained, its decks built and unread by any checkpoint. It reopens only if a later read shows the same-mood cost on
natural lines.

Files: `scripts/probe_wordfirst_shifts.py` (`two_part`, `m1-sheet`, `m1-tags`, `m1-score`, `m1-raw`, `M1_DOC`);
`evals/results/wordfirst_m1__twopart_sheet.txt`, `__tagger_brief.txt`, `__twopart_tags_one.txt`, `_two.txt`,
`__twopart_gold.tsv`, `__score.txt`; the unbuilt arm's decks by `scripts/wfgen/shifts.py controls`
(`wordfirst_m1__gates_*.txt`), configs `configs/nano1m_wordfirst_shiftc_8x128*.py`,
`nano1m_wordfirst_shiftcb_8x128_seed3 / 4.py`.

**Cost:** 2026-12-13, about 27 min and no card: one Opus agent 16:10-16:34 (the rule, two blind tagger sub-agents, the score, the layer's counts, the controls generator, two deck draws, gates, the registration), then the orchestrator's re-run of the score and the write-up to 16:37. Estimate given: about 1 h before training.
