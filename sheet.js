// ===== Підключення Google Таблиці =====
// Сайт бере товари з таблиці при кожному відкритті сторінки.
// Таблиця має бути відкрита «Усім, хто має посилання — Читач».
// Кожен аркуш (вкладка) = категорія. Назви вкладок мають точно збігатися зі списком нижче.
const SHEET = {
  id: '1wwc-tu7oTCywaUdtx7Bh9ZaE9WSHqBcX5Dxh8E9DhD8',
  tabs: ['Автоакустика','Магнітоли та мультимедіа','Сигналізації','Сабвуфери','Сабвуфери (динаміки)','Підсилювачі',
         'Відеореєстратори','Дзеркала-реєстратори','Камери та монітори','Ксенон і LED','Парктроніки','Навігатори',
         'Антирадари','Шумоізоляція','Кабелі та аксесуари','Рамки та перехідники'],
  // Ціни: у таблиці в доларах (стовпець «Ціна»), на сайті в гривнях = Ціна × курс з аркуша «Курс».
  rateTab: 'Курс', defaultRate: 45.1, defaultRound: 5,
  timeout: 8000   // мс; якщо таблиця не відповіла — показуємо останню збережену копію або products.js
};
// ======================================
// шлях до головного фото товару
window.ratingBadge=name=>{const l=(window.REVIEWS||[]).filter(x=>x.p===name);if(!l.length)return '';const a=l.reduce((s,x)=>s+x.r,0)/l.length;
  return `<div class="rbadge"><span class="stars">${'★'.repeat(Math.round(a))}<i>${'★'.repeat(5-Math.round(a))}</i></span> <small>${l.length}</small></div>`};
