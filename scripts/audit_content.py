#!/usr/bin/env python3
"""Read-only structural check; not a factual verification of answer keys."""
import json
from pathlib import Path
from collections import Counter
root=Path(__file__).resolve().parents[1]
count=Counter()
for folder in ("pbpyq","rspyq"):
    for path in sorted((root/"data"/folder).glob("*.json")):
        f=json.loads(path.read_text(encoding="utf-8"))
        if not isinstance(f.get("qs"),list):
            continue
        count["papers"]+=1
        for q in f["qs"]:
            count["questions"]+=1
            opts=q.get("o")
            a=q.get("a")
            if not isinstance(opts,list) or type(a) is not int or not 0<=a<len(opts):
                count["invalid_answer_index"]+=1
                print(path.relative_to(root),q.get("n"),"invalid answer index")
            if not isinstance(q.get("e"),str) or not q["e"].strip():
                count["missing_explanation"]+=1
print(json.dumps(dict(count),ensure_ascii=False,indent=2))
