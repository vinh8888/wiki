from pathlib import Path
import json
import re
import markdown

root = Path(__file__).resolve().parents[1]
source = root / 'content'
out = root / 'dist'
page_dir = out / 'pages'
page_dir.mkdir(parents=True, exist_ok=True)

# Existing files remain valid. Categories can be adjusted in categories.json.
config_path = root / 'categories.json'
config = json.loads(config_path.read_text(encoding='utf-8')) if config_path.exists() else {}
category_titles = config.get('category_titles', {})
assignments = config.get('legacy_topics', {})
categories = {}

def label(slug):
    return category_titles.get(slug, slug.replace('-', ' ').title())

def heading(text, fallback):
    return next((line[2:].strip() for line in text.splitlines() if line.startswith('# ')), fallback)

def add(category_id, topic_id, topic_title, path):
    raw = path.read_text(encoding='utf-8')
    page_id = path.relative_to(source).with_suffix('').as_posix()
    title = heading(raw, path.stem.replace('-', ' ').title())
    html = markdown.markdown(raw, extensions=['tables', 'fenced_code'])
    # Save content separately. The navigation index has only metadata and search text.
    target = page_dir / (page_id + '.json')
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps({'id': page_id, 'title': title, 'html': html}, ensure_ascii=False), encoding='utf-8')
    cat = categories.setdefault(category_id, {'id': category_id, 'title': label(category_id), 'topics': {}})
    topic = cat['topics'].setdefault(topic_id, {'id': topic_id, 'title': topic_title, 'pages': []})
    text = re.sub(r'[`*_#>|\[\]()]', ' ', raw)
    text = re.sub(r'\s+', ' ', text).strip()
    topic['pages'].append({'id': page_id, 'title': title, 'search': text[:3000], 'url': './pages/' + page_id + '.json'})

# Backward-compatible layout: content/spring.md + content/spring/*.md.
for parent in sorted(source.glob('*.md')):
    topic_id = parent.stem
    category_id = assignments.get(topic_id, 'other')
    parent_text = parent.read_text(encoding='utf-8')
    topic_title = heading(parent_text, topic_id)
    add(category_id, topic_id, topic_title, parent)
    for child in sorted((source / topic_id).glob('*.md')):
        add(category_id, topic_id, topic_title, child)

# Also support old folders without a parent overview file.
for folder in sorted(p for p in source.iterdir() if p.is_dir()):
    if (source / (folder.name + '.md')).exists():
        continue
    legacy_children = sorted(folder.glob('*.md'))
    for child in legacy_children:
        add(assignments.get(folder.name, 'other'), folder.name, folder.name.replace('-', ' ').title(), child)

# Native three-level layout: content/<category>/<topic>/<page>.md
for path in sorted(source.glob('*/*/*.md')):
    cat, topic = path.relative_to(source).parts[:2]
    add(cat, topic, topic.replace('-', ' ').title(), path)

result = []
for cat in categories.values():
    cat['topics'] = list(cat['topics'].values())
    result.append(cat)
(out / 'index.json').write_text(json.dumps(result, ensure_ascii=False), encoding='utf-8')
for name in ('index.html', 'app.js', 'styles.css'):
    (out / name).write_bytes((root / name).read_bytes())
print(f'Built {len(result)} categories, {sum(len(c["topics"]) for c in result)} topics, {sum(len(t["pages"]) for c in result for t in c["topics"])} pages')
