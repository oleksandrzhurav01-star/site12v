// ===== НАЛАШТУВАННЯ МАГАЗИНУ — міняйте тут =====
const CONFIG = {
  phone: '+380507108842',
  viber: '+380507108842',      // номер, на який зареєстрований Viber
  address: 'вул. Гетьмана Мазепи, 27А, Івано-Франківськ, 76018',
  hours: 'Графік роботи уточнюйте за телефоном (впишіть сюди свій)',
  currency: window.FALLBACK_CURRENCY||'грн',             // валюта цін (ціни беруться з колонки «Ціна, грн» таблиці)
  rate: null                   // залиште null, коли ціни вже в грн
};
// ================================================
const ICONS={'Автоакустика':'🔊','Магнітоли та мультимедіа':'📻','Сигналізації':'🚨','Сабвуфери':'🔈','Сабвуфери (динаміки)':'🔈','Підсилювачі':'🎚️','Відеореєстратори':'📹','Дзеркала-реєстратори':'📹','Камери та монітори':'📷','Ксенон і LED':'💡','Парктроніки':'🅿️','Навігатори':'🧭','Антирадари':'📡','Шумоізоляція':'🔇','Кабелі та аксесуари':'🔌','Рамки та перехідники':'🔧'};
const $=id=>document.getElementById(id)||document.createElement('div');
const tel='tel:'+CONFIG.phone,vib='viber://chat?number='+encodeURIComponent(CONFIG.viber);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const money=v=>v+' '+CONFIG.currency+(CONFIG.rate?` (≈ ${Math.round(v*CONFIG.rate)} грн)`:'');
const nz=s=>s.toLowerCase().replace(/[^a-zа-яіїєґ0-9]/g,'');
let cart={};try{cart=JSON.parse(localStorage.getItem('cart12v')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('cart12v',JSON.stringify(cart))}catch(e){}};
['callTop','callHero','callCart','phoneLink'].forEach(id=>$(id).href=tel);
['viberTop','viberBtn'].forEach(id=>$(id).href=vib);
$('phoneLink').textContent=CONFIG.phone.replace(/(\+380)(\d\d)(\d{3})(\d\d)(\d\d)/,'$1 $2 $3 $4 $5');
$('addr').textContent=CONFIG.address;$('hours').textContent=CONFIG.hours;
$('addr').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('12 Вольт '+CONFIG.address);
$('map').src='https://maps.google.com/maps?q='+encodeURIComponent(CONFIG.address)+'&output=embed';
const cnt={};PRODUCTS.forEach((p,i)=>{p.i=i;p.s=p.s||p.n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'item-'+i;const w=p.n.split(' ')[0];cnt[w]=(cnt[w]||0)+1;p.t=nz(p.n+p.d+p.c)});
PRODUCTS.forEach(p=>{const w=p.n.split(' ')[0];p.b=(cnt[w]>=3&&/^[A-Za-z]{2,}$/.test(w))?w:''});
const cats=[...new Set(PRODUCTS.map(p=>p.c))].sort((a,b)=>a.localeCompare(b,'uk'));
const prices=PRODUCTS.map(p=>p.p).filter(x=>x!=null);
$('fMin').placeholder='від '+Math.min(...prices);$('fMax').placeholder='до '+Math.max(...prices);
// ---------- стан фільтрів ----------
const U=new URLSearchParams(location.search);
const S={cat:cats.includes(U.get('cat'))?U.get('cat'):'',q:U.get('q')||'',brands:new Set((U.get('brand')||'').split(',').filter(Boolean)),min:U.get('min')||'',max:U.get('max')||'',photo:U.get('photo')==='1',hasp:U.get('price')==='1',sort:U.get('sort')||''};
let shown=48,allBrands=false;
const $g=document.getElementById('grid');
function pass(p,skip){
  if(S.cat&&p.c!==S.cat)return false;
  if(S.q){const hay=(p.n+' '+p.d+' '+p.c).toLowerCase();for(const w of S.q.toLowerCase().split(/\s+/).filter(Boolean)){if(!hay.includes(w)&&!p.t.includes(nz(w)))return false}}
  if(skip!=='brand'&&S.brands.size&&!S.brands.has(p.b))return false;
  if(S.min!==''&&(p.p==null||p.p<+S.min))return false;
  if(S.max!==''&&(p.p==null||p.p>+S.max))return false;
  if(S.photo&&!p.h)return false;
  if(S.hasp&&p.p==null)return false;
  return true;
}
function price(p){
  if(p.p==null)return '<div class="price ask">Ціна за запитом</div>';
  return `<div class="price">${p.f?'від ':''}${p.p} ${CONFIG.currency}${CONFIG.rate?` <small>≈ ${Math.round(p.p*CONFIG.rate)} грн</small>`:''}</div>`;
}
function card(p){
  const ic=ICONS[p.c]||'⚡',tags=(p.sp||[]).filter(s=>!/потужн/i.test(s[0])).slice(0,2).map(s=>`<span>${esc(s[0])}: ${esc(s[1])}</span>`).join('');
  return `<div class="card"><a class="ico${p.h?'':' noph'}" href="product.html?id=${p.i}">${p.h?`<img src="${pimg(p)}" alt="" loading="lazy" onerror="this.replaceWith('${ic}')">`:ic}</a><div class="cat">${p.c}</div><a class="name" href="product.html?id=${p.i}">${esc(p.n)}</a><div class="tags">${tags}</div>${price(p)}<button class="btn" data-add="${p.i}">У кошик</button></div>`;
}
function sync(){
  if(!$g)return;const u=new URLSearchParams();
  if(S.cat)u.set('cat',S.cat);if(S.q)u.set('q',S.q);if(S.brands.size)u.set('brand',[...S.brands].join(','));
  if(S.min!=='')u.set('min',S.min);if(S.max!=='')u.set('max',S.max);if(S.photo)u.set('photo','1');if(S.hasp)u.set('price','1');if(S.sort)u.set('sort',S.sort);
  try{history.replaceState(null,'',u.toString()?'?'+u:location.pathname)}catch(e){}
}
function tiles(){
  $('tiles').innerHTML=[['','Усі товари',PRODUCTS.length,'🛒'],...cats.map(c=>[c,c,PRODUCTS.filter(p=>p.c===c).length,ICONS[c]||'⚡'])]
   .map(t=>`<button class="tile${t[0]===S.cat?' on':''}" data-c="${t[0]}"><i>${t[3]}</i>${t[1]}<small>${t[2]}</small></button>`).join('');
}
function homeTiles(){$('homeTiles').innerHTML=cats.map(c=>`<a class="tile" href="catalog.html?cat=${encodeURIComponent(c)}"><i>${ICONS[c]||'⚡'}</i>${c}<small>${PRODUCTS.filter(p=>p.c===c).length}</small></a>`).join('')}
function brandsUI(){
  const m={};PRODUCTS.filter(p=>pass(p,'brand')&&p.b).forEach(p=>m[p.b]=(m[p.b]||0)+1);
  S.brands.forEach(b=>{if(!m[b])m[b]=0});
  const list=Object.entries(m).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
  const vis=allBrands?list:list.slice(0,8);
  $('brands').innerHTML=vis.map(([b,n])=>`<label class="chk"><input type="checkbox" data-b="${b}"${S.brands.has(b)?' checked':''}> ${b} <small>${n}</small></label>`).join('')||'<small>Немає брендів</small>';
  $('brandMore').textContent=list.length>8?(allBrands?'Сховати':'Показати всі ('+list.length+')'):'';
}
function chips(){
  const c=[];if(S.cat)c.push(['cat',S.cat]);if(S.q)c.push(['q','«'+S.q+'»']);S.brands.forEach(b=>c.push(['b:'+b,b]));
  if(S.min!==''||S.max!=='')c.push(['price',`Ціна: ${S.min||'0'}–${S.max||'∞'} ${CONFIG.currency}`]);if(S.photo)c.push(['photo','З фото']);if(S.hasp)c.push(['hasp','З ціною']);
  $('active').innerHTML=c.map(x=>`<button class="achip" data-rm="${esc(x[0])}">${esc(x[1])} ✕</button>`).join('');
}
function render(){
  let list=PRODUCTS.filter(p=>pass(p));
  const k=S.sort==='asc'?1:-1;
  if(S.sort==='asc'||S.sort==='desc')list=[...list].sort((a,b)=>k*((a.p??1e9*k)-(b.p??1e9*k)));
  if(S.sort==='name')list=[...list].sort((a,b)=>a.n.localeCompare(b.n,'uk'));
  $('count').textContent='Знайдено товарів: '+list.length;
  $('grid').innerHTML=list.slice(0,shown).map(card).join('')||'<div class="empty">😕 Нічого не знайдено.<br><button class="btn out" id="reset2">Скинути фільтри</button></div>';
  $('more').style.display=list.length>shown?'block':'none';
  $('fApply').textContent='Показати результати ('+list.length+')';
  chips();brandsUI();tiles();sync();
}
function reset(){S.cat='';S.q='';S.brands.clear();S.min='';S.max='';S.photo=false;S.hasp=false;S.sort='';fill();shown=48;render()}
function fill(){$('q').value=S.q;$('sort').value=S.sort;$('fMin').value=S.min;$('fMax').value=S.max;$('fPhoto').checked=S.photo;$('fPrice').checked=S.hasp}
const upd=()=>{shown=48;render()};
$('q').oninput=e=>{S.q=e.target.value.trim();upd()};
$('sort').onchange=e=>{S.sort=e.target.value;upd()};
$('fMin').oninput=e=>{S.min=e.target.value;upd()};$('fMax').oninput=e=>{S.max=e.target.value;upd()};
$('fPhoto').onchange=e=>{S.photo=e.target.checked;upd()};$('fPrice').onchange=e=>{S.hasp=e.target.checked;upd()};
$('reset').onclick=reset;$('more').onclick=()=>{shown+=48;render()};
$('brandMore').onclick=()=>{allBrands=!allBrands;brandsUI()};
$('fToggle').onclick=()=>document.body.classList.add('filt');
$('fClose').onclick=$('fApply').onclick=()=>document.body.classList.remove('filt');
document.addEventListener('change',e=>{const b=e.target.dataset&&e.target.dataset.b;if(b){e.target.checked?S.brands.add(b):S.brands.delete(b);upd()}});
document.addEventListener('click',e=>{
  const t=e.target,d=t.dataset||{};
  const tl=t.closest('button.tile');if(tl){S.cat=tl.dataset.c;upd()}
  if(d.rm){const r=d.rm;if(r==='cat')S.cat='';else if(r==='q')S.q='';else if(r==='price'){S.min='';S.max=''}else if(r==='photo')S.photo=false;else if(r==='hasp')S.hasp=false;else S.brands.delete(r.slice(2));fill();upd()}
  if(t.id==='reset2')reset();
});
function drawCart(){
  const ids=Object.keys(cart);let sum=0,unk=false,n=0;
  $('items').innerHTML=ids.map(i=>{const p=PRODUCTS[i],q=cart[i];n+=q;if(p.p==null)unk=true;else sum+=p.p*q;
    return `<div class="it"><div>${esc(p.n)}<br><small>${p.p==null?'ціна за запитом':money(p.p)}</small></div><div class="qty"><button data-m="${i}">−</button><span>${q}</span><button data-a="${i}">+</button></div></div>`}).join('')||'<p>Кошик порожній.</p>';
  $('total').textContent=ids.length?'Разом: '+money(+sum.toFixed(2))+(unk?' + товари без ціни':''):'';
  $('cartN').textContent=n;$('send').style.display=ids.length?'':'none';save();
}
function toast(t){const e=$('toast');e.textContent=t;e.style.display='block';setTimeout(()=>e.style.display='none',4000)}
function order(){
  const ids=Object.keys(cart);let sum=0;
  const lines=ids.map(i=>{const p=PRODUCTS[i],q=cart[i];if(p.p!=null)sum+=p.p*q;return `• ${p.n} × ${q}${p.p==null?' — ціна за запитом':' — '+money(p.p)}`});
  return 'Замовлення з сайту 12 Вольт:\n'+lines.join('\n')+'\nРазом: '+money(+sum.toFixed(2));
}
$('send').onclick=()=>{
  const t=order();
  (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Замовлення скопійовано — вставте його в чат Viber')).catch(()=>toast('Не вдалося скопіювати. Просто подзвоніть нам.'));
  setTimeout(()=>location.href=vib,700);
};
document.addEventListener('click',e=>{
  const t=e.target,d=t.dataset||{};
  if(d.add!==undefined){cart[d.add]=(cart[d.add]||0)+1;drawCart();toast('Додано в кошик')}
  if(d.a!==undefined){cart[d.a]++;drawCart()}
  if(d.m!==undefined){if(--cart[d.m]<=0)delete cart[d.m];drawCart()}
    if(t.closest('#cartBtn'))document.body.classList.add('cart');
  if(t.id==='closeCart'||t.id==='shade')document.body.classList.remove('cart');
});


homeTiles();fill();render();drawCart();
