// ===== Оформлення замовлення =====
(function(){
const F=document.getElementById('coForm');if(!F)return;
const el=id=>document.getElementById(id),val=n=>(F.elements[n]&&F.elements[n].value||'').trim();
const sel=n=>(F.querySelector(`input[name="${n}"]:checked`)||{}).value;
const fmt=v=>Math.round(v).toLocaleString('uk-UA')+' грн';
let npCityRef='';

function items(){return Object.keys(cart).filter(i=>PRODUCTS[i]).map(i=>({p:PRODUCTS[i],q:cart[i]}))}
function summary(){
  const L=items();let sum=0,unk=false;
  el('coItems').innerHTML=L.map(({p,q})=>{if(p.p==null)unk=true;else sum+=p.p*q;
    return `<div class="coit"><span class="th">${p.h?`<img src="${pimg(p)}" alt="">`:(ICONS[p.c]||'⚡')}</span><div>${esc(p.n)}<br><small>${q} шт. × ${p.p==null?'ціна за запитом':fmt(p.p)}</small></div><b>${p.p==null?'—':fmt(p.p*q)}</b></div>`}).join('')
    ||'<p>Кошик порожній. <a href="catalog.html">Перейти до каталогу →</a></p>';
  el('coTotal').innerHTML=L.length?`Разом: <b>${fmt(sum)}</b>${unk?'<small>+ товари з ціною за запитом</small>':''}`:'';
  el('coSubmit').disabled=!L.length;
  const card=F.querySelector('input[value="card"]');card.disabled=unk;
  if(unk&&card.checked)F.querySelector(sel('delivery')==='pickup'?'input[value="shop"]':'input[value="cod"]').checked=true;
  el('payNote').textContent=unk?'Оплата карткою недоступна: у кошику є товари з ціною за запитом. Ми зателефонуємо й уточнимо ціну.':'';
  return {L,sum,unk};
}
function delivery(){
  const d=sel('delivery');
  F.querySelectorAll('.dfields').forEach(x=>x.hidden=x.dataset.for!==d);
  F.querySelector('[data-pay="cod"]').hidden=d==='pickup';F.querySelector('[data-pay="shop"]').hidden=d!=='pickup';
  const p=sel('pay');if(d==='pickup'&&p==='cod'||d!=='pickup'&&p==='shop')F.querySelector('input[value="card"]').checked=true;
  summary();
}
F.addEventListener('change',e=>{if(e.target.name==='delivery')delivery();if(e.target.name==='pay')summary()});

// --- автопідказки Нової Пошти ---
function sug(input,box,load,pick){
  let t;input.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(async()=>{
    const list=await load(input.value.trim()).catch(()=>[]);
    box.innerHTML=list.slice(0,10).map((x,i)=>`<a href="#" data-i="${i}">${esc(x.name||x)}</a>`).join('');box.style.display=list.length?'block':'none';
    box.onclick=e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();pick(list[+a.dataset.i]);box.style.display='none'};
  },250)});
  document.addEventListener('click',e=>{if(e.target!==input&&!box.contains(e.target))box.style.display='none'});
}
const np=q=>fetch('/.netlify/functions/np?'+q).then(r=>r.ok?r.json():[]);
sug(el('npCity'),el('npCitySug'),q=>q.length<2?Promise.resolve([]):np('q='+encodeURIComponent(q)),x=>{el('npCity').value=x.name;npCityRef=x.ref;el('npBranch').value='';el('npBranch').focus()});
el('npCity').addEventListener('input',()=>npCityRef='');
sug(el('npBranch'),el('npBranchSug'),q=>npCityRef?np('city='+npCityRef+'&q='+encodeURIComponent(q)):Promise.resolve([]),x=>el('npBranch').value=x);
el('npBranch').addEventListener('focus',()=>{if(npCityRef&&!el('npBranch').value)el('npBranch').dispatchEvent(new Event('input'))});

// --- відправка ---
const err=t=>{el('coErr').textContent=t;if(t)el('coErr').scrollIntoView({block:'nearest',behavior:'smooth'})};
F.addEventListener('submit',async e=>{
  e.preventDefault();err('');
  const {L}=summary();if(!L.length)return err('Кошик порожній');
  const d=sel('delivery'),pay=sel('pay');
  if(val('name').length<2)return err('Вкажіть ім’я');
  if(val('phone').replace(/\D/g,'').length<10)return err('Вкажіть номер телефону повністю, напр. +380501234567');
  if(d==='np'&&(!val('city')||!val('branch')))return err('Вкажіть місто і відділення Нової Пошти');
  if(d==='ukr'&&(!val('ucity')||!/^\d{5}$/.test(val('index'))||!val('address')))return err('Вкажіть місто, індекс (5 цифр) і адресу');
  if(!el('coAgree').checked)return err('Підтвердьте згоду з умовами оплати й доставки');
  const body={name:val('name'),phone:val('phone'),email:val('email'),note:val('note'),website:val('website'),delivery:d,pay,
    city:d==='ukr'?val('ucity'):val('city'),branch:val('branch'),index:val('index'),address:val('address'),
    items:L.map(({p,q})=>({n:p.n,q}))};
  const btn=el('coSubmit');btn.disabled=true;btn.textContent='Надсилаємо…';
  try{
    const r=await fetch('/.netlify/functions/order',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
    const res=await r.json().catch(()=>({error:'Помилка сервера'}));
    if(!r.ok||!res.ok)throw new Error(res.error||'Не вдалося оформити замовлення');
    // копія замовлення на email через Netlify Forms (помилку тут ігноруємо)
    const det=L.map(({p,q})=>`${p.n} × ${q}`).join('\n')+`\nДоставка: ${d} ${body.city} ${body.branch} ${body.index} ${body.address}\nОплата: ${pay}\nКоментар: ${body.note}`;
    await fetch('/',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},
      body:new URLSearchParams({'form-name':'order','order-id':res.orderId,name:body.name,phone:body.phone,email:body.email,details:det}).toString()}).catch(()=>{});
    try{localStorage.setItem('lastOrder12v',JSON.stringify({id:res.orderId,invoiceId:res.invoiceId||null,pay}))}catch(_){}
    for(const k in cart)delete cart[k];drawCart();
    location.href=res.pageUrl||('thanks.html?order='+encodeURIComponent(res.orderId));
  }catch(x){err(x.message+' Якщо не виходить — зателефонуйте нам.');btn.disabled=false;btn.textContent='Підтвердити замовлення'}
});
delivery();
})();
