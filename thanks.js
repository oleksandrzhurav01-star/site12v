(function(){
const U2=new URLSearchParams(location.search),id=U2.get('order')||'';
let last={};try{last=JSON.parse(localStorage.getItem('lastOrder12v'))||{}}catch(e){}
const t=document.getElementById('tText'),ico=document.querySelector('.tico'),h=document.querySelector('.tbox h1');
const num=id?` Номер замовлення: <b>${esc(id)}</b>.`:'';
t.innerHTML='Ми отримали ваше замовлення і скоро зателефонуємо.'+num;
if(last.id===id&&last.pay==='card'&&last.invoiceId){
  ico.textContent='⏳';h.textContent='Перевіряємо оплату…';
  let n=0;const check=()=>fetch('/.netlify/functions/order-status?invoiceId='+encodeURIComponent(last.invoiceId)).then(r=>r.json()).then(d=>{
    if(d.status==='success'){ico.textContent='✅';h.textContent='Оплата пройшла успішно!';t.innerHTML='Дякуємо! Ми вже отримали оплату і скоро зв’яжемося з вами.'+num}
    else if(d.status==='failure'||d.status==='expired'){ico.textContent='⚠️';h.textContent='Оплата не пройшла';t.innerHTML='Замовлення збережене, але оплата не пройшла. Ми зателефонуємо, щоб домовитися про інший спосіб оплати.'+num}
    else if(++n<10)setTimeout(check,3000);
    else{ico.textContent='✅';h.textContent='Дякуємо за замовлення!';t.innerHTML='Статус оплати ще оновлюється — ми повідомимо вас, щойно вона надійде.'+num}
  }).catch(()=>{ico.textContent='✅';h.textContent='Дякуємо за замовлення!'});
  check();
}
})();
