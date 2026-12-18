const list = document.querySelector('#topics');
const article = document.querySelector('#article');
const search = document.querySelector('#search');
const status = document.querySelector('#search-status');
let categories = [];
let active = '';
let requestId = 0;
const openCategories = new Set();
const openTopics = new Set();
const cache = new Map();
const norm = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const escapeHTML = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function button(text, className, click, expanded) {
  const el = document.createElement('button');
  el.type = 'button';
  el.textContent = text;
  el.className = className;
  el.addEventListener('click', click);
  if (expanded !== undefined) el.setAttribute('aria-expanded', String(expanded));
  return el;
}
function renderList() {
  const q = norm(search.value.trim());
  list.replaceChildren();
  let matches = 0;
  for (const cat of categories) {
    const filteredTopics = [];
    for (const topic of cat.topics) {
      const matchGroup = norm(cat.title + ' ' + topic.title).includes(q);
      const pages = q && !matchGroup ? topic.pages.filter(p => norm(p.title + ' ' + p.search).includes(q)) : topic.pages;
      if (pages.length) filteredTopics.push({topic, pages});
    }
    if (!filteredTopics.length) continue;
    const catOpen = !!q || openCategories.has(cat.id);
    const catWrap = document.createElement('div');
    catWrap.className = 'category';
    const catBtn = button((catOpen ? '▾ ' : '▸ ') + cat.title, 'category-button', () => {
      openCategories.has(cat.id) ? openCategories.delete(cat.id) : openCategories.add(cat.id);
      renderList();
    }, catOpen);
    catWrap.append(catBtn);
    if (catOpen) {
      const topicsWrap = document.createElement('div');
      topicsWrap.className = 'topic-list';
      for (const {topic, pages} of filteredTopics) {
        const topicKey = cat.id + '/' + topic.id;
        const topicOpen = !!q || openTopics.has(topicKey);
        const topicWrap = document.createElement('div');
        topicWrap.className = 'topic-group';
        topicWrap.append(button((topicOpen ? '▾ ' : '▸ ') + topic.title, 'topic-button', () => {
          openTopics.has(topicKey) ? openTopics.delete(topicKey) : openTopics.add(topicKey);
          renderList();
        }, topicOpen));
        if (topicOpen) {
          const pagesWrap = document.createElement('div');
          pagesWrap.className = 'page-list';
          // Limit search results to keep the DOM responsive even for large knowledge bases.
          const visible = q ? pages.slice(0, 100) : pages;
          for (const page of visible) {
            matches++;
            pagesWrap.append(button(page.title, 'page-button' + (active === page.id ? ' selected' : ''), () => show(page.id)));
          }
          if (q && pages.length > 100) {
            const hint = document.createElement('small');
            hint.textContent = 'Hiển thị 100 trang đầu. Hãy tìm cụ thể hơn.';
            pagesWrap.append(hint);
          }
          topicWrap.append(pagesWrap);
        }
        topicsWrap.append(topicWrap);
      }
      catWrap.append(topicsWrap);
    }
    list.append(catWrap);
  }
  status.textContent = q ? (list.children.length ? 'Kết quả phù hợp (tối đa 100 trang mỗi chủ đề)' : 'Không có kết quả') : '';
}
function findPage(id) {
  for (const cat of categories) for (const topic of cat.topics) {
    const page = topic.pages.find(p => p.id === id);
    if (page) return {cat, topic, page};
  }
  return null;
}
async function show(id) {
  const found = findPage(id);
  if (!found) return;
  const {cat, topic, page} = found;
  active = id;
  openCategories.add(cat.id);
  openTopics.add(cat.id + '/' + topic.id);
  renderList();
  history.replaceState(null, '', '#' + encodeURIComponent(id));
  const thisRequest = ++requestId;
  article.textContent = 'Đang tải trang...';
  try {
    if (!cache.has(id)) {
      const response = await fetch(page.url);
      if (!response.ok) throw new Error('HTTP ' + response.status);
      cache.set(id, await response.json());
    }
    if (thisRequest !== requestId) return;
    const data = cache.get(id);
    // Only trusted repository contributors should edit Markdown; rendered HTML is not sanitized.
    article.innerHTML = '<div class="breadcrumb">' + [cat.title, topic.title, page.title].map(escapeHTML).join(' / ') + '</div>' + data.html;
  } catch (error) {
    if (thisRequest === requestId) article.textContent = 'Không tải được trang: ' + error.message;
  }
}
search.addEventListener('input', renderList);
window.addEventListener('hashchange', () => {
  const id = decodeURIComponent(location.hash.slice(1));
  if (findPage(id)) show(id);
});
fetch('./index.json').then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(data => {
  categories = data;
  const first = categories.flatMap(c => c.topics.flatMap(t => t.pages))[0];
  if (!first) { article.textContent = 'Chưa có nội dung.'; return; }
  const wanted = decodeURIComponent(location.hash.slice(1));
  show(findPage(wanted) ? wanted : first.id);
}).catch(e => { article.textContent = 'Không tải được index.json: ' + e.message; });
