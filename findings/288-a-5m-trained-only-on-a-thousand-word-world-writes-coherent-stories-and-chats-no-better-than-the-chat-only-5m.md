# A 5M trained only on a 1,000-word world chats no better

**Full result:** Two 5Ms trained on nothing but the small world -- real stories, chat pairs and conversation
kept only where every word is one of 1,000 base words, plus 84 hand-written units (`configs/mix_smallworld.py`)
-- write coherent story continuations on 9 and 12 of 15 hand-written openings (row W3 holds at both seeds), and
answer finding 219's exam no better than the chat-only 5M. On the 26 exam messages that stay inside the world
they pass 14 and 15 against the chat-only 5M's 17 (W1, beat it by 4, fails; W2, 16 of 26, fails at both, by
one and two). On the 74 messages carrying words they never saw they pass 13 and 14 against 28 (W4 fails, as
predicted). All 300 replies were labelled blind in one sitting; the chat-only 5M re-read at 45 of 100 against
its earlier 39, inside the registered 8, so the read stands. **The replies say why the in-world score did not
rise: they are often the chat-only 5M's own replies** -- on 14 of the 26 a world seed opens with the chat-only 5M's first three words, on 5 it writes its exact reply -- "That's great! How did you do it?",
"Why? What's wrong?", "I don't know. I just feel like I'm not good enough." -- because both learned their
chat from the same SODA conversations. The small world reached that level on about half the chat the
chat-only 5M read (53% of its budget against ~100%) while also learning stories, and it opens replies more
variously (53 and 55 distinct openings of 100 against 46; "That's great" 11 and 11 times against 28), with a
new tic of its own ("Why?" 8 times at seed 1338). No TinyStories-only control was trained (the owner's call),
so the stories are read against the rule, not against plain small-vocabulary text.

**Cost:** 2026-11-30, 17:10 to 18:10 by the clock. Corpus build ~32 min (three full mines at ~3.3 min each,
`prepare_mix` 40 s twice); training 278 s and 258 s on the 3080; decoding 19 s; the blind read of 300 replies
and 30 stories ~15 minutes. Registered ETA ~6 minutes a seed and ~30 minutes of reading: both inside it.

**The question** (owner, 2026-11-30): "What if we taught a 5M only on our synthetic data built to teach ...
for 500-1000 words so it can make coherent sentences." A 5M is spread over 8,192 word-pieces and the whole
web; given a small world, can it fill it? TinyStories (Eldan and Li, 2023) showed models of 1-30M writing
fluent stories in a child's ~1,500 words. What was new here is conversation inside the world, and a corpus
selected for the world rather than written for it.

## The world

`scripts/build_smallworld.py` (its docstring and DATA.md section 6 have the build): the most frequent word
forms across TinyStories, SODA pairs and SODA conversation weighted equally, 32 abstract tail words (career,
research, potential ...) swapped for 32 everyday ones the chat sources' ranking missed (snow, milk, bread, moon,
chair, cup, nose, four, five, ten ...), and the base words' regular forms that real text uses -- 1,000 base
words, 1,385 forms. Every unit of the three sources whose words all fall inside is kept: 1,064,150 story
paragraphs, 523,910 chat pairs, 685,242 conversation exchanges, ~80M bpe8k tokens. Every base word sits in at
least 419 units (ten), the median in 11,477, so real text left no word thin enough to need writing; the 84
fill units cover number words, "ear" and "none", and opposites in contexts that force the meaning (finding
287). The mix is the 5M family's 130.3M tokens (~1.6 passes), story 46.7%, pair 23.7%, talk 29.6%.
`scripts/check_smallworld.py` reads it with a second word reader; its first run found a control byte inside
a SODA pair that the miner's `isascii()` let through (85 units dropped).

## The read

`scripts/probe_smallworld.py`. Greedy replies to the exam exactly as `probe_reply_judge.py` decodes them;
the chat-only 5M's greedy replies at seed 1337 (finding 284's decode, on disk) shuffled in, three a message,
arm hidden. A reply passes when it answers the message in sentences, in a mood that fits, without a loop.
Fifteen story openings written inside the world, greedy, the two seeds shuffled together: coherent when the
same people and thing carry on, events follow, and nothing loops. Labels and keys in
`evals/results/smallworld__*`.

| | in-world (26) | unseen words (74) | all (100) | stories (15) |
|---|---|---|---|---|
| small world, seed 1337 | 14 | 13 | 27 | 9 |
| small world, seed 1338 | 15 | 14 | 29 | 12 |
| chat-only 5M, seed 1337 (re-read) | 17 | 28 | 45 | -- |

Pre-registered: W1 (beat the chat-only 5M by 4 of 26 at both seeds) fails; W2 (16 of 26 at both) fails;
W3 (9 of 15 stories at both) holds; W4 (within 7 on the 74) fails. My prediction had W1 holding, W2 at one
seed at most, W3 holding, W4 failing: right on three, wrong on the one that was the question.

**What the stories look like.** Coherent ones carry the opening forward plainly: "Lily had a red ball, but one
morning she could not find it." -> "She looked everywhere, but she could not find it. Lily was very sad." /
"Jack and Sue found a box under the bed." -> "They opened the box and found a big, shiny key. They were so
happy!" The failures are a dropped person ("help his grandma" -> "He said, 'Mom, can I help you?'"), a
contradiction ("the moon was so bright" -> "The moon was sad because it was too dark"), a stranger from
nowhere ("Thank you, bird!"), and three empty continuations, where the greedy model ended the paragraph at
once. Continuations are one paragraph long, so this reads sentence-level coherence, not plot.

**What the chat looks like.** Of the 26 in-world messages, a world seed shares the chat-only 5M's first three
words on 14 and its exact reply on 5; all three replies are identical on 2 ("I fixed my bike all by
myself." -> "That's great! How did you do it?"). Over all 100 the shared openings fall to 27. The world's
misses are the chat-only 5M's misses in kind: the wrong mood ("I'm really happy today for no reason." ->
"Why? What's wrong?" at both seeds), a bare "Why?", a reply aimed at someone else ("I'm so proud of my son
today." -> "I'm proud of you too, son."). On the 74 with unseen words the world falls back on its habits more
often: generic cheer for bad news ("The power went out in the middle of my shower." -> "That's great!").

## What it means

**Shrinking the world did not lift the chat ceiling at 5M.** Inside its own words, the small-world 5M answers
like the chat-only 5M, often with the same opening. What a 5M takes from SODA looks like a fixed stock of reply
habits that the size of the vocabulary does not change. The coherence the owner wanted at the sentence level
is there in stories (21 of 30) and absent in the same way as before in chat.

**It is not nothing.** The world matched the chat-only 5M's in-world score within two or three items on half
its chat and wrote stories besides, and it varies its openings more. A difference of 2 or 3 of 26 is inside
what a single sitting's labels move (the chat-only re-read moved 6 of 100 from finding 284's).

**What it does not say.** Not that a taught world cannot work: this world is selected real text, and finding
287 says selection alone does not make each context force its word. Not that it beats TinyStories at stories:
that arm was not run.

**The next lever, if the owner wants one:** the chat inside the world is SODA's, and SODA's replies are the
habits both models copy. A world whose chat is selected for replies that answer the message (finding 286's
stand-in says the 5M passes where its nearest training reply passes) would test whether the ceiling is the
model's or the data's.
