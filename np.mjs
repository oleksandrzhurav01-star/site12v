// Пошук міст і відділень Нової Пошти для форми замовлення
import {json} from './_lib.mjs';
const call=(calledMethod,methodProperties)=>fetch('https://api.novaposhta.ua/v2.0/json/',{method:'POST',headers:{'content-type':'application/json'},
  body:JSON.stringify({apiKey:process.env.NP_API_KEY||'',modelName:'Address',calledMethod,methodProperties})}).then(r=>r.json());
export default async (req)=>{
  const u=new URL(req.url).searchParams,q=(u.get('q')||'').trim().slice(0,60),city=u.get('city')||'';
  try{
    if(city){const d=await call('getWarehouses',{CityRef:city,FindByString:q,Limit:'30',Language:'UA'});
      return json((d.data||[]).map(w=>w.Description))}
    if(q.length<2)return json([]);
    const d=await call('searchSettlements',{CityName:q,Limit:'10',Page:'1'});
    return json(((d.data&&d.data[0]&&d.data[0].Addresses)||[]).map(a=>({name:a.Present,ref:a.DeliveryCity})));
  }catch(e){return json([])}
};
