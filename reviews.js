// ===== Відгуки про товари та магазин =====
// Показуються відгуки з вкладки «Відгуки» Google Таблиці (тільки ті, що ви туди додали — це і є модерація).
// Нові відгуки з сайту приходять вам у Telegram і в Netlify → Forms → «review».
(function(){
const R=()=>window.REVIEWS||[];
const stars=(r,big)=>`<span class="stars${big?' big':''}" aria-label="${r} з 5">${'★'.repeat(Math.round(r))}<i>${'★'.repeat(5-Math.round(r))}</i></span>`;
const forP=name=>R().filter(x=>x.p===name);
const avg=l=>l.reduce((a,x)=>a+x.r,0)/l.length;
const word=n=>{const d=n%10,h=n%100;return d===1&&h!==11?'відгук':d>=2&&d<=4&&(h<12||h>14)?'відгуки':'відгуків'};

// Рейтинг магазину в Google (оновлюйте цифри вручну за потреби)
const GOOGLE={rating:4.6,count:100,url:'https://www.google.com/maps?cid=16016481331574272038'};

function render(box){
  const prod=box.dataset.product||'',l=forP(prod);
  const title=prod?'Відгуки про товар':'Відгуки про магазин';
  const head=l.length?`<div class="rsum"><b>${avg(l).toFixed(1)}</b>${stars(avg(l),1)}<span>${l.length} ${word(l.length)}</span></div>`:
    `<p class="rempty">${prod?'Про цей товар ще немає відгуків. Будьте першим!':'Відгуків на сайті ще немає — залиште перший!'}</p>`;
  const list=l.slice().reverse().map(x=>`<div class="rev"><div class="rh"><b>${esc(x.n)}</b>${stars(x.r)}${x.d?`<small>${esc(x.d)}</small>`:''}</div><p>${esc(x.t)}</p></div>`).join('');
  const g=prod?'':`<a class="gbadge" href="${GOOGLE.url}" target="_blank" rel="noopener"><b>${GOOGLE.rating.toFixed(1)}</b>${stars(GOOGLE.rating)}<span>${GOOGLE.count} відгуків у Google →</span></a>`;
  box.innerHTML=`<div class="rhead"><h2>${title}</h2><button class="btn out" data-rform>✍️ Залишити відгук</button></div>${g}${head}
  <form class="rform" hidden novalidate>
    <div class="rstars" role="radiogroup" aria-label="Оцінка">${[1,2,3,4,5].map(i=>`<button type="button" data-star="${i}" class="on" aria-label="${i}">★</button>`).join('')}</div>
    <div class="row2"><label>Ваше ім’я *<input name="name" maxlength="60" required></label><label>Телефон або email <small>(не публікується)</small><input name="contact" maxlength="80"></label></div>
    <label>Відгук *<textarea name="text" rows="4" maxlength="1500" required placeholder="${prod?'Що сподобалось у товарі, як працює, чи рекомендуєте?':'Як вас обслужили, що сподобалось у магазині?'}"></textarea></label>
    <input name="website" class="hp" tabindex="-1" autocomplete="off">
    <button class="btn pri" type="submit">Надіслати відгук</button><p class="rmsg"></p>
  </form>
  <div class="rlist">${list}</div>`;
  const f=box.querySelector('.rform');let rating=5;
  box.querySelector('[data-rform]').onclick=()=>{f.hidden=!f.hidden;if(!f.hidden)f.elements.name.focus()};
  f.querySelectorAll('[data-star]').forEach(b=>b.onclick=()=>{rating=+b.dataset.star;f.querySelectorAll('[data-star]').forEach(x=>x.classList.toggle('on',+x.dataset.star<=rating))});
  f.onsubmit=async e=>{
    e.preventDefault();const msg=f.querySelector('.rmsg'),v=n=>f.elements[n].value.trim();
    if(v('name').length<2)return msg.textContent='Вкажіть ім’я';
    if(v('text').length<5)return msg.textContent='Напишіть кілька слів у відгуку';
    const btn=f.querySelector('[type=submit]');btn.disabled=true;msg.textContent='Надсилаємо…';
    const data={product:prod,name:v('name'),contact:v('contact'),rating,text:v('text'),website:v('website')};
    // 1) Netlify Forms (видно в Netlify → Forms, можна ввімкнути листи на email)
    const a=fetch('/',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},
      body:new URLSearchParams({'form-name':'review','bot-field':data.website,product:prod||'Магазин',name:data.name,contact:data.contact,rating:String(rating),text:data.text}).toString()}).then(r=>r.ok).catch(()=>false);
    // 2) повідомлення в Telegram
    const b=fetch('/.netlify/functions/review',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)}).then(r=>r.ok).catch(()=>false);
    const [ok1,ok2]=await Promise.all([a,b]);
    if(ok1||ok2){f.innerHTML='<p class="rdone">✅ Дякуємо! Відгук з’явиться на сайті після перевірки.</p>'}
    else{btn.disabled=false;msg.textContent='Не вдалося надіслати. Спробуйте пізніше або напишіть нам у Viber.'}
  };
}
function run(){document.querySelectorAll('[data-reviews]').forEach(render)}
// чекаємо, поки на сторінці товару з’явиться блок відгуків
run();new MutationObserver((m,o)=>{const b=document.querySelector('[data-reviews]:empty');if(b)render(b)}).observe(document.body,{childList:true,subtree:true});
})();