window.pimg=p=>(p.ph&&p.ph[0])||`${p.s}.jpg`;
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
  const num=v=>{v=String(v||'').replace(/[\s\u00a0$₴]|грн|usd/gi,'');
    if(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(v))v=v.replace(/,/g,'');else if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,'').replace(',','.');else v=v.replace(',','.');
    const n=parseFloat(v.replace(/[^\d.]/g,''));return isFinite(n)&&n>0?n:null};
  let RATE=null,ROUND=SHEET.defaultRound;
  const toUah=usd=>usd==null||!RATE?null:Math.round(usd*RATE/ROUND)*ROUND;
  const yes=v=>/^(так|yes|true|1|\+|від)$/i.test(String(v||'').trim());

  // Якщо в таблиці порожній «Опис» — складаємо його автоматично з категорії та характеристик
  const CD={'Автоакустика':['автомобільна акустика','Призначена для заміни штатних динаміків і покращення звучання в салоні. Перед покупкою перевірте посадковий розмір під ваш автомобіль.'],
    'Магнітоли та мультимедіа':['пристрій для автомобільної аудіо- та мультимедіасистеми','Підходить для заміни штатної магнітоли. Для встановлення можуть знадобитися рамка та роз’єм під ваш автомобіль.'],
    'Сигналізації':['охоронний або допоміжний пристрій для автомобіля','Перед встановленням звірте сумісність із вашим автомобілем і способом підключення; монтаж краще довірити фахівцям.'],
    'Сабвуфери':['автомобільний сабвуфер','Додає глибокі низькі частоти. Для кращого результату підбирайте під потужність підсилювача та обсяг багажника.'],
    'Сабвуфери (динаміки)':['головка (динамік) для сабвуфера','Головка підбирається під короб і підсилювач за потужністю та опором.'],
    'Підсилювачі':['автомобільний підсилювач','Забезпечує потужність для акустики або сабвуфера. Підбирайте за кількістю каналів і потужністю підключених динаміків.'],
    'Відеореєстратори':['автомобільний відеореєстратор','Записує дорожню обстановку, що допомагає в спірних ситуаціях на дорозі.'],
    'Дзеркала-реєстратори':['дзеркало заднього виду з відеореєстратором','Поєднує дзеркало заднього виду та відеореєстратор в одному корпусі.'],
    'Камери та монітори':['камера або монітор для автомобіля','Допомагає при русі заднім ходом і паркуванні.'],
    'Ксенон і LED':['комплектуючі для головного світла','Перед купівлею перевірте тип цоколя та сумісність із вашим автомобілем.'],
    'Парктроніки':['парктронік (система допомоги при паркуванні)','Попереджає звуковим сигналом про близькість перешкод під час паркування.'],
    'Навігатори':['автомобільний навігатор','Допомагає прокладати маршрути та орієнтуватися в дорозі.'],
    'Антирадари':['антирадар','Попереджає водія про можливі засоби контролю швидкості.'],
    'Шумоізоляція':['матеріал для шумо- та віброізоляції','Знижує шум і вібрації в салоні, покращує якість звуку.'],
    'Кабелі та аксесуари':['аксесуар для монтажу автозвуку','Використовується при встановленні та підключенні автозвуку.'],
    'Рамки та перехідники':['рамка або перехідник для встановлення магнітоли','Дозволяє акуратно й без переробок встановити магнітолу в штатне місце.']};
  const autoDesc=(n,c,sp)=>{const d=CD[c]||['товар для автомобіля',''];
    const ps=sp.length?' Основні параметри — '+sp.map(([k,v],i)=>(i&&!/^.[A-ZА-ЯІЇЄҐ]/.test(k)?k.charAt(0).toLowerCase()+k.slice(1):k)+': '+v).join('; ')+'.':'';
    return `${n} — ${d[0]}.${ps} ${d[1]} Наявність і комплектацію уточнюйте в консультанта.`.replace(/\s+/g,' ').trim()};
  function toProducts(tab,rows){
    if(rows.length<2)return [];
    const H=rows[0].map(h=>h.trim()),col=n=>H.indexOf(n);
    const iN=col('Назва товару')>=0?col('Назва товару'):col('Назва');if(iN<0)return [];
    const NEW=col('Назва товару')>=0||col('Ціна, грн')<0;
    const g=(r,n)=>{const i=col(n);return i<0?'':(r[i]||'').trim()};
    return rows.slice(1).filter(r=>(r[iN]||'').trim()).map(r=>{
      const name=(r[iN]||'').trim(),M=(window.CATALOG_META||{})[name]||{};
      // «Файл фото»: одне або кілька фото через кому / новий рядок — ім'я файлу з img/products або повне посилання https://...
      const extra=[M.ph,(window.EXTRA_PHOTOS||{})[name]].filter(Boolean).join(',');
      const pics=[...new Set((g(r,'Файл фото')+','+extra).split(/[\n,;]+/).map(x=>x.trim()).filter(Boolean))]
        .filter(x=>/^https?:\/\//i.test(x)||!window.PHOTOS||window.PHOTOS.has(x.replace(/\.(jpe?g|png|webp)$/i,'')))
        .map(x=>/^https?:\/\//i.test(x)?x:(/\.(jpe?g|png|webp)$/i.test(x)?x:x+'.jpg'));
      const file=(g(r,'Файл фото')||extra).split(/[\n,;]+/)[0].trim().replace(/\.jpe?g$/i,'');
      const sp=g(r,'Характеристики').split(/\r?\n|;\s*/).map(s=>s.trim()).filter(Boolean)
        .map(s=>{const k=s.indexOf(':');return k>0?[s.slice(0,k).trim(),s.slice(k+1).trim()]:null}).filter(x=>x&&x[1]);
      const uah=NEW?toUah(num(g(r,'Ціна'))):num(g(r,'Ціна, грн'));
      return {n:name,d:g(r,'Опис з прайсу'),c:tab,sc:g(r,'Підкатегорія')||M.sc||'',
        p:uah,f:yes(g(r,'Ціна «від»'))||!!M.f,sp,ft:'',ds:g(r,'Опис')||autoDesc(name,tab,sp),
        av:g(r,'В наявності'),s:file||undefined,
        ph:pics,h:pics.length?1:0,top:yes(g(r,'Топ'))};
    });
  }
  function loadTab(tab){
    const u=`https://docs.google.com/spreadsheets/d/${SHEET.id}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(tab)}`;
    return fetch(u,{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error(r.status);return r.text()}).then(t=>parseCSV(t));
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
  // Відгуки: вкладка «Відгуки» (Товар | Ім'я | Оцінка | Відгук | Дата). Порожній «Товар» = відгук про магазин.
  window.REVIEWS=[];
  const revP=fetch(`https://docs.google.com/spreadsheets/d/${SHEET.id}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent('Відгуки')}`,{cache:'no-store'})
    .then(r=>r.ok?r.text():'').then(t=>{const rows=parseCSV(t);if(!rows.length)return [];const H=rows[0].map(h=>h.trim()),c=n=>H.indexOf(n);
      if(c('Оцінка')<0||c('Відгук')<0)return [];
      return rows.slice(1).map(r=>({p:(r[c('Товар')]||'').trim(),n:(r[c("Ім'я")]??r[c('Імʼя')]??r[c('Ім’я')]??'').trim()||'Покупець',
        r:Math.max(1,Math.min(5,Math.round(parseFloat(r[c('Оцінка')])||5))),t:(r[c('Відгук')]||'').trim(),d:(c('Дата')<0?'':(r[c('Дата')]||'').trim())})).filter(x=>x.t)})
    .catch(()=>[]).then(l=>{window.REVIEWS=l;try{localStorage.setItem('rev12v',JSON.stringify(l))}catch(e){}});
  // аркуш «Курс»: рядок «Курс долара…» і «Округлювати…» (без заголовків)
  const rateP=fetch(`https://docs.google.com/spreadsheets/d/${SHEET.id}/gviz/tq?tqx=out:csv&headers=0&sheet=${encodeURIComponent(SHEET.rateTab)}`,{cache:'no-store'})
    .then(r=>r.ok?r.text():'').then(t=>{parseCSV(t).forEach(r=>{const k=(r[0]||'').toLowerCase(),v=num(r[1]);if(!v)return;
      if(/курс/.test(k))RATE=v;else if(/округл/.test(k))ROUND=v})}).catch(()=>{});
  withTimeout(Promise.all([...SHEET.tabs.map(loadTab),revP,rateP]).then(a=>{if(!RATE)RATE=SHEET.defaultRate;return a.slice(0,SHEET.tabs.length).map((rows,i)=>toProducts(SHEET.tabs[i],rows))})).then(parts=>{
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
    try{window.REVIEWS=JSON.parse(localStorage.getItem('rev12v'))||[]}catch(e){}
    if(cached&&cached.length)return finish(cached);
    loadScript('products.js').then(()=>{RATE=RATE||SHEET.defaultRate;PRODUCTS.forEach(p=>p.p=toUah(p.p));finish(PRODUCTS)}).catch(()=>finish([]));
  });
})();
