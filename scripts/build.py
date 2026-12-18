from pathlib import Path
import json
import markdown

root = Path(__file__).resolve().parents[1]
source = root / 'content'
out = root / 'dist'
out.mkdir(exist_ok=True)

def convert(path):
    text = path.read_text(encoding='utf-8')
    title = next((line[2:].strip() for line in text.splitlines() if line.startswith('# ')), path.stem.replace('-', ' ').title())
    return {'id': path.relative_to(source).with_suffix('').as_posix(), 'title': title,
            'html': markdown.markdown(text, extensions=['tables', 'fenced_code'])}

items = []
# Keep all existing flat topics working; a matching folder adds nested pages.
for path in sorted(source.glob('*.md')):
    item = convert(path)
    item['children'] = [convert(child) for child in sorted((source / path.stem).glob('*.md'))] if (source / path.stem).is_dir() else []
    items.append(item)
# A folder without a matching top-level .md is also supported.
for folder in sorted(p for p in source.iterdir() if p.is_dir() and not (source / (p.name + '.md')).exists()):
    children = [convert(child) for child in sorted(folder.glob('*.md'))]
    if children:
        items.append({'id': folder.name, 'title': folder.name.replace('-', ' ').title(), 'html': '', 'children': children})
(out / 'content.json').write_text(json.dumps(items, ensure_ascii=False), encoding='utf-8')
for name in ('index.html', 'app.js', 'styles.css'):
    (out / name).write_bytes((root / name).read_bytes())
print(f'Built {len(items)} topics, {sum(len(t["children"]) for t in items)} subpages')
