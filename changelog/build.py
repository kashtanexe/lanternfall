#!/usr/bin/env python3
"""Build changelog.json for the Cyber Drop progress tracker from the repo's git history.
Run after every change: python3 build.py /home/claude/lanternfall /path/to/out_dir"""
import subprocess, json, sys, re, datetime
repo, out = sys.argv[1], sys.argv[2]
raw = subprocess.run(['git','-C',repo,'log','--all','--format=%H|%aI|%s'],capture_output=True,text=True).stdout.strip().splitlines()
rows=[]
for l in raw:
    h,t,s=l.split('|',2)
    rows.append((datetime.datetime.fromisoformat(t),h[:7],s))
rows.sort()
fork=min((t for t,_,s in rows if s.startswith('Cyber')),default=None)
TAGS=[('Music',r'music|song|track|tempo|bpm|melod|genre|lo-fi|theme\b|heaven'),
 ('Sound',r'sound|sfx|pad\b|ka-ching|kaching|fanfare|siren|clock|audio|synth|drum|brass|boom|tick|wah|riser|chord|octave|sound pack'),
 ('Gameplay',r'power|bomb|slow-mo|slow motion|physics|aim|packet|stars?\b|threat|malware|bounce|armor|worm|paddle|sandbox|copilot|chain|combo|budget|pay\b|bonus|lives|continue|buy'),
 ('Features',r'endless|share|seed|options|debug|pause|cards?\b|duel|shop|menu|fullscreen|replay|hero|picker|reset|save|tutorial|tip'),
 ('Design',r'colou?r|glow|animation|design|city|map\b|ui\b|font|blur|layout|screen|banner|button|icon|look|sprite|fog|tower|firework|cannon|launcher|bag'),
 ('Levels',r'world|level|boss|difficult|board'),
 ('Story',r'story|chapter|prologue|epilogue|null\b|narrat|hero'),
 ('Android',r'android|apk|\bci\b|admob|ads?\b|capacitor|play store|signing')]
items=[]
for t,h,s in rows:
    msg=re.sub(r'^Cyber Drop:\s*','',s)
    game='Cyber Drop' if fork and t>=fork and not re.search(r'lanternfall|lake|lantern',s,re.I) else 'Lanternfall'
    if re.search(r'android|apk|\bCI\b',s) and game=='Lanternfall': pass
    tags=[n for n,p in TAGS if re.search(p,msg,re.I)] or ['Other']
    items.append({'t':t.astimezone(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),'c':h,'g':game,'m':msg,'tags':tags})
json.dump({'built':datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),'items':items},open(out+'/changelog.json','w'),indent=0,ensure_ascii=False)
print(len(items),'changes')
