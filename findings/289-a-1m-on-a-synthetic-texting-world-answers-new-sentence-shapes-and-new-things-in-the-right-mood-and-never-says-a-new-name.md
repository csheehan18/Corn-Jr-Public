# A 1M reads a new message's mood but never says new names

**Full result:** Two 877k-parameter models trained only on a generated world of two friends texting
(`scripts/gen_textworld.py`, 445 whole-word ids, 19.9M tokens) answer the 24 freshly drawn messages in
trained shapes on 24 and 23 (T1 holds), the 24 in sentence shapes never generated for training on 24 and 17
(T2 holds at seed 1337, fails at 1338 by one), and the 28 about a thing that is never an event in training
on 20 and 20 (T3, 21 of 28, fails at both by one). **Every one of those 16 misses is the same miss**: when a
reply names a thing, it names a trained thing of the same kind in the new one's place -- "Give your dog a hug"
for the parrot, "Oh no, not your bag!" for the headphones, "Homemade pizza" for lemonade -- 0 of 8 and 0 of 8
naming the held thing (T4 fails, as predicted, and harder). The 40 held-object replies that name nothing all
pass: the mood and the kind of event carry to a thing he has never heard of, and the word for it does not.
Seed 1338's seven new-shape misses are the frame, not the word: "After all that work, I fixed the essay" ->
"Oh, that is a shame", "Remember the interview? I aced it." -> sympathy, at both of each pair. 152 replies
read blind in one sitting by one reader.

**Cost:** 2026-11-30, 18:10 to 18:38 by the commit clock. Generator and tokenizer ~20 min with three hand-reads of
sampled lines; corpus build 18 s, tokenize 5 s; training 55 s and 24 s on the 3080 (the first compiles);
decoding 24 s; the blind read ~10 minutes. Registered ETA ~3 minutes a seed and ~20 minutes of reading:
inside both.

**The question** (owner, 2026-11-30): "start even smaller at 1M model and make it a full synthetic world",
because SODA's dialog does not feel natural; the voice "texting a friend who is always positive and casual"
and "don't use any abbreviations they still should sound smart". Finding 288 found a 5M copying SODA's reply
habits whatever the world's size; here every byte is written for the world, so a reply habit that ignores
the message has nothing to copy.

## The world

Eight kinds of event (something cooked, found or lost, a bus or train, a test, a project, a pet, a trip, a
show) plus feelings. Each comes in a good and a bad form that differ by the deciding word, mostly in sentence
shapes shared by both sides; his reply is a reaction, an optional comment and an optional question, each from
a pool for that kind and that side, the comment or question often naming your thing. One thing of each kind
(lemonade, headphones, museum, quilt, audition, parrot, podcast) is never an event and never in a reply: it
appears only in passing at the end of your messages ("Also, my neighbor has a parrot."), 1,376 to 3,392
times in the generated file, about half of that in the half he read. Six whole sentence shapes are kept for
tests. 700,000 exchanges, 242,839 distinct messages, 3,889 distinct replies. The tokenizer is one id a word as
written (`corn/wordtok.py`, closed: an unknown word raises), 57k of the 877k parameters. Shape 4 x 4 x 128,
block 256, one pass at lr 3e-3; validation loss 0.476 at both seeds.

## The read

`scripts/probe_textworld.py`: greedy replies to 76 test messages, the two seeds shuffled per message.
Pass: the mood fits, the kind of event fits, any thing named is the message's thing, no loop. Labels, the
thing each reply names, and the key in `evals/results/textworld__*`.

| | seen (24) | new shapes (24) | new things (28) | names the new thing |
|---|---|---|---|---|
| seed 1337 | 24 | 24 | 20 | 0 of 8 |
| seed 1338 | 23 | 17 | 20 | 0 of 8 |

Pre-registered: T1 holds; T2 holds at 1337 only; T3 fails at both by one; T4 fails. My prediction had T1, T2
and T3 holding and T4 failing at one seed at least: right on T1 and T4, wrong on T2 at one seed and on T3 --
though T3 fails only through T4's substitutions, which the pass rule counts against it.

**The substitution is within the kind.** A held pet becomes a dog, cat or puppy; held headphones become a bag
or a hat; lemonade becomes pizza; the museum becomes the fair; the podcast becomes a book; the quilt becomes
the painting; the audition becomes an interview. So he read the parrot as a pet from "hurt its leg" alone --
the reply asks "Did you call the vet?" -- and then reached for a pet word he has said before. On trained
things in new shapes he names the right one every time (rabbit, kitten, wallet, pancakes); the one seen-thing
miss is "The mountains is such a nice place" for the lake.

**Seed 1338's frame misses.** Its seven new-shape misses fall on three of the six held shapes, both items of
each pair: "After all that work, ..." read as bad news, "Remember X? I {passed} it." read as bad news (and
answered from the wrong kind: "Want to try somewhere else next time?"), "Turns out I found ..." once, and "My
morning started with this: my bus was on time" -> "Did you still make it on time?". Seed 1337 reads all 24.
In both seeds' new-shape and seen replies the deciding word decided whenever the frame was familiar.

