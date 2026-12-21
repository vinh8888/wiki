const list=document.querySelector('#topics'), article=document.querySelector('#article'), search=document.querySelector('#search'), status=document.querySelector('#search-status');
let categories=[],active='',requestId=0;
const openCategories=new Set(),openTopics=new Set(),cache=new Map();
const norm=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const escapeHTML=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function button(text,cls,click,expanded){const b=document.createElement('button');b.type='button';b.textContent=text;b.className=cls;b.addEventListener('click',click);if(expanded!==undefined)b.setAttribute('aria-expanded',String(expanded));return b;}
function renderList(){
 const q=norm(search.value.trim());list.replaceChildren();
 for(const cat of categories){
  const matched=[];
  for(const topic of cat.topics){
   const groupMatch=!!q&&norm(cat.title+' '+topic.title).includes(q);
   const pages=q&&!groupMatch?topic.pages.filter(p=>norm(p.title+' '+p.search).includes(q)):topic.pages;
   if(pages.length)matched.push({topic,pages});
  }
  if(!matched.length)continue;
  const catOpen=!!q||openCategories.has(cat.id),wrap=document.createElement('div');wrap.className='category';
  wrap.append(button((catOpen?'▾ ':'▸ ')+cat.title,'category-button',()=>{openCategories.has(cat.id)?openCategories.delete(cat.id):openCategories.add(cat.id);renderList();},catOpen));
  if(catOpen){const topicsWrap=document.createElement('div');topicsWrap.className='topic-list';
   for(const {topic,pages} of matched){const key=cat.id+'/'+topic.id,topicOpen=!!q||openTopics.has(key),group=document.createElement('div');group.className='topic-group';
    // A level-2 Markdown leaf opens directly, while a folder expands.
    if(topic.pages.length===1 && topic.pages[0].id===cat.id+'/'+topic.id){
      group.append(button(topic.title,'topic-button'+(active===topic.pages[0].id?' selected':''),()=>show(topic.pages[0].id)));
    }else{
      group.append(button((topicOpen?'▾ ':'▸ ')+topic.title,'topic-button',()=>{openTopics.has(key)?openTopics.delete(key):openTopics.add(key);renderList();},topicOpen));
      if(topicOpen){const pagesWrap=document.createElement('div');pagesWrap.className='page-list';for(const p of (q?pages.slice(0,100):pages))pagesWrap.append(button(p.title,'page-button'+(active===p.id?' selected':''),()=>show(p.id)));
       if(q&&pages.length>100){const note=document.createElement('small');note.textContent='Chỉ hiển thị 100 kết quả đầu tiên';pagesWrap.append(note);}group.append(pagesWrap);}
    }topicsWrap.append(group);
   }wrap.append(topicsWrap);
  }list.append(wrap);
 }
 if(status)status.textContent=q?(list.children.length?'Kết quả tìm kiếm':'Không có kết quả'):'';
}
function findPage(id){for(const cat of categories)for(const topic of cat.topics){const page=topic.pages.find(p=>p.id===id);if(page)return {cat,topic,page};}return null;}
async function show(id){const found=findPage(id);if(!found)return;const {cat,topic,page}=found;active=id;openCategories.add(cat.id);openTopics.add(cat.id+'/'+topic.id);renderList();history.replaceState(null,'','#'+encodeURIComponent(id));const token=++requestId;article.textContent='Đang tải trang...';
 try{if(!cache.has(id)){const r=await fetch(page.url);if(!r.ok)throw Error('HTTP '+r.status);cache.set(id,await r.json());}if(token!==requestId)return;article.innerHTML='<div class="breadcrumb">'+[cat.title,topic.title,page.title].map(escapeHTML).join(' / ')+'</div>'+cache.get(id).html;}
 catch(e){if(token===requestId)article.textContent='Không tải được trang: '+e.message;}}
search.addEventListener('input',renderList);
window.addEventListener('hashchange',()=>{const id=decodeURIComponent(location.hash.slice(1));if(findPage(id))show(id);});
fetch('./index.json').then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json();}).then(data=>{categories=data;const first=categories.flatMap(c=>c.topics.flatMap(t=>t.pages))[0];if(!first){article.textContent='Chưa có nội dung';return;}const wanted=decodeURIComponent(location.hash.slice(1));show(findPage(wanted)?wanted:first.id);}).catch(e=>article.textContent='Không tải được index.json: '+e.message);
