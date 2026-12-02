// Спільний код для функцій: читання цін з Google Таблиці і відправка в Telegram
export const SHEET_ID = process.env.SHEET_ID || '1Ww2DsypfGYlb15gHoC2eUtadW3IeLNKUbRm27mXaiHU';
export const TABS = ['Автоакустика','Магнітоли та мультимедіа','Сигналізації','Сабвуфери','Сабвуфери (динаміки)','Підсилювачі',
  'Відеореєстратори','Дзеркала-реєстратори','Камери та монітори','Ксенон і LED','Парктроніки','Навігатори',
  'Антирадари','Шумоізоляція','Кабелі та аксесуари','Рамки та перехідники'];

function parseCSV(t){const rows=[];let row=[],f='',q=false;
  for(let i=0;i<t.length;i++){const c=t[i];
    if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
    else if(c==='"')q=true;else if(c===','){row.push(f);f=''}
    else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f=''}else f+=c}
  if(f!==''||row.length){row.push(f);rows.push(row)}return rows}
const num=v=>{v=String(v||'').replace(/[\s\u00a0$₴]|грн|usd/gi,'');
  if(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(v))v=v.replace(/,/g,'');else if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,'').replace(',','.');else v=v.replace(',','.');
  const n=parseFloat(v.replace(/[^\d.]/g,''));return isFinite(n)&&n>0?n:null};
const gviz=(sheet,h=1)=>`https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&headers=${h}&sheet=${encodeURIComponent(sheet)}`;
// Курс і округлення з аркуша «Курс» (як на сайті)
async function loadRate(){let rate=null,round=5;
  try{const t=await (await fetch(gviz('Курс',0))).text();parseCSV(t).forEach(r=>{const k=(r[0]||'').toLowerCase(),v=num(r[1]);if(!v)return;if(/курс/.test(k))rate=v;else if(/округл/.test(k))round=v})}catch(e){}
  return {rate:rate||45.1,round}}

let cache=null,cacheAt=0;
// Повертає Map: назва товару -> {price (грн або null), cat}
export async function loadPrices(){
  if(cache&&Date.now()-cacheAt<60000)return cache;
  const m=new Map();let first=null;const R=await loadRate();
  await Promise.all(TABS.map(async(tab,ti)=>{
    const r=await fetch(gviz(tab));
    if(!r.ok)throw new Error('sheet '+r.status);
    const rows=parseCSV(await r.text()),H=rows[0].map(h=>h.trim());
    const NEW=H.includes('Назва товару')||!H.includes('Ціна, грн'),iN=H.includes('Назва товару')?H.indexOf('Назва товару'):H.indexOf('Назва'),iP=NEW?H.indexOf('Ціна'):H.indexOf('Ціна, грн');
    if(iN<0)return;
    const list=rows.slice(1).filter(x=>(x[iN]||'').trim());
    if(ti===0)first=list[0]&&list[0][iN];
    if(ti>0&&list[0]&&list[0][iN]===first)return; // вкладки не існує — Google віддав перший аркуш
    list.forEach(x=>{const n=x[iN].trim();let p=iP<0?null:num(x[iP]);if(NEW&&p!=null)p=Math.round(p*R.rate/R.round)*R.round;if(!m.has(n))m.set(n,{price:p,cat:tab})});
  }));
  cache=m;cacheAt=Date.now();return m;
}

export const escHtml=s=>String(s??'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));

export async function telegram(text){
  const token=process.env.TG_BOT_TOKEN,chats=(process.env.TG_CHAT_ID||'').split(',').map(s=>s.trim()).filter(Boolean);
  if(!token||!chats.length){console.warn('Telegram не налаштовано (TG_BOT_TOKEN / TG_CHAT_ID)');return false}
  const res=await Promise.all(chats.map(chat_id=>fetch(`https://api.telegram.org/bot${token}/sendMessage`,{method:'POST',headers:{'content-type':'application/json'},
    body:JSON.stringify({chat_id,text,parse_mode:'HTML',disable_web_page_preview:true})}).then(r=>r.ok).catch(()=>false)));
  return res.some(Boolean);
}

export const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8'}});
export const uah=k=>(k/100).toLocaleString('uk-UA',{maximumFractionDigits:2})+' грн';
