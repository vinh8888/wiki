const list = document.querySelector('#topics');
const article = document.querySelector('#article');
const search = document.querySelector('#search');
let topics = [];
let active = '';
const expanded = new Set();
const plainText = html => html.replace(/<[^>]+>/g, ' ');

function renderList() {
  const q = search.value.trim().toLocaleLowerCase('vi');
  list.replaceChildren();
  for (const topic of topics) {
    const children = topic.children || [];
    const matchingChildren = children.filter(c => (c.title + ' ' + plainText(c.html)).toLocaleLowerCase('vi').includes(q));
    const matchesParent = (topic.title + ' ' + plainText(topic.html)).toLocaleLowerCase('vi').includes(q);
    if (q && !matchesParent && !matchingChildren.length) continue;
    const group = document.createElement('div');
    group.className = 'topic-group';
    const row = document.createElement('div');
    row.className = 'topic-row';
    const parent = document.createElement('button');
    parent.type = 'button';
    parent.className = 'topic-parent' + (active === topic.id ? ' selected' : '');
    parent.textContent = topic.title;
    parent.addEventListener('click', () => {
      if (children.length) expanded.has(topic.id) ? expanded.delete(topic.id) : expanded.add(topic.id);
      show(topic.id);
    });
    row.append(parent);
    if (children.length) {
      const toggle = document.createElement('button');
      toggle.type = 'button';
      const open = q ? true : expanded.has(topic.id);
      toggle.className = 'topic-toggle';
      toggle.textContent = open ? '▾' : '▸';
      toggle.setAttribute('aria-label', (open ? 'Thu gọn ' : 'Mở rộng ') + topic.title);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.addEventListener('click', () => {expanded.has(topic.id) ? expanded.delete(topic.id) : expanded.add(topic.id); renderList();});
      row.append(toggle);
    }
    group.append(row);
    if (children.length && (q || expanded.has(topic.id))) {
      const subnav = document.createElement('div');
      subnav.className = 'subtopics';
      for (const child of (q && !matchesParent ? matchingChildren : children)) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = child.title;
        btn.className = 'subtopic' + (active === child.id ? ' selected' : '');
        btn.addEventListener('click', () => show(child.id));
        subnav.append(btn);
      }
      group.append(subnav);
    }
    list.append(group);
  }
  if (!list.children.length) list.textContent = 'Không có kết quả.';
}
function show(id) {
  let item = topics.find(t => t.id === id);
  if (!item) {
    for (const topic of topics) {
      item = (topic.children || []).find(c => c.id === id);
      if (item) { expanded.add(topic.id); break; }
    }
  }
  if (!item) return;
  active = id;
  // Markdown content is maintained by trusted repository contributors.
  article.innerHTML = item.html || '<h1>' + item.title.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</h1><p>Chọn một trang con bên trái.</p>';
  renderList();
  history.replaceState(null, '', '#' + encodeURIComponent(id));
}
search.addEventListener('input', renderList);
fetch('./content.json').then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(data => {
  topics = data;
  if (!topics.length) { article.textContent = 'Chưa có nội dung.'; return; }
  const wanted = decodeURIComponent(location.hash.slice(1));
  const exists = topics.some(t => t.id === wanted || (t.children || []).some(c => c.id === wanted));
  show(exists ? wanted : topics[0].id);
}).catch(e => { article.textContent = 'Không tải được content.json: ' + e.message; });
