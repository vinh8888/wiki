const list = document.querySelector('#topics');
const article = document.querySelector('#article');
const search = document.querySelector('#search');
let topics = [];
let active = '';
function renderList() {
  const q = search.value.trim().toLocaleLowerCase('vi');
  list.replaceChildren();
  topics.filter(t => (t.title + ' ' + t.html.replace(/<[^>]+>/g, ' ')).toLocaleLowerCase('vi').includes(q)).forEach(t => {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.textContent = t.title;
    btn.className = t.id === active ? 'selected' : '';
    btn.addEventListener('click', () => show(t.id));
    list.append(btn);
  });
  if (!list.children.length) list.textContent = 'Không có kết quả.';
}
function show(id) {
  const item = topics.find(t => t.id === id);
  if (!item) return;
  active = id;
  // HTML is generated from repository-owned Markdown at build time; do not accept untrusted Markdown.
  article.innerHTML = item.html;
  renderList();
  history.replaceState(null, '', '#' + encodeURIComponent(id));
}
search.addEventListener('input', renderList);
fetch('./content.json').then(r => {if (!r.ok) throw new Error('HTTP ' + r.status); return r.json();}).then(data => {
  topics = data;
  if (!topics.length) { article.textContent = 'Chưa có nội dung.'; return; }
  const wanted = decodeURIComponent(location.hash.slice(1));
  show(topics.some(t => t.id === wanted) ? wanted : topics[0].id);
}).catch(e => {article.textContent = 'Không tải được content.json: ' + e.message;});
