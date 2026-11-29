// Приймає замовлення з сайту, перевіряє ціни за Google Таблицею, надсилає в Telegram
// і, якщо обрано оплату карткою, створює рахунок monobank та повертає посилання на оплату.
import {loadPrices,telegram,escHtml as e,json,uah} from './_lib.mjs';

const DELIVERY={pickup:'Самовивіз з магазину',np:'Нова Пошта',ukr:'Укрпошта'};
const PAY={card:'Оплата карткою онлайн (monobank)',cod:'Накладений платіж (оплата при отриманні)',shop:'Оплата в магазині при отриманні'};

export default async (req)=>{
  if(req.method!=='POST')return json({error:'Method not allowed'},405);
  let b;try{b=await req.json()}catch{return json({error:'Некоректні дані'},400)}
  if(b.website)return json({ok:true,orderId:'—'}); // пастка для ботів

  const name=String(b.name||'').trim().slice(0,80),phone=String(b.phone||'').trim().slice(0,30);
  const email=String(b.email||'').trim().slice(0,120),note=String(b.note||'').trim().slice(0,500);
  const delivery=DELIVERY[b.delivery]?b.delivery:null,pay=PAY[b.pay]?b.pay:null;
  if(name.length<2)return json({error:'Вкажіть ім’я'},400);
  if(phone.replace(/\D/g,'').length<10)return json({error:'Вкажіть коректний номер телефону'},400);
  if(!delivery||!pay)return json({error:'Оберіть доставку й оплату'},400);
  if(pay==='cod'&&delivery==='pickup')return json({error:'Для самовивозу оберіть оплату в магазині або карткою'},400);
  if(pay==='shop'&&delivery!=='pickup')return json({error:'Оплата в магазині доступна лише при самовивозі'},400);
  const addr={city:String(b.city||'').trim().slice(0,120),branch:String(b.branch||'').trim().slice(0,200),
    index:String(b.index||'').trim().slice(0,10),address:String(b.address||'').trim().slice(0,200)};
  if(delivery==='np'&&(!addr.city||!addr.branch))return json({error:'Вкажіть місто і відділення Нової Пошти'},400);
  if(delivery==='ukr'&&(!addr.city||!addr.index||!addr.address))return json({error:'Вкажіть місто, індекс і адресу для Укрпошти'},400);

  if(!Array.isArray(b.items)||!b.items.length||b.items.length>50)return json({error:'Кошик порожній'},400);
  let prices;try{prices=await loadPrices()}catch(err){console.error(err);return json({error:'Не вдалося перевірити ціни. Спробуйте ще раз або зателефонуйте нам.'},502)}
  const items=[];let total=0,unknown=false;
  for(const it of b.items){
    const n=String(it.n||'').trim(),q=Math.floor(+it.q);
    if(!n||!(q>=1&&q<=99))return json({error:'Некоректна кількість товару'},400);
    const p=prices.get(n);if(!p)return json({error:`Товар «${n}» більше не доступний. Оновіть сторінку.`},409);
    const k=p.price==null?null:Math.round(p.price*100);
    if(k==null)unknown=true;else total+=k*q;
    items.push({n,q,k});
  }
  if(pay==='card'&&unknown)return json({error:'У кошику є товари з ціною за запитом — оплату карткою зробити не можна. Оберіть іншу оплату, ми зателефонуємо й уточнимо ціну.'},400);

  const orderId='12V-'+Date.now().toString(36).toUpperCase().slice(-6)+Math.floor(Math.random()*90+10);
  const site=process.env.URL||new URL(req.url).origin;

  let pageUrl=null,invoiceId=null;
  if(pay==='card'){
    const token=process.env.MONO_TOKEN;
    if(!token)return json({error:'Оплата карткою ще не налаштована. Оберіть іншу оплату.'},503);
    const r=await fetch('https://api.monobank.ua/api/merchant/invoice/create',{method:'POST',headers:{'X-Token':token,'content-type':'application/json'},
      body:JSON.stringify({amount:total,ccy:980,
        merchantPaymInfo:{reference:orderId,destination:`Замовлення ${orderId} — 12 Вольт`,
          basketOrder:items.map(i=>({name:i.n.slice(0,128),qty:i.q,sum:i.k,total:i.k*i.q,unit:'шт.'}))},
        redirectUrl:`${site}/thanks.html?order=${orderId}`,
        webHookUrl:`${site}/.netlify/functions/mono-webhook`,
        validity:3600})});
    const d=await r.json().catch(()=>({}));
    if(!r.ok||!d.pageUrl){console.error('mono',r.status,d);return json({error:'Не вдалося створити оплату. Спробуйте пізніше або оберіть іншу оплату.'},502)}
    pageUrl=d.pageUrl;invoiceId=d.invoiceId;
  }

  const where=delivery==='np'?`${addr.city}, ${addr.branch}`:delivery==='ukr'?`${addr.index}, ${addr.city}, ${addr.address}`:'вул. Гетьмана Мазепи, 27А';
  const msg=[`🛒 <b>Нове замовлення ${orderId}</b>`,'',
    ...items.map(i=>`• ${e(i.n)} × ${i.q} — ${i.k==null?'ціна за запитом':uah(i.k*i.q)}`),
    '',`<b>Разом: ${uah(total)}${unknown?' + товари з ціною за запитом':''}</b>`,'',
    `👤 ${e(name)}`,`📞 ${e(phone)}`,email?`✉️ ${e(email)}`:null,
    `🚚 ${DELIVERY[delivery]}: ${e(where)}`,`💳 ${PAY[pay]}${pay==='card'?' — ⏳ очікує оплати':''}`,
    note?`💬 ${e(note)}`:null].filter(x=>x!=null).join('\n');
  await telegram(msg);

  return json({ok:true,orderId,total,unknown,pageUrl,invoiceId});
};
