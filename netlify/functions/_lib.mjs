// Спільний код для функцій: читання цін з Google Таблиці і відправка в Telegram
export const SHEET_ID = process.env.SHEET_ID || '1wwc-tu7oTCywaUdtx7Bh9ZaE9WSHqBcX5Dxh8E9DhD8';
export const TABS = ['Автоакустика','Магнітоли та мультимедіа','Сигналізації','Сабвуфери','Сабвуфери (динаміки)','Підсилювачі',
  'Відеореєстратори','Дзеркала-реєстратори','Камери та монітори','Ксенон і LED','Парктроніки','Навігатори',
  'Антирадари','Шумоізоляція','Кабелі та аксесуари','Рамки та перехідники'];

function parseCSV(t){const rows=[];let row=[],f='',q=false;
  for(let i=0;i<t.length;i++){const c=t[i];
    if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
    else if(c==='"')q=true;else if(c===','){row.push(f);f=''}
    else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f=''}else f+=c}
  if(f!==''||row.length){row.push(f);rows.push(row)}return rows}
const num=v=>{v=String(v||'').replace(/[\s ]/g,'').replace(',','.').replace(/[^\d.]/g,'');const n=parseFloat(v);return isFinite(n)&&n>0?n:null};

let cache=null,cacheAt=0;
// Повертає Map: назва товару -> {price (грн або null), cat}
export async function loadPrices(){
  if(cache&&Date.now()-cacheAt<60000)return cache;
  const m=new Map();let first=null;
  await Promise.all(TABS.map(async(tab,ti)=>{
    const r=await fetch(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(tab)}`);
    if(!r.ok)throw new Error('sheet '+r.status);
    const rows=parseCSV(await r.text()),H=rows[0].map(h=>h.trim()),iN=H.indexOf('Назва'),iP=H.indexOf('Ціна, грн');
    const list=rows.slice(1).filter(x=>(x[iN]||'').trim());
    if(ti===0)first=list[0]&&list[0][iN];
    if(ti>0&&list[0]&&list[0][iN]===first)return; // вкладки не існує — Google віддав перший аркуш
    list.forEach(x=>{const n=x[iN].trim();if(!m.has(n))m.set(n,{price:iP<0?null:num(x[iP]),cat:tab})});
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
