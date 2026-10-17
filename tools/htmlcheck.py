import re, sys
from html.parser import HTMLParser
from collections import Counter

src = open(sys.argv[1], encoding='utf-8').read()
lines = src.split('\n')
# static HTML = everything outside <style> and <script>
body_start = src.find('<body>')
html_only = re.sub(r'<script>.*?</script>', lambda m: '\n' * m.group(0).count('\n'), src[body_start:], flags=re.S)

VOID = {'br','img','input','meta','link','hr','source','path','circle','line','polyline','polygon','rect','ellipse','stop','use'}
class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.stack=[]; s.ids=Counter(); s.errs=[]; s.onclicks=[]
    def handle_starttag(s, tag, attrs):
        d = dict(attrs)
        if 'id' in d: s.ids[d['id']] += 1
        for k, v in attrs:
            if k.startswith('on') and v: s.onclicks.append((s.getpos()[0], v))
        if tag not in VOID: s.stack.append((tag, s.getpos()[0]))
    def handle_startendtag(s, tag, attrs):
        d = dict(attrs)
        if 'id' in d: s.ids[d['id']] += 1
    def handle_endtag(s, tag):
        if tag in VOID: return
        if not s.stack: s.errs.append(f'extra </{tag}> at {s.getpos()[0]}'); return
        if s.stack[-1][0] == tag: s.stack.pop(); return
        # find match
        for i in range(len(s.stack)-1, -1, -1):
            if s.stack[i][0] == tag:
                for t, ln in s.stack[i+1:]: s.errs.append(f'unclosed <{t}> opened at line {ln} (closed by </{tag}> at {s.getpos()[0]})')
                del s.stack[i:]; return
        s.errs.append(f'stray </{tag}> at {s.getpos()[0]}')
p = P(); p.feed(html_only)
off = src[:body_start].count('\n')
print('STRUCTURE ERRORS:', len(p.errs))
for e in p.errs[:30]: print('  ', re.sub(r'line (\d+)|at (\d+)', lambda m: (m.group(0).split()[0]+' '+str(int(m.group(1) or m.group(2))+off)), e))
print('unclosed at end:', [(t, ln+off) for t, ln in p.stack][:10])
d = [k for k, v in p.ids.items() if v > 1]
print('DUPLICATE STATIC IDS:', d)

# ids used in JS
js = '\n'.join(re.findall(r'<script>(.*?)</script>', src, flags=re.S))
used = set(re.findall(r"getElementById\(\s*['\"]([^'\"]+)['\"]\s*\)", js))
used |= set(re.findall(r"getElementById\(\s*['\"]([^'\"]+)['\"]\s*\+", js))  # prefixes (approx)
dyn_ids = set(re.findall(r'id=\\?"([A-Za-z0-9_\-]+)', js)) | set(re.findall(r"id='([A-Za-z0-9_\-]+)'", js))
missing = sorted(u for u in used if u not in p.ids and u not in dyn_ids)
print('IDS USED IN JS BUT NOT DEFINED (static or in templates):', missing)

# functions called from inline handlers
fns = set(re.findall(r'function\s+([A-Za-z_$][\w$]*)\s*\(', js)) | set(re.findall(r'window\.([A-Za-z_$][\w$]*)\s*=', js))
builtins = {'if','return','event','this','alert','confirm','history','document','window','location','setTimeout','Math','JSON','parseInt','String','Number','encodeURIComponent'}
handlers = p.onclicks + [(0, h) for h in re.findall(r'on(?:click|input|keydown|change)=\\?"([^"\\]*)', js)]
bad = Counter()
for ln, h in handlers:
    for name in re.findall(r'(?<![\.\w$])([A-Za-z_$][\w$]*)\s*\(', h):
        if name not in fns and name not in builtins: bad[name] += 1
print('HANDLER FUNCTIONS NOT DEFINED:', dict(bad))
