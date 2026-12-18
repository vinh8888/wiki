from pathlib import Path
import json
import markdown

root = Path(__file__).resolve().parents[1]
source = root / "content"
out = root / "dist"
out.mkdir(exist_ok=True)
items = []
for path in sorted(source.glob("*.md")):
    text = path.read_text(encoding="utf-8")
    title = next((line[2:].strip() for line in text.splitlines() if line.startswith("# ")), path.stem)
    html = markdown.markdown(text, extensions=["tables", "fenced_code"])
    items.append({"id": path.stem, "title": title, "html": html})
(out / "content.json").write_text(json.dumps(items, ensure_ascii=False), encoding="utf-8")
for name in ("index.html", "app.js", "styles.css"):
    (out / name).write_bytes((root / name).read_bytes())
print(f"Built {len(items)} topics in dist/")
