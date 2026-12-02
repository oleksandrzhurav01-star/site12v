// Новий відгук з сайту -> повідомлення в Telegram (з готовим рядком для вкладки «Відгуки»)
import {telegram,escHtml as e,json} from './_lib.mjs';

export default async (req)=>{
  if(req.method!=='POST')return json({error:'Method not allowed'},405);
  let b;try{b=await req.json()}catch{return json({error:'bad'},400)}
  if(b.website)return json({ok:true});
  const name=String(b.name||'').trim().slice(0,60),text=String(b.text||'').trim().slice(0,1500);
  const product=String(b.product||'').trim().slice(0,150),contact=String(b.contact||'').trim().slice(0,80);
  const rating=Math.max(1,Math.min(5,Math.round(+b.rating||5)));
  if(name.length<2||text.length<5)return json({error:'Заповніть ім’я та відгук'},400);
  const date=new Date().toLocaleDateString('uk-UA',{timeZone:'Europe/Kyiv'});
  const row=[product,name,rating,text.replace(/\s+/g,' '),date].join('\t');
  const sent=await telegram([`⭐ <b>Новий відгук</b> ${'★'.repeat(rating)}${'☆'.repeat(5-rating)}`,
    `📦 ${product?e(product):'Про магазин'}`,`👤 ${e(name)}${contact?' · '+e(contact):''}`,'',e(text),'',
    'Щоб опублікувати — вставте цей рядок у вкладку «Відгуки» таблиці:',`<code>${e(row)}</code>`].join('\n'));
  return json({ok:true,sent});
};
