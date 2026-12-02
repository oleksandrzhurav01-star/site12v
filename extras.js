// ===== НАЛАШТУВАННЯ — міняйте тут =====
const EXTRA={
  telegram:'+380507108842',   // номер з + або ім'я користувача без @ (напр. 'shop12v')
  sale:{},                    // акції: {'Точна назва товару': стара_ціна}
  news:[]                     // новинки: ['Точна назва товару']
};
const SLUG={"Автоакустика": "avtoakustyka", "Магнітоли та мультимедіа": "avtomagnitoly", "Сигналізації": "syhnalizatsii", "Сабвуфери": "sabvufery", "Сабвуфери (динаміки)": "sabvufery-dynamiky", "Підсилювачі": "pidsylyuvachi", "Відеореєстратори": "videoreiestratory", "Дзеркала-реєстратори": "dzerkala-reiestratory", "Камери та монітори": "kamery-monitory", "Ксенон і LED": "ksenon-led", "Парктроніки": "parktroniky", "Навігатори": "navihatory", "Антирадари": "antyradary", "Шумоізоляція": "shumoizolyatsiya", "Кабелі та аксесуари": "kabeli-aksesuary", "Рамки та перехідники": "ramky-perekhidnyky"};
(function(){
const g=id=>document.getElementById(id)||document.createElement('div'),has=id=>!!document.getElementById(id),q1=s=>document.querySelector(s);
const LS=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const SV=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let fav=LS('fav12v',[]),cmp=LS('cmp12v',[]),rec=LS('rec12v',[]),lang=LS('lang12v','ua'),theme=LS('theme12v','light'),pk='';
const PS=24,tgUrl='https://t.me/'+EXTRA.telegram;
S.sc=U.get('sc')||'';S.sp={};S.page=1;if(window.PAGE_CAT)S.cat=window.PAGE_CAT;
const mq=(p,q)=>q.toLowerCase().split(/\s+/).filter(Boolean).every(w=>(p.n+' '+p.d+' '+p.c).toLowerCase().includes(w)||p.t.includes(nz(w)));
const thumb=p=>p.h?`<img src="${pimg(p)}" alt="">`:(ICONS[p.c]||'⚡');
// ---------- фільтрація ----------
window.pass=function(p,skip){
  if(S.cat&&p.c!==S.cat)return false;if(S.sc&&p.sc!==S.sc)return false;
  if(S.q&&!mq(p,S.q))return false;
  if(skip!=='brand'&&S.brands.size&&!S.brands.has(p.b))return false;
  if(S.min!==''&&(p.p==null||p.p<+S.min))return false;if(S.max!==''&&(p.p==null||p.p>+S.max))return false;
  if(S.photo&&!p.h)return false;if(S.hasp&&p.p==null)return false;
  for(const l in S.sp){if(!S.sp[l].size)continue;const r=(p.sp||[]).find(x=>x[0]===l);if(!r||!S.sp[l].has(r[1]))return false}
  return true;
};
// ---------- картка ----------
window.card=function(p){
  const ic=ICONS[p.c]||'⚡',sl=EXTRA.sale[p.n],nw=EXTRA.news.includes(p.n);
  const tags=(p.sp||[]).filter(s=>!/потужн/i.test(s[0])).slice(0,2).map(s=>`<span>${esc(s[0])}: ${esc(s[1])}</span>`).join('');
  const bd=(sl&&p.p?`<b class="bdg sale">−${Math.round((1-p.p/sl)*100)}%</b>`:'')+(nw?'<b class="bdg new">Новинка</b>':'');
  const on=(a,i)=>a.includes(i)?' on':'';
  return `<div class="card">${bd}<div class="acts"><button data-fav="${p.i}" class="${on(fav,p.i)}" title="Обране">♥</button><button data-cmp="${p.i}" class="${on(cmp,p.i)}" title="Порівняти">⚖</button><button data-qv="${p.i}" title="Швидкий перегляд">👁</button></div><a class="ico${p.h?'':' noph'}" href="product.html?id=${p.i}">${p.h?`<img src="${pimg(p)}" alt="" loading="lazy" onerror="this.replaceWith('${ic}')">`:ic}</a><div class="cat">${p.c}</div><a class="name" href="product.html?id=${p.i}">${esc(p.n)}</a>${window.ratingBadge?ratingBadge(p.n):''}<div class="tags">${tags}</div>${sl?`<s class="old">${sl} ${CONFIG.currency}</s>`:''}${price(p)}<button class="btn" data-add="${p.i}">У кошик</button></div>`;
};
// ---------- рендер зі сторінками, підкатегоріями і характеристиками ----------
window.chips=function(){
  const c=[];if(S.cat&&!window.PAGE_CAT)c.push(['cat',S.cat]);if(S.sc)c.push(['sc',S.sc]);if(S.q)c.push(['q','«'+S.q+'»']);S.brands.forEach(b=>c.push(['b:'+b,b]));
  for(const l in S.sp)S.sp[l].forEach(v=>c.push(['f:'+l+'|'+v,l+': '+v]));
  if(S.min!==''||S.max!=='')c.push(['price',`Ціна: ${S.min||'0'}–${S.max||'∞'} ${CONFIG.currency}`]);if(S.photo)c.push(['photo','З фото']);if(S.hasp)c.push(['hasp','З ціною']);
  g('active').innerHTML=c.map(x=>`<button class="achip" data-rm="${esc(x[0])}">${esc(x[1])} ✕</button>`).join('');
};
function subs(){
  const m={};if(S.cat)PRODUCTS.filter(p=>p.c===S.cat&&p.sc).forEach(p=>m[p.sc]=(m[p.sc]||0)+1);
  const ks=Object.keys(m);g('subcats').innerHTML=ks.length>1?[['','Усі'],...ks.map(k=>[k,k])].map(([k,n])=>`<button class="chip${k===S.sc?' on':''}" data-sc="${esc(k)}">${esc(n)}${k?` <small>${m[k]}</small>`:''}</button>`).join(''):'';
}
function facets(){
  const el=g('facets');if(!S.cat){el.innerHTML='';return}
  const m={};PRODUCTS.filter(p=>p.c===S.cat&&(!S.sc||p.sc===S.sc)).forEach(p=>(p.sp||[]).forEach(([l,v])=>{if(/потужн|модель|наявн/i.test(l))return;m[l]=m[l]||{};m[l][v]=(m[l][v]||0)+1}));
  el.innerHTML=Object.keys(m).filter(l=>{const n=Object.keys(m[l]).length;return n>=2&&n<=8}).slice(0,4).map(l=>`<div class="fblock"><h4>${esc(l)}</h4>${Object.entries(m[l]).map(([v,n])=>`<label class="chk"><input type="checkbox" data-fl="${esc(l)}" data-fv="${esc(v)}"${S.sp[l]&&S.sp[l].has(v)?' checked':''}> ${esc(v)} <small>${n}</small></label>`).join('')}</div>`).join('');
}
function pager(n){
  const el=g('pager');if(n<2){el.innerHTML='';return}
  const c=S.page,s=new Set([1,n,c,c-1,c+1,c-2,c+2].filter(x=>x>=1&&x<=n)),a=[...s].sort((x,y)=>x-y);let h=`<button data-pg="${c-1}"${c<2?' disabled':''}>‹</button>`,l=0;
  a.forEach(x=>{if(x-l>1)h+='<span>…</span>';h+=`<button data-pg="${x}"${x===c?' class="on"':''}>${x}</button>`;l=x});
  el.innerHTML=h+`<button data-pg="${c+1}"${c>=n?' disabled':''}>›</button>`;
}
let sig='';
window.render=function(){
  const s=JSON.stringify([S.cat,S.sc,S.q,[...S.brands],S.min,S.max,S.photo,S.hasp,S.sort,Object.entries(S.sp).map(([k,v])=>[k,[...v]])]);if(s!==sig){sig=s;S.page=1}
  let list=PRODUCTS.filter(p=>pass(p));const k=S.sort==='asc'?1:-1;
  if(S.sort==='asc'||S.sort==='desc')list=[...list].sort((a,b)=>k*((a.p??1e9*k)-(b.p??1e9*k)));
  if(S.sort==='name')list=[...list].sort((a,b)=>a.n.localeCompare(b.n,'uk'));
  const pages=Math.max(1,Math.ceil(list.length/PS));if(S.page>pages)S.page=pages;
  g('count')&&(g('count').textContent='Знайдено товарів: '+list.length);
  if(g('grid'))g('grid').innerHTML=list.slice((S.page-1)*PS,S.page*PS).map(card).join('')||'<div class="empty">😕 Нічого не знайдено.<br><button class="btn out" id="reset2">Скинути фільтри</button></div>';
  pager(pages);if(g('fApply'))g('fApply').textContent='Показати результати ('+list.length+')';
  chips();brandsUI();tiles();subs();facets();sync();
};
window.reset=function(){S.cat=window.PAGE_CAT||'';S.sc='';S.q='';S.brands.clear();S.sp={};S.min='';S.max='';S.photo=false;S.hasp=false;S.sort='';fill();render()};
if(has('grid')){
  g('grid').insertAdjacentHTML('afterend','<div id="pager" class="pager"></div>');
  g('tiles').insertAdjacentHTML('afterend','<div id="subcats" class="subs"></div>');
  g('reset').insertAdjacentHTML('beforebegin','<div id="facets"></div>');
}

// фото категорії — товар з фото (бажано з ціною) з цієї категорії
const catPic=c=>{const l=PRODUCTS.filter(p=>p.c===c&&p.h);const p=l.find(p=>p.p!=null)||l[0];return p?`<i class="tph"><img src="${pimg(p)}" alt="" loading="lazy" onerror="this.parentNode.textContent='${ICONS[c]||'⚡'}'"></i>`:`<i>${ICONS[c]||'⚡'}</i>`};
window.tiles=function(){g('tiles').innerHTML=[['catalog.html','Усі товари',PRODUCTS.length,'<i>🛒</i>',!window.PAGE_CAT&&!S.cat],...cats.map(c=>[SLUG[c]+'.html',c,PRODUCTS.filter(p=>p.c===c).length,catPic(c),c===S.cat])].map(t=>`<a class="tile${t[4]?' on':''}" href="${t[0]}">${t[3]}<span>${t[1]}</span><small>${t[2]} товарів</small></a>`).join('')};
window.homeTiles=function(){g('homeTiles').innerHTML=cats.map(c=>`<a class="tile big" href="${SLUG[c]}.html">${catPic(c)}<span>${c}</span><small>${PRODUCTS.filter(p=>p.c===c).length} товарів</small></a>`).join('')};
window.sync=function(){if(!has('grid'))return;const u=new URLSearchParams();if(S.cat&&!window.PAGE_CAT)u.set('cat',S.cat);if(S.q)u.set('q',S.q);if(S.sc)u.set('sc',S.sc);if(S.brands.size)u.set('brand',[...S.brands].join(','));if(S.min!=='')u.set('min',S.min);if(S.max!=='')u.set('max',S.max);if(S.photo)u.set('photo','1');if(S.hasp)u.set('price','1');if(S.sort)u.set('sort',S.sort);try{history.replaceState(null,'',u.toString()?'?'+u:location.pathname)}catch(e){}};
const cl=q1('nav a[href="catalog.html"]');
if(cl){const w=document.createElement('div');w.className='dd';cl.parentNode.insertBefore(w,cl);w.appendChild(cl);w.insertAdjacentHTML('beforeend','<div class="ddm">'+cats.map(c=>`<a href="${SLUG[c]}.html">${ICONS[c]||'⚡'} ${c}</a>`).join('')+'</div>')}
if(has('homeTiles'))homeTiles();
// ---------- обране / порівняння / панелі ----------
const r=q1('.right');
if(r)r.insertAdjacentHTML('afterbegin',`<button class="ibtn" id="themeBtn" title="Тема">🌓</button><button class="ibtn" id="langBtn" title="Мова">UA</button><button class="ibtn cartb" data-open="fav" title="Обране">♥<span id="favN">0</span></button><button class="ibtn cartb" data-open="cmp" title="Порівняння">⚖<span id="cmpN">0</span></button>`);
document.body.insertAdjacentHTML('beforeend',`<div id="pshade"></div><aside id="panel"><div class="dh"><b id="pt"></b><button id="pclose">✕</button></div><div id="pbody"></div></aside><div id="qv"><div class="qbox" id="qbox"></div></div><div class="fab"><a href="${vib}" title="Viber">💬</a><a href="${tgUrl}" target="_blank" rel="noopener" title="Telegram">✈</a><a href="${tel}" title="Подзвонити">📞</a></div>`);
function sync2(){
  g('favN').textContent=fav.length;g('cmpN').textContent=cmp.length;
  document.querySelectorAll('[data-fav]').forEach(b=>b.classList.toggle('on',fav.includes(+b.dataset.fav)));
  document.querySelectorAll('[data-cmp]').forEach(b=>b.classList.toggle('on',cmp.includes(+b.dataset.cmp)));
  if(document.body.classList.contains('pan'))fillPanel();
}
function tglFav(i){fav=fav.includes(i)?fav.filter(x=>x!==i):[...fav,i];SV('fav12v',fav);sync2()}
function tglCmp(i){if(cmp.includes(i))cmp=cmp.filter(x=>x!==i);else{if(cmp.length>=4)return toast('Можна порівняти до 4 товарів');cmp=[...cmp,i]}SV('cmp12v',cmp);sync2()}
function fillPanel(){
  const b=g('pbody');
  if(pk==='fav'){g('pt').textContent='Обране';b.innerHTML=fav.map(i=>{const p=PRODUCTS[i];return `<div class="pit"><a class="th" href="product.html?id=${i}">${thumb(p)}</a><div><a href="product.html?id=${i}">${esc(p.n)}</a>${price(p)}<button class="btn" data-add="${i}">У кошик</button> <button class="link" data-fav="${i}">Видалити</button></div></div>`}).join('')||'<p class="pn">Поки нічого немає. Натискайте ♥ на товарах.</p>'}
  else{g('pt').textContent='Порівняння';
    if(!cmp.length){b.innerHTML='<p class="pn">Додайте до 4 товарів кнопкою ⚖.</p>';return}
    const ls=[...new Set(cmp.flatMap(i=>(PRODUCTS[i].sp||[]).map(s=>s[0])))].slice(0,12);
    b.innerHTML=`<div class="cwrap"><table class="ctbl"><tr><th></th>${cmp.map(i=>`<td><a class="th" href="product.html?id=${i}">${thumb(PRODUCTS[i])}</a><a href="product.html?id=${i}">${esc(PRODUCTS[i].n)}</a><br><button class="link" data-cmp="${i}">Прибрати</button></td>`).join('')}</tr><tr><th>Ціна</th>${cmp.map(i=>`<td>${PRODUCTS[i].p==null?'за запитом':PRODUCTS[i].p+' '+CONFIG.currency}</td>`).join('')}</tr><tr><th>Категорія</th>${cmp.map(i=>`<td>${PRODUCTS[i].c}</td>`).join('')}</tr>${ls.map(l=>`<tr><th>${esc(l)}</th>${cmp.map(i=>{const x=(PRODUCTS[i].sp||[]).find(s=>s[0]===l);return `<td>${x?esc(x[1]):'—'}</td>`}).join('')}</tr>`).join('')}</table></div>`}
}
function qv(i){
  const p=PRODUCTS[i];g('qbox').innerHTML=`<button class="qx" id="qclose">✕</button><div class="qph">${thumb(p)}</div><div><div class="cat">${p.c}</div><h3>${esc(p.n)}</h3>${price(p)}<table class="spec">${(p.sp||[]).slice(0,6).map(s=>`<tr><td>${esc(s[0])}</td><td>${esc(s[1])}</td></tr>`).join('')}</table><p class="pn">${esc((p.ds||'').slice(0,160))}…</p><button class="btn pri" data-add="${i}">🛒 У кошик</button> <a class="btn out" href="product.html?id=${i}">Детальніше →</a> <button class="btn out" data-fav="${i}">♥</button></div>`;
  document.body.classList.add('qvo');
}
// ---------- форма замовлення ----------
const tot=has('total')?g('total'):null;
if(tot){
  g('send').insertAdjacentHTML('beforebegin','<a class="btn pri" id="goCheckout" href="checkout.html">✅ Оформити замовлення</a>');
  g('send').className='btn out';g('send').textContent='💬 Замовити через Viber';
  g('send').insertAdjacentHTML('afterend','<button class="btn out" id="sendTg">✈ Замовити через Telegram</button>');}
const v=id=>(g(id).value||'').trim();
window.order=function(){
  let sum=0;const L=Object.keys(cart).map(i=>{const p=PRODUCTS[i],n=cart[i];if(p.p!=null)sum+=p.p*n;return `• ${p.n} × ${n}${p.p==null?' — ціна за запитом':' — '+money(p.p)}`});
  const d=['Ім’я, телефон і місто доставки: '];
  return 'Замовлення з сайту 12 Вольт:\n'+L.join('\n')+'\nРазом: '+money(+sum.toFixed(2))+'\n\n'+d.join('\n');
};
function submit(url){
  const t=order();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Замовлення скопійовано — вставте його в чат')).catch(()=>toast('Не вдалося скопіювати. Подзвоніть нам.'));
  setTimeout(()=>window.open(url,'_blank'),700);
}
if(tot){g('send').onclick=()=>submit(vib);g('sendTg').onclick=()=>submit(tgUrl)}
// ---------- пошук: підказки ----------
const qi=document.getElementById('q'),sb=q1('.searchbar');
if(has('hsForm'))g('hsForm').onsubmit=e=>{if(!qi.value.trim()){e.preventDefault();location.href='catalog.html'}};
if(qi&&sb){sb.insertAdjacentHTML('beforeend','<div id="sug" class="sug"></div>');const sg=g('sug');
  qi.addEventListener('input',()=>{const t=qi.value.trim();if(t.length<2){sg.style.display='none';return}
    sg.innerHTML=PRODUCTS.filter(p=>mq(p,t)).slice(0,6).map(p=>`<a href="product.html?id=${p.i}"><span class="th">${thumb(p)}</span>${esc(p.n)}<small>${p.p!=null?p.p+' '+CONFIG.currency:''}</small></a>`).join('')||'<div class="pn">Нічого не знайдено</div>';sg.style.display='block'});
  document.addEventListener('click',e=>{if(!e.target.closest('.searchbar'))sg.style.display='none'})}
// ---------- події ----------
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-fav],[data-cmp],[data-qv],[data-pg],[data-sc],[data-open],[data-rm],#pclose,#pshade,#qclose,#qv,#themeBtn,#langBtn');if(!t)return;const d=t.dataset;
  if(d.fav!==undefined)tglFav(+d.fav);
  if(d.cmp!==undefined)tglCmp(+d.cmp);
  if(d.qv!==undefined)qv(+d.qv);
  if(d.open){pk=d.open;document.body.classList.add('pan');fillPanel()}
  if(d.pg){S.page=+d.pg;render();window.scrollTo({top:q1('.layout')?q1('.layout').offsetTop-70:0,behavior:'smooth'})}
  if(d.sc!==undefined){S.sc=d.sc;S.sp={};render()}
  if(d.rm==='sc'){S.sc='';render()}
  if(d.rm&&d.rm.startsWith('f:')){const[l,x]=d.rm.slice(2).split('|');if(S.sp[l])S.sp[l].delete(x);render()}
  if(t.id==='pclose'||t.id==='pshade')document.body.classList.remove('pan');
  if(t.id==='qclose'||t.id==='qv'&&e.target===t)document.body.classList.remove('qvo');
  if(t.id==='themeBtn'){theme=theme==='dark'?'light':'dark';SV('theme12v',theme);setTheme()}
  if(t.id==='langBtn'){lang=lang==='ua'?'en':'ua';SV('lang12v',lang);translate()}
});
document.addEventListener('change',e=>{const d=e.target.dataset;if(d&&d.fl){const l=d.fl;S.sp[l]=S.sp[l]||new Set();e.target.checked?S.sp[l].add(d.fv):S.sp[l].delete(d.fv);render()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('pan','qvo','cart')});
function setTheme(){document.documentElement.dataset.theme=theme}
setTheme();
// ---------- блоки: рекомендації, нещодавно переглянуті, акції ----------
const sec=(t,l)=>l.length?`<section class="wrap xsec"><h2>${t}</h2><div class="grid">${l.map(card).join('')}</div></section>`:'';
const ft=q1('footer'),pid=location.pathname.includes('product.html')?+U.get('id'):-1;
const REC={'Автоакустика':['Підсилювачі','Кабелі та аксесуари','Шумоізоляція'],'Магнітоли та мультимедіа':['Рамки та перехідники','Автоакустика','Кабелі та аксесуари'],'Сабвуфери':['Підсилювачі','Кабелі та аксесуари'],'Сабвуфери (динаміки)':['Підсилювачі','Кабелі та аксесуари'],'Підсилювачі':['Кабелі та аксесуари','Сабвуфери'],'Сигналізації':['Кабелі та аксесуари'],'Відеореєстратори':['Кабелі та аксесуари','Камери та монітори'],'Парктроніки':['Кабелі та аксесуари']};
let html='';
if(PRODUCTS[pid]){
  const cur=PRODUCTS[pid],rc=(REC[cur.c]||[]).flatMap(c=>PRODUCTS.filter(p=>p.c===c&&p.h&&p.p!=null).slice(0,2)).slice(0,4);
  html+=sec('Рекомендуємо до цього товару',rc);
  rec=[pid,...rec.filter(x=>x!==pid)].slice(0,9);SV('rec12v',rec);
  html+=sec('Нещодавно переглянуті',rec.filter(x=>x!==pid).slice(0,4).map(i=>PRODUCTS[i]));
}else{
  if(has('homeTiles')){
    const named=PRODUCTS.filter(p=>EXTRA.sale[p.n]||EXTRA.news.includes(p.n));
    if(named.length)html+=sec('Акції та новинки',named.slice(0,8));
    // Топ: товари з позначкою «так» у колонці «Топ» таблиці; якщо таких немає — по 1 найкращому товару з популярних категорій
    let top=PRODUCTS.filter(p=>p.top);
    if(!top.length){const pick=c=>PRODUCTS.filter(p=>p.c===c&&p.h&&p.p!=null).sort((a,b)=>(b.sp||[]).length-(a.sp||[]).length||b.p-a.p)[0];
      top=['Магнітоли та мультимедіа','Автоакустика','Сигналізації','Сабвуфери','Підсилювачі','Відеореєстратори','Ксенон і LED','Камери та монітори'].map(pick).filter(Boolean)}
    if(has('topGrid'))g('topGrid').innerHTML=top.slice(0,8).map(p=>card(p).replace('<div class="card">','<div class="card hot"><b class="bdg top">ТОП</b>')).join('');
  }
  if(rec.length&&!location.pathname.includes('contacts')&&!location.pathname.includes('about'))html+=sec('Нещодавно переглянуті',rec.slice(0,4).map(i=>PRODUCTS[i]));
}
const rvA=document.querySelector('[data-reviews][data-product=""]');if(html)(rvA||ft)&&(rvA||ft).insertAdjacentHTML('beforebegin',html);
// ---------- мови UA / EN ----------
const D=Object.fromEntries(`Головна|Home
Каталог|Catalog
Про компанію|About us
Контакти|Contacts
Автоелектроніка,|Car electronics,
акустика,|audio,
сигналізації|alarms
Все для вашого авто — від кабелю до сигналізації|Everything for your car — from cables to alarms
🛍 Каталог товарів →|🛍 Browse catalog →
📞 Подзвонити →|📞 Call us →
📞 Подзвонити|📞 Call
Гарантія якості|Quality guarantee
Тільки перевірені товари|Only verified products
Доставка|Delivery
По всій Україні|Across Ukraine
Консультація|Consultation
Телефон і Viber|Phone and Viber
Категорії|Categories
Весь каталог →|Full catalog →
Про нас|About us
Детальніше →|Read more →
Перейти в каталог →|Go to catalog →
«12 Вольт» — магазин автоелектроніки в Івано-Франківську: магнітоли, акустика, сабвуфери, підсилювачі, сигналізації, відеореєстратори, світло та все для монтажу.|“12 Volt” is a car electronics store in Ivano-Frankivsk: head units, speakers, subwoofers, amplifiers, alarms, dash cams, lighting and everything for installation.
Приходьте в магазин, телефонуйте або пишіть у Viber — підберемо потрібне і підкажемо по установці.|Visit the store, call or message us on Viber — we will help you choose and advise on installation.
Усі товари|All products
Усі|All
За замовчуванням|Default
Спочатку дешевші|Cheapest first
Спочатку дорожчі|Most expensive first
За назвою А–Я|By name A–Z
⚙ Фільтри|⚙ Filters
Фільтри|Filters
Ціна|Price
Бренд|Brand
Тільки з фото|With photo only
Тільки з ціною|With price only
Скинути фільтри|Reset filters
Сховати|Hide
У кошик|Add to cart
🛒 У кошик|🛒 Add to cart
Кошик|Cart
Кошик порожній.|Your cart is empty.
Ціна за запитом|Price on request
Опис|Description
Характеристики|Specifications
Додатково|More
Схожі товари|Similar products
Виробник|Manufacturer
Модель|Model
Категорія|Category
Наявність|Availability
Уточнюйте за телефоном|Ask by phone
Повні характеристики, комплектацію та наявність уточнюйте в консультанта за телефоном або у Viber.|Please ask our consultant by phone or Viber for full specifications, package contents and availability.
💬 Написати у Viber|💬 Message on Viber
Обране|Favorites
Порівняння|Compare
Рекомендуємо|Recommended
Рекомендуємо до цього товару|Recommended with this product
Нещодавно переглянуті|Recently viewed
Акції та новинки|Deals & new arrivals
Новинка|New
💬 Оформити замовлення у Viber|💬 Order via Viber
✈ Оформити замовлення в Telegram|✈ Order via Telegram
Самовивіз з магазину|Pick up in store
Нова пошта|Nova Poshta
Видалити|Remove
Прибрати|Remove
Каталог|Catalog
Поки нічого немає. Натискайте ♥ на товарах.|Nothing here yet. Tap ♥ on products.
Додайте до 4 товарів кнопкою ⚖.|Add up to 4 products with the ⚖ button.
Детальніше →|Details →
Нічого не знайдено|Nothing found
😕 Нічого не знайдено.|😕 Nothing found.
Графік роботи уточнюйте за телефоном (впишіть сюди свій)|Opening hours: please ask by phone
© 12 Вольт, Івано-Франківськ. Ціни та наявність уточнюйте за телефоном.|© 12 Volt, Ivano-Frankivsk. Please confirm prices and availability by phone.
Ціни та наявність уточнюйте за телефоном.|Please confirm prices and availability by phone.
Контакти|Contacts
Показати всі|Show all
Немає брендів|No brands
Ціна: |Price: 
Товар не знайдено|Product not found
← До каталогу|← Back to catalog`.split('\n').map(l=>l.split('|')));
const PH={'Почніть вводити назву':'Start typing the city','Номер або адреса відділення':'Branch number or address','Вулиця, будинок, квартира':'Street, house, apartment','Марка й рік авто, побажання щодо встановлення тощо':'Car make and year, installation wishes, etc.','Ваше ім’я':'Your name','Телефон *':'Phone *','Коментар до замовлення':'Order comment','Місто та відділення Нової пошти':'City and Nova Poshta branch'};
const RX=[[/^Знайдено товарів: (\d+)$/,'Found: $1'],[/^Показати всі \((\d+)\)$/,'Show all ($1)'],[/^Разом: (.*)$/,'Total: $1'],[/^Показати результати \((\d+)\)$/,'Show results ($1)'],[/^Пошук:.*$/,'🔎 Search: name, brand, model']];
const orig=new WeakMap();let busy=false;
function tr(s){const t=s.trim();if(D[t])return s.replace(t,D[t]);const e=window.trEN&&trEN(t);if(e)return s.replace(t,e);for(const[a,b]of RX)if(a.test(t))return s.replace(t,t.replace(a,b));return s}
function translate(){
  busy=true;g('langBtn')&&(g('langBtn').textContent=lang.toUpperCase());document.documentElement.lang=lang==='en'?'en':'uk';
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){if(/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)||!n.nodeValue.trim())continue;if(!orig.has(n))orig.set(n,n.nodeValue);const nv=lang==='en'?tr(orig.get(n)):orig.get(n);if(n.nodeValue!==nv)n.nodeValue=nv}
  document.querySelectorAll('[placeholder]').forEach(e=>{if(!e.dataset.ph)e.dataset.ph=e.placeholder;const o=e.dataset.ph,nv=lang==='en'?(/^🔎/.test(o)?'🔎 Search: name, brand, model (e.g. “pioneer”, “jbl 6x9”)':PH[o]||(window.trEN&&trEN(o))||o):o;if(e.placeholder!==nv)e.placeholder=nv});
  document.querySelectorAll('[title],[alt]').forEach(e=>['title','alt'].forEach(a=>{const v=e.getAttribute(a);if(!v)return;const k='o'+a;if(!e.dataset[k])e.dataset[k]=v;const o=e.dataset[k],nv=lang==='en'?(D[o]||(window.trEN&&trEN(o))||o):o;if(v!==nv)e.setAttribute(a,nv)}));
  if(!window.__t0)window.__t0=document.title;document.title=lang==='en'?(window.trEN&&trEN(__t0.split(' — ')[0])||__t0.split(' — ')[0])+' — 12 Volt':__t0;
  busy=false;
}
let tmo;new MutationObserver(()=>{if(busy||lang!=='en')return;clearTimeout(tmo);tmo=setTimeout(translate,60)}).observe(document.body,{childList:true,subtree:true,characterData:true});
sync2();render();if(lang==='en')translate();else g('langBtn')&&(g('langBtn').textContent='UA');
})();
