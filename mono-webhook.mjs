// monobank надсилає сюди зміни статусу оплати. Перевіряємо підпис і повідомляємо в Telegram.
import crypto from 'node:crypto';
import {telegram,uah} from './_lib.mjs';

let pubKey=null;
async function getKey(force){
  if(pubKey&&!force)return pubKey;
  const r=await fetch('https://api.monobank.ua/api/merchant/pubkey',{headers:{'X-Token':process.env.MONO_TOKEN||''}});
  const d=await r.json();pubKey=Buffer.from(d.key,'base64').toString('utf8');return pubKey;
}
const ok=(body,sign,key)=>{try{return crypto.verify('sha256',Buffer.from(body),key,Buffer.from(sign,'base64'))}catch{return false}};

export default async (req)=>{
  if(req.method!=='POST')return new Response('ok');
  const body=await req.text(),sign=req.headers.get('x-sign')||'';
  let valid=ok(body,sign,await getKey());
  if(!valid)valid=ok(body,sign,await getKey(true)); // ключ міг змінитися
  if(!valid){console.warn('mono webhook: bad signature');return new Response('bad sign',{status:400})}
  const d=JSON.parse(body);
  const text={success:`✅ <b>Оплачено</b> замовлення ${d.reference} — ${uah(d.finalAmount??d.amount)}`,
    failure:`❌ Оплата не пройшла: замовлення ${d.reference}${d.failureReason?' ('+d.failureReason+')':''}`,
    reversed:`↩️ Повернення коштів за замовлення ${d.reference}`}[d.status];
  if(text)await telegram(text);
  return new Response('ok');
};
