# Weighed together, words tell good news from bad; scenes never helped

**Full result:** A reply has to know whether the news it answers is good or bad before it can be glad or sorry, and the counted writer was answering bad news cheerfully. Eight counted readers were run on 2026-11-25, every one pre-registered and every one without backprop, all fitted on news messages labelled by the opener of the reply they got (34,650; a tenth never fitted on from the bench onward). They test whether the side is read better by adding each word's own lean (naive Bayes), by judging words against their scene, or by weighing every word beside the others it travels with. **Weighing together wins, and every use of scenes made it worse.** A discriminative fit by generalised iterative scaling -- count, compare, correct; no gradient -- reads 17, 16, 18 and 16 of 20 on four fresh minimal-pair sets where adding reads 15, 17, 15 and 14 (67 against 61 of 80), and 0.949 balanced accuracy on a never-fitted tenth of the data against adding's 0.938. The cause it removes is *borrowing*: "match" appears beside won, beat or lost in 74% of its messages and carries -1.88 under adding, -0.01 weighed with its company. Scene-relative scoring (15 of 20 against 14), explaining away (10, chance), a joint scene-and-side mixture (10; held 0.790) and judging each scene against its own midpoint (held 0.925) all let the scene take the event word, because the counted scenes group by event as much as by topic. Co-training on 11,467 bulk exchanges added noise (16 against 17), and a phrase layer tied (16, held 0.959, the best). Whatever the reader, the writer still gave cheerful replies to bad news on every writer check (3 to 7 of 20 against a line of 2), each following a misread: fresh whole messages are harder than minimal pairs. What is left is sense ("escaped"), words the data never shows ("messed", "stained"), two-word events ("sold out", "came last") and world knowledge ("the roads were empty"). Probe reads on this session's own items, judged by hand; no number here is a guard.

**Cost:** 2026-11-25, 09:55 to 10:48 by the clock, eight probes each pre-registered in its script before a number was read, and the bench committed before round 1 was designed. All on the CPU, no card: the first check 102 s, round 2 193 s, round 3 161 s, round 4 136 s, round 5's fit 115 s, the scene readers and round 1 under 10 s each.

