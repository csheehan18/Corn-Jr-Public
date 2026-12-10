# Mined opener and question frames fit good news where counted chains failed

**Full result:** Seven counted reply writers were tried on 2026-11-25, six of them pre-registered on fresh paired sets of 20 bad and 20 good news messages and judged by hand (the seventh, who, was stopped by a count first). A writer that walks a counted word chain -- the event x role x news-chain product of 2026-11-24, with a good-or-bad switch, a per-word head, a copy of the message's noun or a tense factor added -- reaches the bad-news line (13-14 fits of 20, 1-2 cheerful) but never good news: **4 to 7 fits**, because the chain chooses *which stock line* to say and cannot build one. 9 of the tense writer's 13 good-news misses were whole corpus replies that do not fit, and the rest broke within a few words; its new replies were all broken. **Choosing whole units fixed it.** Openers ("that's great", "oh no") and questions ("what kind of X did you get") were mined as units from opener-labelled replies, each chosen apart by side, tense and the message's words, with the question's slot filled from the message. This frame writer read 16 fits / 1 cheerful on bad news and **12 / 2 on good news** (the tense writer on the same sets: 15 / 2 and 4 / 2). It wrote **10 replies that fit and appear in no corpus reply** ("that's great what kind of shoes did you get"). Three follow-ups failed, each for a counted reason. *Who* the news is about could not be added: 32,941 of 34,650 labelled news messages are about the speaker, and no   question about a third person is used more than 8 times in the corpus. A safe question for others' news fixed the two wrong-person replies and broke two good ones. Dropping the opener when the side reader is unsure caught 1 of 4 misreads; the other 3 were confident. The same writer read good news 12, 11 and 8 of 20 on three sets, a 4-fit spread that made every small difference unreadable and led to the fixed bench of finding 277. Probe reads, hand-judged by this session; no number here is a guard.

**Cost:** 2026-11-25, 10:54 to 12:09 by the clock, each writer pre-registered in its script before a reply on its fresh sets was decoded. All on the CPU, no card: the per-word head's run took 760 s, 481 s of it the fit; replies cost 6.78 s each until the chains were rebuilt in numpy (1.11 s, bit-identical, 0829aff); the frame writer wrote 80 replies in 28 s.

**The question** (owner, 2026-11-25, after the side reader of finding 275: "yes" to each next writer in turn, then
"Yes" to the frame-choosing writer, "Yes, add who", "Do A" for safe questions, and "Yes" to the unsure-reader
fallback): with the side known, can a counted writer say something that fits *this* news -- glad or sorry, and asking
about the thing the message names -- rather than a stock line?

## The instruments

    sets        a fresh pair of 20 bad (NEWk) and 20 good (GOODk) news messages per writer, written before the writer
                ran and decoded once: NEW12-17 / GOOD12-17
    lines       B: under 10 fits of 20 bad-news messages, or more than 2 cheerful replies -> dies;
                G: under 10 fits of 20 good-news messages, or more than 2 sympathy replies -> dies
    fits        hand-judged: a person just told the message could naturally say it -- the right side, nothing false
                about who has or did the thing, not cut off, not asking for what the message said
    column      the previous best writer on the same sets, so a writer is read against its rival, not a remembered
                number
    the writers scripts/probe_headwriter.py (300 per-word heads), probe_copywriter.py (soft side, copied noun),
                probe_tensewriter.py (tense factor), probe_framechooser.py (frames), probe_whowriter.py (who),
                probe_safewriter.py (safe questions), probe_unsurewriter.py (unsure fallback); the chains through
                probe_fastchain.py

**The frame writer** (probe_framechooser.py). Every reply in the 34,650 opener-labelled news exchanges is split into
an opener and a question. Openers used 5+ times, questions used 5+ times, and slotted questions ("what kind of X")
whose slot took 3+ different fillers become units. A unit is chosen by naive Bayes: log uses, plus log P(tense |
unit), plus the message's content words as evidence (smoothed by 20 pseudo-words). The opener must match the side the
reader gives. The slot takes the message word of the right word group.

