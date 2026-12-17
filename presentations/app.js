(() => {
'use strict';
const lab = window.QA_LAB;
const course = Array.isArray(window.QA_COURSE) ? window.QA_COURSE : [];
const view = document.querySelector('#view');
const main = document.querySelector('#main-content');
const dialog = document.querySelector('#search-dialog');
const search = document.querySelector('#search-input');
const results = document.querySelector('#search-results');
const root = document.documentElement;
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

const make = (tag, name, value) => {
  const node = document.createElement(tag); if(name) node.className=name;
  if(value!==undefined) node.textContent=String(value); return node;
};
const adding = (parent, ...nodes) => { parent.append(...nodes.filter(Boolean)); return parent; };
const getStore=(key,fallback) => {try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const putStore=(key,value) => {try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
const progress = getStore('qa-edition-progress', {});
let current = {}, first = true;
const label = (n) => String(n).padStart(2,'0');
function themeName(){return root.dataset.theme || 'dark'}
function updateTheme(){
  const dark=themeName()==='dark';
  const el=document.querySelector('#theme-toggle');
  const value=dark?'Включить светлую тему':'Включить тёмную тему';
  el.setAttribute('aria-label',value); el.title=value;
  document.querySelector('meta[name=theme-color]').content=dark?'#0b1016':'#f6f8fa';
}
document.querySelector('#theme-toggle').addEventListener('click',()=>{
  root.dataset.theme=themeName()==='dark'?'light':'dark';
  try{localStorage.setItem('qa-edition-theme',root.dataset.theme)}catch{}
  updateTheme();
});

updateTheme();
const link=(href, cls, value) => {const node=make('a',cls,value);node.href=href;return node};
const btn=(cls, value, click) => {const n=make('button',cls,value);n.type='button';n.onclick=click;return n};
const dest=(mod,n,mode='') => '#/'+encodeURIComponent(mod.id)+(n?'/'+n+(mode?'/'+mode:''):'');
const slideName=(s,i)=>String(s?.title||'').trim() || 'Слайд '+(i+1);
const moduleName = m => String(m.title || 'Учебный блок').replace(/^Блок\s*\d+\s*[:.\-–—]?\s*/i,'') || m.title;
const groups = [
  {name:'Основа',en:'01 / FOUNDATION',ids:[0,1,2,3],desc:'Базовые понятия, платформы, процессы и тест-дизайн.'},
  {name:'Инструменты',en:'02 / TOOLKIT',ids:[4,5,6,7],desc:'Нефункциональное тестирование, API, данные и автоматизация.'},
  {name:'Практика',en:'03 / PRACTICE',ids:[8,9],desc:'Тестирование от начала до конца и профессиональный рост.'},
  {name:'ИИ в работе',en:'04 / AI LAB',ids:[10],desc:'Агенты, SDD и практический сценарий от спецификации до проверок.'}
];
const diagram = `<svg viewBox="0 0 400 288" xmlns="http://www.w3.org/2000/svg" fill="none" role="img" aria-label="Схема маршрута от требования до результата">
<defs><pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.2" fill="currentColor" opacity=".22"/></pattern></defs>
<rect x="1" y="1" width="398" height="286" rx="3" stroke="currentColor" opacity=".38"/><rect x="14" y="14" width="372" height="260" fill="url(#dots)"/>
<path d="M43 194h67c22 0 35-14 35-35V97c0-17 10-27 27-27h70c19 0 34 15 34 34v37c0 14 11 25 25 25h50" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="route-draw"/>
<path d="M145 148h65c19 0 35 16 35 35s16 35 35 35h69" stroke="currentColor" opacity=".55" stroke-width="1.5" stroke-dasharray="4 6"/>
<circle cx="43" cy="194" r="9" fill="var(--hero-art)" stroke="currentColor" stroke-width="2"/><circle cx="145" cy="148" r="8" fill="var(--hero-art)" stroke="currentColor" stroke-width="2"/><circle cx="276" cy="126" r="8" fill="var(--hero-art)" stroke="currentColor" stroke-width="2"/><rect x="341" y="155" width="22" height="22" rx="4" fill="currentColor"/><path d="m347 166 3 3 7-7" stroke="var(--hero-art)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="343" y="211" width="14" height="14" rx="2" fill="var(--hero-art)" stroke="currentColor" opacity=".7"/>
<g fill="currentColor" font-family="monospace" font-size="9.5" letter-spacing="1"><text x="30" y="223">ВХОД</text><text x="177" y="59">ПРОВЕРКА</text><text x="312" y="150">PASS</text><text x="305" y="236">FAIL</text><text x="28" y="34" opacity=".65">FIG. 01</text></g></svg>`;
function readRoute(){
  const bits=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);
  let id;try{id=decodeURIComponent(bits[0]||'')}catch{}
  const mod=course.find(m=>String(m.id)===id);
  const count=mod?.slides?.length || 0;
  const n=mod && /^\d+$/.test(bits[1]||'') && count ? Math.min(count,Math.max(1,Number(bits[1]))) : 0;
  return {mod,n,mode:n && ['present','read'].includes(bits[2])?bits[2]:''};
}
function stats(mod){
 const seen=Array.isArray(progress[mod.id]?.seen)?progress[mod.id].seen.length:0;
 const total=mod.slides?.length || 0;
 return seen ? Math.min(seen,total)+' из '+total+' просмотрено' : total+' '+plural(total,['слайд','слайда','слайдов']);
}
function plural(n,forms){const m=n%100,d=n%10;return m>=11&&m<=19?forms[2]:d===1?forms[0]:d>=2&&d<=4?forms[1]:forms[2]}
function home(){
  const art=make('div','hero-art');art.innerHTML=diagram;
  const info=make('div','hero-copy');
  const total=course.reduce((sum,m)=>sum+(m.slides?.length||0),0);
  const kicker=make('div','hero-kicker');adding(kicker,make('span','status-dot'),make('span','eyebrow','QA LAB / учебная лаборатория'));
  const title=make('h1','hero-title');adding(title,make('span','','Тестирование'),make('span','hero-title-bottom','ПО.'));
  adding(info,kicker,title,make('p','hero-intro','От первой проверки до полного цикла: презентации по тестированию, которые можно читать и показывать прямо в браузере.'));
  const actions=make('div','hero-actions');
  if(course[0]?.slides?.length) actions.append(link(dest(course[0],1),'primary','Начать курс  ↗'));
  const resume=getStore('qa-edition-resume',null);
  const resumeMod=course.find(m=>String(m.id)===String(resume?.id));
  if(resumeMod?.slides?.[resume?.n-1]) actions.append(link(dest(resumeMod,resume.n),'hero-resume','Продолжить с блока '+resumeMod.id+'  →'));
  const ai=course.find(m=>m.id==='11');
  if(ai) actions.append(link(dest(ai),'secondary','Новый блок: ИИ в работе  ↗'));
  adding(info,actions);
  const hero=adding(make('section','hero'),info,art);
  const summary=make('div','home-bar');
  adding(summary,make('span','eyebrow','Программа обучения'),make('span','meta',course.length+' '+plural(course.length,['блок','блока','блоков'])+' / '+total+' '+plural(total,['слайд','слайда','слайдов'])));
  const section=adding(make('section','module-index'),summary);
  const activeGroups=groups.map(g=>({...g,mods:g.ids.map(i=>course[i]).filter(Boolean)})).filter(g=>g.mods.length);
  if(course.length>11) activeGroups.push({name:'Дополнительно',en:'05 / EXTRA',desc:'Дополнительные материалы курса.',mods:course.slice(11)});
  activeGroups.forEach(g=>{
    const stack=make('section','track');
    const header=adding(make('div','track-heading'),make('p','eyebrow',g.en),make('h2','',g.name),make('p','',g.desc));
    const grid=make('div','module-grid');
    g.mods.forEach(mod=>{
      const card=link(dest(mod),'module-card','');
      const meta=adding(make('div','module-top'),make('span','module-number',mod.id),make('span','card-arrow','↗'));
      adding(card,meta,make('h3','',moduleName(mod)),lab?.cover(mod.id,true),make('p','module-card-meta',stats(mod)));
      grid.append(card);
    });
    adding(stack,header,grid);section.append(stack);
  });
  return [hero,section];
}
function breadcrumb(mod,n){
 const crumb=make('nav','breadcrumbs');crumb.setAttribute('aria-label','Навигация по курсу');
 adding(crumb,link('#/','','Все блоки'),make('span','crumb-sep','/'));
 if(n) adding(crumb,link(dest(mod),'','Блок '+mod.id),make('span','crumb-sep','/'),make('span','','Слайд '+n));
 else crumb.append(make('span','','Блок '+mod.id));
 return crumb;
}
function outline(mod,n=0){
 const list=make('ol','outline-list');
 mod.slides?.forEach((slide,i)=>{
   const section=(mod.sections||[]).find(q=>Number(q?.start)===i+1);
   if(section?.title) list.append(make('li','section-marker',section.title));
   const a=link(dest(mod,i+1),'outline-item','');
   adding(a,make('span','outline-num',label(i+1)),make('span','outline-name',slideName(slide,i)),make('span','outline-arrow','↗'));
   if(i+1===n) a.setAttribute('aria-current','page');
   list.append(adding(make('li'),a));
 });
 return list;
}
function modulePage(mod){
 const intro=make('div','module-lead');
 adding(intro,make('p','eyebrow','Программа / Блок '+mod.id),make('h1','module-title',moduleName(mod)));
 if(mod.subtitle && mod.subtitle!==mod.title) intro.append(make('p','module-subtitle',mod.subtitle));
 if(Array.isArray(mod.topics)&&mod.topics.some(t=>typeof t==='string')){const topics=make('ul','module-topics');mod.topics.filter(t=>typeof t==='string').slice(0,10).forEach(topic=>topics.append(make('li','',topic)));intro.append(topics);}
 const slides=mod.slides||[];
 const a=make('div','action-row');
 if(slides.length){
  const next=Math.max(1,Math.min(slides.length,progress[mod.id]?.last||1));
  adding(a,link(dest(mod,next),'primary',next>1?'Продолжить  ↗':'Открыть слайд 01  ↗'),link(dest(mod,1,'present'),'secondary','Показ слайдов'),link(dest(mod,1,'read'),'secondary','Читать целиком'));
 }
 intro.append(a);
 const toc=adding(make('section','module-outline'),adding(make('div','module-outline-head'),make('h2','','Содержание'),make('span','meta',stats(mod))),outline(mod));
 return [breadcrumb(mod),intro,toc];
}
function isLocal(value){
 if(typeof value!=='string' || !/^(?:\.\/)?assets\/[\w%.\/-]+$/u.test(value)) return false;
 try {const path=decodeURIComponent(value);return !path.split('/').some(x=>x==='..') && !path.includes('\\')} catch {return false}
}
const courseAsset=(url)=>root.dataset.courseRoot==='repo'?'./presentations/'+url.replace(/^\.\//,''):url;
const imageOpen=(url)=>{if(isLocal(url)) {const win=window.open(courseAsset(url),'_blank','noopener,noreferrer'); if(win) win.opener=null}};
function paragraphs(block){
 let list=block.paragraphs;
 if(!Array.isArray(list)) list=block.text?[{text:block.text,level:0}]:[];
 const role=['lead','callout','diagram'].includes(block.role)?' role-'+block.role:'';
 const flow=make('div','paragraph-flow'+role);
 const addText=(node,record,value)=>{
  if(typeof record.href==='string' && /^https?:\/\//i.test(record.href)){
   try{const parsed=new URL(record.href);if(!parsed.username&&!parsed.password){const external=link(parsed.href,'',value);external.target='_blank';external.rel='noopener noreferrer';node.append(external);return node;}}catch{}
  }
  if (!/^https?:/i.test(value) && !value.includes('\n') && !/[{}<>]/.test(value)) {
   const split=value.match(/^(.{2,48}?)\s+(?:[—–]|-)\s+(.+)$/) || value.match(/^([A-ZА-ЯЁ][^:;.!?]{1,37}):\s+(.+)$/);
   if(split && !/^https?$/i.test(split[1])) {
     node.append(make('strong','lab-term',split[1]),value.slice(split[1].length));return node;
   }
  }
  node.textContent=value;return node;
 };
 let pList=null;
 list.forEach(p=>{
   const record=typeof p==='string'?{text:p}:p||{};
   const str=String(record.text||'').trim();
   if(!str) return;
   const level=Math.max(0,Math.min(4,Number(record.level)||0));
   const bullet=record.bullet===true||level>0||/^[•●▪◦]\s*/.test(str);
   if(bullet){
     if(!pList){pList=make('ul','bullets');flow.append(pList);}
     const item=addText(make('li'),record,str.replace(/^[•●▪◦]\s*/,''));item.style.setProperty('--indent',Math.max(0,level-1));pList.append(item);
   }else{
     pList=null;flow.append(addText(make('p'),record,str));
   }
 });
 return flow;
}
function paintBlock(block){
 if(!block || typeof block!=='object') return null;
 if(block.type==='image'){
   if(!isLocal(block.src)) return null;
   const im=make('img');im.src=courseAsset(block.src);im.alt=block.alt||'Иллюстрация из презентации';im.loading='lazy';im.decoding='async';
   im.addEventListener('error',()=>{const el=im.closest('figure');el?.classList.add('media-failure');im.replaceWith(make('p','','Не удалось загрузить иллюстрацию.'));});
   const open=btn('figure-open','Увеличить ↗',()=>imageOpen(block.src));open.setAttribute('aria-label','Увеличить иллюстрацию (откроется новая вкладка)');
   return adding(make('figure','slide-figure'),im,open);
 }
 if(block.type==='table' && Array.isArray(block.rows)){
  const scroll=make('div','table-scroll');scroll.tabIndex=0;scroll.setAttribute('aria-label','Таблица');
  const table=make('table','slide-table');const body=make('tbody');
  block.rows.forEach((row,i)=>{
   if(!Array.isArray(row))return;
   const tr=make('tr');
   row.forEach(value=>{
     const cell=make(i===0?'th':'td','',Array.isArray(value)?value.join('\n'):value?.text??value??'');if(i===0)cell.scope='col';
     tr.append(cell);
   });
   body.append(tr);
  });
  return adding(scroll,adding(table,body));
 }
 if(block.type==='quote')return make('blockquote','slide-quote',block.text||'');
 if(block.type==='code'||block.role==='code') return adding(make('pre','slide-code'),make('code','',block.text||(block.paragraphs||[]).map(p=>p?.text??p).join('\n')));
 return paragraphs(block);
}
function article(mod,n){
 const data=mod.slides[n-1];const blocks=Array.isArray(data?.blocks)?data.blocks:[];
 const kind=['cover','agenda','practice','reference','diagram'].includes(data?.kind)?' kind-'+data.kind:'';
 const key=mod.id+'/'+n;
 const def=lab?.specs[key];
 const header=adding(make('header','slide-heading'),make('p','eyebrow','БЛОК '+mod.id+' / СЛАЙД '+label(n)),make('h1','slide-title',slideName(data,n-1)));
 const content=make('div','slide-content');
 const visual=make('div','lab-visual');
 const visualBody=make('div','lab-visual-body');
 const source=[];
 const isProtected=mod.id==='02';
 const normalized = s => String(s||'').trim().replace(/\s+/g,' ').toLowerCase();
 const mark=(node,b)=>{
   if(node && b.type==='image' && !isProtected) {
      node.classList.add('lab-source-media');
      if(b.width && b.height && b.height > b.width*1.1) node.classList.add('lab-source-tall');
   }
   return node;
 };
 blocks.forEach(b=>{
   if(b?.type==='text' && b.role==='title' && Array.isArray(b.paragraphs) && normalized(b.paragraphs.map(p=>p?.text??p).join(' '))===normalized(data.title)) return;
   const node=paintBlock(b);if(!node || !node.childNodes.length)return;
   if(b?.type==='image' && def){source.push(mark(node,b));return;}
   content.append(mark(node,b));
 });
 let tip;
 if(key==='01/8'){
   tip=adding(make('aside','lab-note'),make('div','lab-kicker','КЛЮЧЕВАЯ МЫСЛЬ'),make('strong','','QA улучшает процесс. QC проверяет качество продукта.'),make('p','','Тестирование даёт команде сведения о том, как работает продукт.'));
 }
 if(def) visualBody.append(lab.diagram(def,{make,adding}));
 else if(kind.trim()==='kind-cover') {const cover=lab?.cover(mod.id);if(cover)visualBody.append(cover);}
 if(visualBody.childNodes.length){
   visual.append(visualBody);
   if(source.length){
     const details=make('details','lab-source-toggle');
     details.append(make('summary','','Схема или картинка из исходной презентации'));
     adding(details,...source);visual.append(details);
   }
 }
 if(tip)content.prepend(tip);
 const hasVisual=!!visual.childNodes.length, hasContent=!!content.childNodes.length;
 const article=make('article','slide-article'+kind+(hasVisual?' has-lab-visual':'')+(isProtected?' protected-media':''));
 const body=make('div','lab-slide-grid'+(hasVisual&&hasContent?' split':''));
 if(hasVisual)body.append(visual);
 if(hasContent)body.append(content);
 return adding(article,header,body);
}
function topSlideControls(mod,n,mode){
 const toolbar=make('div','slide-toolbar');
 const row=make('div','reading-controls');const count=mod.slides.length;
 const indicator=make('span','slide-count',label(n)+' / '+label(count));
 indicator.setAttribute('aria-label','Слайд '+n+' из '+count);
 const active=mode==='present';
 adding(row,indicator,link(dest(mod,n,active?'':'present'),'secondary compact',active?'Выйти из показа':'Режим показа'));
 adding(toolbar,breadcrumb(mod,n),row);
 return toolbar;
}
function navSlide(mod,n,mode){
 const nav=make('nav','slide-pager');nav.setAttribute('aria-label','Переход между слайдами');
 const prev=n>1?link(dest(mod,n-1,mode),'secondary','←  Назад'):null;
 const next=n<mod.slides.length?link(dest(mod,n+1,mode),'primary','Далее  →'):null;
 const nx=course[course.indexOf(mod)+1];
 adding(nav,prev||link(dest(mod),'secondary','←  К содержанию'),next||(nx?link(dest(nx),'primary','Следующий блок  ↗'):link('#/','primary','К программе  ↗')));
 return nav;
}
function slidePage(mod,n,mode){
 const seen=new Set(progress[mod.id]?.seen||[]);seen.add(n);
 progress[mod.id]={seen:[...seen],last:n};putStore('qa-edition-progress',progress);putStore('qa-edition-resume',{id:mod.id,n});
 const bar=make('div','slide-progress');const fill=make('div');fill.style.width=(n/mod.slides.length*100)+'%';bar.setAttribute('aria-hidden','true');bar.append(fill);
 const active=mode==='present',read=mode==='read';
 const wrap=make('div','reader-layout'+(active?' presentation':'')+(read?' continuous':''));
 if(!active&&!read){
   const side=make('aside','sidebar');
   const details=make('details','side-details');details.open=matchMedia('(min-width: 901px)').matches;
   adding(details,make('summary','eyebrow','Содержание блока'),outline(mod,n));
   side.append(details);wrap.append(side);
 }
 const screen=make('div','reader-screen');
 if(read){
  const top=adding(make('div','continuous-intro'),make('p','eyebrow','Режим чтения'),make('h1','',moduleName(mod)),link(dest(mod,n),'secondary','Вернуться к слайдам'),btn('secondary','Печать блока',()=>window.print()));
  screen.append(top);
  mod.slides.forEach((_,i)=>{const item=article(mod,i+1);item.id='slide-'+(i+1);screen.append(item)});
 }else{adding(screen,article(mod,n),navSlide(mod,n,mode))}
 wrap.append(screen);
 return [topSlideControls(mod,n,mode),bar,wrap];
}
function render(){
 const next=readRoute();
 const previous=current;
 const change=()=>{
   current=next;
   document.body.classList.toggle('is-presentation',next.mode==='present');
   document.body.classList.toggle('is-reading',next.mode==='read');
   view.className='page '+(!next.mod?'home-view':next.n?'reader-view':'module-view');
   let content;
   if(!course.length) content=[adding(make('section','empty-state'),make('h1','','Материалы курса'),make('p','','Содержание пока не загрузилось. Попробуйте обновить страницу.'))];
   else content=next.mod?(next.n?slidePage(next.mod,next.n,next.mode):modulePage(next.mod)):home();
   view.replaceChildren(...content);
   document.title=next.mod?(next.n?slideName(next.mod.slides[next.n-1],next.n-1)+' · ':'')+moduleName(next.mod)+' · QA / Практикум':'QA / Практикум по тестированию';
   window.scrollTo(0,0);
   if(!first) main.focus({preventScroll:true});
   if(next.mode==='read' && next.n>1)requestAnimationFrame(()=>document.getElementById('slide-'+next.n)?.scrollIntoView());
   first=false;
 };
 if(!first && !motion.matches && typeof document.startViewTransition==='function' && previous.mode!=='read' && next.mode!=='read')document.startViewTransition(change);
 else change();
}
const normalized = str=>String(str||'').toLocaleLowerCase('ru').replaceAll('ё','е').replace(/\s+/g,' ').trim();
const textOf = b => {
 if (b?.type==='image') return '';
 if (b?.type==='table') return (b.rows||[]).flat().map(cell=>cell?.text??String(cell??'')).join(' ');
 if (Array.isArray(b?.paragraphs)) return b.paragraphs.map(p=>p?.text??p).join(' ');
 return b?.text||'';
};
const searchIndex=course.flatMap(mod=>mod.slides?.map((s,i)=>{
 const label=slideName(s,i);const body=(s.blocks||[]).map(textOf).join(' ').replace(/\s+/g,' ').trim();
 return {mod,i,label,body,titleNorm:normalized(label),modNorm:normalized(moduleName(mod)),bodyNorm:normalized(body)};
})||[]);
function searchRender(){
 const needle=normalized(search.value);results.replaceChildren();
 if(needle.length<2){results.append(make('p','search-hint','Введите хотя бы два символа. Поиск работает по названиям и тексту слайдов.'));return;}
 const keys=needle.split(' ');
 const ranked=searchIndex.map(x=>{
   const score=keys.reduce((sum,k)=>sum+(x.titleNorm.includes(k)?12:x.modNorm.includes(k)?4:x.bodyNorm.includes(k)?1:-1000),0);
   return {...x,score};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
 results.append(make('p','search-hint',ranked.length?'Найдено: '+ranked.length+(ranked.length>30?' · показаны первые 30':''):'Совпадений нет. Попробуйте другое слово.'));
 ranked.slice(0,30).forEach(x=>{
   const at=x.bodyNorm.indexOf(keys[0]);const start=Math.max(0,at-35);const excerpt=x.body.slice(start,start+135);
   const d=link(dest(x.mod,x.i+1),'search-hit','');
   adding(d,make('span','eyebrow','Блок '+x.mod.id+' / слайд '+label(x.i+1)),make('strong','',x.label));
   if(excerpt) d.append(make('span','search-excerpt',(start?'…':'')+excerpt+(x.body.length>start+135?'…':'')));
   d.addEventListener('click',()=>dialog.close());results.append(d);
 });
}
function openSearch(){if(!dialog.open){dialog.showModal();searchRender();search.focus();search.select();}}
document.querySelector('#search-open').onclick=openSearch;
document.querySelector('#search-close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()}});
search.addEventListener('input',searchRender);
search.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();dialog.close();return;}if(e.key==='Enter'){const hit=results.querySelector('.search-hit');if(hit){e.preventDefault();hit.click()}}});
document.addEventListener('keydown', e=>{
 if ((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==='k'){e.preventDefault();openSearch();return;}
 if (dialog.open||!current.n||current.mode==='read'||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.target.closest?.('input,textarea,select,[contenteditable],.table-scroll')) return;
 const {mod,n,mode}=current;
 if(e.key==='Escape' && mode==='present'){ e.preventDefault();location.hash=dest(mod,n);return; }
 const step=e.key==='ArrowRight'||e.key==='PageDown'?1:e.key==='ArrowLeft'||e.key==='PageUp'?-1:0;
 if(step && n+step>=1 && n+step<=mod.slides.length){e.preventDefault();location.hash=dest(mod,n+step,mode);}
});
window.addEventListener('hashchange',()=>{if(location.hash!=='#main-content')render()});
render();
})();
