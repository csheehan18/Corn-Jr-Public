# Findings

**Every experiment this project ran, one file each, numbered in the order they
were made.** Each headline below is the result in plain words, at most twelve
of them. Open a finding and its first line under the headline, **Full
result**, is the precise version, numbers and all. The files are working
records, written in the project's own vocabulary; [GLOSSARY.md](../GLOSSARY.md)
defines every in-house word in one sentence. "He" is the model.

One file per finding, in the order they were made. The prose below is the
running summary that used to open the README — it is the same text, and it is
the fastest way to see what the whole sequence adds up to.

These findings lived in `README.md` until they were split out here. The
numbering did not change: where a config docstring or a note elsewhere says
"README's twelfth finding", it means finding 12 in the table below.

**The table is an index and nothing else, since 2026-09-08.** Its third column
had grown to 178 KB of summary — 81 entries longer than 400 characters, one
longer than 8,000 — so opening the index cost more than opening a finding, and
an index nobody scans is how two findings came to share the number 115 for
three days. Every one of those summaries is in
[SUMMARIES.md](SUMMARIES.md), verbatim and in order; what is left here is the
number, the finding's own title, and the link. Each row's title is parsed from
the finding's own first line, so the two cannot drift apart.

`scripts/check_findings.py` holds all of it: numbers unique, the index
complete and sorted, a summary for every finding, and every "finding *N*"
citation in the tree resolving to one that exists.