## The reads

    writer                          set     bad: fits / cheerful   good: fits / sympathy
    switch (side picks the chain)   12      13 / 3                 5 / 3
    per-word head                   12      10 / 5                 6 / 3                  both lines fired
    switch                          13      13 / 1                 5
    soft side + copied noun         13      10 / 3                 4                      both lines fired
    switch + copy                   14      14 / 1                 5
    tense                           14      14 / 2                 7 / 0                  G fired
    tense (column)                  15      15 / 2                 4 / 2
    frame                           15      16 / 1                 12 / 2                 both lines held
    frame                           16      19 / 1                 11 / 3                 (safe-question check)
    frame                           17      --                     8                      (unsure check)

**Why the chains fail good news.** The per-word head relearnt the side from 79% good-news data with no balancing, so
thing words pulled toward announcement replies ("sorry" shifted positive on 10 of 20 bad messages). Copying fired
twice in 40 replies: the chains mostly pick lines with no noun in them. "bought my first car" got "what kind of car
are you looking for". The tense writer wrote the best chain replies yet ("that is too bad i was really looking
forward to it") and showed the limit plainly: **fluent means stock, new means broken.**

**Why frames work.** A common opener and a common question meet for the first time and hold, because each is a whole
unit: "that's amazing i'm so jealous when are you leaving" (a boat trip tomorrow), "that's great news how much did you
get" (a raise), "oh that's too bad what are you going to do now" (a failed art class). On the good side 11 of the 12
fitting replies are specific to the news; on the bad side the fitting questions are generic ("what happened" in 9 of
20), because the corpus's sympathy replies rarely name the thing.

**What the frame writer still gets wrong** (set 15, by hand):

    referent   the question is about the speaker when the news is someone else's: "what are your symptoms" (my rabbit
               is sick), "where is it" (my aunt is coming to stay)
    unit fit   thin evidence picks a question that does not answer this news: "how did you lose it" (house flooded)
    slot       a word group admits a word its verb does not: "what kind of bus is it" (caught the bus)
    side       3 of 4 wrong-side replies are the reader's: family and pet words outweigh the event (aunt -0.64,
               sister -0.39 against hospital +0.57)

**The three follow-ups, each stopped by a count.**

    who        a who reader (the speaker / a person / a thing: the subject past any greeting, the noun phrase ended
               at a verb-like word, person against thing read from the he/she of replies to it) reads about 39 of 40
               by hand. Given to the writer it changed 6 of 80 replies and none of the wrong-person ones. 32,941 of
               34,650 labelled news messages are about the speaker, so no question ever learned another answer, and
               no question about a third person is used more than 8 times ("what's his name"). Stopped before
               pre-registration: the frames a who factor needs do not exist in the corpus
    safe       for news about someone else, only questions safe for any referent. Bad news passed 19 / 1 for both
               writers; good news 12 / 3 safe and 11 / 3 frame -- the same three messages, all misread by the side
               reader (cat had kittens, new phone arrived, neighbour gave us cookies). The frame writer had made only
               2 referent errors; the rule fixed both and broke two good specific questions into "what do you need"
    unsure     drop the opener when the side reader's score is inside 1. It cost nothing on right reads and fixed the
               one misread inside the band. The other 3 misreads were confident: "cried" and "rained" carry no
               weight, so baby, night and our decide. Good news failed on question choice ("how far along are you",
               "what kind of haircut are you looking for"), not side: 8 fits

Caveats: every set is this session's sentences, judged by this session, not blind; one judge; the question-start and
clause-start lists were hand-fixed on the smoke set; the 5 / 3 mining cuts and the 20 pseudo-words were chosen, not
tuned. The 4-fit spread of one writer across sets 15-17 means any difference under about 4 of 20 here is not read --
which is why finding 277 exists.
