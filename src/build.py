"""Builds index.html and sw.js from src/. Run from the repository root: python3 src/build.py"""
import hashlib, json, pathlib
S = pathlib.Path(__file__).parent
data = json.dumps(json.loads((S/'data.json').read_text('utf-8')), ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
page = (S/'template.html').read_text('utf-8').replace('/*DATA*/', data)
(S.parent/'index.html').write_text(page, 'utf-8')
sw = (S/'sw.js').read_text('utf-8')
(S.parent/'sw.js').write_text(sw.replace('/*VERSION*/', hashlib.sha256((page+sw).encode()).hexdigest()[:10]), 'utf-8')
print('index.html', len(page), 'characters')
