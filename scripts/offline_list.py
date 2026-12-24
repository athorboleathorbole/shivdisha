#!/usr/bin/env python3
"""data/offline.json: 'डिजिटल अभ्यासिका' मधील 'ऑफलाइनसाठी जतन करा' बटणासाठी फाईल्सची यादी.
वापर: python3 offline_list.py <site-dir>   (sync_to_github.sh मधून, PDF काढल्यानंतर)"""
import json, os, sys
root = sys.argv[1]; d = os.path.join(root, 'data'); out = []
PYQ = {'en', 'rspyq', 'pbpyq', 'gbpyq', 'gcpyq', 'mxpyq', 'upscpyq', 'cdspyq', 'capfpyq', 'epfopyq', 'nvpyq', 'sscpyq', 'rrbpyq', 'bkpyq', 'pbdaily', 'sarav50'}
SKIP_TOP = {'feeds.json', 'offline.json', 'sandesh.json'}
for dp, dn, fn in os.walk(d):
    dn.sort(); rel = os.path.relpath(dp, d); top = rel.split(os.sep)[0]
    if top == 'pdf': continue
    for f in sorted(fn):
        if f.endswith('.pdf') or f.startswith('.'): continue
        if rel == '.' and (f in SKIP_TOP or not f.endswith('.json')): continue
        p = os.path.join(dp, f); u = 'data/' + os.path.relpath(p, d).replace(os.sep, '/')
        out.append({'u': u, 'b': os.path.getsize(p), 'g': 'pyq' if top in PYQ else 'core'})
json.dump({'files': out}, open(os.path.join(d, 'offline.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print('offline.json:', len(out), 'files', round(sum(x['b'] for x in out if x['g']=='core')/1e6,1), 'MB core', round(sum(x['b'] for x in out if x['g']=='pyq')/1e6,1), 'MB pyq')