**The question** (owner, 2026-11-25, on the counted writer that answered "i lost my wallet" with gladness: "yes" to a
good-or-bad factor, then "keep going without me applying fixes but really think about how to make this future
proof" for five rounds): can a reader made only of counts tell good news from bad well enough that the writer stops
taking the wrong side -- and what shape does that reader have to be?

## The instruments

    labels          the opener of the reply each news message got (scripts/probe_valence.py: "oh no", "i'm sorry" bad;
                    "that's great", "congratulations" good): 7,409 bad and 27,241 good exchanges, counted in 3 s
    the adding      naive Bayes over the message's words, with and without its class prior -- every round's baseline,
    reader          refitted on the same split
    the bench       scripts/probe_valbench.py, committed (8929aed) before round 1: 50 minimal pairs (a bad and a good
                    message on one topic), five sets of ten, half in domains whose words lean good and half in domains
                    that lean bad, so a reader of the thing rather than the event scores near 10 of 20. Round k scores
                    set k only. One labelled exchange in ten, by a fixed hash, is never fitted on: its balanced accuracy
                    is the guard against a reader that learns the pair shape and loses natural text
    line A          on its set: under 17 of 20, or no better than adding at its better, or held-out balanced accuracy
                    more than 3 points below adding -> the reader dies
    line B          only if A passes: the three-factor writer (event x role x news chain, with the reader choosing the
                    good or bad chain) on 20 fresh bad-news messages: under 10 fits, or more than 2 cheerful replies
    the readers     probe_valence (adding), probe_scenevalence (each word's lean inside its counted scene),
                    probe_explainaway (scene and side compete for each word), then the five bench rounds:
                    probe_jointvalence, probe_contrastvalence, probe_cotrainvalence, probe_surprisevalence,
                    probe_phrasevalence

The scenes are probe_situations' 256 counted situations over message content words, built on 2026-11-24.

## The reads

    reader                                     pairs right        held-out balanced   writer (B)
    adding, first check (40 bad, 10 good)      bad 39, good 7     --                  fits 10, cheerful 4    both lines fired narrowly
    scene-relative                             15 of 20 (add 14)  --                  not run
    explaining away                            10 of 20 (add 13)  --                  not run
    round 1  joint scene x side, one EM         10 of 20 (add 18)  0.790 (add 0.938)   not run
    round 2  weighed together, scene intercept  17 of 20 (add 15)  0.943               fits 12, cheerful 3   A passed, B died by one
             the same with no scenes            17 of 20           0.949
             within-scene pooled (Mantel-H.)    15 of 20           0.930
    round 3  co-trained on bulk exchanges       16 of 20 (add 17)  0.944               not run
    round 4  judged against scene midpoints     18 of 20 (add 15)  0.925               fits 11, cheerful 7   A passed on the no-scene reader
             the no-scene reader alone          18 of 20           0.949
    round 5  phrases added                      16 of 20 (add 14)  0.959               not run
             the no-scene reader alone          16 of 20

    the no-scene weighed-together reader on the four fresh sets it never saw: 17, 16, 18, 16 = 67 of 80
    adding on the same sets:                                                 15, 17, 15, 14 = 61 of 80

**Borrowing was the fault, not the domain.** Naive Bayes counts each word as if it stood alone, so a thing word
inherits the event word it travels with: "match" -1.88 (good) because it rides with "won"; "stole" +3.38, "knocked"
+3.01. Weighed together they fall to -0.01, +0.98 and +0.66 while the event words hold ("lost" +4.39, "missed" +4.53,
"cancelled" +3.97, "promoted" -2.96). Some domain lean is real and stays ("wallet" +1.24: people mention wallets when
they lose them). The pooled within-scene contrast (Mantel-Haenszel), which corrects the domain and not the borrowing,
keeps "match" at -1.74 and is the weakest column.

**Every scene structure handed the event to the scene.** Inside its scene the event word gained ("scratch" -0.49 to
+2.73) but the domain word gained more ("match" -2.07 to -6.87). Explaining away fitted the scenes first, on the same
words, so the side kept 3.3% of its mass on content words and judged by function words alone. The joint EM learnt
scenes that *are* the side -- in this data an achievement is a topic (I(scene; side) / H(side) = 0.303). The scene
midpoint cancels the event because the scenes group by it: a car-trouble scene expects trouble, so "flat tire" fell to
-0.40. Co-training let a reply-only reader label 11,467 bulk exchanges, 9 of 12 right by hand per side -- it reads a
role-play's mood as often as news.

**The writer's cheerful replies follow the reader's misreads, and whole messages are harder than pairs.** At the
first check every cheerful reply followed a reader error, each a domain word carrying its domain's usual lean ("new
car", "trip", "final match" lean good). At round 2 the three cheerful replies shared the misses' causes -- unseen
words and two-word events. At round 4 the midpoint reader read only 13 of the 20 fresh bad messages as bad (the
no-scene weights at zero, 15), and the writer answered 7 cheerfully. A minimal pair differs by the event; a fresh
message also brings phrases the pairs avoided ("ran away" 15 bad / 1 good in the data, invisible to single words).
Finding 276 follows the writer from here.

**What is left for any reader of words.** "i escaped the fire" (sense), "my brother messed up my room" (messed: in
no training message, weight exactly 0), "the concert sold out before i got tickets" and "i came last in the race"
(neither word bad alone), "the roads were empty on my way home" (world knowledge), and a lean from tense ("was" +1.20
reads "my flight home was smooth" bad). The heaviest phrase weights are memorised contexts ("did that" +4.37), which is
why phrases tie rather than win.

Caveats: the bench pairs and the writer sets are this session's sentences, judged by this session, not blind; one
split; the labels are reply openers, so a reply that opens neutrally is not in the data; 20 pairs is a coarse ruler
(finding 277 shows a 20-message set reading a writer 4 fits apart), so 67 against 61 is the claim, not any one round.
