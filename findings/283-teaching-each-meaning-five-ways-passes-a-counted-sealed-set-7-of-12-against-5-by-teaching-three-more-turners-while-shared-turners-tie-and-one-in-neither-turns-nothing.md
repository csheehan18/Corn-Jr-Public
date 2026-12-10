# Varied teaching passes a sealed set by covering more turners

**Full result:** The owner's rule after finding 282 -- show every meaning several ways so no shortcut can be learned -- was tested on the multiply network by replacing finding 280's 40 template teaching sets with VARY: twelve meanings, each a bad statement, its negation, a good statement and its negation, every one written five ways (240 sentences at the same total weight, fourteen kinds of negation in every position). It was read against a fourth sealed set, FRESH4, the first whose words were counted in the news before it was written (median 97 news messages a word against the test set's 94; FRESH3 had 12). Over five starts **the varied multiply net is the first design to clear a sealed set's line: FRESH4 both halves right 7 of 12 against 5 for the same net on the 40 sets (every varied start 6-7, every template start 5), turned-against-plain 19 of 24 against 13, plain 22 against 22, reply bench 166 against 158**; it reads the template-matched test set 2 lower (6 against 8), and the untaught control reads 1. **Read by hand, the gain is coverage, not generalisation.** On the eight FRESH4 sets whose negating word both teachings hold (don't, didn't, not, never, no, won't, stopped, no longer) the two nets tie exactly: 5 against 5 both-right, 13 against 13 turned. All of the gain is three contractions VARY teaches on both sides and the 40 sets never show: isn't (7 sentences; "my homework isn't done" / "isn't missing" right on 5 of 5 starts against 0 of 5), haven't (2 sentences; 4 of 5 against 0) and doesn't (4 sentences; both pairs turned on every start, the plain "my coach does mind" read with the wrong mood). wasn't, in neither teaching, turns nothing on any of 21 networks: "the interview wasn't successful" reads good and "wasn't awful" bad everywhere. So a negating word carries to new sentences once the teaching shows it turning both ways, does not borrow from its siblings when it is never shown, and five wordings of each meaning did not make the shared ones carry further. The pre-registered "untaught-word" line passed (2 of 4) but measured taught words for the varied net, because untaught was defined against the 40 sets. Training moved to the 3080 during the run: 300 passes in 12-14 s against 400-680 s on the CPU, every message read identically. Probe reads; no number here is a guard.

**Cost:** 2026-11-26, 22:30 to 23:45 by the clock (~75 min). Writing and checking VARY and FRESH4 ~20 min; scout 8, four nets on the CPU, ~10 min; the five-start run launched on the CPU, stopped after 11 minutes with no row written, then 21 nets on the 3080 through scripts/gpu.py in one process (~19 min, 33-80 s a net); the read ~15 min. Pre-registered in scripts/probe_multnet.py's docstring and committed before each run (3c0e10f, e90d7a1), then read there (e90d7a1, bb6baa8).

**The question** (owner, 2026-11-26: "whatever we are trying to teach needs ultimate variety ... every data we show needs multiple different ways to show it, so no shortcuts can be taught"): if every meaning is shown five ways -- different words, frame, marker and position -- does a learned negation carry to sentences and words the teaching never held, on a sealed set whose words the network actually knows?

## The instruments

    VARY          12 meanings x 4 halves x 5 ways = 240 sentences, weight 20 each (the 40 sets' total 4,800); plain
                  halves hold no negation, turned halves exactly one; 267 distinct words; no event word shared with
                  the test or confirm sets (scratch check_vary.py). Where English forbids a pure twin the replaced
                  word also sits in turned halves ("will not", "is no longer")
    FRESH4        12 sealed sets, four on contractions the 40 sets never show (isn't, wasn't, doesn't, haven't);
                  every event word in 15+ news messages, none shared with any other set or the bench (scratch
                  check_fresh4.py; probe_multnet's word_counts); written with scout 8 and opened once
    flips column  pairs whose turned half reads the opposite of how the same net reads its plain half: the turn,
                  scored apart from the words
    the nets      multiply (finding 281's pick) and the whole-message sign (finding 282's pick), each on VARY and on
                  the 40 sets; five starts each; the varied multiply net untaught as the control
    the card      CN.train(device="cuda"): the batch and net move to the card for the loop, every read stays on the
                  CPU; checked within 2.3e-8 of the CPU on 24 messages, and six nets run both ways read 0 of 576
                  messages differently (bench within 1, held news within one message)

## The reads

    scout 8 (start 0)    mult vary both 6 (twin 8), flips 12 (16), bench 166 (158); add vary 4 (5), bench 171 (163);
                         sign vary 0 (shut, phi .004); sign vary drop 5 (6), flips 16, "no" opens .98 (.09 on the
                         40 sets), didn't / won't / stopped / longer shut; the old 40 sets, unseen, fit 13-14 of 40
    five starts          median of five: test both / FRESH4 both / FRESH4 flips / FRESH4 plain / "untaught" / bench
                         mult vary  6 / 7 / 19 / 22 / 2 / 166      mult  8 / 5 / 13 / 22 / 0 / 158
                         sign vary drop  5 / 5 / 11 / 24 / 0 / 165  sign drop  4 / 3 / 10 / 21 / 0 / 158
                         mult vary untaught  1 / 1 / 4 / 24 / 0 / 165
    lines                L1 FRESH4 both >= twin + 2 and >= 6 passes (7, 5); L2 flips >= twin + 3 passes (19, 13);
                         L3 untaught >= 2 of 4 passes as counted (2); L4 plain >= twin - 1 passes (22, 22); L5 bench
                         >= twin - 3 passes (+8); L6 test both >= twin - 1 fails (6, 8); control holds (1)
    by quad              shared turners (8 sets): both 5 / 5, flips 13 / 13; isn't 5 of 5 / 0 of 5; haven't 4 / 0;
                         doesn't turned 2 / 0 (wrong carrier); wasn't 0 / 0, flips 0 on all 21 nets

**Read by hand.** The varied net loses three test sets, all near copies of the 40 sets' frames: "i didn't lose my
job" right on 0 of 5 starts against 5 of 5, "there is no problem with my passport" 1 against 5, "my sister is no
longer angry with me" 4 against 5 (the 40 sets hold ten "i didn't <verb> ..." sentences, VARY four). Both multiply
arms miss "i never slipped on the ice" (both sign arms get it 5 of 5), "i have no worries" ("worries" reads good on
every multiply start -- 27 news messages, 20 with a negating word) and "my grandma stopped struggling" (stopped
shut). On the sign net variety helps the shared turners (5 against 3; "my mom is no longer disappointed in me" 4 of
5 against 0) and costs didn't ("i didn't get a flat tire" 0 of 5 against 1): "my boss didn't yell at me" replaces
"yelled", so the past tense carries every didn't pair -- the case GENERATORS D12 names. The varied multiply net's
flip stays as unselective as its twin's (turners .087, function words .069): the gain runs through the additive
route, not a negation sign.

**What it settles.** A taught negating word carries to new sentences and new event words; a negating word the
teaching never shows carries nothing, however many siblings are taught (wasn't, beside isn't: 0 of 21 against 5 of
5). Showing each meaning five ways widened which negating words exist without making any one of them carry further,
and a test set written to the old templates reads that as a loss. The lever the read names is coverage: every member
of the class, each shown turning both ways.

**What came next:** not run. Coverage: every negating word the sealed sets could hold, each on both sides, with
"didn't" given plain halves that keep the base verb ("my boss did yell at me"), read against a fifth sealed set
whose untaught words are defined against the teaching actually used. The card makes a five-start round ~10 minutes.

Caveats: one network, K = 8; FRESH4's four contraction sets were called untaught against the 40 sets, so for the
varied nets they are taught and only wasn't tests transfer; one sealed set of 12, each set scored on two messages;
scout 8 ran one start a design and its pick was made on the test set; the varied set changed both how many ways each
meaning is shown and which negating words appear, and this run cannot separate them -- the by-quad read is what
assigns the gain to the second.
