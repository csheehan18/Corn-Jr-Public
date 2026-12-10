# Known feeling words and true fragments halve his wrong admissions

**Full result:** Level 2 of the chat-moves and not-understood lines (`WF_CHAT=2 WF_UNKNOWN=2`, deck `chat2_p25`), designed from finding 372's home-ground misses: K3 keeps true fragments only (the four frames that name a subject beside a thing leave; "{s}" is she / he / they), 38 everyday feeling words leave K1 and are answered in-world in K1's own frames (FEEL), K1 900 rows a pass with doing words handing back about the thing, K5 widened with polite and question forms, "better" said glad. Two seeds at 10,481 steps beside finding 372's two chat1 runs. On sheet A his off-the-page "I did not get that" on home ground fell from 57 to 30 of 300 (pre-registered at most 25: failed), home ground on the same page rose from 86 to 98 (held), and the other seven situations from 249 to 276 of 420 (held); on the untouched sheet B he is on the same page on 38 of 120 against the control's 27 and chat1's 40, with off-the-page admissions on 17 of 120 (14%, pre-registered at most 10%: failed). A trained feeling word in an unseen frame gets an in-world reply naming it on 98.5% and 97.0% (chat1: 5.5% and 7.5%); a held feeling word, spelt, is still admitted. Six of thirteen predictions held; the call by the rule is **Not fixed** (row 1 failed).

## What was read

