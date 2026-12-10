# Pointing that multiplies lifts taught tests, but no selective negation forms

**Full result:** Finding 280's mood relation adds each pointing word's push to its target, so a turner wins only by outweighing every everyday word that amplifies the same target. Here pointing can also multiply: each word pointing at a target flips its sign by a learned amount phi = sigmoid(v . card + c), so a fully open turner reverses the target and every amplifier on it at once. Same counting rule with shared credit; the gradient was checked against autograd (2.9e-15) before anything trained. **On five starts the multiplying net got both halves of 8, 7, 8, 8 and 8 test sets right, against the adding net's 5, 7, 6, 4 and 5. On a second sealed set, written before it ran, it got 3 against 2 (medians), under the pass line of 6, and 0 of 4 on turners no teaching set uses. The bench cost 5 (158 against 163).** Read by hand, the flip never became a turner. phi sat at .04-.12 for every word (turners .066, function words .074), a uniform damping of every pointed-at target. That fixes middling targets the news holds ("i'm not sick today" on five starts of five, add two) and leaves strong ones bad ("i don't have a rash"). **Three tries to make it selective failed.** Freeing v from decay changed no message. A scale-free (Adam) step for the flip alone, undecayed, shut it: phi .000 from the closed start, and from the middling one turners .011 against function words .050, with "was" the only word it opened. Dropping the news messages that put a turner before a strong word (3,503), or every message with a turner (6,715), left it shut (turners .003 and .008 against .027 and .005). The news does say turners don't turn: a turner 1-3 words before a clearly bad word leaves the message bad .895 against .944 without one, and read by hand its turners are idioms ("i can't believe", "can't wait"). But with them gone the flip stays shut, so they are not the cause. The account the record supports, untested: every net fits 39-40 of the 40 teaching sets without the flip -- a turner's own lean and its pushes memorise them -- so the flip has no error left to explain, and opening it costs every message where it fires on the wrong word. Probe reads; no number here is a guard.

**Cost:** 2026-11-26, 19:55 to 21:05 by the clock (~70 min), all on the CPU. The one-step probe's base net trained in 113 s (0.38 s a pass). The scout ran 4 nets in parallel (400-420 s each, ~5.5 min); the five-start run ran 16 nets six at a time (414-681 s each, ~30 min); scout 2 ran 4 nets (~7 min) and scout 3 ran 3 (224-245 s). Each step was pre-registered in scripts/probe_multnet.py's docstring and committed before it ran (c4082f1, 9f15ac7, 6177bbd, 81b12da, 8f5cd49, c378d88), then read there (abeb6d1, c378d88, f6bc9e7).

**The question** (owner, 2026-11-26: "Yes" to the count net report's first lever): under addition the taught turners
turn hard (don't -87) and still lose to the amplifiers on their target. If a turner multiplies instead, so no count
of amplifiers outvotes it, does the turn carry to sentences and turners the teaching never showed?

## The instruments

    the network   scripts/probe_multnet.py: for each target t, A = sum a_i m_i (the pushes, as in finding 280),
                  G = prod (1 - 2 a_i phi_i), and t contributes mood_t ((1 + A) G - 1); phi_i = sigmoid(v . F_token
                  + c) with v = 0 at the start, c = -4, -2 or 0 (phi .018, .12, .5); v and c held with the pointer
                  for the first 100 passes
    counting      one autograd pass over per-pair quantities gives every message's own derivative; each number's
                  step size is built from its own terms' squared derivatives with shared credit (finding 280's
                  rule); "add" is the same code with the flip off
    selective     mean phi over the eight taught turners (not, didn't, don't, never, no, won't, stopped, longer)
                  minus mean phi over eight function words (i, my, is, the, a, have, it, was); the line was .10
    the sets      finding 280's test sets, the owner's confirm sets and the bench; FRESH2, 12 sealed sets with four
                  on turners no teaching set uses (hasn't, doesn't, aren't, couldn't), written before the five-start
                  run and opened once in it; FRESH3 (wouldn't, weren't, hadn't, without) written and still sealed
    the news      scratch count_not_in_news.py: the label of the 31,265 training messages where a turner comes 1-3
                  words before a word that is clearly bad (bad-rate >= .85) or clearly good (<= .15), against the
                  messages holding that word with no turner

## The reads

    one step            one counting step on "i don't have a fever" moves four unseen strong sets by nothing (turned
                        minus plain -.001 to -.002 on every net); phi does not move from a closed start
    scout (start 0)     both-right add 5, c -4 3, c -2 8, c 0 1 (teaching 28); phi turners / function .000 / .000,
                        .089 / .075, .667 / .340 -- open, it separates and wrecks reading
    five starts         both-right test add 5 7 6 4 5, mult 8 7 8 8 8; sealed both-right add 3 2 1 2 3, mult 3 3 3
                        3 2; sealed plain 15 15 (medians); bench 163 / 158; untaught words 0 / 0; untaught control 1;
                        vfree the same as mult on every message
    scout 2 (Adam flip) c -4: phi .000 everywhere, both-right 3; c -2: turners .011-.012, function .050-.053, "was"
                        .36-.39, both-right 7; plain 16-17, bench 156-160
    the news            any turner: bad .407 against the news's .214; before a clearly bad word bad .895 (209) against
                        .944 (3,279); before a clearly good word bad .285 (3,317) against .124 (24,611)
    scout 3 (no idioms) drop near (3,503): turners .003, function .027, wouldn't .32, both-right 6, held .926; drop
                        any (6,715): .008 / .005, both-right 7, held .885; add drop any: both-right 6, plain 18

**Read by hand.** The test gain is the diagnosed sentences. "the doctor didn't find a lump" and "i'm not sick today"
are right on five starts of five (add one and two), "i don't have a fever" on four (add one), "there is no problem
with my passport" on five (add one). It costs "my package never came" and "my car stopped running", which read good:
damping what is pointed at also softens turned-bad messages. On the sealed set no net turns the strong targets ("i
don't have a rash", "the fox didn't chase my toddler", "the pipe never burst"), and good messages with words the news
barely holds read bad everywhere ("the parcel was delivered", "there is milk in the fridge"). The untaught turners do
not turn: doesn't and couldn't read bad whatever follows, aren't takes its target's mood. The news turners read by
hand are mostly idioms that leave the event standing: "i can't believe i won the lottery", "i can't wait for my new
computer", "you'll never guess what happened". **This is docs/GENERATORS.md's rule seen inside a network: the route
that fits the lines most cheaply is the one the nudges find.** The adder fits the teaching, so the flip, which pays
only where the adder cannot reach, never gets the error that would open it.

**What came next** (finding 282): a net where a turner has no additive route -- its own lean and its push held at
zero -- so turning is the only way to fit the teaching, then FRESH3 opened once to read whether that flip carries.

Caveats: one network, K = 8, one start for the scouts; the flip's start (c = -2) was picked on the test sets, so the
test reads flatter the sealed one; the account of why the flip stays shut is read from the teaching fit, not
tested; held after a drop is read on the full news's tenth, turner messages included, which a drop-any net never saw.
