const pid=+new URLSearchParams(location.search).get('id'),P0=PRODUCTS[pid],root=$('product');
if(!P0){root.innerHTML='<h2>Товар не знайдено</h2><p><a href="catalog.html">← До каталогу</a></p>'}
else{
  const p=P0,cnt={};PRODUCTS.forEach(x=>{const w=x.n.split(' ')[0];cnt[w]=(cnt[w]||0)+1});
  const parts=p.n.split(' '),brand=(cnt[parts[0]]>=3&&/^[A-Za-z]+$/.test(parts[0])&&parts.length>1)?parts[0]:'';
  const model=brand?parts.slice(1).join(' '):p.n;
  const feats=p.ft?p.ft.split(/[;,]\s*/).filter(Boolean):[];
  const rows=[['Виробник',brand],['Модель',model],['Категорія',p.c],...(p.sp||[]),['Наявність',/^так$/i.test(p.av||'')?'✅ В наявності':(p.av||'Уточнюйте за телефоном')]].filter(r=>r[1]);
  document.title=p.n+' — 12 Вольт';
  const sim=PRODUCTS.filter(x=>x.c===p.c&&x.i!==p.i).slice(0,4);
  root.innerHTML=`<p class="crumbs"><a href="index.html">Головна</a> › <a href="catalog.html">Каталог</a> › <a href="${SLUG[p.c]}.html">${p.c}</a></p>
  <div class="pgrid">
    <div class="pgal"><div class="pphoto"><img src="${pimg(p)}" alt="${esc(p.n)}" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${ICONS[p.c]||'⚡'}'}))"></div>${(p.ph||[]).length>1?`<div class="pthumbs">${p.ph.map((u,k)=>`<button class="pth${k?'':' on'}" data-ph="${esc(u)}"><img src="${esc(u)}" alt="" loading="lazy"></button>`).join('')}</div>`:''}</div>
    <div class="pinfo">
      <h1>${esc(p.n)}</h1>
      ${price(p)}
      <div class="pbtns"><button class="btn pri" data-add="${p.i}">🛒 У кошик</button><a class="btn out" href="${tel}">📞 Подзвонити</a><a class="btn viber" href="${vib}">💬 Viber</a></div>
      <h3>Опис</h3>${(p.ds||'').split(/\n\s*\n/).map(t=>`<p class="pdesc">${esc(t)}</p>`).join('')}
      <h3>Характеристики</h3>
      <table class="spec">${rows.map(r=>`<tr><td>${r[0]}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>
      ${feats.length?`<h3>Додатково</h3><ul class="feat">${feats.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>`:''}
      <p class="pnote">Повні характеристики, комплектацію та наявність уточнюйте в консультанта за телефоном або у Viber.</p>
    </div>
  </div>
  <section class="reviews" data-reviews data-product="${esc(p.n)}"></section>
  ${sim.length?`<h2>Схожі товари</h2><div class="grid">${sim.map(x=>`<div class="card"><a class="ico" href="product.html?id=${x.i}"><img src="${pimg(x)}" alt="" loading="lazy" onerror="this.replaceWith('${ICONS[x.c]||'⚡'}')"></a><a class="name" href="product.html?id=${x.i}">${esc(x.n)}</a>${price(x)}<button class="btn" data-add="${x.i}">У кошик</button></div>`).join('')}</div>`:''}`;
}

document.addEventListener('click',e=>{const b=e.target.closest('[data-ph]');if(!b)return;const im=document.querySelector('.pphoto img');if(im)im.src=b.dataset.ph;document.querySelectorAll('.pth').forEach(x=>x.classList.toggle('on',x===b))});