- **Deck** (commit 126477e8): `casual1_p25`'s 1,082,875 blocks all present in order once the new rows are taken out; 239,490 new rows, 18.1% of blocks, 17.2% of tokens -- a pass: K1 900, K2 480, K3 480, K4 440, K5 460, near 841-868, FEEL 600, near3 94-127, chat 2,850, beside 2,400. Tokenizer `wordfirst_chat2` (`wordfirst_chat1` plus 42 pieces; the 30 trained FEEL words whole, 824-1,390 uses each; the 8 held FEEL words spelt because they never occur in train.txt). Guards 49-61 pass, 37 fails as before. 0 of 180 sheet A and 0 of 60 sheet B lines in train.txt (probe only -- not on disk: the deck).
- **Runs.** `nano1m_wordfirst_chat2p25_8x128` and `_seed2`, 10,481 steps (the mix is 1.2048 times the control's 37,567,279 tokens, so a scene line gets the control's visits), pre-registered at 08513e67; 136 s and 119 s of card through the lock, not contended; val 0.8990 and 0.8994 (not comparable with chat1's: another deck). Comparison: finding 372's `nano1m_wordfirst_chat1p25_8x128` and `_seed2`; control finding 370's `nano1m_wordfirst_casual1p25_8x128` and `_seed2`.
- **One reader**, blind, finding 372's rule (an admission that names the word he has to spell is on the same page, flagged `u`).
- **The deck gap, counted:** of pass 0's 43,315 trained scene lines, 868 (2.0%) open with "my {person}" or she / he / they, 814 (1.9%) hold not / never / n't, and 23 both. K3's near3 rows repeat these lines; they do not add new ones.

## The raw read, first

Forty-one lines typed to `nano1m_wordfirst_chat2p25_8x128` (`wordfirst_talk.py --run`, the default decode):

- Greetings hold: "hi" -> "Hi! Nice to have you up and about. What is on the list for today?"; "hey, how are you?" -> "Oh, hello. Good, thank you. How are things going?"; "bye for now" -> "Bye, see you when you are done."
- **Trained feeling words now answer**: "I feel lonely." -> "Ugh, lonely is a hard way to feel."; "My day was so hectic." -> "What a pain, hectic is no fun. Did something happen?"; "My sister seems a bit anxious." -> "I am sorry, anxious is a hard one. Maybe ask your sister how it is doing."; "I feel thrilled." -> "Well, thrilled is a good way to be. What made it feel so good?"
- **Held feeling words (spelt) are admitted, with the word garbled**: "I feel confused." -> "I wish I could tell you what congee means."; "I have been homesick all week." -> "I have never come across awful...". Real K1 words are admitted with the word whole: "I feel glum." -> "I wish I could tell you what glum means."
- **The leak is closed**: "I feel a bit better today." -> "Aw, that is great. What are you up to now?" (chat1: "Oh, I am sorry it has been like that.").
- **Statements about other people mostly answer, but garble**: "My brother broke my phone." -> "Breaking your phone is the worst, I am so sorry. For the phone, find the receipt for it." (chat1: "I am missing your brother."); "My grandma made soup for me." -> "...your grandma made it, that is so good to hear."; but "My teacher gave me a sticker." -> "Huh, gavinging a bigger is new one."
- **"Not" is still read the wrong way round**: "The movie was not good." -> "Lovely, a good movie is the best way to end the day."; "I never finished my book." -> "Ooh, you actually finished your book, nice."
- Requests decline ("Can you tell me a joke?" -> "Oh, that is beyond me."), an errand is still helped ("Could you help me find my keys?" -> "...let us list the places you have been."), fragments admit ("She said no." -> "I am missing the start of that..."), "Why is the sky blue?" -> "That is a big one, and I do not know."

What the raw read says before any count: the two fixes aimed at do what they were built to do (feeling words, statements no longer called fragments); what is left on home ground is garble and the "not" the deck barely holds.

## Sheet A, blind (both chat2 runs beside both chat1 runs, 1,408 replies)

Replies on the same page of 30 a situation a run (`evals/results/wordfirst_situations__blind_chat2*`; chat1 relabelled on this sheet, 86 home ground against finding 372's 77 -- one reader, two sittings):

| situation | chat1 s1337 | chat1 s2 | chat2 s1337 | chat2 s2 |
|---|---|---|---|---|
| home | 14 | 15 | 14 | 11 |
| feelings | 14 | 10 | 19 | 17 |
| other_people | 4 | 4 | 8 | 8 |
| not_but | 6 | 6 | 10 | 1 |
| two_things | 7 | 6 | 5 | 5 |
| **home ground** | **45** | **41** | **56** | **42** |
| world_questions | 23 | 23 | 24 | 24 |
| greetings | 26 | 28 | 25 | 25 |
| about_him | 14 | 17 | 20 | 15 |
| short_answers | 16 | 19 | 18 | 20 |
| follow_ups | 19 | 14 | 24 | 15 |
| open_talk | 9 | 10 | 17 | 14 |
| odd_input | 15 | 16 | 18 | 17 |
| **other seven** | **122** | **127** | **146** | **130** |
| all | 167 | 168 | 202 | 172 |

Admissions on home ground, on / off the page: chat1 7 / 30 and 3 / 27; chat2 4 / 14 and 4 / 16. Of chat2's 30 off the page, 24 are on lines with a word he spells ("I'm scared of the dark" -> "Not sure I know what scary is."; "I'm really stressed out" -> "Ah, steady is a new one!") and 6 on lines in his words.

## Sheet B, blind (60 untouched home-ground lines, one default reply a line, 360 replies)

| | control s1337 | control s2 | chat1 s1337 | chat1 s2 | chat2 s1337 | chat2 s2 |
|---|---|---|---|---|---|---|
| on the same page | 15 | 12 | 21 | 19 | 20 | 18 |
| clean | 8 | 3 | 10 | 13 | 9 | 7 |
| admissions on / off the page | 0 / 0 | 0 / 0 | 2 / 10 | 4 / 11 | 5 / 6 | 3 / 11 |

By situation (pooled pair): home 7 / 14 / 10, feelings 10 / 14 / 12, other_people 2 / 3 / 3, not_but 3 / 5 / 6, two_things 5 / 4 / 7 (control / chat1 / chat2). On the cleaner set chat2 is level with chat1 and both beat the control; the off-the-page admissions are 17 against chat1's 21 -- half the fall sheet A shows, which is what a fix designed on sheet A would look like.

## Counted columns (greedy, `probe_wordfirst_chat.py --arm chat2`)

The classifier's not-understood flag agreed with a hand read on 59 of 60 replies (`wordfirst_chat2__handcheck.txt`; the miss: "Oh, you got me. Do not keep the whole day open..." flagged for its opening); floor 0 of 20,000 control replies and 0 of 39,240 trained FEEL, near3 and near replies.

| column | chat1 s1337 | chat1 s2 | chat2 s1337 | chat2 s2 |
|---|---|---|---|---|
| false fallback, 3,996 held-back scene lines | 1 | 0 | 0 | 2 |
| thing kept, held-back | 89.4% | 88.1% | 88.5% | 91.2% |
| K1 held not understood | 98.5% | 90.8% | 98.0% | 97.8% |
| K1 word copied whole | 44.2% | 49.0% | 61.3% | 48.8% |
|   real / invented | 44.8 / 43.7 | 38.8 / 59.3 | 42.8 / 79.9 | 34.3 / 63.3 |
| K2 / K3 / K4 / K5 not understood | 99.8 / 98.5 / 96.5 / 50.7 | 88.5 / 89.5 / 95.8 / 76.8 | 92.8 / 89.2 / 99.0 / 68.5 | 94.8 / 92.5 / 100 / 85.2 |
| near lines answered, no admission (all kinds) | 100% | 100% | 100% | 100% |
| FEEL trained word, held frame: in-world, names it (200) | 5.5% | 7.5% | 98.5% | 97.0% |
| FEEL held word (spelt), held frame: in-world (400) | 0% | 9.5% | 0% | 8.5% |
| K1 held in the feeling frames: not understood (242) | 97.9% | 86.4% | 96.7% | 97.1% |
| k3near, 150 held-back lines about another person or with "not": admission | 0 | 0 | 0 | 0 |
| chat-held right family (90) | 75 | 74 | 70 | 74 |

The k3near column cannot tell the arms apart: chat1 never admits on those deck-shaped lines either -- its admissions came on a stranger's typed lines, which only the sheets hold. Capital-first column (e): only 7 sheet A lines have a first word spelt only because of its capital ("Made pancakes" is not one under `wordfirst_chat2`); admissions 6 capitalised and 6 lower-case on both runs, all six on world, about-him, open and odd lines where an admission is expected. The tidier's capital is not a cause here.

## The quality sheet (75 held lines, one default reply a run, blind; `evals/results/wordfirst_chat2__quality*`)

46 clean / 5 awkward / 24 wrong and 48 / 12 / 15 (chat1: 40 / 18 / 17 and 39 / 12 / 24, on a sheet without FEEL), against the owner's 73 / 2 / 0. By family (both runs): FEEL 15 / 1 / 8, K1 18 / 0 / 6, K2 11 / 2 / 3, K3 15 / 1 / 8, K4 13 / 2 / 1, K5 6 / 4 / 6, chat 16 / 7 / 7. Every wrong traced:
- **K1 word garbled** (16 garbled in all): "nubdrimed" -> "nubdrid", "splendid" -> "splendy", "scrubbed ... What does plabbed mean?" -- the copy is a spelt word copied by letter chunks, and the 61% / 49% whole copy is its rate.
- **FEEL's held words are spelt, so they are K1 to him** (6 of FEEL's 8 wrongs): "I am so embarrassed today." -> "I bet embarrased is a fine word, but I do not know it."; "hopeful" -> "hopped". The trained ones are clean bar two ("Ugh, I am so swamped." -- his reply in the user's words; one garble).
- **Another kind's reason** (22 w:m in all): "Both." -> "I could not read that." (K4's for a K3 line); "Why do we have seasons?" -> "That is all letters to me."; "No work today!" -> "Oh no, I missed the start of that."
- **K5 answered as an errand** ("Write me a short play." -> "Yes, for writing a short poem, let us find words for the main feeling."; "Give me your opinion on dogs." -> garble): the deck's own "Could you ... for me?" help lines pull the polite forms.

## Predictions (pre-registered in `configs/nano1m_wordfirst_chat2p25_8x128.py`, committed at 08513e67 before either run)

| # | prediction (odds) | measured | |
|---|---|---|---|
| 1 | sheet A home ground, off-the-page admissions 53 -> at most 25 of 300 (65%) | 57 -> 30 (same sheet) | **failed** |
| 2 | sheet A home ground on the same page at least 90 (55%) | 98 (chat1 86) | held |
| 3 | sheet A other seven at least 205 of 420 (70%) | 276 (chat1 249) | held |
| 4 | sheet B: at least the control, off-the-page admissions at most 10% (60%) | 38 against 27; 17 of 120 (14.2%) | **failed** |
| 5 | held K1: word whole at least 60%, not understood at least 90% (50%) | 61.3 / 48.8% whole; 98.0 / 97.8% | **failed** (seed 2) |
| 6 | FEEL held words and frames: in-world naming it at least 80%; unknown words still admitted at least 85% (65%) | held words 0 / 8.5%; unknown in the same frames 96.7 / 97.1% | **failed** (first half) |
| 7 | K3 held at least 85%; statements about another person or with "not" admitted at most 5% (60%) | 89.2 / 92.5%; 0 of 150 and near K3 0 of 369 | held (uninformative: chat1 also 0) |
| 8 | K5 held at least 85% on both seeds (55%) | 68.5 / 85.2% | **failed** |
| 9 | false fallback on held-back scene lines at most 0.1% (80%) | 0 / 2 of 3,996 | held |
| 10 | quality sheet at least 50 clean each (50%); still short of the bar (90%) | 46 and 48; short | **failed** / held |
| 11 | *(the agent's)* trained FEEL words in held frames in-world at least 80% (70%); held spelt FEEL words in-world at most 30% (75%) | 98.5 / 97.0%; 0 / 8.5% | held / held |
| 12 | *(the agent's)* at least half the remaining off-page admissions on spelt lines (55%) | 24 of 30 | held |
| 13 | *(the agent's)* a lower-case first word draws fewer admissions (60%) | 6 against 6, 7 lines | **failed** |

**The call: Not fixed** -- row 1 failed (30, not at most 25), so neither "Fixed" (1, 2 and 3) nor "Partly" (1 and 3) is reached, though 2 and 3 held.

**Causes for the failed rows.** Row 1: 24 of the 30 are on lines with a word he spells -- K1's lesson is still "a spelt word means admit", and the in-world twin of a spelt word in a K1 frame is only the 30 FEEL words; the 6 on lines in his words are fragment or K4 reasons on short lines ("my bike has a flat tire"). Row 4: the same spelt-word route on sheet B ("muddy", "barked", "wifi", "fault", "upset" garbled). Row 5: seed 2 copies a real word whole on 34% -- a real K1 word is several letter chunks, and nothing in the deck shows a spelt word copied inside an in-world reply except the deck's invented things. Row 6: a held FEEL word never occurs in train.txt so it stays spelt (the pre-registration named this), and to him it is a K1 word -- the first half was not a fair test of FEEL. Row 8: seed 1337 answers polite requests as errands, the deck's "Could you ... please?" lines owning "could you". Row 10: the K1 copy garble and the cross-kind reasons, as above. Row 13: there are only seven such lines and the capital is not what moves him.

## What it says

Narrowing K3 to true fragments did what it was for: "My brother broke my phone." is no longer "I am missing your brother.", other_people doubled on sheet A (8 -> 16), and his off-the-page admissions on home ground halved. Making everyday feeling words known words worked completely on the words trained -- in any frame, 97-98% in-world and naming the word, against 5-8% for chat1 -- and did not teach him to answer an unknown word in the same frame (96.7-97.1% still admitted), so the frame is not the cue; the word is. What is left of the over-admission is almost all one thing: **a spelt word in a stranger's line reads as "admit"**, because every spelt word he was taught to answer in-world is an invented thing, and the real words a stranger types that he spells ("scared", "stressed", "muddy", "barked") are exactly K1's real words in kind. The not-and-but lines stay wrong on all six runs on both sheets: the deck holds 814 lines with "not" in 43,315, and this arm added none.

## What it does not settle

The fixes were designed from sheet A's misses; sheet B (12 lines a situation) moved half as much and is the cleaner read. One reader; chat1 was relabelled on this sheet 86 where finding 372 read it 77 -- the comparison is within the sheet, the drift is the size of a seed. The held-FEEL column cannot speak for FEEL, since a held word is spelt. Whether a deck with real spelt words answered in-world (the twin K1 lacks) closes the remaining route is open.

## Reproduce

```
WF_UNKNOWN=2 python scripts/wordfirst_unknown.py check
WF_JOINTS=few WF_GENERAL=2 WF_DETAIL=2 WF_CASUAL=1 WF_CHAT=2 WF_UNKNOWN=2 python scripts/gen_wordfirst.py build --invented 2000 --invented-fresh 100 --deck-fresh 25 --invented-block-openings --invented-avoid data/wordfirst/inv677/invented.json,data/wordfirst/inv677_s5/invented.json --provenance --out data/wordfirst/chat2_p25
WF_CASUAL=1 WF_CHAT=2 WF_UNKNOWN=2 python scripts/gen_wordfirst.py vocab-extend --tok wordfirst_chat2 --base wordfirst_chat1 --out data/wordfirst/chat2_p25
python scripts/prepare_mix.py --mix configs/mix_wordfirst_chat2p25.py --tokenizer wordfirst_chat2
python scripts/gpu.py run --name chat2p25 python -m corn.train --config configs/nano1m_wordfirst_chat2p25_8x128.py   # and _seed2
python scripts/probe_wordfirst_situations.py decode --runs <chat2 runs>; sheet --runs <chat1 runs>,<chat2 runs> --name chat2; tally / grid --name chat2
python scripts/probe_wordfirst_situations.py decode --set b --runs <control, chat1, chat2 runs>; sheet --set b ... --name chat2
WF_CHAT=2 WF_UNKNOWN=2 python scripts/probe_wordfirst_chat.py --arm chat2 decode; auto; handcheck; sheet; tally
```

**Cost:** 2026-12-08, 14:09 to 15:05 by the machine's clock (~56 min against the brief's ~90 min): pools, wiring and guards with three quick-sheet rounds (310 composed exchanges read) ~13 min; the build 11 min 17 s on the CPU, its checks and the tokenizer ~6 min; both runs 255 s of card through the lock (136 s and 119 s with compile); sheets A and B decoded on the CPU (~4 min); the counted-column decode, four runs (~10 min, beside the labelling); a blind label of 1,408 sheet A replies, 360 sheet B replies and 150 quality replies; the writing.
