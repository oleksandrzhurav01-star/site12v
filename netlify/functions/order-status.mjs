// Сторінка «Дякуємо» питає тут, чи пройшла оплата
import {json} from './_lib.mjs';
export default async (req)=>{
  const id=new URL(req.url).searchParams.get('invoiceId')||'';
  if(!/^[\w-]{5,64}$/.test(id)||!process.env.MONO_TOKEN)return json({status:'unknown'});
  const r=await fetch('https://api.monobank.ua/api/merchant/invoice/status?invoiceId='+encodeURIComponent(id),{headers:{'X-Token':process.env.MONO_TOKEN}});
  const d=await r.json().catch(()=>({}));
  return json({status:d.status||'unknown',reference:d.reference||null});
};
