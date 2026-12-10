# Tokens become the book's word stream in a minute, identical

**Full result:** A pass that never makes a Python word -- tokens expanded to bytes from one flat table on the card, lower-cased by arithmetic, cut into letter runs by the regular expression's own apostrophe rule, each word named by a 64-bit sum of its bytes and that number looked up -- turns all 4,975,011,715 tokens of `mix_v4_5b` into the book's id stream on disk in 60.8 s, 82M tokens a second, where finding 251's two Python passes took 495 s on 16 processes: row S holds. The stream is **identical** to the cached one, 0 of 2,812,008,659 words differing place by place and 0 of 20,168 kept words with another count (row F holds; "close" was predicted), and all sixteen sampled spans match the Python pass word for word (row X). From the token file alone, with no vocabulary given, the same code finds the 20,000 commonest words, their exact counts, the word total (2,812,008,659) and the distinct-word total (2,225,397), and writes the stream, in 73.9 s end to end -- the same words in the same order, 0 counts differing, the same stream: row V holds. With finding 252's 25-second build, the token file becomes the counted net in about 100 seconds.

**Cost:** 21:46-21:55 on 2026-11-19, pre-registered at a4a51de before a token was decoded. Card under the lock: 17.5 s (sixteen spans, 13.3 s of it the Python side), 102.4 s (the full pass 60.8 s, then 37 s comparing two 5.6 GB files), 43.8 s (V's first launch, stopped by its own assert), 92.5 s (V: 73.9 s, then the compare). ETA said about a minute of card a pass and 40 minutes with the writing; it took 61 and 74 s, and 9 min.

**The question** (owner, 2026-11-19: "Why does it take 10 minutes? Seems
like it should and could be faster with optimizations", then, to writing
the fast token-to-word pass, "Yes, write it"). Finding 252's net builds in
25 seconds from a word stream that itself took 8.3 minutes to make, because
`scripts/probe_book_text.py` creates three billion Python strings a pass
and makes two passes. The pre-registration is
`scripts/probe_book_stream_fast.py`'s docstring.

## The pass

    bytes     every token's bytes, gathered from one flat table
    letters   capitals lower-cased by adding 32; a letter is a byte a to z
    words     a run of letters, joined to the next when exactly one
              apostrophe stands between -- straight, or the three-byte curly
              one -- and only the first join of a chain, as the expression
              does reading left to right
    name      the word's bytes times powers of an odd number, summed in 64
              bits: one number a word, no string
    id        that number found in the sorted numbers of the kept words

A run may not cross a 4M-token span, because the Python pass decoded span
by span. One case beyond ASCII is handled, the dotted capital I. Two were
named as unhandled before the run -- the Kelvin sign and invalid bytes --
and neither occurs in this file in a way that changes a word.

## The rows

    X   16 of 16 spans identical to the Python pass (64M tokens)
    F   the whole file: 0 of 2,812,008,659 words differ; 0 of 20,168 counts differ
    S   60.8 s, tokens on disk to ids on disk (Python: 244 s + 247 s)
    V   73.9 s from the token file alone: sample 2.3, full pass 47.2,
        ranking, renumbering and writing 24.3 -- vocabulary, counts, totals
        and stream all equal finding 251's

**V needs one full pass, not two**, because the final ids are not known
until every word is counted: a 4% sample names 60,041 candidate words and
gives them provisional ids, the full pass writes those and counts every
distinct word exactly by its number, and the 20,000 commonest by the exact
counts are renumbered at the end. An assert fails the run if any of the
20,000 was missing from the candidates.

**That assert fired on the first launch.** The sample was every 25th piece
of 16M tokens, and three of the 20,000 commonest words were in none of
them: the file is laid down source by source (finding 252), so a word
common in one small slice sat wholly between two sampled pieces. The sample
is now a 40,000-token chunk every million tokens -- the same 4% in 4,976
places, finer than the smallest slice (2.5M tokens) -- and the assert, the
row and its line are unchanged. This is the third time today the order of
this file has mattered; an even sample of it has to be even at the scale of
its smallest source.

## What it licenses

* **The whole chain is now about 100 seconds.** Token file to vocabulary
  and stream, 74 s; stream to counted net, 25 s (finding 252). The 8.3
  minutes are gone, and a book of another corpus is a two-minute job.
* **The exactness is the result worth more than the speed.** A 64-bit
  number stands in for every word across 2.8 billion of them with no two of
  the 2,225,397 distinct words confused in any count that was checked, so
  anything else built on word numbers -- counting, a neighbour-keyed page,
  the runs of finding 252 over every word and not only the kept 20,168 --
  can skip strings too.
* **The slow third is not the card.** Of V's 74 s, 24 are ranking in Python,
  renumbering and writing 5.6 GB; the pass itself is 47.

**What it does not settle.** Text with the two unhandled cases in it.
Whether the 24-second finish is worth cutting. Other tokenizers: the byte
table is `bpe8k`'s. The instrument is this file's own comparison against
finding 251's cached stream and vocabulary, which is as strong a check as
the data allows but unguarded (rule 28). Summary:
`evals/results/book_stream_fast__mix_v4_5b.json`.
