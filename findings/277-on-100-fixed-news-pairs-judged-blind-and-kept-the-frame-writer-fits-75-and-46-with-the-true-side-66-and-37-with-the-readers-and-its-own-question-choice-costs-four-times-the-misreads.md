# Over 100 fixed pairs, question choice costs four times the misread side

**Full result:** A fixed bench was built for every counted reply writer from here on, and its first read was taken on 2026-11-25: 100 hand-written bad/good news pairs pinned by hash (evals/replybench.jsonl); each writer run once with the side the reader gives and once with the true side; one shuffled sheet with no writer names, every judgement kept (evals/replybench_judged.jsonl); writers compared message by message with a sign test. The side reader of finding 275 is right on **169 of 200** (84.5%), and on 23 of the 30 messages that turn on one word. The frame writer of finding 276 fits **66 bad / 37 good** with the reader's side and **75 / 46** with the true side. The reader costs 18 fits, all in one direction (0 messages better with its side, 18 better with the truth, p < 0.001), and given the true side the writer never takes the wrong side: **every one of the 30 wrong-side replies is the reader's.** The writer's own misfits cost four times as much: 79 with the true side, of which 58 are a wrong question (41 on good news), 15 presume the wrong person and 6 are cut off. Good news is where it fails: 53 of 100 good messages get a wrong question or the wrong person even when told the side, because the question is chosen by the message's topic, not its event ("what kind of dog are you looking for" to "my dog is eating again"). The 20-pair sets of finding 276 read this writer's good news at 40-60%; the bench reads 37%, so the small sets ran high. 128 of its 200 replies are whole corpus replies, word for word. The judgements are committed; the bench is the instrument for every writer that follows.

**Cost:** 2026-11-25, about 6 min by the clock (12:16 to 12:22) for the bench, its pre-registration (19e2e22) and the first read (57c7200), the 100 pairs written in the same sitting; all on the CPU, no card; 231 distinct replies judged by hand.

**The question** (owner, 2026-11-25: "Yes, build the 100-pair test"): three 20-pair sets read one writer's good news
12, 11 and 8, so no difference between writers smaller than 4 fits could be read. The reader's mistakes and the
writer's also landed in one score, the judge knew which writer wrote what, and every round judged afresh. How good is
the best counted writer once those four blurs are removed, and which part of it costs the most?

## The instruments

    items       evals/replybench.jsonl: 100 pairs, each a bad and a good message on one topic, none among the 335
                messages any earlier probe decoded. 85 differ by the event (32 about the speaker, 28 a person or pet,
                25 a thing); 15 turn on one word ("my back stopped hurting" / "my back started hurting again", "i
                didn't get the scholarship"). Scoring refuses a file whose hash moved
    two runs    each writer with the reader's side (what would ship) and with the true side (the writer's own); the
                gap is the reader's cost
    the sheet   every (message, reply) any writer and mode produced, deduplicated, shuffled with a fixed seed, shown
                with no writer, mode or reader score
    kept        one judgement per distinct (message, reply), committed; a later writer is judged only on replies no
                earlier writer produced
    paired      writers compared on the same 200 messages: those one fits and the other does not, each way, and a
                two-sided sign test on them
    the rubric  y fits; n does not; w (with n) its words take the other side or presume the other side's news; r
                (with n) it presumes the wrong one is, has or did the thing ("how much did you win" to "my grandma won
                the lottery"). A generic question fits where it is natural ("what happened" to any bad news)

    python scripts/replybench.py reader | generate frame | sheet | judge LABELS.txt | score

## The reads

    side reader      169 of 200 right: the speaker's news 71 / 80, a person's 52 / 62, a thing's 46 / 58;
                     one-word turns 23 / 30; pairs with both right 72, one 25, neither 3
    writer  side     bad fits   good fits   wrong side   wrong one   word for word from the corpus
    frame   reader       66          37           30          13     128 / 200
    frame   true         75          46            0          15     118 / 200
    paired  reader against true: 0 messages better with the reader's side, 18 better with the true side (p < 0.001)

    the writer's own misfits (true side, 79): wrong question 58 (bad 17, good 41); wrong one 15 (bad 3, good 12);
    cut off 6 (bad 5, good 1: "is there anything", "how was your", "do you think")

    pre-registered against read: true side bad 75 -- exact; good 46 (55); reader side 66 / 37 (72 / 50); reader 84.5%
    (88%); wrong side 30 (16); the one-word turns 23 / 30 against 55% predicted -- the one surprise upward

**What it says, in the order of the fits each part costs:**

1. the writer's question choice on good news -- 53 of 100 good messages get a wrong question or the wrong one even
   when told the side ("what did you win" to "my daughter won the spelling contest"). The word evidence picks a
   question by topic, not by event.
2. the side reader -- 18 fits, and all 30 wrong-side replies.
3. the writer's bad-news questions -- 17 wrong, mostly a specific question where "what happened" would do.
4. cut-off questions -- 6, a mining fault (a question ended at a clause start that was inside it), cheap to fix.

Caveats: the judge is this session -- blind to the writer, not to the method; one judge, so no agreement figure; the
rubric's generic-question clause is a judgement written down, not removed. The bench's sentences were written by the
session that built the writer, though none had been decoded before.