| # | Finding |
|---|---|
| 0 | [The small training pipeline runs end to end with no code changes](00-phase-0-pass-condition.md) |
| 1 | [Five times the parameters costs only a third of the decode speed](01-first-finding.md) |
| 2 | [Decode speed is launch overhead per layer; CUDA graphs remove most](02-the-extrapolation-measured.md) |
| 3 | [Training and validation loss never separate on one pass of data](03-what-a-clean-loss-curve-is-worth.md) |
| 4 | [A frozen evaluation set, and the three problems it caught](04-a-ruler-and-the-three-things-it-caught.md) |
| 5 | [The tool-call format must be in pretraining, and costs about 3%](05-the-format-has-to-be-in-pretraining-and-it-costs-about-3.md) |
| 6 | [Fine-tuning installs the tool format but not using the tool's answer](06-the-format-fine-tunes-in-fine-deferring-to-the-tool-does-not.md) |
| 7 | [Real web text improves prose but not using the tool's answer](07-real-language-moves-prose-and-does-not-move-deference.md) |
| 8 | [An 8k BPE tokenizer reads 3.8x more text per token](08-the-tokenizer-is-worth-3-8x-and-the-reason-to-fear-it-isnt-real.md) |
| 9 | [BPE's compression becomes a better model; a fifth comes from context](09-the-compression-converts-and-about-a-fifth-of-it-is-context.md) |
| 10 | [A generated tool dataset caps at 2.3 MB of distinct examples](10-the-tool-slice-and-what-a-generator-cannot-buy.md) |
| 11 | [A twenty-fifth of the planned tool data buys most of the behaviour](11-a-25th-of-the-declared-share-buys-most-of-the-behaviour.md) |
| 12 | [Copying fails to generalise because the training facts were memorisable](12-the-copy-discipline-does-not-generalise-and-the-corpus-is-why.md) |
| 13 | [Inventing the fact database makes him copy tool answers perfectly](13-invent-the-world-and-the-copy-discipline-generalises.md) |
| 14 | [The JSON data taught the format but not copying field names](14-the-same-bug-a-third-time-and-the-rule-it-settles-into.md) |
| 15 | [The two measured data shares were 4 to 25 times too large](15-both-shares-were-four-to-twenty-five-times-too-big.md) |
| 16 | [A new output-variety metric, and a data change that didn't move it](16-the-ruler-for-output-variety.md) |
| 17 | [One test moved 18 items on the random seed alone](17-the-row-that-never-moved-moves-eighteen-items-on-the-seed-alone.md) |
| 18 | [That 18-item swing was one fact; the test held only six answers](18-a-hundred-and-twenty-items-six-answers.md) |
| 19 | [The noise floor across four seeds, and which past readings it erases](19-the-noise-floor-measured-and-what-it-costs-the-back-catalogue.md) |
| 20 | [No data share moves copying above noise](20-copy-discipline-is-not-a-lever-any-share-moves.md) |
| 21 | [Copying is a step: it appears once any tool data exists](21-copy-discipline-is-a-step-and-the-step-is-the-slice-existing.md) |
| 22 | [Every conversation dataset fails a vocabulary test built from web text](22-everything-that-sounds-right-fails-the-ruler.md) |
| 23 | [The vocabulary test really measures how much web text is mixed in](23-the-bar-measures-how-much-web-is-in-the-corpus.md) |
| 24 | [The rejected dialogue data costs prose quality and nothing else](24-the-slice-the-bar-rejected-costs-prose-and-nothing-else.md) |
| 25 | [Dialogue data buys conversational vocabulary, not conversational style](25-the-slice-buys-conversation-and-does-not-buy-register.md) |
| 26 | [He knows where a turn ends; the long replies were our fault](26-he-knows-exactly-where-a-turn-ends-and-the-35-was-ours.md) |
| 27 | [The first data mix with every share measured, not guessed](27-the-first-corpus-nobody-inherited.md) |
| 28 | [Tool routing was template matching; deferring to the tool was not](28-routing-was-template-matching-deference-was-not.md) |
| 29 | [More phrasing templates fix only the phrasings that were added](29-the-boundary-is-a-set-and-enlarging-it-mostly-enlarges-the-set.md) |
| 30 | [Noise levels belong to a training setup, not to a test](30-a-floor-is-a-property-of-the-arm-not-of-the-row.md) |
| 31 | [The gain has no sharp threshold, and the fix was already cheap](31-there-is-no-knee-and-the-intervention-was-already-cheap.md) |
| 32 | [A bigger phrasing test; its no-transfer reading was later withdrawn](32-the-bucket-works-at-n-398-and-the-transfer-is-still-zero.md) |
| 33 | [Copying depends on the tool output's shape and nothing else](33-the-copy-behaviour-is-keyed-to-the-payloads-shape-and-to-nothing-else.md) |
| 34 | [He picks tools he never saw in training, but can't say no](34-he-routes-to-tools-he-was-never-trained-on-and-cannot-decline.md) |
| 35 | [One percent of non-tool turns teaches him when not to call](35-the-corpus-never-showed-him-a-turn-that-does-not-call.md) |
| 36 | [Reply length inflates the measured style gain, but the gain survives](36-the-length-confound-is-real-and-small-and-turn-one-was-the-control.md) |
| 37 | [Training second-turn declines changed nothing and cost tool choice](37-the-turn-two-class-moved-turn-two-abstention-by-exactly-nothing-and-cost-the-tool-choice.md) |
| 38 | [A confidence margin spots wrong calls, except where it was needed](38-the-margin-is-diagnostic-everywhere-except-on-the-arm-the-gate-was-for.md) |
| 39 | [Restricting names to declared tools fixes routing, not refusal](39-narrowing-buys-the-routing-completely-and-buys-the-refusal-not-at-all.md) |
| 40 | [Moving the date header recovers about ninety items it was costing](40-decorrelating-the-day-header-recovers-ninety-of-the-hundred-and-twenty-six-it-was-costing.md) |
| 41 | [Too noisy to read; underneath, wrong contact names fell 19 to 2](41-the-row-cannot-read-it-and-the-substitution-fell-from-nineteen-to-two.md) |
| 42 | [He now declines 118 times, with routing untouched](42-he-declines-a-hundred-and-eighteen-times-and-the-routing-underneath-is-untouched.md) |
| 43 | [Two extra seeds already on disk retire three earlier readings](43-the-two-extra-seeds-were-already-on-disk-and-the-floor-they-measure-retires-three-readings.md) |
| 44 | [The last unmeasured data share costs nothing; web gains are linear](44-the-last-unpriced-share-costs-nothing-and-the-web-response-is-linear.md) |
| 45 | [The first full data mix keeps every separately measured effect](45-the-phase-one-corpus-assembles-and-every-separately-measured-effect-survives-it.md) |
| 46 | [A dataset was missing a class; one test passed by reciting](46-a-slice-on-disk-was-four-per-cent-short-of-its-generator-and-a-hard-zero-turns-out-to-be-recitation.md) |
| 47 | [The leading learning rate finished last; 3e-4 stays](47-the-rate-that-leads-for-sixty-per-cent-of-the-probe-finishes-last-and-the-decision-rule-had-an-unmeasurable-term.md) |
| 48 | [Four bugs let decoding escape the call grammar mid-call](48-four-ways-the-constraint-could-not-finish-a-call-and-the-mask-that-costs-most-when-it-forbids-least.md) |
| 49 | [Second-turn data teaches him to talk, at a cost to deferring](49-the-second-turn-learns-to-talk-and-pays-for-it-in-deference.md) |
| 50 | [Invented facts make him copy; a real name brings memory back](50-the-index-was-invented-and-the-world-is-not-so-a-real-name-reopens-the-weights.md) |
| 51 | [At 260M the date header helps where at 30M it hurt](51-the-header-that-cost-ninety-nine-items-now-buys-seventeen-and-the-scorecard-and-the-runtime-disagree.md) |
| 52 | [Of 25 search phrasings taught, he kept about four](52-the-corpus-taught-twenty-five-phrasings-and-four-of-them-carry-the-tool.md) |
| 53 | [Two of my checks were scoring the harness, not the model](53-the-envelope-decides-the-output-too-and-two-of-my-checks-were-reading-the-harness-as-the-model.md) |
| 54 | [Batch decoding 32 to 128 windows: both predictions about why were wrong](54-thirty-two-windows-to-a-hundred-and-twenty-eight-and-both-predictions-about-why-were-wrong.md) |
| 55 | [Four hundred passages show he writes his own answer instead of copying](55-six-subjects-said-he-recites-and-four-hundred-say-he-composes-so-the-slice-was-aimed-at-the-wrong-behaviour.md) |
| 56 | [The official split overlaps documents: 14% of the eval leaked into training](56-the-official-split-guarantees-questions-not-documents-and-fourteen-per-cent-of-the-eval-was-in-the-slice.md) |
| 57 | [Extraction training works, mostly by declining answerable questions](57-the-slice-separates-on-all-three-rows-and-he-bought-it-by-declining-three-fifths-of-the-answerable-half.md) |
| 58 | [Tripling a fact type in training left his declines unchanged](58-the-corpus-was-not-the-prior-and-tripling-the-type-share-moved-it-by-nothing.md) |
| 59 | [No declines hide in unscored wording; the rest looks like salience](59-nothing-abstains-in-words-the-row-cannot-read-and-what-is-left-looks-like-saliency.md) |
| 60 | [Fine-tuning costs nothing but delivers three fifths of pretraining's gain](60-the-fine-tune-spends-nothing-and-delivers-three-fifths-so-the-mix-wins-on-efficiency-not-on-safety.md) |
| 61 | [The phrasing test itself has noise of sixty items](61-the-instrument-built-to-read-this-has-a-floor-of-sixty-and-four-seeds-made-every-floor-wider.md) |
| 62 | [The call grammar fixes 44% of bytes; the tokenizer blocks using it](62-the-grammar-knows-the-next-forty-four-per-cent-of-the-bytes-and-the-tokenizer-is-what-stops-it-saying-so.md) |
| 63 | [Fresh tool training, not new phrasings, fixed search routing](63-the-phrasings-were-never-the-problem-and-the-arm-without-them-fixed-all-twenty-five.md) |
| 64 | [Re-reading the prompt each round costs launches, not tokens: 0.22 ms](64-prefill-costs-launches-not-tokens-so-forty-two-per-cent-redundancy-was-worth-nought-point-two-milliseconds.md) |
| 65 | [Fine-tuning installs extraction at 260M from zero](65-extraction-installs-by-fine-tune-at-260m-and-the-sixth-findings-boundary-does-not-hold-here.md) |
| 66 | [The extractor takes the first value of the right type](66-the-extractor-takes-the-first-value-of-the-right-type-and-flipping-the-clause-flips-which-question-it-answers.md) |
| 67 | [The best tool-router never declines; the best decliner never serves](67-the-checkpoint-that-routes-best-never-declines-and-the-one-that-declines-best-never-serves.md) |
| 68 | [At 260M the seed barely moves scores, measured for the first time](68-the-seed-moves-nothing-on-the-frozen-rows-and-that-is-the-error-bar-every-260m-finding-has-been-missing.md) |
| 69 | [The tools data, not extraction data, displaced his declining](69-the-tools-corpus-displaced-decline-not-the-extraction-slice-and-the-see-saw-wobbles-by-fifty-five-turns-on-the-seed.md) |
| 70 | [The first-value rule holds on a new fixed test set](70-the-paired-property-row-exists-and-the-first-taker-rule-survives-being-put-on-a-frozen-file.md) |
| 71 | [Giving memory-lookup calls real results turns silence into recitation](71-finishing-the-chain-converts-silence-into-recitation-and-the-hard-zero-that-held-at-every-size-goes-to-twenty-six-of-twenty-six.md) |
| 72 | [Search returned 'capital punishment' for 'capital of Mongolia'; fixed](72-capital-of-mongolia-means-capital-punishment-until-the-sort-stops-helping-and-a-surname-counts-toward-its-whole-name.md) |
| 73 | [Training both answers on one phrasing breaks the serve/decline trade-off](73-the-see-saw-breaks-when-one-carrier-carries-both-answers-and-the-supply-lines-buy-the-serve-column-on-top.md) |
| 74 | [Second-turn behaviour installs; compound requests forget how to stop](74-the-second-turn-installs-on-both-vehicles-and-the-compound-one-buys-composition-by-forgetting-how-to-stop.md) |
| 75 | [Fine-tuning doesn't overwrite what pretraining installed](75-the-fine-tune-does-not-overwrite-what-the-mix-installed-and-the-re-ask-band-comes-back-whole.md) |
| 76 | [A single-request control removes the compound requests' copying cost](76-the-single-request-control-returns-the-copy-rows-on-both-vehicles-and-the-failure-species-is-the-controls-own.md) |
| 77 | [At 5B tokens, fresh text is no worse than re-reading text](77-the-fresh-strings-bet-holds-at-5b-and-the-one-row-down-fails-by-over-resolving-the-date.md) |
| 78 | [Forcing copied search queries breaks follow-ups; keyword shortcuts catch few chats](78-the-query-slot-buys-nothing-on-this-base-and-the-social-hatch-catches-five-in-thirty.md) |
| 79 | [A quarter of search results pass the relevance check on one letter](79-a-quarter-of-what-clears-the-coverage-bar-clears-it-on-a-first-letter-and-the-abstract-path-has-no-bar-at-all.md) |
| 80 | [Contradicting a trained behaviour needs that behaviour's data replayed](80-the-contradicted-class-needs-its-own-slice-back-and-five-arms-could-not-see-it.md) |
| 81 | [The answer score measures willingness to answer, not confidence](81-the-isolated-score-is-a-willingness-meter-and-every-read-time-route-to-the-span-is-now-closed.md) |
| 82 | [Scored fairly, the boundary model trails plain generation](82-the-repair-headroom-was-containment-and-the-only-rule-that-survives-its-control-buys-the-determiner.md) |
| 83 | [The boundary model finds answers but can't prefer them to silence](83-the-boundary-head-locates-the-span-and-cannot-prefer-it-to-the-null.md) |
| 84 | [A fallback rule buys 35 answers, but refusals still dominate](84-the-fallback-reduce-buys-thirty-five-right-answers-at-the-same-conditional-accuracy-and-the-refusal-still-owns-half-of-what-is-left.md) |
| 85 | [The checker needs cross-fitted labels; fallback rules are exhausted](85-the-verifier-label-has-to-be-cross-fitted-and-the-extent-rule-buys-eight-for-nothing.md) |
| 86 | [A checker that reads the candidate answer works; re-ranking does not](86-the-verifier-that-reads-the-span-it-verifies-clears-the-verifier-bar-and-the-re-ranker-cannot-choose-better-than-the-span-head.md) |
| 87 | [The passage reader ships: 389 of 721 right, up 107](87-the-reader-head-ships-and-the-runtime-reads-what-the-replay-said-it-would-to-the-passage.md) |
| 88 | [Social replies install by fine-tune; the fix moves failures elsewhere](88-the-social-class-installs-on-top-of-ft4g-the-family-repair-moves-the-failure-rather-than-removing-it-and-the-vague-tail-closes-by-a-line.md) |
| 89 | [Wrong rival answers are mostly about position on the shipped checker](89-the-rival-is-positional-on-the-shipped-verifier-and-the-plans-premise-holds-only-on-the-head-it-was-written-from.md) |
| 90 | [A nearby-words rule can't tell a rival answer from the right one](90-the-locality-rule-fires-on-correct-extractions-at-the-rate-it-fires-on-rivals-so-the-sixty-sixth-findings-runtime-repair-is-closed.md) |
| 91 | [The hard questions are those with nothing nameable in them](91-the-questions-he-fails-are-the-ones-with-nothing-nameable-in-them-and-constraint-carrying-questions-are-the-easy-half.md) |
| 92 | [Reading the whole passage tells the checker nothing new](92-the-passage-tells-the-verifier-nothing-the-window-has-not-already-said-and-the-arms-that-assume-otherwise-flip-sign-between-seeds.md) |
| 93 | [A perfect sentence finder would be worth only 15-38 passages](93-two-thirds-of-what-a-locator-could-reach-is-already-in-the-right-sentence-and-perfect-selection-from-the-heads-own-ten-caps-at-fifty-eight-per-cent.md) |
| 94 | [A 16-word hand-written lexicon matches the trained checker where it applies](94-a-sixteen-entry-hand-written-anchor-lexicon-ranks-windows-level-with-the-trained-verifier-where-it-speaks-and-misses-the-bar-because-it-is-silent-on-four-fifths.md) |
| 95 | [The right answer is among the top ten on 90% of misses](95-the-gold-is-among-the-heads-own-ten-on-nine-tenths-of-the-residue-so-the-fifty-eight-per-cent-ceiling-was-an-artefact-of-conditioning-on-admission.md) |
| 96 | [Given only the right window, the reader reaches 93%](96-admitting-only-the-golds-own-window-reads-ninety-three-per-cent-so-the-eighty-three-was-an-oracle-that-left-every-rival-in-the-vote.md) |
| 97 | [Fallback answer rules still don't help at the shipped setting](97-the-reduce-family-stays-closed-at-the-point-that-ships-and-the-hard-negatives-the-next-arm-wanted-are-already-more-than-half-its-training-nulls.md) |
| 98 | [A generated question frame invents relations more than a hand-written one](98-the-generated-frame-names-a-relation-the-question-never-carried-on-three-quarters-of-its-anchors-and-inverts-worse-than-the-hand-written-lexicon-so-the-frame-moved-the-confabulation-upstream.md) |
| 99 | [Ranking candidates together makes the checker worse on both seeds](99-the-listwise-verifier-fails-the-mechanism-bar-on-both-seeds-and-the-metric-it-was-selected-on-picks-the-wrong-arm-in-the-same-direction-twice.md) |
| 100 | [Two bidirectional layers over the reader add nothing](100-the-encoder-over-the-cached-states-gets-more-confident-and-no-more-right-so-the-pick-arm-fails-its-gate-below-the-head-it-was-meant-to-beat.md) |
| 101 | [Reading question fit improves refusals but not right answers](101-the-verifier-that-reads-the-windows-fit-to-the-question-buys-a-better-refusal-on-three-seeds-and-no-more-right-answers-so-the-arm-clears-both-floors-and-misses-the-bar.md) |
| 102 | [Twice the training epochs doesn't improve the answer finder](102-twelve-epochs-of-the-built-span-head-land-under-the-six-epoch-head-on-its-own-metric-so-the-budget-sentence-was-not-hiding-a-gain-and-the-epochs-lever-closes-at-the-gate.md) |
| 103 | [Averaging three seeds' readers barely helps](103-three-seed-heads-averaged-rank-the-gold-first-on-four-more-passages-while-any-one-of-them-being-right-would-be-sixty-one-more-so-the-pick-variance-is-real-and-averaging-cannot-harvest-it.md) |
| 104 | [Under the owner's rules, a fifth of 'wrong' answers are right](104-under-the-owners-rules-a-fifth-of-the-readers-wrong-answers-are-right-on-every-seed-so-the-lenient-column-reads-423-430-and-442-beside-the-strict-record.md) |
| 105 | [The answer-length rule is already at its best setting](105-the-extent-rule-is-at-its-optimum-and-neither-a-wider-tolerance-nor-a-wider-reach-buys-the-fuller-answer-the-owner-asked-for-while-dropping-the-article-costs-ten-right-answers-a-seed.md) |
| 106 | [Fifty thousand extra labelled windows don't help the reader](106-fifty-thousand-squad-windows-lift-the-span-head-on-one-seed-and-sink-it-on-the-other-and-move-the-population-a-pick-by-two-and-minus-five-so-more-labelled-windows-are-not-the-lever-either.md) |
| 107 | [Later layers know slightly more; the shipped checker already has it](107-the-say-marker-knows-more-about-the-pick-at-layer-eighteen-than-at-twelve-and-the-shipped-verifier-already-knows-all-of-it-so-a1-closes-at-its-cheap-read.md) |
| 108 | [The reader is sensitive to prompt wording, but no wording does better](108-the-states-are-not-prompt-invariant-yet-no-other-prompt-form-lands-the-gold-on-fifteen-per-cent-of-the-misses-so-a2-closes-on-its-go-bar.md) |
| 109 | [Other layer choices don't beat the shipped one](109-five-layer-bands-on-the-same-ten-thousand-windows-rank-the-shipped-band-at-the-top-within-a-point-so-the-picks-missing-signal-is-not-in-another-three-layers-of-the-stack.md) |
| 110 | [Of four cheap rescoring ideas, only one vote per mention helps](110-the-four-free-replays-the-audit-ranked-first-agreement-and-willingness-add-nothing-at-the-floor-per-bucket-thresholds-fit-the-folds-and-one-vote-per-occurrence-is-the-only-one-positive-twice.md) |
| 111 | [Overlapping windows add nothing; answers near a cut edge are missed](111-the-second-view-of-an-occurrence-is-right-on-a-quarter-of-the-misses-and-averaging-them-loses-ten-a-seed-while-a-gold-near-a-cut-edge-is-picked-ten-points-less-often.md) |
| 112 | [Training on whole passages lifts extraction from 54% to 71%](112-the-trunk-fine-tuned-on-whole-passages-reads-five-hundred-and-thirteen-and-five-hundred-and-ten-on-two-seeds-and-the-bidirectional-flip-without-adaptation-reads-under-the-frozen-reader.md) |
| 113 | [A checker on the whole-passage reader doesn't beat its own confidence](113-the-pair-rows-verifier-on-the-whole-passage-adapter-is-the-margins-own-curve-on-the-answerable-half-and-forty-silences-worse-on-the-other-so-it-closes-at-its-willingness-control.md) |
| 114 | [Tuning answer length on the new reader changes nothing](114-the-extent-rules-reach-and-tolerance-on-the-whole-passage-adapter-move-right-by-one-to-four-passages-inside-noise-on-both-seeds-so-clipped-is-not-bought-back-by-the-grid.md) |
| 115 | [A copy-check bug refused answers like 'best-of-seven'](115-the-grounding-rule-strips-frame-words-out-of-the-middle-of-a-span-before-testing-contiguity-and-on-the-whole-passage-adapter-that-refuses-ten-and-seven-right-answers-a-seed.md) |
| 116 | [A fix to the copy check lifts the whole-passage reader to 523](116-the-grounding-rule-now-tests-the-span-as-said-and-the-two-frozen-checkpoints-re-score-byte-identically-on-every-pass-count-while-the-adapter-reads-523-and-517.md) |
| 117 | [The whole-passage reader ships: 526 of 721 at runtime](117-the-whole-passage-adapter-reader-ships-and-the-runtime-reads-526-of-721-at-half-the-latency-with-the-three-passages-over-the-replay-traced-to-the-harvests-bf16-trunk.md) |
| 118 | [The reader survives the base model being fine-tuned underneath it](118-the-shipped-adapter-survives-the-trunk-moving-under-it-reading-521-and-524-of-721-on-two-social-trunks-against-526-on-its-own.md) |
| 119 | [Fine-tuning from the shipped base: frozen scores hold, small social costs](119-arm-two-s-payload-from-the-ft4g-init-lands-inside-arm-two-s-band-on-every-social-row-with-every-frozen-row-unmoved-and-the-init-s-cost-is-two-novel-declines-and-seven-social-moves-after-a-tool-turn.md) |
| 120 | [Consolation replies barely move and cost tool routing](120-the-consolation-family-moves-one-to-six-and-pays-six-on-each-half-of-the-routing-pair-through-its-own-balancing-class-and-the-rater-confirms-the-lexicon.md) |
| 121 | [Cutting mood-prefixed search calls removes the whole cost](121-with-the-mood-prefixed-calls-cut-the-routing-pair-returns-to-arm-four-and-the-consolation-row-holds-so-the-class-was-the-whole-cost.md) |
| 122 | [The second social turn installs and lifts the first](122-the-second-social-turn-installs-and-lifts-the-first-declared-abstention-reads-111-of-112-nothing-reissues-and-the-one-cost-is-a-routed-say-that-speaks-a-life-on-questions-about-his.md) |
| 123 | [One unrelated exchange in history stops repeated calls](123-with-one-unrelated-exchange-in-front-of-the-bound-pair-nothing-reissues-at-depth-three-copied-from-reads-none-on-all-seventy-two-and-novel-decline-returns-to-thirty-two-of-thirty-two.md) |
| 124 | [Refitting the reader on the social model reads 517 at runtime](124-the-reader-is-re-fit-on-the-social8-trunk-and-reads-514-on-the-harvest-and-517-at-runtime-nine-under-the-ft4g-adapter-read-on-the-same-trunk-and-the-pair-ships.md) |
| 125 | [Two decisions: whole-passage reader by default, life questions declined](125-decisions-seven-and-eight-are-taken-the-whole-passage-reader-is-the-default-and-a-routed-question-about-his-life-is-answered-by-a-decline-that-says-he-is-a-model.md) |
| 126 | [A hand-driven session found a chat turn sent out as a search](126-a-hand-sitting-under-all-found-the-two-history-rows-that-read-zero-and-the-leak-that-sends-a-private-sentence-to-a-provider-and-three-runtime-fixes-move-no-row-of-the-release-triple.md) |
| 127 | [Two thirds of one dataset's tool calls were invalid JSON](127-a-spurious-memorisable-slot-was-the-copy-audit-going-blind-on-escaped-quotes-and-underneath-it-two-thirds-of-the-relpairs-calls-are-invalid-json.md) |
| 128 | [Questions about his life go to the web six times in ten](128-a-life-question-goes-to-the-web-six-times-in-ten-the-fold-and-the-reserve-move-no-copy-column-and-the-first-distractor-copy-is-seen-at-depth-three.md) |
| 129 | [He learns to label his own request; forcing labels doesn't change calls](129-the-parse-installs-and-half-of-it-is-label-content-and-none-of-it-reaches-the-calls-on-two-corpora-four-arms-and-two-hundred-and-forty-forced-tags.md) |
| 130 | [A label in the text is a hint, never the decision](130-the-tag-in-the-stream-is-read-as-a-prior-and-never-as-the-decision-zero-of-seven-hundred-and-twenty-forged-maps-at-two-layers-with-and-without-the-request-under-loss.md) |
| 131 | [Once the runtime enforces the label, a forged one is obeyed 36/36](131-the-tag-becomes-the-door-and-the-door-is-the-runtimes-the-role-grammar-alone-takes-the-tree-from-eighteen-to-forty-five-of-sixty-on-an-unmasked-checkpoint-and-the-mask-adds-nothing.md) |
| 132 | [Rotary position embeddings beat learned positions on most tests](132-rope-against-learned-positions-on-the-dummy-world-above-on-the-trained-parse-at-both-seeds-three-per-cent-better-on-the-language-rows-two-below-on-the-bound-tree-and-the-held-out-rows-zero-as-ever.md) |
| 133 | [On a synthetic world he generalises labels but not one level deeper](133-on-a-world-where-the-phrasing-is-useless-for-the-label-he-cuts-phrasings-he-never-saw-at-every-seed-repairs-a-wrong-label-after-it-fails-and-still-writes-nothing-one-level-deeper-than-he-was-shown.md) |
| 134 | [He learns to write a summary line of conversation state](134-he-learns-to-write-the-state-line-at-nano-a-merely-present-line-moves-the-repeat-only-on-the-cells-trained-on-it-and-the-first-scoring-read-zero-because-the-prompt-ended-on-a-space.md) |
| 135 | [More depth-3 training data doesn't teach depth 4](135-raising-the-depth-3-share-at-saturated-shape-coverage-deepens-the-depths-shown-and-leaves-the-unseen-depth-at-the-floor-exposure-is-not-the-lever.md) |
| 136 | [The depth-4 failure is a position never seen, not missing recursion](136-the-depth-4-zero-is-a-position-the-corpus-pinned-at-zero-he-predicts-the-fourth-level-and-will-not-open-the-span.md) |
| 137 | [The depth-3 failure doesn't track copy length](137-the-level-3-floor-is-flat-against-every-covariate-that-moves-the-trained-levels-copy-burden-is-not-what-pins-it.md) |
| 138 | [He knows where the next request part starts, 80 to 93 percent](138-the-level-1-cursor-is-in-the-weights-at-eight-in-ten-interior-boundaries-and-no-line-that-loses-it-passes.md) |
| 139 | [Aligning training blocks to transcript starts helps parsing, short of target](139-arm-a-at-one-seed-aligned-blocks-move-the-cursor-and-cut-invented-spans-by-a-fifth-and-put-the-copy-band-under-its-kill-line.md) |
| 140 | [Depth-4 failure is position alone; moved to line one it works](140-the-depth-4-zero-is-a-position-and-nothing-else-the-identical-cut-reads-seventy-one-to-eighty-nine-of-ninety-five-at-line-1.md) |
| 141 | [Written as one nested line, he builds a structure never trained](141-he-writes-a-nesting-the-corpus-never-contains-eighteen-times-across-two-seeds-and-nearly-six-times-more-often-when-called-for.md) |
| 142 | [Removing four-member groups from training broke nesting another way](142-arm-g-took-its-four-member-groups-out-of-the-pairs-and-he-stopped-reading-an-unmarked-pair-as-a-group-so-its-null-on-nested-four-is-confounded.md) |
| 143 | [Nesting at 20M breaks two different ways; too fragile to build on](143-arm-g2-held-every-pair-and-the-trained-nesting-fell-anyway-he-flattens-the-nested-pair-into-the-outer-group-so-nesting-at-nano-is-too-fragile-to-carry-the-ladder.md) |
| 144 | [Showing the request step by step fixes short chains, not long ones](144-arm-s-stepwise-views-land-in-the-null-band-at-both-seeds-they-train-the-short-chain-and-cure-the-social-misread-and-not-the-nested-open-which-they-teach-78-times.md) |
| 145 | [The depth limit is the linking word; re-showing uncovered text fixes it](145-the-depth-wall-under-the-windowed-runtime-is-the-carrier-word-and-re-presenting-the-uncovered-gap-takes-arm-s-to-095-and-089.md) |
| 146 | [A runtime gap-filling rule breaks nothing but fixes little on real requests](146-the-gap-rule-breaks-nothing-on-fresh-requests-and-fixes-almost-nothing-every-firing-on-a-right-parse-is-read-back-as-a-connective-and-natural-text-rarely-holds-the-flat-carrier.md) |
| 147 | [When the runtime holds the structure, invented words vanish; grouping stays his](147-the-bind-owns-form-and-the-copy-pointer-not-the-count-a-marked-chain-passes-the-depth-wall-and-he-skips-words-instead-of-inventing.md) |
| 148 | [Picking a template by letter never installed; one seed in three learned](148-the-letter-first-pick-never-installed-and-evidence-first-reads-the-wish-on-one-seed-of-three-so-rung-3-is-a-direction-not-the-kill.md) |
| 149 | [With checkable rules filtered, he picks the template matching the request](149-split-like-rung-3-he-picks-the-template-whose-soft-clause-answers-the-wish-and-follows-it-when-swapped-accept-or-none-never-installed.md) |
| 150 | [On real requests the runtime's machinery works but his own parse doesn't](150-on-real-carriers-the-door-works-and-his-cut-does-not-and-the-one-real-cost-is-a-chat-label-read-off-the-tools-header.md) |
| 151 | [Ignoring groups he closes too early lets the interpreter pass](151-the-windowed-interpreter-passes-g1-once-a-close-he-writes-early-in-a-cut-view-is-not-believed.md) |
| 152 | [What each layer of the tag language costs in tokens](152-what-each-layer-costs-the-render-pass-layers-add-a-fifth-of-a-turn-and-the-conversational-slice-has-no-turn-in-it.md) |
| 153 | [He writes a summary of the conversation state but doesn't use it](153-the-state-lines-second-seed-he-writes-it-again-and-the-repeat-does-not-fall-under-it-the-record-is-written-and-not-read.md) |
| 154 | [With no template he completes nothing; inside one, every task runs](154-g5-unseen-templates-run-where-he-cannot-compose-alone-and-his-judgment-rides-into-a-composition-unchanged-selection-is-chance.md) |
| 155 | [A new fine-tune recipe keeps follow-ups but 'what about X?' still fails](155-the-4j-recipe-at-its-second-seed-holds-the-chain-family-where-ft4-loses-it-at-both-and-the-held-out-carrier-stays-zero-at-both.md) |
| 156 | [He can't build a goal from two observations at one pass](156-g6-combine-does-not-install-at-one-pass-he-copies-a-clause-from-the-note-and-the-request-never-chooses-which.md) |
| 157 | [Writing his move first steers the reply and beats the old regex](157-a3-the-move-line-steers-the-reply-at-both-seeds-and-installs-on-trained-phrasings-split-by-the-thinnest-family-unseen-phrasings-default-to-one-value.md) |
| 158 | [Wordings seen over ten times get memorised; key phrases become lists](158-memorise-or-learn-is-readable-off-the-data-wordings-seen-more-than-ten-times-are-labelled-from-memory-and-a-settled-carrier-is-learned-as-a-list.md) |
| 159 | [More ways to phrase each move helps unseen phrasings modestly](159-a3b-lifts-unseen-phrasings-at-both-seeds-and-capping-repetition-buys-nothing-on-far-phrasings-finding-158s-lever-is-not-shown-at-nano.md) |
| 160 | [2048-token blocks cost 1.2x training time and fit in memory](160-the-blocks-costs-2048-trains-at-1-2x-fits-a-fine-tune-in-the-same-memory-decodes-free-on-a-short-turn-and-slow-deep-in-a-full-window.md) |
| 161 | [His internal state knows more than he writes about move choice](161-inside-him-the-move-is-in-his-state-at-the-word-counters-level-in-every-arm-and-the-arms-differ-in-how-much-of-it-the-label-uses.md) |
| 162 | [Real dialogue openings replaced the hand-written ones rather than adding to them](162-the-real-arm-reads-unreadable-the-soda-deck-displaced-the-hand-written-consolation-carriers-and-the-state-on-far-phrasings-is-level.md) |
| 163 | [Capping real openings at half keeps both consolation styles; greetings drop](163-the-mix-arm-reads-real-only-by-its-table-it-holds-both-kinds-of-consolation-and-loses-greeting-with-the-evidence-level.md) |
| 164 | [Greeting accuracy swings eight items on identical data](164-the-mix-arms-second-draw-greeting-is-unreadable-and-both-kinds-of-consolation-hold-on-every-mix-checkpoint.md) |
| 165 | [The cap costs greetings in what he writes, not what he knows](165-the-cap-costs-greeting-in-what-he-writes-and-not-in-what-he-holds.md) |
| 166 | [Halving the tool data leaves tool use intact](166-the-tool-share-at-half-the-call-surface-holds-under-the-door-and-the-one-cost-is-the-refusal-relay-cutting-the-copied-query-short.md) |
| 167 | [He can't learn which limit a person will relax](167-g6-recover-does-not-install-at-one-pass-he-relaxes-by-a-fixed-ranking-of-the-fields-and-the-persons-words-never-reach-the-choice.md) |
| 168 | [Naming the flexible limit outright splits the seeds](168-recover-with-the-field-named-outright-seeds-split-both-learn-whether-the-person-bent-one-learns-which-limit-and-the-copy-kill-fires.md) |
| 169 | [Choosing a branch from a checked condition: seeds split](169-branch-installs-at-one-seed-of-two-every-trained-wording-at-2337-none-at-1337-no-new-wording-at-either-and-the-copy-kill-fires-at-both.md) |
| 170 | [The copy test's failure threshold was measuring seed noise](170-the-copy-bands-standing-kill-measured-seed-noise-seeds-of-one-arm-spread-up-to-54-items-and-the-band-was-3-to-4.md) |
| 171 | [At 50M, branch choice still splits across seeds](171-branch-at-50m-splits-again-the-other-way-two-runs-of-four-install-at-20m-and-50m-so-size-to-50m-does-not-steady-the-binding.md) |
| 172 | [The starting model, not the trace format, makes branching reliable](172-the-worker-frame-does-not-steady-branch-the-starting-model-does-e2-starts-install-11-of-12-across-four-forms-and-v-starts-4-of-12.md) |
| 173 | [Branch choice falls to chance when condition words flip the meaning](173-branch-with-flip-words-takes-away-the-table-and-nothing-forms-in-its-place-chance-on-its-own-training-traces-and-a-fixed-taste-in-place-phrases.md) |
| 174 | [A space after the bracket shifts his default to the first option](174-a-space-after-the-menu-bracket-moves-his-default-from-a-taste-in-phrases-to-the-first-option-and-the-binding-still-does-not-form.md) |
| 175 | [He names the chosen branch, but can't combine it with the result](175-his-binding-line-installs-he-reads-the-flip-words-beside-the-request-on-92-to-99-percent-and-the-pick-reads-the-line-but-crossing-it-with-the-result-does-not-form.md) |
| 176 | [Naming both branches fixes the pick but blurs 'not'](176-the-two-branch-binding-line-closes-the-pick-every-quad-right-on-a-right-line-and-a-forged-line-followed-576-of-576-and-the-gate-passes-on-all-three-the-line-is-the-wall-now.md) |
| 177 | [Leaving the second slot out of training doesn't restore 'not'](177-the-runtimes-else-slot-does-not-bring-the-negation-read-back-the-first-slot-stays-at-0-68-and-the-one-slot-lines-0-94-is-the-best-binding-on-record.md) |
| 178 | [Naming a second branch blinds him to 'not'](178-a-second-slot-in-the-binding-line-blinds-him-to-not-structural-at-both-seeds-from-the-slot-itself-with-or-without-the-pick-while-unless-survives.md) |
| 179 | [Fine-tuned, he reads every condition word like 'not' and 'unless'](179-by-fine-tune-the-one-slot-line-reads-every-flip-word-with-the-pick-out-of-his-loss-the-complement-never-forms-and-real-sentences-in-new-structures-fail.md) |
| 180 | [When the runtime orders the menu, 'the other one' is perfect](180-with-the-runtime-writing-the-menu-in-his-lines-order-branch-is-his-pick-and-both-halves-excel-the-other-one-864-of-864-and-own-quads-141-to-144-at-three-starts.md) |
| 181 | [Mixed sentence shapes: he reads each option's own condition, loses 'otherwise'](181-composed-clause-structures-do-not-install-by-fine-tune-he-reads-a-condition-clause-beside-each-continuation-and-loses-otherwise-and-the-eight-trained-structures.md) |
| 182 | [Copying the condition's clause first: new sentence shapes read, new words don't](182-with-the-condition-clause-cut-first-composed-structures-install-and-transfer-at-three-starts-and-what-fails-is-words-the-inventory-lacks-and-a-parenthetical-the-cut-rule-misreads.md) |
| 183 | [More words fixed most misses; an unseen 'unless' word still reads 'if'](183-widened-words-and-a-backward-cut-pass-three-of-five-gates-at-three-starts-and-an-unseen-unless-word-is-still-read-as-a-plain-if.md) |
| 184 | [Looping until it sounds right: he learns to always keep looking](184-loop-until-it-sounds-right-collapses-to-always-keep-looking-at-three-starts-because-the-soft-read-under-it-is-near-chance.md) |
| 185 | [Everyday web text taught him more word meanings at little cost](185-plain-fineweb-for-the-web-share-raises-the-understanding-ruler-wishes-0-40-against-0-28-to-0-32-fields-0-58-against-0-50-to-0-54-with-81-of-88-rows-in-band.md) |
| 186 | [He knows roughly what descriptions mean but ignores a described menu](186-a-described-field-menu-changes-nothing-at-20m-shuffled-or-not-while-descriptions-alone-pick-the-field-at-twice-chance.md) |
| 187 | [Trained on invented names, he learned to copy one, never which](187-the-described-menu-by-fine-tune-installs-the-format-and-not-the-choice-he-writes-a-menu-name-on-98-percent-and-the-right-one-at-chance-even-in-distribution.md) |
| 188 | [His surprise spots unusual words, not words he misunderstands](188-his-own-surprise-finds-the-unusual-word-in-a-request-auc-0-87-never-fires-on-plain-requests-fires-on-every-name-and-typo-and-says-nothing-about-whether-he-understands-it.md) |
| 189 | [Half textbook, half everyday web keeps the word gain at lower cost](189-half-edu-half-filtered-plain-web-keeps-the-wish-gain-at-both-seeds-at-under-half-the-cost-the-all-plain-filtered-cell-misses-and-the-filter-is-not-why.md) |
| 190 | [A third web source, DCLM, splits its seeds and adds nothing measurable](190-the-web-in-thirds-with-dclm-splits-its-seeds-wishes-0-39-and-0-33-against-the-blend-s-0-38-and-0-38-so-the-blend-stands-and-tool-rows-rise-at-both.md) |
| 191 | [Doubled wish test: the blend holds, DCLM's second seed falls back](191-the-wish-read-doubled-to-192-items-tightens-the-blend-to-0-37-and-0-38-and-shows-the-thirds-second-seed-at-the-edu-level-0-31-on-the-new-items-too.md) |
| 192 | [With DCLM mixed in, he leans harder on one stock answer](192-the-wish-misses-are-his-default-labels-and-with-dclm-in-the-web-he-leans-on-relaxing-hardest-so-the-thirds-low-seed-is-a-stock-answer-not-lost-knowledge.md) |
| 193 | [DCLM's stronger stock answer is not in its text](193-dclm-s-stronger-default-is-in-every-phrasing-and-not-in-its-text-relaxing-sits-in-the-answer-slot-less-often-in-dclm-than-in-plain-fineweb.md) |
| 194 | [Everyday web text leaves the soft read under loop near chance](194-on-the-everyday-web-arm-e2-s-starts-read-wishes-0-30-0-35-on-192-items-against-0-31-0-32-the-filter-read-forms-at-no-start-and-loop-still-writes-none-on-every-batch.md) |
| 195 | [Balanced keep-looking odds flip loop from never stopping to always stopping](195-balanced-so-keep-looking-is-half-of-every-batch-loop-flips-to-stopping-on-every-batch-at-three-starts-his-stop-lean-a-constant-that-reads-nothing.md) |
| 196 | [Loop fails because the small model lacks the knowledge, not the format](196-loop-s-soft-read-is-missing-from-him-in-plain-sentences-too-and-grows-with-size-20m-0-45-100m-0-55-260m-0-63-against-0-41-so-the-collapse-is-knowledge-not-format.md) |
| 197 | [A model a quarter as wide nearly matches the 20M's understanding](197-a-5m-on-the-20m-blends-own-text-reads-fields-0-56-0-53-and-wishes-0-35-0-32-against-the-20ms-0-55-0-54-and-0-37-0-38-with-its-language-loss-0-045-higher.md) |
| 198 | [Surprise-steered reading lowers rare-word surprise but not understanding at 5M](198-surprise-steered-reading-lowers-held-out-surprise-on-the-words-it-steered-1-75-and-0-98-nats-in-the-rarest-band-and-moves-no-understanding-read-at-5m.md) |
| 199 | [Steering mostly teaches how likely a word is, partly where it fits](199-steering-lowers-a-words-surprise-where-it-does-not-fit-too-wrong-sentence-share-0-58-and-0-71-so-most-of-the-gain-is-the-words-prior-and-some-is-fit.md) |
| 200 | [A model that cannot learn picks the same words the scheduler did](200-a-frozen-5m-steers-the-same-words-the-surprise-arm-did-overlap-ratio-0-90-cap-filled-so-the-learning-progress-signal-is-noise-at-5m.md) |
| 201 | [Words picked at random gain less than words the scheduler picked](201-random-word-steering-lowers-rare-word-surprise-less-than-surprise-steering-gap-7-81-and-7-92-against-7-65-and-7-80-and-its-steered-words-fall-0-70-and-0-13-against-1-75-and-0-98.md) |
| 202 | [A shape built for small models cost language and taught only spelling](202-the-wordloop-5m-costs-language-at-both-seeds-moves-no-reply-read-and-its-word-table-teaches-spelling-not-choice-rare-word-first-piece-unchanged-later-pieces-1-5-nats-lower.md) |
| 203 | [His surprise flags unfamiliar names, not questions he cannot answer](203-his-surprise-on-a-question-separates-unknowable-questions-that-name-something-auc-0-91-and-0-92-and-is-at-chance-on-those-about-the-senders-own-life-0-46-and-0-47.md) |
| 204 | [Running the same layers twice moves nothing measurable at 5M](204-running-the-plain-5m-s-six-blocks-twice-moves-no-coherence-read-within-margin-7-65-and-8-19-against-8-27-and-8-08-and-the-base-recognises-fitting-replies-it-does-not-generate.md) |
| 205 | [Choosing replies by what the message raises varies them, not their fit](205-choosing-a-replys-first-words-by-how-much-the-message-raises-them-varies-the-plain-5ms-replies-123-and-124-distinct-openings-against-86-and-82-and-leaves-their-fit-level-66-and-64-against-70-and-58.md) |
| 206 | [A matching lesson at a tenth of conversation reading did not take](206-a-matching-exercise-in-pretraining-at-a-tenth-of-the-conversational-reading-does-not-take-at-5m-same-dialogue-right-0-873-and-0-867-against-0-872-and-0-858-and-writing-is-level.md) |
| 207 | [The pairs he fails are mostly decidable: he loses the conversation's thread](207-a-person-decides-42-of-50-same-dialogue-quads-the-plain-5m-gets-wrong-and-38-of-them-correctly-so-the-matching-exercise-has-real-headroom-and-the-failures-are-conversation-order.md) |
| 208 | [The shipped model answers most one-off messages coherently](208-the-shipped-260m-answers-123-of-148-one-off-messages-coherently-against-the-5m-s-70-and-recognises-the-fitting-reply-in-99-of-swapped-pairs-the-gap-is-size-and-reading.md) |
| 209 | [The small model answers half of even its own style's openers](209-the-5m-finds-everyday-messages-far-more-surprising-than-its-own-conversational-openers-3-91-against-2-25-nats-a-token-and-answers-its-own-style-only-29-and-37-of-60.md) |
| 210 | [Real everyday dialogue fits the owner's messages best; Reddit worst](210-of-four-conversational-sources-empatheticdialogues-talks-most-like-the-owners-messages-bigram-perplexity-142-against-sodas-180-and-reddit-pecs-359-and-soda-is-the-most-formulaic.md) |
| 211 | [Real everyday dialogue moves him toward how the owner talks](211-a-sixth-of-the-conversation-moved-to-empatheticdialogues-makes-the-owners-messages-more-expected-4-88-and-4-96-against-5-22-and-5-10-and-leaves-replies-level.md) |
| 212 | [People asking an assistant fits the owner best; the answers do not](212-of-permissive-sources-openassistant-fits-the-owners-own-messages-best-bigram-426-against-sodas-938-but-its-answers-are-long-and-encyclopedic-and-taskmaster-is-the-most-formulaic.md) |
| 213 | [A small dose matching how the owner talks moves him furthest](213-a-small-dose-of-short-reply-openassistant-moves-the-5m-toward-the-owners-messages-as-far-as-empatheticdialogues-did-at-seven-times-the-dose-4-94-and-4-96-against-5-22-and-5-10.md) |
| 214 | [A reply judge beside the 5M moves his replies level](214-a-reply-judge-beside-the-5m-recognises-held-out-conversation-as-well-as-he-does-and-moves-his-replies-level-55-and-51-against-53-and-46-it-reads-the-everyday-messages-weakly.md) |
| 215 | [Looking a few words ahead with the judge lifts his replies](215-looking-five-words-ahead-with-the-reply-judge-lifts-the-5ms-fitting-replies-58-and-61-against-53-and-46-short-of-the-gate-at-seed-1.md) |
| 216 | [The look-ahead holds on new messages; finishing and penalties add nothing](216-on-a-fresh-practice-set-the-5m-look-ahead-replicates-39-and-39-against-31-and-33-finishing-the-branches-adds-nothing-and-a-bland-reply-penalty-trades-fit-for-variety.md) |
| 217 | [A judge built into the 5M learns, is ignored, and costs him](217-a-reply-judge-built-into-the-5m-learns-its-lesson-to-0-90-is-switched-off-by-the-model-and-costs-language-and-replies-21-and-6-against-31-and-33.md) |
| 218 | [The built-in judge's cost is not the word table](218-keeping-the-built-in-judge-s-lesson-out-of-the-word-table-changes-nothing-language-0-5150-against-0-5156-and-replies-20-against-21-the-cost-is-the-lesson-in-the-blocks.md) |
| 219 | [A 5M reading only conversation answers far more messages](219-a-5m-that-reads-only-conversation-answers-34-and-36-of-100-fresh-one-off-messages-against-26-and-20-and-41-and-41-with-the-look-ahead.md) |
| 220 | [Judging his own drafts does not help; plain beam search might](220-at-260m-plain-beam-search-over-the-opening-answers-205-of-248-against-greedy-194-and-judging-his-own-drafts-against-16-other-messages-adds-nothing-197.md) |
| 221 | [A book of tallies, no weights, beats the 20M on word meaning](221-a-book-of-tallied-lines-reads-the-understanding-ruler-above-the-20m-on-the-same-tokens-and-level-with-the-260m.md) |
| 222 | [Pressing harder where the book points taught the 20M nothing more](222-the-book-press-moves-neither-ruler-read-at-20m-the-same-presses-shuffled-read-as-well-and-both-cost-conversation-and-narrative-a-hundredth-of-a-nat.md) |
| 223 | [His word vectors hold less than his framed answers do](223-read-like-the-books-pages-the-20ms-word-vectors-answer-27-and-32-of-96-wishes-under-his-framed-35-and-37-so-the-knowledge-is-not-sitting-unread.md) |
| 224 | [One hard press makes the word likelier everywhere, and writes no line](224-one-hard-press-on-one-meeting-makes-the-word-likelier-everywhere-and-writes-no-line-two-nats-off-the-pressed-sentence-take-half-a-nat-off-any-other.md) |
| 225 | [Pressing the difference a neighbour makes writes some of the pair](225-held-in-the-pressed-sentence-with-the-neighbour-swapped-out-one-step-takes-the-word-0-4-nats-down-at-the-pairs-other-meeting-and-leaves-it-elsewhere.md) |
| 226 | [Kept presses last, but break the text and churn the words](226-kept-150-held-presses-last-and-write-a-tenth-to-a-fifth-of-a-nat-of-pair-while-the-held-out-text-loses-0-06-to-0-10-nats-a-token-and-the-words-churn.md) |
| 227 | [A short word vector holds field knowledge; frozen, he cannot read it](227-a-short-word-vector-holds-the-fields-and-not-the-wishes-and-the-frozen-20m-reads-neither-from-it-through-an-input-adapter-while-the-book-speaking-on-his-scores-lifts-both-a-little.md) |
| 228 | [The fields stall is not the word-pieces, and not hidden in him](228-the-20ms-stall-on-the-fields-is-not-his-word-pieces-and-not-knowledge-sitting-unread-and-a-count-over-his-own-pieces-reads-83-fields-and-91-when-it-looks-40-pieces-out.md) |
| 229 | [Asked from afar, a step writes a pair the next-piece question misses](229-asked-from-afar-one-step-writes-a-pair-that-shows-from-afar-and-not-at-the-next-piece-except-in-the-two-words-own-rows-and-free-commonness-writes-no-pair-at-any-distance.md) |
| 230 | [Kept far lines add up from afar, not for the next piece](230-a-hundred-far-steps-kept-in-the-word-table-last-and-add-up-read-from-afar-but-do-not-reach-the-next-piece-and-still-scramble-a-fifth-of-the-pairs-never-stepped.md) |
| 231 | [A far lesson in training takes, costs reading, and lifts nothing clearly](231-at-5m-a-far-lesson-from-the-first-step-takes-and-the-fields-read-80-and-83-inside-the-no-lesson-range-while-held-out-text-costs-0-16-nats-more-and-a-light-one-moves-nothing.md) |
| 232 | [He uses far words like the 260M; his gap is close in](232-the-20m-uses-a-word-9-to-16-words-back-0-85-and-0-88-as-well-as-the-260m-and-falls-shortest-2-to-4-words-back-0-51-to-0-70-so-distance-is-not-where-he-falls-short.md) |
| 233 | [A left-to-right count still beats him, so order is not it](233-a-count-of-only-the-meetings-with-the-description-word-first-reads-82-wishes-and-92-fields-inside-six-half-books-80-to-89-and-88-to-97-so-order-is-not-what-the-book-has-over-him.md) |
| 234 | [Given the count's word summaries, he leans on them and gains nothing](234-a-5m-trained-with-each-words-count-made-summary-as-an-input-reads-79-to-84-fields-beside-ordinary-65-to-84-and-shuffled-71-and-84-reads-text-no-better-and-loses-0-4-nats-with-them-off.md) |
| 235 | [A counted starting table helps early and is erased by the end](235-a-5m-whose-word-piece-table-starts-at-a-counted-table-reads-69-to-79-fields-and-55-to-68-wishes-and-its-trained-table-read-as-a-count-falls-from-82-fields-to-55-to-65.md) |
| 236 | [Eight times the nudges reads worse; the short test had misled](236-eight-times-the-updates-from-the-same-tokens-reads-held-out-text-0-19-nats-worse-at-5m-and-the-lift-falls-under-every-ordinary-run-though-a-fifth-of-a-run-had-read-0-15-better.md) |
| 237 | [Decay and end noise both cleared: the small-step run just learned less](237-with-the-weight-decay-cut-to-0-0188-the-small-step-5m-reads-3-224-beside-3-235-and-the-controls-3-041-its-weights-twice-ordinary-size-and-cooling-recovers-0-03-of-the-0-18.md) |
| 238 | [He writes worst exactly where he reads worst, message by message](238-the-260m-writes-badly-on-the-messages-he-reads-worst-auc-0-71-and-0-71-inside-category-message-length-explains-none-of-it-and-at-5m-the-link-is-near-chance-0-54.md) |
| 239 | [The count book judges replies a little, and picks no better](239-the-count-book-judges-his-replies-at-auc-0-65-and-its-pick-reads-206-of-248-against-the-plain-beams-205-paired-13-to-12-it-reads-topic-and-not-stance.md) |
| 240 | [Real exchanges around "never mind" taught the 5M nothing measurable](240-two-speaker-subtitle-exchanges-around-never-mind-maybe-hmm-at-half-a-percent-leave-the-5m-inside-its-band-on-seen-and-unseen-wordings-and-it-writes-no-fitting-reply.md) |
| 241 | [A rule for common answers fixes the stock answers, not the score](241-taking-a-common-answers-usual-pull-off-the-book-drops-sad-and-long-from-34-to-19-and-leaves-the-wishes-level-and-the-betting-book-swaps-them-for-romantic.md) |
| 242 | [Counting builds a net in a minute that trained ones still beat](242-a-net-counted-in-under-a-minute-reads-25-percent-next-word-against-the-trained-5ms-34-and-a-dozen-one-pass-additions-land-within-a-point.md) |
| 243 | [A trained layer on counted facts fixes pronouns, not depth](243-a-trained-chooser-on-the-frozen-counted-net-lifts-he-she-from-72-to-87-and-a-second-layer-stacked-on-it-costs-nothing-and-buys-nothing-over-the-extra-steps.md) |
| 244 | [A wider window helps recall only when training keeps whole conversations](244-the-block-pilot-a-2048-window-recalls-a-note-20-turns-back-only-when-training-windows-start-at-the-conversation-and-follow-ups-fail-on-the-label-not-the-reach.md) |
| 245 | [Fixing the follow-up label teaches the label, not the move](245-labelling-every-c1-follow-up-follow-teaches-the-label-on-two-seeds-but-a-held-out-what-about-x-still-does-not-compose-and-acknowledgements-catch-the-label.md) |
| 246 | [Pre-freeze data check: acks fixed, follow-ups unmoved, small talk worse](246-pre-freeze-bundle-acknowledgements-read-as-chat-on-both-seeds-wider-compose-wording-composes-nothing-and-small-talk-answers-fall-13-14-to-3-4.md) |
| 247 | [Hand-backs answered again; a chat turn between still blocks follow-ups](247-fixed-bundle-small-talk-answers-recover-to-12-16-of-48-hand-backs-answered-about-himself-but-follow-ups-past-a-chat-turn-still-compose-10-17.md) |
| 248 | [The last: line triples follow-ups, but he copies it unswapped](248-last-line-triples-follow-ups-to-52-and-32-of-252-short-of-56-he-copies-the-line-and-drops-the-new-entity-on-an-unseen-carrier.md) |
| 249 | [Fresh names lift follow-ups at one seed; the copy grabs "what"](249-fresh-c1-names-double-what-about-at-one-seed-and-lift-same-for-to-92-percent-at-both-the-runtime-copy-adds-23-40-points-but-copies-what-or-about-on-a-third.md) |
| 250 | [Choosing among places, the count book is no clear win; nothing stops](250-the-count-book-picks-117-of-232-places-level-by-its-rule-under-the-260m-and-no-reader-has-a-stop.md) |
| 251 | [Thirty-eight times the text leaves the count book's choosing flat](251-a-book-of-the-260ms-own-5b-tokens-picks-128-of-232-flat-by-its-rule-and-reads-the-wishes-44-of-96-while-the-cue-alone-reads-146.md) |
| 252 | [Five billion tokens count into a net in 25 seconds, gaining little](252-the-counted-net-builds-from-2-8-billion-words-in-25-seconds-and-reads-the-next-word-0-291-against-0-276-for-a-38th-of-the-text.md) |
| 253 | [Tokens become the book's word stream in a minute, identical](253-the-token-file-becomes-the-books-word-stream-on-the-card-in-61-seconds-identical-word-for-word-and-with-its-vocabulary-in-74.md) |
| 254 | [Voting rules and rare runs lift the counted net eleven points](254-how-the-counts-vote-copy-and-rare-runs-lift-the-counted-net-from-0-297-to-0-414-and-its-web-gain-carries-recall.md) |
| 255 | [Counting runs of word kinds lifts the counted net where runs fail](255-counting-runs-of-word-classes-lifts-the-counted-net-1-4-web-points-on-400m-words-and-4-0-on-1-2b-most-where-no-run-was-met.md) |
| 256 | [Three sizes of word kinds bring the counted net near the 260M](256-three-sizes-of-word-classes-lift-the-counted-net-to-0-482-and-0-421-on-fresh-text-against-the-260ms-0-521-and-0-373-its-web-lead-at-matched-runs.md) |
| 257 | [A small attention head adds nothing to the counted net on chat](257-a-small-attention-head-choosing-from-the-counted-nets-shortlist-reads-0-492-on-held-out-chat-the-net-alone-0-493-the-260m-0-644.md) |
| 258 | [Ten times the text lets a head lift the counted net](258-with-ten-times-the-chat-text-the-head-over-the-counted-nets-shortlist-reads-0-524-against-the-nets-0-493-and-the-head-alone-0-464.md) |
| 259 | [At thirty times the text the counted net still carries the head](259-at-thirty-times-the-chat-text-the-head-over-the-counted-nets-shortlist-reads-0-545-the-head-alone-0-482-the-net-0-493.md) |
| 260 | [A bigger head lifts the head alone, not the net and head](260-a-wider-or-deeper-head-does-not-lift-the-counted-net-and-head-on-chat-0-551-and-0-539-against-0-545-the-head-alone-gains-3-5.md) |
| 261 | [Telling the head how sure the net is changes nothing](261-telling-the-head-the-counted-nets-match-state-does-not-lift-it-0-546-against-0-545-the-nets-whole-lead-lives-where-a-run-of-four-was-met.md) |
| 262 | [Mixing the two heads lifts chat to 0.575](262-mixing-the-head-alone-with-the-head-over-the-counted-nets-shortlist-reads-0-575-on-held-out-chat-against-0-551-for-either-best.md) |
| 263 | [Held-out chat was training text; fresh chat reads the mix at 0.269](263-held-out-chat-sits-six-times-in-the-training-stream-on-250-fresh-exchanges-the-mix-reads-0-269-and-the-260m-0-360.md) |
| 264 | [Chat kept once and reply weighting leave fresh chat unchanged](264-heads-trained-on-chat-kept-once-and-weighted-to-replies-read-fresh-chat-as-before-0-249-against-0-253-the-mix-13-under-the-260m-on-replies.md) |
| 265 | [Book and head barely read the message; their training chat was recited](265-the-book-and-head-barely-read-the-message-0-31-against-the-260ms-0-92-and-the-heads-training-chat-sits-in-the-books-text-at-0-61.md) |
| 266 | [A message-aware head on 6M clean words matches like the book](266-a-message-aware-head-on-6m-words-of-chat-the-book-never-counted-matches-replies-at-0-252-every-head-on-that-little-text-sits-near-the-book.md) |
| 267 | [Given context, the word head matches like the 20M; book adds nothing](267-with-three-exchanges-before-it-the-head-alone-matches-replies-at-0-608-beside-the-20ms-0-612-and-the-book-adds-nothing-to-matching.md) |
| 268 | [Two fresh sets: word head ties the 20M; book costs matching](268-on-two-fresh-sets-and-six-lead-ins-the-word-head-ties-the-20m-and-the-book-added-to-it-buys-next-word-right-at-the-cost-of-matching-and-loss.md) |
| 269 | [Pretrained on 500M stream words, the head beats the 20M](269-the-head-alone-pretrained-on-500m-words-of-the-stream-beats-the-20m-by-10-4-pooled-and-closes-a-third-of-the-gap-to-the-260m.md) |
| 270 | [A learned book switch gains next words but raises log loss](270-a-learned-switch-adds-the-book-for-1-3-more-next-words-right-but-raises-log-loss-at-every-strength-on-fresh-chat.md) |
| 271 | [A counted trigger table lifts next words, not message reading](271-a-counted-message-to-reply-trigger-table-adds-0-8-next-words-right-to-the-book-but-matching-only-by-topic-under-a-plain-overlap-floor.md) |
| 272 | [Beyond copying, the message never moves the counted book's next word](272-beyond-copying-nine-counted-ways-to-read-the-message-never-move-the-books-next-word-on-fresh-chat-the-wider-list-and-the-copy-head-do.md) |
| 273 | [The 260M's edge over the book is reading the message](273-on-the-books-own-next-word-places-the-260m-leads-by-0-92-fair-and-6-4-top-1-and-with-the-wrong-message-falls-to-the-books-level.md) |
| 274 | [Turned down, the small wins let counted pages read the message](274-a-perfect-pointer-into-counted-conditional-pages-is-worth-half-the-260ms-message-gain-no-counted-chooser-finds-it-and-re-tuning-around-them-reads-6-257.md) |
| 275 | [Weighed together, words tell good news from bad; scenes never helped](275-weighed-together-by-iterative-scaling-a-messages-words-tell-good-news-from-bad-on-four-fresh-sets-67-of-80-against-adding-61-and-no-scene-structure-helped.md) |
| 276 | [Mined opener and question frames fit good news where counted chains failed](276-counted-chains-pick-which-stock-reply-and-break-when-they-build-one-mined-opener-and-question-units-chosen-apart-fit-good-news-12-of-20-where-chains-fit-4-to-7.md) |
| 277 | [Over 100 fixed pairs, question choice costs four times the misread side](277-on-100-fixed-news-pairs-judged-blind-and-kept-the-frame-writer-fits-75-and-46-with-the-true-side-66-and-37-with-the-readers-and-its-own-question-choice-costs-four-times-the-misreads.md) |
| 278 | [Shown negation turning news good, the counting network memorises the examples](278-a-counting-network-learns-no-negation-from-the-news-0-of-12-like-backprop-and-taught-40-sets-of-it-learns-the-taught-words-40-of-40-and-carries-to-no-new-word-0-of-12.md) |
| 279 | [On real words, learned word features carry no taught turn, backprop included](279-learned-cards-behind-a-wall-carry-no-taught-turn-on-real-words-counting-and-backprop-alike-every-line-fires-and-the-relation-becomes-a-second-mood-channel.md) |
| 280 | [Sharing credit makes counting match backprop; everyday words outvote the taught flip](280-counting-reads-news-as-well-as-backprop-once-each-word-shares-the-credit-and-a-taught-flip-forms-but-everyday-words-outvote-it-sealed-set-4-2-3-of-12.md) |
| 281 | [Pointing that multiplies lifts taught tests, but no selective negation forms](281-pointing-that-multiplies-reads-taught-test-sets-8-of-12-to-5-and-a-sealed-set-3-to-2-and-its-negation-stays-shut-for-every-word-with-or-without-the-news-idioms.md) |
| 282 | [Negation forms only when it is the only route; words limit reading](282-a-learned-negation-sign-forms-exact-and-selective-only-with-the-adder-closed-and-the-contrary-news-out-and-reads-no-better-because-sealed-words-carry-no-evidence.md) |
| 283 | [Varied teaching passes a sealed set by covering more turners](283-teaching-each-meaning-five-ways-passes-a-counted-sealed-set-7-of-12-against-5-by-teaching-three-more-turners-while-shared-turners-tie-and-one-in-neither-turns-nothing.md) |
| 284 | [Filtering cut chat pairs by word list changes nothing; most stay cut](284-dropping-the-chat-only-5ms-context-cut-pairs-by-word-list-reads-39-against-39-of-100-and-a-hand-read-finds-65-percent-of-what-it-kept-still-cut.md) |
| 285 | [A one-word hook rule does not catch the chat 5Ms' failures](285-a-one-word-hook-rule-on-the-chat-pairs-does-not-catch-the-5ms-failures-and-the-hand-read-drifts-are-mostly-not-in-the-data.md) |
| 286 | [A lookup of the training pairs predicts where the chat 5Ms fail](286-a-lookup-of-the-training-pairs-predicts-which-exam-messages-the-chat-5ms-fail-41-and-20-points-on-two-arms-strong-on-one-partial-on-the-other.md) |
| 287 | [All-new words around a made-up word do not teach it better](287-teaching-a-made-up-word-with-all-new-words-around-it-does-not-beat-repeated-contexts-and-only-the-260m-can-be-read.md) |
| 288 | [A 5M trained only on a 1,000-word world chats no better](288-a-5m-trained-only-on-a-thousand-word-world-writes-coherent-stories-and-chats-no-better-than-the-chat-only-5m.md) |
| 289 | [A 1M reads a new message's mood but never says new names](289-a-1m-on-a-synthetic-texting-world-answers-new-sentence-shapes-and-new-things-in-the-right-mood-and-never-says-a-new-name.md) |
| 290 | [A 1M copies names it has said, never names only read](290-a-1m-copies-any-name-it-has-said-however-rare-and-never-one-it-has-only-read.md) |
| 291 | [A 1M copies never-seen spelt names; each seed learns half](291-a-1m-copies-a-never-seen-spelt-name-and-each-seed-learns-only-half-of-the-copy.md) |
| 292 | [Three times the training gives one model the whole name copy](292-three-times-the-training-joins-the-two-halves-of-the-name-copy-at-both-seeds-200-of-200-new-names.md) |
| 293 | [The long 1Ms' single opener was greedy decoding, not lost variety](293-the-long-1ms-one-phrase-opener-was-greedy-decoding-sampled-at-0-7-they-vary-and-still-copy-every-name.md) |
| 294 | [Read on sense, the long 1Ms get every new name right](294-read-on-sense-the-long-1ms-make-sense-of-every-new-name-and-of-no-new-thing-they-name.md) |
| 295 | [A 1M asks how it went, but not about new kinds](295-a-1m-learns-to-ask-how-it-went-but-never-asks-about-a-kind-no-question-showed.md) |
| 296 | [A question that names nothing doesn't save unfamiliar kinds](296-a-fallback-question-chosen-before-the-word-slot-does-not-rescue-a-kind-he-cannot-name.md) |
| 297 | [A way out at the gap is taken where words are missing](297-a-way-out-placed-at-the-gap-is-taken-where-the-word-is-missing.md) |
| 298 | [Way outs at every noun mend reactions but blur asking](298-a-way-out-at-every-noun-mends-reactions-but-blurs-asking.md) |
| 299 | [Kind-neutral ways out lose the uncertainty signal at both seeds](299-kind-neutral-ways-out-lose-the-uncertainty-signal-at-both-seeds.md) |
| 300 | [Version 6's selective way out holds at four seeds; version 8's never](300-version-6-s-selective-way-out-holds-at-four-seeds-version-8-s-at-none.md) |
| 301 | [Reaction ways out keep the question's way out selective](301-reaction-ways-out-keep-the-question-s-way-out-selective.md) |
| 302 | [Dropping five question ways out leaves three seeds of four selective](302-dropping-five-question-ways-out-leaves-the-way-out-selective-at-three-seeds-of-four.md) |
| 303 | [Neither of version 8's last two ways out breaks the signal alone](303-neither-of-version-8-s-last-two-ways-out-breaks-the-signal-alone.md) |
| 304 | [Version 8's design weakens the way out; the corpus draw moves it](304-version-8-s-design-weakens-the-way-out-and-the-corpus-draw-moves-it.md) |
| 305 | [One trained sentence carried the way out into an unseen frame](305-one-trained-sentence-carried-the-way-out-into-an-unseen-frame.md) |
| 306 | [Putting back one sentence restores the way out in the unseen frame](306-putting-back-one-sentence-restores-the-way-out-in-the-unseen-frame.md) |
| 307 | [Sharing a use does not carry the way out to another opener](307-sharing-a-use-does-not-carry-the-way-out-to-another-opener.md) |
| 308 | [Greetings read the conversation, but distance became a shortcut](308-greetings-read-the-conversation-but-distance-became-a-shortcut.md) |
| 309 | [Matching the distance in both cases removes the shortcut](309-matching-the-distance-in-both-cases-removes-the-shortcut.md) |
| 310 | [A simpler, wider voice stays sensible and reads fresher](310-a-simpler-wider-voice-stays-sensible-and-reads-fresher.md) |
| 311 | [A wider reaction pool doubles freshness and stays sensible](311-a-wider-reaction-pool-doubles-freshness-and-stays-sensible.md) |
| 312 | [Thanks, goodbyes and offer answers install; a bare yes becomes an acceptance](312-thanks-goodbyes-and-answers-to-his-offers-install-and-a-bare-yes-becomes-an-acceptance.md) |
| 313 | [A yes or no reads his question, and world chats run clean](313-yes-and-no-after-his-questions-read-the-question-and-world-chats-run-clean.md) |
| 314 | [Small talk said alone installs, and real chats reach 80](314-small-talk-said-alone-installs-and-real-chats-reach-80.md) |
| 315 | [Questions about him install, but the name header breaks his copying](315-questions-about-him-install-but-the-name-header-breaks-his-copying.md) |
| 316 | [Saying an unseen name breaks copying; a header alone rarely does](316-saying-a-name-he-cannot-see-breaks-copying-a-header-alone-rarely-does.md) |
| 317 | [Keeping his name near its header does not fix copying](317-keeping-his-name-near-its-header-does-not-fix-copying.md) |
| 318 | [A budget grown with the world restores his name and his copying](318-a-budget-grown-with-the-world-gives-him-his-name-and-his-copying-back.md) |
| 319 | [Bait shows he copies the nearest name and answers the opener](319-bait-shows-he-copies-the-nearest-name-and-answers-the-opener.md) |
| 320 | [Names not his install, but each new template brings its own shortcut](320-names-that-are-not-his-install-but-each-new-template-brings-its-own-shortcut.md) |
| 321 | [One fixed name and a two-part rule close most shortcuts; one remains](321-a-fixed-name-and-one-two-part-rule-close-most-shortcuts-a-name-between-still-wins.md) |
| 322 | [He remembers past other names, binds no species; start windows change nothing](322-he-remembers-past-other-names-but-binds-no-species-and-start-windows-change-nothing-at-this-length.md) |
| 323 | [Practice binds species, a kept shape returns; one opener still decides](323-enough-practice-binds-the-species-and-a-kept-shape-comes-back-but-do-you-have-still-follows-the-opener.md) |
| 324 | [New sentences appear only at trained seams; 27 of 28 make sense](324-new-sentences-appear-only-after-a-trained-seam-and-27-of-28-make-sense.md) |
| 325 | [A seam-joined reason carries to held things (90%); memory items slip](325-a-reason-joined-at-a-seam-carries-to-held-things-90-percent-but-memory-items-slip.md) |
| 326 | [Held piece-pairs come out 6-11x rarer than trained ones; food is fixed](326-held-piece-pairs-come-out-6-to-11-times-rarer-than-trained-ones-and-food-is-fixed.md) |
| 327 | [A shared reaction skips its held kind, leaks into a held thing](327-a-shared-reaction-stays-out-of-its-held-kind-but-leaks-into-a-held-thing.md) |
| 328 | [Thousands of uses in another family do not open a held cell](328-thousands-of-uses-in-another-family-do-not-open-a-held-cell.md) |
| 329 | [Taught in two families, "not" turns new ones; one frame stays shut](329-taught-in-two-families-not-turns-new-families-frames-and-a-verb-but-i-am-not-sad-stays-shut.md) |
| 330 | [Words widened 2.5 times: copying holds, thin words fail, name memory slips](330-words-widened-2-5-times-copying-holds-thin-words-fail-name-memory-slips.md) |
| 331 | [Taught that order decides, he reads only the word beside "now"](331-taught-that-order-decides-he-reads-only-the-word-beside-now.md) |
| 332 | [He copies the word better as his held-out loss gets worse](332-he-copies-the-word-better-as-his-held-out-loss-gets-worse.md) |
| 333 | [Read blind, a hundred passes is enough and three hundred adds nothing](333-read-blind-a-hundred-passes-is-enough-and-three-hundred-adds-nothing.md) |
| 334 | [A model four times larger copies the user's thing no better](334-a-model-four-times-larger-copies-the-users-thing-no-better.md) |
| 335 | [Advice made for each thing does not make him copy the thing](335-advice-made-for-each-thing-does-not-make-him-copy-the-thing.md) |
| 336 | [A ring of uncounted things makes him swap more, not copy](336-a-ring-of-uncounted-things-makes-him-swap-more-not-copy.md) |
| 337 | [An added ring costs nothing, and a larger model memorises instead](337-an-added-ring-costs-nothing-and-a-larger-model-memorises-instead.md) |
| 338 | [A deck twice as wide lets the larger model pay](338-a-deck-twice-as-wide-lets-the-larger-model-pay.md) |
| 339 | [Two in three counted thing swaps were not swaps](339-two-in-three-counted-thing-swaps-were-not-swaps.md) |
| 340 | [Wider pools at the same words read the same](340-wider-pools-at-the-same-words-read-the-same.md) |
| 341 | [Taking the likeliest word fixes a fifth of his wrong replies](341-taking-the-likeliest-word-fixes-a-fifth-of-his-wrong-replies.md) |
| 342 | [The larger model carries three times the words at no cost](342-the-larger-model-carries-three-times-the-words-at-no-cost.md) |
| 343 | [His data recites a third; his own part is the opening line](343-his-data-recites-a-third-and-what-is-his-is-the-opening-line.md) |
| 344 | [At one size, each extra layer reads a little cleaner](344-two-layers-are-too-few-and-four-and-seven-read-the-same.md) |
| 345 | [Spelt unknown words start right and end as a word he knows](345-spelt-unknown-words-start-right-and-end-as-a-word-he-knows.md) |
| 346 | [Practice on invented words lets him copy a few never-seen words](346-practice-on-invented-words-lets-him-copy-a-few-never-seen-words.md) |
| 347 | [Fresh words each pass teach him to copy never-seen words](347-fresh-words-each-pass-teach-him-to-copy-never-seen-words.md) |
| 348 | [Running his layers twice adds steps, not storage, and no cleaner replies](348-running-his-layers-twice-adds-steps-not-storage-and-no-cleaner-replies.md) |
| 349 | [Four in five of his extra openers are recall, not the pools](349-four-in-five-of-his-extra-openers-are-recall-not-the-pools.md) |
| 350 | [Fewer passes barely cut his recall and cost no clean replies](350-fewer-passes-barely-cut-his-recall-and-cost-no-clean-replies.md) |
| 351 | [Fresh replies every pass end his recall but expose the pools](351-fresh-replies-every-pass-end-his-recall-but-expose-the-pools.md) |
| 352 | [The generator's own replies read clean, so the gap is his](352-the-generators-own-replies-read-clean-so-the-gap-is-his.md) |
| 353 | [The smaller model still carries 737 words; the larger reads cleaner](353-the-4x128-still-carries-the-deck-at-737-words-but-the-8x128-reads-cleaner.md) |
| 354 | [Two slots are a table at ten and compose at thirty](354-two-slots-are-a-table-at-ten-a-slot-and-compose-at-thirty.md) |
| 355 | [The widened deck recites less, but its narrow slots are tables](355-the-widened-deck-recites-less-but-its-narrow-slots-are-tables.md) |
| 356 | [Twenty-five phrases a slot lift the seam fivefold, not to composing](356-twenty-five-phrases-a-slot-lift-the-seam-fivefold-not-to-composing.md) |
| 357 | [Wide seams hold like narrow ones, and the garble is elsewhere](357-wide-seams-hold-like-narrow-ones-and-the-garble-is-elsewhere.md) |
| 358 | [A comma between two clauses doubles the seam](358-a-comma-between-two-clauses-doubles-the-seam.md) |
| 359 | [Most of his garble is the dice: greedy cuts it four fifths](359-most-of-his-garble-is-the-dice-greedy-cuts-it-four-fifths.md) |
| 360 | [At greedy the larger model still garbles less: size holds](360-at-greedy-the-larger-model-still-garbles-less-size-holds.md) |
| 361 | [At greedy the widened deck reads worse: width costs](361-at-greedy-the-widened-deck-reads-worse-width-costs.md) |
| 362 | [A cleaner deck reads the same at the model](362-a-cleaner-deck-reads-the-same-at-the-model.md) |
| 363 | [He says one thing's line for another, or bridges a rare middle](363-he-says-one-things-line-for-another-or-bridges-a-rare-middle.md) |
| 364 | [General lines cut his wrong replies on ten rules](364-general-lines-cut-his-wrong-replies-on-ten-rules.md) |
| 365 | [On ten more rules, general lines cut wrongs, not awkward](365-on-ten-more-rules-general-lines-cut-wrongs-not-awkward.md) |
| 366 | [Dice only at the forks: min-p gives variety back at greedy's garble](366-dice-only-at-the-forks-min-p-gives-variety-back-at-greedys-garble.md) |
| 367 | [He reacts to a detail the user said, on pairs never trained](367-he-reacts-to-a-detail-the-user-said-even-on-pairs-never-trained.md) |
| 368 | [He copies a new person into a fitting reaction](368-he-copies-a-person-never-seen-as-a-detail-into-a-fitting-reaction.md) |
| 369 | [Tidying a typed line reads like the deck line](369-tidying-a-typed-line-reads-like-the-deck-line.md) |
| 370 | [Trained on typed lines, he reads them nine points under deck lines](370-trained-on-typed-lines-he-reads-them-nine-points-under-the-deck-line.md) |
| 371 | [Twelve situations, read blind: he meets everyday lines and misses the rest](371-twelve-situations-read-blind-he-meets-everyday-lines-and-misses-the-rest.md) |
| 372 | [He learns to greet and to admit, and over-admits on everyday words](372-he-learns-to-greet-and-to-admit-and-over-admits-on-everyday-words.md) |
| 373 | [Known feeling words and true fragments halve his wrong admissions](373-known-feeling-words-and-true-fragments-halve-his-wrong-admissions.md) |
| 374 | [Best of five at chat time halves his garble](374-best-of-five-at-chat-time-halves-his-garble.md) |
| 375 | [Everyday verbs are learned, and not felt on stranger lines](375-everyday-verbs-on-the-rules-that-answer-them-are-learned-and-not-felt-on-stranger-lines.md) |
| 376 | [The verbs placed where they live stay learned and reach no stranger](376-the-everyday-verbs-placed-where-their-verbs-live-stay-learned-and-move-no-stranger-line.md) |
| 377 | [A lowered capital reaches no bare past: the line start is spelt](377-soft-capitals-reach-no-bare-past-because-a-line-start-word-is-its-own-piece.md) |
| 378 | [Given its mid-line piece, a bare past opening is understood](378-a-spelt-opening-word-given-as-its-mid-line-piece-is-understood-but-a-lowered-wh-question-word-is-not.md) |
| 379 | [Three hundred natural lines: two readers agree, noise is twenty of 600](379-three-hundred-natural-lines-read-by-two-blind-readers-set-the-baseline-and-a-noise-floor-of-twenty-in-600.md) |
| 380 | [Picking his naming admission leads; adding words moves almost nothing](380-picking-his-naming-admission-leads-the-ceilings-and-adding-words-moves-almost-nothing.md) |
| 381 | [Picking his naming admission gains, mostly by admitting words everyone knows](381-picking-his-naming-admission-gains-mostly-by-admitting-words-everyone-knows.md) |
| 382 | [The voice sounds human and keeps his page rate; reading caps it](382-the-voice-sounds-human-and-keeps-his-page-rate-reading-caps-it.md) |
| 383 | [A per-situation voice reads human and reads natural lines no worse](383-a-per-situation-voice-reads-human-and-reads-natural-lines-no-worse.md) |
| 384 | [A quarter of his replies admit; recited beat built two to one](384-a-quarter-of-his-replies-admit-recited-beat-built-two-to-one.md) |
| 385 | [Wider lines and more moods end giving up, not misreading](385-wider-lines-and-more-moods-end-giving-up-not-misreading.md) |
| 386 | [Counting words reads moods as well as he does](386-counting-words-reads-moods-as-well-as-he-does.md) |
| 387 | [Level parts: he answers far more strangers and composes a little](387-level-parts-he-answers-far-more-strangers-and-composes-a-little.md) | The person's side rebuilt from parts level across moods (`WF_PARTS=1`: 529 bases x 12 operators, 20 reply kinds, 10,000 rows a pass on the voice2 stack). On 179 fresh stranger lines giving up falls 39.3 -> 16.4% and replies on the line's side of glad / sorry double (25.5 -> 51.0%, all picks, balanced), but among signed picks he is no more often right (65.6 against 63.1) and on operator forms held out whole he reads 65.3 against a word-counter's 50.0 and a bar of 70: he composes a little, unevenly (did not 81.5, is not 46.7). Replies trail the control on sounding human (61-64 of 90 against 84-87 on a blind row sheet) and by-heart rises 19 points. Dose and levelling are not separated; the blind verdict rows were not read. Nothing adopted. |
| 388 | [Five times the steps: the operator flip arrives late](388-five-times-the-steps-the-operator-flip-arrives-late.md) | 387's parts deck unchanged, trained 5x longer (44,815 iterations against the passes rule's 8,963; three seeds; Murty et al. 2023's structural grokking). Operator forms held out whole read 78.1% right side against 387's 65.3 and the bar of 70, every seed 76.8+; is not / has not 46 -> 70 pooled, flips 58.9 -> 73.4. The gain is late (56.6 at 8,960, 78.1 at the end, still climbing) and survives a second decode draw (63.3 -> 78.5). On fresh stranger lines he is right among signed picks 71.9 against 65.6 and a word-counter's 66.7, giving up 15.1. Price: by heart 69.0 -> 75.8, and good news read as bad a little more often. The passes rule stopped training before the rule was found. Nothing adopted. |
| 389 | [Two-part replies: he builds new pairs, but they land less](389-two-part-replies-he-builds-new-pairs-but-they-land-less.md) | 387's parts deck with every family reply rebuilt as 'reaction, question' from 27,735 pairs, a quarter never trained, no whole reply repeated more than 46 times (was 250); 44,815 iterations, three seeds, against 388's long runs. 23.1% of his two-slot replies are pairs he never saw (bar 10%); by heart over N + O 75.8 -> 25.1; held operator forms 82.5 against 78.1, right kind 67.7 against 47.5; set Q signed 71.3 against 71.9. Fails on sense: never-trained pairs read on the page and sendable 22 of 40 blind against 31 of 40 for trained ones -- about half the misses are the wrong side, a third a catch-all question that does not fit the event. Nothing adopted. |
| 390 | [Reading first: he follows his read, and events are the weak step](390-reading-first-he-follows-his-read-and-events-are-the-weak-step.md) | 389's two-slot deck with a read written before every reply (the event's own mood, the operator, the whole: 'bad, did not, good'; on <|obs|>, tokenizer unchanged), three seeds at 389's length. He follows his read on 99.9% of replies, and 169 of 170 wrong-side replies follow a wrong read. Reading is not better (held operator forms 82.2 against 82.5, set Q 71.9 against 71.3; bars 86 / 75), but the read's columns place the failure: operator named 94%, combining right 95% when the steps are right, the event's own mood 80% -- and on strangers' lines the read gets the mood 51.5%, a quarter of bad news read 'plain'. What he lacks is which events are good or bad, not operators. Nothing adopted. |
| 391 | [Events: he reads strangers' news better when he has seen happenings](391-events-he-reads-strangers-news-better-when-he-has-seen-happenings.md) | 390's read deck plus 2,119 everyday events (a thing good or bad to have plus what happened to it, the mood computed, the read one step deeper: 'good, hurt, bad'), 100,000 rows, 390's rows byte-identical; three seeds at 390's length. Set R (sealed strangers' lines) read right 62.5 against 50.6 (bar 60), every events seed above every read seed; set Q's read 60.8 against 51.5; 'plain' 23.5 -> 13.1; held events' event step 77.8 (direction the weak column, 77%); set Q signed replies flat (71.5 against 71.9, bar 75) while all picks rise 53.6 -> 61.2 as giving up halves; nothing lost. Call: events carry to strangers; the owner decides. |
| 392 | [Half the events: more things matter more than more events a thing](392-half-the-events-more-things-matter-more-than-more-events-a-thing.md) | 391's events layer halved at the same 100,000 rows, two ways, three seeds each, all five arms decoded on the GPU: half the events a thing (854 events, 238 things) keeps 95% of the gain on strangers' lines (sets R + Q 61.3 against 61.8 full, 50.5 none) and 83% on held events; half the things (801 events, 119 things) keeps 73% and 62%. On things never trained he falls back to the older one-word read and the event's mood lands 70.7 against 85.8. More events of the same layer buy little; grow it in things if at all; the next levers are opposition pairs and a reaction step. Strangers' row noisy (spreads to 6.3). |
| 393 | [A neighbour barely moves his read, so side-by-side pairs were not built](393-a-neighbour-barely-moves-his-read-the-pairs-arm-is-not-built.md) | Step 0 of the opposition-pairs design, registered before it ran: events/1-3 read the 1,912 held events alone, after a training exchange of the same thing in the opposite direction, or in the same direction. Direction right among events reads 85.6 alone, 84.8 opposite, 86.4 same -- both moves under the registered 1 point, so pairs-opp / pairs-mix / apart were not built. What pull there is copies the neighbour's direction rather than flipping it. Weakens the cross-exchange masking lever too; the reaction step and bad-things-helped (82%) remain. |
| 394 | [He names a stranger's thing two times in five; replies barely change](394-he-names-what-a-strangers-line-is-about-two-times-in-five-and-it-barely-changes-his-reply.md) | WHAT_DOC: the standard deck with who / what added to the read ('good. my sister, job'), three seeds against events/1-3. 'What' right on strangers 43.5 (bar 65; the word-after-'my' rule gets 61.7, but on its 145 misses he is right 28.7, so he is not copying a position); 'who' 84.1 (bar 85); mood 61.3 against 61.8; on the deck's own held events what 91, who 99. Blind: on the page AND fits only its line 1.2 against 0.8 (bar +10; my 40: 13.2 against 10.5); on the page 53.1 against 52.5; wrong thing 3.2 against 2.4. He misses things that open the line bare (31 against 53 after a determiner). A right read goes with a reply naming the thing 43% against 12%. Nothing adopted. |
| 395 | [Training bare openings teaches spellings word by word; mid-start fixes more](395-bare-openings-teach-word-by-word-spellings-mid-start-fixes-more.md) | BARE_DOC: 9% of the who/what deck's thing-lines open bare ('Cough is finally gone'), three seeds against what/1-3. Lines opening on their thing 29.0 -> 32.3 (bar 44), all lines 43.5 -> 42.8 (bar 48.5); nothing lost, no first-word shortcut. The gap is partly the token: a line's first word has no leading space, so 'Cough' is spelt C-ou-gh (73 of 93); decoding what/1-3 with --mid-start, no training, reads 39.8 and 47.0. The deck taught spellings word by word: things it opened bare 31.5 -> 46.7, things it never did 25.4 -> 11.4. Mid-start as default is the owner's call; nothing adopted. |
| 396 | [A space before every line helps lines that open on their thing](396-a-space-before-every-line-helps-lines-that-open-on-their-thing.md) | SPACE_DOC: every user line opens on its first word's lower-case mid-line piece, in the deck and at decode (94.9% of deck lines; strangers' whole first words 68.3 -> 88.7%), three seeds against what/1-3. Lines opening on their thing 29.0 -> 44.8 (bar 44; mid-start with no training 39.8); all lines 43.5 -> 47.6 (bar 48.5, misses; mid-start 47.0); nothing lost; picks recited 59.5 -> 49.5 (reported). Wide seed spread (39.8-48.4); by hand mixed. Adoption is the owner's call; nothing adopted. |
| 397 | [The space rule needs every line; a narrow version loses the gain](397-the-space-rule-needs-every-line-a-narrow-version-loses-the-gain.md) | SPACEC_DOC: the space rule only for lines opening on a real word ("My", "The", "So" left as typed; 12.6% of deck lines move against 94.9%), three seeds against space/1-3 and what/1-3. Every row fails: closed-class openings 48.5 (bar 49; full rule 47.3), real-word openings 43.0 (bar 46; full rule 47.9), all 45.7 (bar 48.5), read mood 57.6 (bar 59.3). Picks recited 58.7 against the full rule's 49.5: the fall came from rewriting nearly every line. By hand the headline gains survive; the full rule's losses read as badly here, so they were noise. The full rule stands as the candidate; nothing adopted. |
| 398 | [On every kind of message he lands a third; misses answer another](398-on-every-kind-of-message-he-lands-a-third-and-misses-by-answering-another.md) | KINDS_DOC: set S, 315 lines by three writers in fifteen kinds (sheet A's twelve plus banter, tone, small_talk), std/1-3 as decoded, two blind readers (page agreement 95.0%). On the page 35.7% overall (36.7 / 37.5 / 32.9); half of all replies fluent but fitting another line (`m` 51%), garble about 1%. Turns worst (not_but 13.5, read mood 28-39% on them against 78-82% on the deck's held operator forms); home 46.8, other people 35.7, two things 20.6, about him 19.0, banter 22.2, small talk 23.8; greetings best (76.2). Reading is ahead of replying: home read mood 71-86%, on the page 47. No arm chosen; the owner picks. |
| 399 | [Taught turns compose on his own lines and carry partway to strangers](399-taught-turns-compose-on-his-own-lines-and-carry-partway-to-strangers.md) | SHIFTS_DOC: the standard deck plus nine turn forms (`wfgen/shifts.py`, 167,236 rows, reads naming each rule's steps, okay for understatement and consolation), four runs over two draws against std/1-3. Held combinations read whole 97.5 against 49.4 (T4 holds); set T 42.9 -> 52.2 (T1 bar 55, misses), on the page blind 15.2 -> 22.1 (T2 bar +10, misses), set S not_but 8.7 -> 21.4, T-known 42.3 -> 58.9; okay families moved most; same-mood controls 64.8 -> 50.0 and set R mood -3.1 (shift/4 the weak run). Nothing adopted. |
| 400 | [Taught turns did not hurt lines that keep one mood](400-taught-turns-did-not-hurt-lines-that-keep-one-mood.md) | Finding 399's same-mood cost (set T's 18 controls, 64.8 -> 50.0) checked on a larger cell before the roadmap's M1 arm: 247 two-part lines of sets R, Q, S by a written rule, part moods by two blind taggers. On 107 same-mood lines the read's whole is right 64.2 (std/1-3) against 65.2 (shift/1-4); on 27 turned lines 20.3 against 51.1. Strangers keep one mood on 80.1% of 136 two-part lines (and 63 / 4, but 0 / 16); the layer 13.5%. Misses are clause moods, not 'and' read as a turn; shift/4 is the seed, not the draw. The controls arm (M1_DOC, +37.6% tokens, primary row 25%) is registered and not trained: the owner's call. |
| 401 | [Unseen real words copy worse because of their letter pieces, not memory](401-unseen-real-words-copy-worse-because-of-their-letter-pieces-not-memory.md) | COPY2_DOC (roadmap C2): 320 never-seen words x the practice's four frames, five cells of 64 matched on piece count, seven runs (shift/1-4, space/1-3), exact copy on the five samples. Invented plain 83.9, invented bait 93.3, real plain 69.0, real tempting 72.3, invented English-shaped 61.9. Invented over real +18.0 (holds); tempting costs real words -3.6 (fails, wrong sign); English shape costs invented words +22.0 (holds); English-shaped = real plain (holds); failures end as a known word sharing the opening 9% (bar 40). A piece pair no practice word holds costs 25 points; being real 3.4. Call: the pieces, not memory; C3 not supported. Nothing adopted. |
| 402 | [Finishing the word he starts names the thing five points more often](402-finishing-the-word-he-starts-names-the-thing-five-points-more-often.md) | FINGER_DOC (roadmap C1), decode only: once he starts spelling a word of the user's line the runtime holds him to its letters, then lets go (`wordfirst_finger.py`). space/1-3 'what' right on R + Q 50.7 -> 55.9 (52.3 / 56.8 / 58.4; bar +2.4, holds); strict whole-word rule 48.3 -> 51.9; right -> wrong 0; who unchanged, mood -0.43 (bar 0.5); near spellings fixed 24 of 42. Reply finger on space and shift runs: made-up spelt words 4.1 -> 0.4 and 1.95 -> 0.35, replies reusing a line word up. Most fixes come from the pick moving; two-word whats 13 -> 40 (a stray word after the finished one). The no-finger decode equals the stored caches entry for entry. Nothing adopted. |
| 403 | [The read can name who and what, at a small mood cost](403-the-read-can-name-who-and-what-at-a-small-mood-cost.md) | WHATSTD_DOC: the who/what read (`good. my sister, job`) on the current standard deck (shifts + space rule), shiftw/1-4 against shift/1-4; one variable, proved byte for byte; 2.86 passes against 3.28. 'What' right on R + Q 48.3 (bar 47.7; space/1-3 50.7), who 84.7; set T 53.5 against 52.2, held 97.3 against 97.5, set R mood 60.9 against 59.6, blind page 46.2 against 47.1 -- all hold. Set Q mood 55.6 against 60.3 misses (bar 3): he writes 'something' on 15.6% of lines (space 8.4) and a 'something' read is 'plain' 39% of the time against 10% -- a cause counted, not separated. Whats not in the line 27.3% against 31.5. Nothing adopted; the base and control for the two-turn arm. |
| 404 | [He follows his own practice chats, not strangers' two-message chats](404-he-follows-his-own-practice-chats-not-strangers-two-message-chats.md) | M3_DOC: 147,169 two-message chats over the who/what deck (turn 2 an update leaning on turn 1, in ten classes), turn/1-4 against shiftw/1-4, read on the sealed set U-known. Turn 2's read names turn 1's thing 22.4 (bar 40), own minus a mismatched turn 1 +7.5 (bar 25); true carries 6.9% of run-rows (control 0.3); his own held chats 99.0; blind page read 55.9 against 54.6 (bar +15). Cause counted: strangers' follow-ups bring a noun of their own on 68% of rows and there he writes turn 2's word 67% of the time -- the layer's follow-ups never had one. Nothing lost on single lines; set Q read mood 62.0 against 55.6 (a lead). The cheap probe on the generator's own held chats predicted nothing: the next probe is scored on the open set V. |
| 405 | [Practice words shaped like English lift unseen real-word copy eleven points](405-practice-words-shaped-like-english-lift-unseen-real-word-copy-eleven-points.md) | ENGCHUNK_DOC (replaces roadmap C3): the standard deck's 19,237 made-up practice words redrawn by walking the piece-to-piece steps real English words take, nothing else changed (train tokens equal); eng/1-4 against shift/1-4 on COPY2's 320 never-seen words. Unseen real words exact 79.1 against 67.8 (+11.3, 4 of 4 runs above the control's best, bootstrap [+7.2, +15.4]); old-style made-up words 83.0 against 87.6 (-4.6, bar 82.2); English-shaped made-up words +11.1; the gain sits on words whose steps moved (+25.6 against +8.1); set T, held combinations and R / Q read mood all within 3. All five rows hold. Adopted by the owner 2026-12-14: the standard 1M deck is partsevreadshiftspaceeng_p25, control eng/1-4. |
| 406 | [The copy helper no longer adds a stray word to his note](406-the-copy-helper-no-longer-adds-a-stray-word-to-his-note.md) | FINGERREAD_DOC, decode only: the talk tool's finger on who / what runs forced a second word after the copied one, could end a note before the reply, and glued a copy onto a contraction. Fixed in a subclass (the glue pieces' probability goes to the newline that ends the what; no re-fire on the finished word; a bare chunk starts a word only after a marker or space). Sets R + Q, shiftw/1-4: what right 52.1 fixed against 48.3 off (the old finger's 52.1 kept); candidates with a 2+ word what 259 against 507 old and 362 off; unfinished notes and empty replies no higher than off. All three rows hold. The reply-side forced word is not fixed. |
| 407 | [The second two-turn layer carries one in four and costs single messages](407-the-second-two-turn-layer-carries-one-in-four-and-costs-single-messages.md) | M3B_DOC: a second two-message layer built against finding 404's counted cause (leaning follow-ups from noun-carrying frames, a third with a twin differing only in its named subject), turn2/1-4 against turn/1-4 and shiftw/1-4, all decoded through the ragged decoder. Sealed U-known, 144 leaning rows: true carry by who or what 26.2 (31.2 / 29.2 / 24.3 / 20.1) against 15.1 and 0.2, bar 30 -- misses; minus a mismatched first message +24.7, bar 25 -- misses. Frames never trained 72.2 against 39.8; held matched pairs 81.4 lean, twin's own thing 88.4, partner's 0.2 -- hold. Two blind readers: 32-34% of leaning replies use the first message (first layer 3-4%), the page rate +0.7 (bar +8; first written +2.2 from a stale file, corrected with finding 408). Cost: set R's mood read 55.9 against 60.9; he asks strangers' first messages for the start on 5.4% of picks against 0.7 -- the layer's 17,660 'nothing came before' rows; the first layer at the same passes lost nothing. Not adoptable as built |
| 408 | [The third two-turn layer carries on a fresh set and costs nothing](408-the-third-two-turn-layer-carries-on-a-fresh-set-and-costs-nothing.md) | M3C_DOC: the second layer with three changes (the 'nothing came before' rows dropped, follow-up details from the deck's word lists, half the replies not naming the carried thing), turn3/1-4 against turn2/1-4, turn/1-4 and shiftw/1-4, read on a fresh sealed set W-known written after the decks were frozen. 140 leaning rows: true carry by who or what 37.0 (38.6 / 39.3 / 34.3 / 35.7) against 22.1, 13.6 and 0.4, bar 30 -- holds; minus a mismatched first message +36.2, bar 25 -- holds; U-known beside it 34.5 / +34.0. Cost half: asks strangers' single messages for the start on 1.1% of picks, bar 1.5 (second layer 6.2, control 0.8), every single-message read within 3 of the control or above -- holds. Held frames never trained 79.0, held pairs 88.3 lean, twin's own 88.6 -- hold. Rows where message two names a thing: carry 25 against 6, a wrong word of message two 27 against 52 (bar under 25 -- misses by 2). Two blind readers: leaning replies on the page 53.6 against 50.7 (bar +5 -- misses). His note for message one is the ceiling: carry 40.2% when it names the thing, 1.9% when not. Corrects finding 407's page numbers (stale file). Adoption is the owner's call |
| 409 | [A no-side lesson teaches plain and okay; new words alone do not](409-a-no-side-lesson-teaches-plain-and-okay-new-words-alone-do-not.md) | One day on the 1M's mood reading, control anc25/1-3, three seeds a side. EVERYDAY_DOC: about 1,000 everyday words at 10% of the stream are learned (held pairs 96.3 against 49.3) and do not lift reading through its words (newly covered sealed lines 48.0 against 47.8; R 66.0 against 66.1; he says bad 47.8% against 41.9) -- not adopted. The ruler: set accuracy on R and Q rewards a lean toward bad (Q +5.0 is +1.9 balanced); mood is steered by the mean of per-mood recalls (`scripts/probe_mood_ruler.py`). Why plain did not carry: the deck calls a stated happening plain on about 3.8% of rows, shrug words are in 0, the anchor layer is not the cause (plain 13-24 on every deck). NOSIDE_DOC: plain happenings, lines to the listener and shrugs with sided twins at 10% -- open plain recall 55.1 (50.0 / 60.9 / 54.3) against 19.6, okay 28.1 against 6.2 (bar 30, misses), open BALANCED 53.4 against 41.4, sealed BALANCED 58.1 against 56.1, plain said to a sided line 7.5 against 4.5; cost: sealed good-news recall 63.8 against 70.5. Blind: 75 fresh sealed lines 36 / 19 / 20 against 37 / 15 / 23, 25 no-side lines 11 / 10 / 4 against 3 / 11 / 11. Of 20 wrong replies 18 sit on a line read on the opposite side; read right, replies are 33 / 10 / 1 of 44. Adopted by the owner (70f5772c); the open sets are a worn ruler for it |
| 410 | [Stage B teaches 1,386 words; strangers' lines do not move](410-stage-b-teaches-1386-words-he-reads-them-strangers-do-not-move.md) | Vocabulary rebuild stage two, built by four builder agents and four independent checker agents, at its own 10% (deck 55 -> 45%, 54,774 steps), wordsb10/1-3 against words10/1-3. A Stage B word that decides the mood is read right 67.0 of 72 against 23.0 (feeling words 23.3 against 2.7 of 24); carriers, spellings, known words and Stage A's words cost nothing. Strangers' sealed lines do not move (pooled balanced 55.0 against 56.2, wrong-side 26.6 against 27.3%), as the owner predicted; the held right-kind question misses by 1.1 (83.3 against 86.4). |

Design decisions that are not findings live in
[DESIGN-NOTES.md](../DESIGN-NOTES.md). Results from *outside* this project — read but
not replicated, and therefore not findings either — live in
[EXTERNAL-RESEARCH.md](../EXTERNAL-RESEARCH.md).

## The story so far

There is also, as of the eval harness below, a fixed ruler to measure the next few
experiments against — which every remaining Phase 1 step needs, because all of them are
comparisons across corpora. Both comparisons it was built for have now run. The fifth finding
is the pilot mix: a 25M model with the tool format in pretraining routes to the tool
essentially always, where the same model without it never does. The sixth is the control arm,
and it is the more interesting one — a fine-tune installs the format just as well, and still
cannot be made to use the tool's answer instead of its own. The seventh is the first run on
text nobody in this project manufactured: 199M tokens of filtered web, and the result that
survives it unchanged is precisely the one the sixth rests on. The eighth is not a training
run at all — it is the tokenizer measurement §2 has been waiting on a real corpus for, and it
retires the last argument for staying at byte level. The ninth spends it: the same text at
BPE 8k is better on every language-modelling row in a third of the wall clock, and about a
fifth of that turns out to be context rather than tokenization. The tenth builds the tool
slice the harness has been missing rows for since it was written, and finds that what a
generator cannot manufacture is not correctness but variety. The eleventh prices that
shortfall: a 25th of the share §4 declared buys most of the tool behaviour for free, and
buying the rest by repetition improves which tool he picks while breaking how he calls it.
The twelfth asks the question the slice was built for and gets the uncomfortable answer —
the copy discipline every earlier conclusion rests on does not reach a second tool, because
that tool's answers were drawn from a table small enough to memorise. The thirteenth acts on
that diagnosis: replacing the table with an invented world of 8,700 facts takes the row from
27/120 to 120/120 without touching the model, and discharges a caveat that had stood since the
sixth finding. The fourteenth builds the structured slice, hits the identical bug a third time
in a corpus written the day after learning it, and turns three incidents into one rule — any
span the model must copy has to come from a space too large to memorise as a set. The
fifteenth prices that slice and finds §4's 10% is four times too big: a quarter of it keeps
89% of the gain and hands the tool rows back, giving the first checkpoint that is best on
every row at once. The sixteenth builds the tenth eval row — the one that can see a model
repeating itself, which the other nine cannot — then cuts children's stories from 47% of the
corpus to 10% and finds it buys the largest language-modelling gain in the project and moves
output variety by 0.1 of a point. The seventeenth is the one that reaches backwards: a second seed on
an unchanged corpus moves the row nobody thought moved by eighteen items, and puts every
generation-scored delta in this document under suspicion. The eighteenth finds the cause — that
row asks six questions in a hundred and twenty costumes, so everything ever read off it was a
whole number of facts — and the rule that would have caught it had been written eight days
earlier and pointed only at the corpus. The nineteenth spends four seeds measuring what each
row's noise actually is, and the answer is that they do not share one: a ten-item move is
overwhelming on one row and invisible on another, and the project had been reading both the
same way. The twentieth turns that instrument on the back catalogue and finds copy discipline
has never been shown to depend on the corpus at all. The twenty-first explains why — it is a
step function on the tool slice *existing*, 0/300 without it and flat across a 25x range of
shares above it — and the control half is the better half, because a slice teaching perfect
deference on one tool carries none of it to another. The twenty-second is the first arm where
everything that sounded right failed the ruler. The twenty-third kills a screen the project had
trusted for weeks: §5.0's lexical bar correlates −0.976 with web share and −0.045 with the thing
it was supposed to predict, so it was measuring the corpus it was applied to. The twenty-fourth
buys the slice that bar had rejected, and it costs prose and nothing else. The twenty-fifth
builds a register row, which the project had never had, and finds the conversational slice takes
dialogue register from 23% to 76%. The twenty-sixth withdraws the twenty-fifth's other half: the
median turn it rested on was pooled across two prompt sources and described neither, and there
was never a shape gap. The twenty-seventh is the first corpus that inherited nothing, and its
result is a row moving 2.5 points while its own slice stays byte-identical — so the row prices
the mix, not the slice. The twenty-eighth tests the oldest caveat in the document, that the
behaviour rows were only ever scored on phrasings the generators wrote, and splits the harness
in two: routing collapses on wording no generator emits, deference does not move by one item,
and the whole of the difference is the single token sitting to the left of the span. The
twenty-ninth spends that diagnosis on the first arm this project has run against a mechanism
rather than a share, and a seed replicate turns the answer clean: widening those left edges
from six to twenty-four takes the edges it contains to a perfect score twice over and transfers
nothing at all to the edges it does not, so a span's boundary is a memorisable set exactly like
its contents. The thirtieth is what those four seeds cost to find out and what they priced on
the way: a row's noise floor is a property of the arm it is scored on rather than of the row,
the same row moves 3, 22 and 45 items across three arms of one checkpoint set, and every floor
this document quotes was measured in the one regime where a floor matters least. Replicating the
baseline as well then retires the floor entirely for this comparison: eight checkpoints, and the
two ranges either overlap or they do not. Read back over the catalogue it costs the nineteenth
finding both of the results it *added* rather than removed — the regression it un-dismissed and
the unreadability rule it demolished — and the ~35 it discarded turns out to sit between the two
families measured since. The thirty-first brackets the twenty-ninth's intervention and finds no
knee to find: twelve left edges buy the carriers they cover as completely as twenty-four do, and
because a handful of left edges are simply common in English, half the templates carry 86% of
the items, so the fix was already cheap. The bucket that was meant to test whether any of it
generalises turns out to be twelve items whose *untreated* range touches its own ceiling, which
answers nothing at any seed count. The thirty-fifth counts what the corpus actually shows him and
finds the answer is one per cent: every marked-up transcript in the project calls a tool except
a thousand of ninety-nine thousand, while the twenty per cent of the budget that makes him
conversational carries no markers at all, so dialogue and `<|user|>` were learned in disjoint
universes. Giving him the missing class — real dialogue, marked up, no call, at 1.19 uses per
reply — moves abstention on uncovered requests off a floor every checkpoint in the project sat
on, lengthens his replies to the corpus's own median, and does not make them more varied, which
is the first time getting the cardinality right has failed to move the row it was aimed at. The
quantity was never unmeasured: `called_anyway` sat in every scorecard reading 13 to 19 of 19,
pooled into `tool.selection` so that the best tool model in the project reads 181/200 with
eighteen of its nineteen failures being one behaviour. And the row built to unpool it arrives
with its own ceiling on the half made of real sentences, which is the thirty-first finding's
complaint committed by the file written to prevent it. The thirty-sixth closes the confound the
`turn2_reply` handoff left open rather than resolved. Replies after a conversational preamble are
longer than after a tool one, and pooled distinct-3 is not independent of length, so "register
carries across the turn" and "he just says more" both fit the published table. Matching the two
cells on their exact length histogram — identical pool sizes, so neither the type/token effect nor
the canned-short-reply effect can act — leaves the gap positive on four checkpoints of four, with
a draw interval that never crosses zero. The confound was real and worth 0.005 to 0.015 of a gap
around 0.05. Two things fall out on the way: the 200 utterances are disjoint between the cells, so
the raw column was partly an item-set difference, and the control for that was `first_by_preamble`
sitting unused in the harness — length-matched and with no preamble in front of either cell, the
`talk` items carry no advantage at all, and two of four run negative. The gap appears exactly when
the preamble does. What none of it buys is a size: not one of the four controls clears the seed
spread that produced it, so the direction is settled on four checkpoints and the magnitude is
still unpriced. The thirty-seventh spends that instrument on the arm it was
built for and gets a negative with a bill attached. `chat2.txt` — the two-turn no-call class the
corpus never had — goes in at a 25th of one pass, and `called_anyway` on the nineteen
out-of-scope items of `turn2.second` reads **19 of 19 in all four cells, both sides**: the class
was added in exactly the position it was missing from and the behaviour it targets did not move
by one item. Turn-1 abstention moved on a 5% slice in the thirty-fifth; turn-2 abstention does
not move on a slice in the same structural position, so the two are not one behaviour. What did
move is the thing nobody was buying: `turn2.second` falls from [166, 168] to [147, 149], a
margin of 17 against within-arm spreads of 2, and the failure mass is wrong-tool rather than
over-abstention — which is checkable only because declining an item that wants a call scores
`unparseable`, and that bucket moves by three. The register gap narrows decisively at an
identical length histogram, and that cell is readable only because the thirty-sixth finding
established the gap survives length matching at all — the arm's median reply after a tool
preamble drops from 11 words to 8, so the raw cells would have been quoting length.

 The fifty-fifth asks the extraction question at a denominator that can refute an
answer for the first time, and it refutes the premise the plan was written on. Three rows cut
from Natural Questions dev — real queries, un-primed, issued before anyone saw the passage —
score a frozen `corn_jr_260m` at 9/200, 0/200 and 133/400, with 27 of 27 pre-existing rows
reproducing identically. `PLAN-WEB-SEARCH.md` had specified the slice from six hand-picked
subjects whose reading was that the substrate is faithful recitation and the job is to teach him
to copy *less*. Over 400 real windows, 18 of 400 replies are copies, 69 never become a sentence
at all — they reopen the JSON payload they were standing after — and 220 are window-length prose
he wrote himself at a median copied fraction of 0.09. The window says "19-year-old Jourdan
Miller" and he answers "21-year-old Jourdan Miller", which is not copying with an error but
composing over a topic. So the job is to teach him to copy at all, and the class mix was
rebalanced before a byte of the slice was generated. The first scorer hid the whole thing by
naming its length bucket `recited` — the answer it expected — which is the twenty-third finding's
shape on a bucket rather than a bar, and split honestly the same replies read 10 against 99. The
main row ships as an upper bound after three tightenings were tried and rejected: `grounded`
drops eight of twelve passes and three of the drops are correct extractions, copied fraction
scores the worst junk at 0.93 and a correct answer at 0.27, and a length bound fitted to twelve
observations is a ruler shaped by the sample it was read off. What it cannot say is anything
about a trained model, which is the point — nothing in the corpus has ever put a paragraph inside
an `<|obs|>`, and the external anchor that reads 100% failure at this size tested
instruction-tuned models and ran no fine-tuning at all.

 The sixtieth is the vehicle experiment, and it retires the sixth finding's
authority over Phase 3's shape without contradicting a number in it. P3-A hands both arms the
same 45MB of real dialogue cut from the middle of `conversational.txt` — text no trained
checkpoint has read, proved by tokenizing the 120M-byte prefix and measuring 32,463,975 tokens
against the 19,640,157 `mix_v3` draws — and holds expected payload exposure equal to 0.053%
across a pretraining arm and a fine-tune arm. Both controls were re-scored rather than
retrained and 121 of 121 shared quantities reproduced identically on each. Both arms deliver on
`lm conversational`; **neither spends a copy row**, and the fine-tune sits at the ceiling on
`tool.copy` while holding `temporal.copy` at 353/353 and losing no prose. Finding 6's fine-tune
lost both, and the difference is the three hardnesses removed together — a trained base rather
than a TinyStories one, a register payload rather than a capability, and replay of the whole
mix rather than narrative alone. So deference does not fine-tune *in*, and that is not the same
claim as deference being spent when phrasing is fine-tuned *over* it. What the mix wins on is
efficiency: the fine-tune buys 61% of the delivery at equal payload exposure, separating above
the mix by twice the spread. The run also puts a number on how finely one of the three standing
regression rows can be read — `tool.copy` moved nine of 120 items across five training
iterations of a single run, in the opposite direction to `tool.copy_wide`, while every
likelihood row moved in the fourth decimal — so the cost side is a null rather than a ranking,
and it has to be. Its own decision table then turns out to be silent on the thing the
experiment was supposed to gate: outcome 3 says the mix is favoured on efficiency, which is a
preference and not an ordering constraint, so whether P3-B's sentences must exist before the 5B
corpus is frozen is now a choice somebody has to state rather than a result anyone can quote.

## 80. The class installs every time, and what buys back the class it contradicts is that class's own slice

Entry 4's payload — a bare unmarked question after a lookup turn, **0 of 849** in the corpus —
trained seven arms over six configurations on `corn_jr_260m_v4`. **Every arm installed the class
completely and every arm was discarded.** Finding 74's 4x fine-tune discount was pre-registered
as the expected shape and appeared on none of them: `historygrid`'s defective cells go to
ceiling everywhere (attribute after a lookup 2/8 → 8/8, arithmetic 0/4 → 4/4, the pack arm 0/8 →
8/8, 6b's wrote-when-not-asked 4/4 → 0/4). Finding 75 survives too — `tool.copy` 120/120,
`tool.copy_wide` 300/300, `temporal.copy` 353/353 on every checkpoint of every arm. **What a
fine-tune of this base spends is routing priors**, and `chain_pronoun`'s failure mode moving
from `wrong_message` to `wrong_tool` is that in one number. Arm 1 starved the class its payload
contradicts 715:1 and took `chain_ellipsis` 49/50 → **7/50**; the separating arm — arm 1 to the
token with only `turn2` and `compound_v2` raised from 0.070% to 1.684% of the arm — brings it
back to **45/50 with the payload byte-identical**. So the rule is per-class and it is not a
general replay floor: **when a payload teaches a class that contradicts a trained one, the
contradicted class's own slice has to come back up in the replay.** Two claims made earlier in
this document are corrected inside it rather than removed, and the pattern in both was the same
— the matched-pair payload and the `turn2` boost always arrived together across five arms, so
the recovery was credited to the payload; a replay-share sweep then measured `tools`, a slice
carrying nothing the payload contradicts, and concluded no floor existed. `tool.name_fidelity`
is separately ruled out as a replay effect — 114/120 at `tools` 0.274% against 106/120 at
0.293% — and tracks the payload instead, worsening monotonically with the number of chain twins
in it. Left unexplained: `turn2.reask` is a no-call class like `react` and went *up* on every
arm while `react` never reached its ceiling.
