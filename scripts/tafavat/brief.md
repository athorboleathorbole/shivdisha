# Task: find factual contradictions (तफावत) between sections of a Marathi exam-prep portal

Folder: /tmp/claude-0/-home-user/324872a1-690d-5603-9a2f-a56f727a336a/scratchpad/taf/
All items: all.txt (one item per line: `ID<TAB>text`). Per-source files: src_<source>.txt.

Sources (ID prefix):
- dainik  = दैनंदिन चालू घडामोडी (dated daily news one-liners, "(DD महिना 2026) ...")
- chalu   = चालू घडामोडी 2026 (Q — A pairs)
- gk      = सामान्य ज्ञान (Q — A pairs)
- ppol    = मागील प्रश्नपत्रिका → पोलीस प्रशासन (Q — A · परीक्षा: ...)
- pbol    = मागील प्रश्नपत्रिका → पोलीस भरती जिल्हानिहाय वन-लायनर ("jilha: text [exam]")
- prol    = मागील प्रश्नपत्रिका → राज्यसेवा/सरळसेवा जिल्हानिहाय वन-लायनर ("text [exam]")
- pol     = पोलीस भरती → पोलीस प्रशासन (वन-लायनर) (Q — A)

## What counts as a तफावत
Two or more items (preferably from DIFFERENT sources, but the same source counts too) that state DIFFERENT values for the SAME fact: a different number, date, year, name, place, rank, count, "first/largest" claim, etc.

Not a तफावत (ignore):
- Devanagari vs ASCII digits (२०२६ = 2026), spelling variants, rounding ("सुमारे"), different wording.
- Different facts that only look similar (different year, different event, different district, different category, e.g. BNS 103 vs BNS 109).
- A later news item that legitimately updates an earlier one IS worth reporting only if one section still states the old value as the current fact (type "कालबाह्य"); two dated news items reporting successive values are NOT a contradiction.

## Verify
For every candidate, decide which statement is correct if you can do so with high confidence (well-established fact, official figure, or the more authoritative/later dated source inside the data). If you are not sure, set "correct" to "" — never guess.

## Output
Append JSON Lines (one object per line, UTF-8, ensure_ascii False) to the output file named in your prompt:
{"topic": "<short Marathi topic, e.g. 'महाराष्ट्रातील पोलीस आयुक्तालयांची संख्या'>",
 "entries": [{"id": "<item ID exactly as in all.txt>", "says": "<the conflicting value, short Marathi>"}, ...],
 "correct": "<correct value in Marathi, or empty>",
 "basis": "<one short Marathi line why, or empty>"}

Quality over quantity: only real contradictions. Write all text in Marathi. Do not modify any other file. Do not use the network except to verify a fact when truly needed. Finish with a short report: number of findings and any doubts.