**What he writes unasked.** Free samples at temperature 0.8 from an empty user turn are whole exchanges in
the world's voice, both sides, each reply fitting its message ("I tried a game tonight. I could not finish
it." -> "Oh no, I am sorry. Not every game is a winner. What was wrong with it?").

**My generator's grammar is in his mouth.** Five patterns are mine and both seeds reproduce them exactly:
"Homemade pancakes is the best", "I knew them would turn up. Where was them?" (a plural thing's object
pronoun used as a subject), "The mountains is", "Will you make sandwich for me", and "Also, I need new
phone". Labelled on mood, kind and thing, they pass; a strict grammar rule fails 7 of the 152 replies on
them. They are bugs in `gen_textworld.py`, fixed before the next arm.

## What it means

**A world written for the purpose teaches a 1M to answer the message.** On everything whose words he has
said, he answers by mood, kind and thing, in sentence shapes he has never seen (seed 1337 perfectly). The
generic-cheer replies of findings 284-288 ("That's great!" to bad news) do not occur.

**He does not copy a name he has only read.** A held word was predicted only inside a passing mention, never
after `<|say|>`; 0 of 16 replies that named a thing named it. What he learned is "name a thing of this kind",
recalled from the things he has said, not "repeat the thing in the message" -- the cheaper route when each
kind has six to fourteen things, and the memory "Literals are copied, not recalled" seen from the other side:
here the literal is recalled because nothing forced the copy. GENERATORS.md's rule applies: the list cost
less than the idea.

**What it does not say.** Whether more things a kind, or held things that he has said elsewhere, would make
him copy: the next arm. Whether seed 1338's frame reading is the seed or the size: two seeds.

**The next arm, if the owner wants one:** fix the five grammar bugs; give every kind enough things (and an
open set of names in some kinds, such as pets' names) that recall costs more than copying; and keep the same
four rows, with T4 the question.

## Extended 2026-11-30: why, four read-only probes

`scripts/probe_textworld_why.py` (its header holds the predictions, written before any run), both seeds, CPU,
no training; numbers in `evals/results/textworld_why__*`.

**He knows what each new thing is.** In the word table every held word sits with its own kind at both seeds:
parrot beside dog, kitten, cat, rabbit and puppy (cosine 0.52-0.66); museum beside fair, library, park; podcast
beside book, show, movie; audition beside interview (0.70). Learned from the passing mentions alone. Predicted.

**The deciding word sets the mood; a new frame can shrink it.** With each test message's shape and thing kept
and the deciding word swept over every word of both sides, the mood margin (log P of any good reaction minus
any bad, as his first sentence) has the right sign for every word at seed 1337 on all 76 shapes. The word moves
it 14.2 nats on trained shapes and 11.9 on new ones. At seed 1338 it moves 14.8 on trained shapes and 16 on
"You will never guess what happened." -- but on three new openings only 2.0-3.9: "After all that work," (frame
lean -3.1), "Remember X? I ... it." (-1.4 to -1.7) and "Turns out I ..." (-1.2). On those, the frame does not just
push toward bad news, it shrinks how much the word counts, and that is where the blind read's misses are. Half
predicted: I expected a lean the word could not overcome, not a word that stops counting.

**He copies the new name, and it loses.** At the slot where his reply names the thing ("That is adorable! Give
your "), naming the held word in the message raises its log probability by 4.1-6.0 nats over the same message
naming another thing of the kind (parrot, lemonade, podcast, audition, headphones at 1337), 0.6-1.4 for museum,
-1.2 to 1.4 for quilt. A trained thing gets 6.4-8.9 on pet, found, cooked; 2-5 elsewhere. But the held word
starts from almost nothing: rank 4-19 of 445, probability 0.02%-0.8%, beaten by trained things of its kind.
Trained things rank first on 57 and 53 of 61 slots. Prediction wrong: I expected a copy signal near zero.

**Seed 1337 looks at the new thing as hard as at a trained one.** One layer-1 head at the slot puts 0.85-0.98 of
its attention on parrot, headphones, museum and podcast in the message, against 0.98 on average for trained
things (lemonade 0.11 and quilt 0.20 are the exceptions). So the thing is read and its name still not written:
the loss is after the look, in what the read carries into the output. Seed 1338 copies by another route (layers
0 and 2, 0.5-0.7 on trained things) and looks much less at held ones (0.12-0.14 at layers 1 and 2).

**What it adds up to.** Mood, kind and thing are separable in him and each is read from the message. The copy
mechanism exists and fires on words he has never said, so the gap in finding 289's T4 is a prior: words he has
said outweigh words he has only read by ~5 nats at the slot, which is what the training made true -- every reply
named a thing from a fixed stock of 6-14, so the stock was always the better bet. The next arm's lever stands
and is sharper: make the stock a bad bet (many things a kind, open names), so that copying is what the loss
rewards.

**Corrected by finding 290 (same day):** the stock was not the cause. With 30-45 things a kind and ~170 pet
names, he copies every word he has said, however rare, and never one he has only read; for held names the
push at the slot turns negative.
