// ===== Підключення Google Таблиці =====
// Сайт бере товари з таблиці при кожному відкритті сторінки.
// Таблиця має бути відкрита «Усім, хто має посилання — Читач».
// Кожен аркуш (вкладка) = категорія. Назви вкладок мають точно збігатися зі списком нижче.
const SHEET = {
  id: '1wwc-tu7oTCywaUdtx7Bh9ZaE9WSHqBcX5Dxh8E9DhD8',
  tabs: ['Автоакустика','Магнітоли та мультимедіа','Сигналізації','Сабвуфери','Сабвуфери (динаміки)','Підсилювачі',
         'Відеореєстратори','Дзеркала-реєстратори','Камери та монітори','Ксенон і LED','Парктроніки','Навігатори',
         'Антирадари','Шумоізоляція','Кабелі та аксесуари','Рамки та перехідники'],
  priceUah: true, // true — ціни з колонки «Ціна, грн»; false — з колонки «Ціна»
  timeout: 8000   // мс; якщо таблиця не відповіла — показуємо останню збережену копію або products.js
};
// ======================================
// шлях до головного фото товару
window.pimg=p=>(p.ph&&p.ph[0])||`img/products/${p.s}.jpg`;
(function(){
  const me=document.currentScript, next=(me.dataset.next||'').split(',').filter(Boolean);
  const KEY='sheet12v';

  function parseCSV(t){
    const rows=[];let row=[],f='',q=false;
    for(let i=0;i<t.length;i++){const c=t[i];
      if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
      else if(c==='"')q=true;
      else if(c===','){row.push(f);f=''}
      else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f=''}
      else f+=c}
    if(f!==''||row.length){row.push(f);rows.push(row)}
    return rows.filter(r=>r.some(x=>x.trim()!==''));
  }
  const num=v=>{v=String(v||'').replace(/[\s ]/g,'').replace(',','.').replace(/[^\d.]/g,'');const n=parseFloat(v);return isFinite(n)&&n>0?n:null};
  const yes=v=>/^(так|yes|true|1|\+|від)$/i.test(String(v||'').trim());

  function toProducts(tab,rows){
    if(rows.length<2)return [];
    const H=rows[0].map(h=>h.trim()),col=n=>H.indexOf(n);
    const iN=col('Назва');if(iN<0)return [];
    const g=(r,n)=>{const i=col(n);return i<0?'':(r[i]||'').trim()};
    return rows.slice(1).filter(r=>(r[iN]||'').trim()).map(r=>{
      // «Файл фото»: одне або кілька фото через кому / новий рядок — ім'я файлу з img/products або повне посилання https://...
      const pics=g(r,'Файл фото').split(/[\n,;]+/).map(x=>x.trim()).filter(Boolean)
        .filter(x=>/^https?:\/\//i.test(x)||!window.PHOTOS||window.PHOTOS.has(x.replace(/\.(jpe?g|png|webp)$/i,'')))
        .map(x=>/^https?:\/\//i.test(x)?x:'img/products/'+(/\.(jpe?g|png|webp)$/i.test(x)?x:x+'.jpg'));
      const file=g(r,'Файл фото').split(/[\n,;]+/)[0].trim().replace(/\.jpe?g$/i,'');
      const sp=g(r,'Характеристики').split(/\r?\n|;\s*/).map(s=>s.trim()).filter(Boolean)
        .map(s=>{const k=s.indexOf(':');return k>0?[s.slice(0,k).trim(),s.slice(k+1).trim()]:null}).filter(x=>x&&x[1]);
      const uah=num(g(r,'Ціна, грн')),base=num(g(r,'Ціна'));
      return {n:g(r,'Назва'),d:g(r,'Опис з прайсу'),c:tab,sc:g(r,'Підкатегорія'),
        p:SHEET.priceUah?uah:base,f:yes(g(r,'Ціна «від»')),sp,ft:'',ds:g(r,'Опис'),
        av:g(r,'В наявності'),s:file||undefined,
        ph:pics,h:pics.length?1:0,top:yes(g(r,'Топ'))};
    });
  }
  function loadTab(tab){
    const u=`https://docs.google.com/spreadsheets/d/${SHEET.id}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(tab)}`;
    return fetch(u,{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error(r.status);return r.text()}).then(t=>toProducts(tab,parseCSV(t)));
  }
  function loadScript(src){return new Promise((ok,bad)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=bad;document.body.appendChild(s)})}
  async function runNext(){for(const s of next)await loadScript(s)}
  // Кошик, обране й порівняння зберігаються за номером товару — після змін у таблиці переносимо їх за назвою
  function remap(list){
    const LS=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
    const old=LS('names12v'),idx={};list.forEach((p,i)=>idx[p.n]=i);
    const mv=i=>old&&old[i]!=null&&idx[old[i]]!=null?idx[old[i]]:(old?null:(list[i]?+i:null));
    try{
      const c=LS('cart12v');if(c){const n={};for(const k in c){const j=mv(k);if(j!=null)n[j]=(n[j]||0)+c[k]}localStorage.setItem('cart12v',JSON.stringify(n))}
      ['fav12v','cmp12v','rec12v'].forEach(k=>{const a=LS(k);if(Array.isArray(a))localStorage.setItem(k,JSON.stringify([...new Set(a.map(mv).filter(x=>x!=null))]))});
      localStorage.setItem('names12v',JSON.stringify(list.map(p=>p.n)));
    }catch(e){}
  }
  function finish(list){remap(list);window.PRODUCTS=list;document.documentElement.classList.remove('loading');runNext()}

  const withTimeout=p=>Promise.race([p,new Promise((_,b)=>setTimeout(()=>b(new Error('timeout')),SHEET.timeout))]);
  document.documentElement.classList.add('loading');
  const gr=document.getElementById('grid');if(gr)gr.innerHTML='<div class="empty">⏳ Завантажуємо товари…</div>';
  withTimeout(Promise.all(SHEET.tabs.map(loadTab))).then(parts=>{
    // Якщо вкладку з такою назвою не знайдено, Google віддає перший аркуш — відкидаємо такі дублікати
    const first=parts[0][0]&&parts[0][0].n;
    parts=parts.map((p,i)=>i&&p.length&&first&&p[0].n===first?(console.warn('Немає вкладки «'+SHEET.tabs[i]+'»'),[]):p);
    const list=[].concat(...parts);
    if(!list.length)throw new Error('empty');
    try{localStorage.setItem(KEY,JSON.stringify(list))}catch(e){}
    finish(list);
  }).catch(err=>{
    console.warn('Google Таблиця недоступна:',err);
    let cached=null;try{cached=JSON.parse(localStorage.getItem(KEY))}catch(e){}
    if(cached&&cached.length)return finish(cached);
    loadScript('products.js').then(()=>{window.FALLBACK_CURRENCY='$';finish(PRODUCTS)}).catch(()=>finish([]));
  });
})();
