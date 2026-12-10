# Negation forms only when it is the only route; words limit reading

**Full result:** Finding 281's account said the flip stays shut because the adder (a turner's own lean plus its push) already fits all 40 teaching sets. Closing the adder -- a masked turner keeps its features, pointing and flip and loses its own lean, push and mood as a target -- tested it directly, in four pre-registered scouts and one five-start run, all on the CPU. **The account holds.** With the adder closed the pointed flip turned selective for the first time (not, don't, never, won't and longer 1.0, didn't .82, every function word under .02) and reached words no teaching set holds through their features (hasn't .98, wouldn't .94); with it open the flip shut on every design (.002-.045). Taken apart, a pointed flip reverses its target only when the turner gives it over half its look: "i don't have a fever" (don't -> fever 1.00) goes +6.98 to -7.11, while "didn't" split over doctor .26, find .34 and lump .40 reverses nothing. A flip reaching its whole scope landed on every target instead. A sign on the whole message opened only part way (turners .24), because the news says whole-message flips are mostly wrong (a turner before a clearly bad word leaves the message bad .895). **With the adder closed and the 6,715 news messages holding a turner dropped, the message sign formed exact and selective** (not, didn't, don't, never .98-.99, every function word .000): taken apart, every such message is its plain half's evidence reversed (surgery +1.86 to -1.76). It does not read better. On five starts it got both halves of 4 test sets right to the earlier pick's 8, and 3 against 2 on the last sealed set (line 6), held news .842 against .946. On the owner's confirm pairs it turned 11 of 12 against their plain halves (earlier pick 10, the adder on the same news 7). Every miss is outside the sign: the sealed set's targets are words the news barely holds (tumour, cottage, gang, malignant in 0 of 31,265 messages), so every net read its plain halves near chance (10-12 of 24) and the sign faithfully reversed a wrong reading; won't, stopped and no stayed shut because their teaching pairs differ by more than the turner (will, is, a carry them); and untrained features of rare words gave false partial signs (uncle .42). Probe reads; no number here is a guard.

**Cost:** 2026-11-26, 21:13 to 22:35 by the clock (~80 min), all on the CPU. Scouts 4-7 ran 4, 3, 3 and 3 nets in parallel (~5-6 min each); three nets were retrained and saved to be taken apart (~4-5 min each); the five-start run ran 16 nets six at a time (~25 min). Each step was pre-registered in scripts/probe_multnet.py's docstring and committed before it ran (b32de24, e077a46, 97c578b, f529dd6, bf4e043), then read there (e077a46, 97c578b, f529dd6, bf4e043, 3600d66).

**The question** (owner, 2026-11-26, /goal: "Get the count net as good as possible"; the next step finding 281 named): if a turner has no route to the score but its flip, does the flip open, turn only on turning words, and carry to sentences and turners the teaching never showed?

## The instruments

    the mask      a masked word keeps its features, its pointing and its flip; its own lean (u . F), push (r . F)
                  and mood as a target are held at zero; flip off, a masked turner changes no score (0.0000 on
                  three pairs); gradient against autograd 1.8e-15
    the flips     pointed (finding 281's G = prod (1 - 2 a phi)); scope (a / max a in place of a); message sign
                  (each present word multiplies the message's evidence -- everything but the start lean -- by
                  (1 - 2 phi_w)); gradients against autograd 4.5e-17 to 2.2e-15; the flip takes an Adam step
    flips column  pairs whose turned half reads the opposite of how the same net reads its plain half: the turn,
                  scored apart from the words (scratch structure_col.py)
    the sets      finding 280's test sets, the owner's confirm sets and the bench; FRESH3, 12 sealed sets with four
                  on untaught turners (wouldn't, weren't, hadn't, without), written before scout 2 and opened once
    taken apart   nets retrained, saved and decomposed per sentence (scratch decompose4.py)

## The reads

    scout 4 (adder off)    pointed, counting: turners .20, both-right 2, teach 16; pointed, Adam: .73 vs .02, both 4,
                           teach 34; all eighteen masked: .75 vs .00, both 3; adder off, no flip: teach 17, both 1
    scout 5 (scope)        masked: turners .44, both 3, flips 7 / 5; unmasked: shut (.045), both 6
    scout 6 (message sign) masked c -4: .09, teach 12; c -2: .24, plain 19, both 1; unmasked: shut (.002)
    scout 7 (news dropped) sign c -2: .59 vs .05, plain 20, 6 sets wholly right, confirm flips 12 of 12, held .825;
                           sign c -4: .49 vs .00, plain 18, both 6, held .843; pointed: both 3
    five starts            pick both-right 4 (mult 8, adder on dropped news 5); FRESH3 both 3 (2, 1); FRESH3 flips
                           8 (8, 8); FRESH3 plain 10 (11, 10); confirm flips 11 (10, 7); bench 158 (158, 161); held
                           .842 (.946, .896); untaught control: test both 0, FRESH3 3
    lines                  L1 FRESH3 both-right >= mult + 2 and >= 6 fails; L2 untaught words >= 2 of 4 fails (1);
                           L3 FRESH3 flips >= mult + 4 fails; L4 plain, L5 bench, L6 selective, L7 over the drop
                           alone pass; control holds

**Read by hand.** The sign's misses on the test set are the plain halves: "my package came", "there is a party
tonight" and "my sister is friends with me" read bad on almost every net, so their turned halves read good. On FRESH3
every net reads "the ceiling collapsed" good and "my wife will recover" bad, and "i have a tumour" / "i don't have a
tumour" read the same on most nets: the words carry no evidence for the sign to reverse. In pick 0, taken apart, the
start lean is +0.05, so nothing outside the sign tilts a turned message; "my wife won't recover" keeps sign +1.00
(won't shut) and "my uncle is smiling" carries +0.42 from uncle's untrained features. The teaching shortcut shows in
the per-word flips: won't .007, stopped .013, no .094 on the scout 7 net -- "it will rain" / "it won't rain", "the
baby is crying" / "the baby stopped crying" and "there is a problem" / "there is no problem" each differ by a second
word, and the net fits them through it. FRESH3 repeats a flaw the FRESH2 read named: written with rarer words than
the test set and never checked against the news's word counts, it measured the vocabulary.

**What came next:** finding 283. Three fixes the reads named: teaching pairs that differ by the turner alone ("the baby
is crying" / "the baby is not crying"); a sign that ignores features too rarely trained to mean anything; and a fourth
sealed set drawn at the test set's word frequencies, its words counted in the news before it is written. Finding 283
built the first and third, inside the owner's rule that every meaning is shown five ways: the varied net cleared the
counted sealed set (7 of 12 against 5), by teaching three more negating words rather than by carrying the shared ones
further. The second was not run.

Caveats: one network, K = 8; the scouts ran one start each and their designs were chosen on the test sets, so the
test reads flatter FRESH3; FRESH3 measured vocabulary as much as the turn, so its fails do not show the sign cannot
carry, only that this set cannot show it; dropping the news's turner messages also removes the evidence a reader of
real messages needs (held .842).
