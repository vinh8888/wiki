from pathlib import Path
import json, re, markdown
root=Path(__file__).resolve().parents[1]
source=root/'content'; out=root/'dist'; out.mkdir(exist_ok=True)
config=json.loads((root/'categories.json').read_text(encoding='utf-8')) if (root/'categories.json').exists() else {}
titles=config.get('category_titles',{})
legacy=config.get('legacy_topics',{})
result={}
def title(text, fallback):
    return next((x[2:].strip() for x in text.splitlines() if x.startswith('# ')),fallback)
def add(cat,topic,topic_title,path,standalone=False):
    raw=path.read_text(encoding='utf-8'); rel=path.relative_to(source).with_suffix('').as_posix()
    name=title(raw,path.stem.replace('-',' ').title()); html=markdown.markdown(raw,extensions=['tables','fenced_code'])
    target=out/'pages'/(rel+'.json'); target.parent.mkdir(parents=True,exist_ok=True)
    target.write_text(json.dumps({'id':rel,'title':name,'html':html},ensure_ascii=False),encoding='utf-8')
    c=result.setdefault(cat,{'id':cat,'title':titles.get(cat,cat.replace('-',' ').title()),'topics':{}})
    t=c['topics'].setdefault(topic,{'id':topic,'title':topic_title,'pages':[]})
    text=re.sub(r'\s+',' ',re.sub(r'<[^>]*>|[`*_#>|\[\]()]',' ',raw)).strip()
    t['pages'].append({'id':rel,'title':name,'search':text[:3000],'url':'./pages/'+rel+'.json'})
# New model: content/Technologies/AI.md is a level-2 leaf;
# content/Technologies/AI/*.md makes AI a level-2 folder with level-3 pages.
for category in sorted(p for p in source.iterdir() if p.is_dir()):
    for md in sorted(category.glob('*.md')):
        folder=category/md.stem
        add(category.name,md.stem,title(md.read_text(encoding='utf-8'),md.stem),md)
    for folder in sorted(p for p in category.iterdir() if p.is_dir()):
        for md in sorted(folder.glob('*.md')):
            add(category.name,folder.name,folder.name.replace('-',' ').title(),md)
# Compatibility with original flat topics and child folders.
for md in sorted(source.glob('*.md')):
    topic=md.stem; cat=legacy.get(topic,'other')
    add(cat,topic,title(md.read_text(encoding='utf-8'),topic),md)
    for child in sorted((source/topic).glob('*.md')): add(cat,topic,title(md.read_text(encoding='utf-8'),topic),child)
for folder in sorted(p for p in source.iterdir() if p.is_dir() and p.name in legacy and not (source/(p.name+'.md')).exists()):
    for md in sorted(folder.glob('*.md')): add(legacy.get(folder.name,'other'),folder.name,folder.name.replace('-',' ').title(),md)
index=[]
for cat in result.values():
    cat['topics']=list(cat['topics'].values()); index.append(cat)
(out/'index.json').write_text(json.dumps(index,ensure_ascii=False),encoding='utf-8')
for name in ('index.html','app.js','styles.css'):
    (out/name).write_bytes((root/name).read_bytes())
print('Built',sum(len(t['pages']) for c in index for t in c['topics']),'pages')
