/* Dream Studio Print — Flyers only. Uses the existing product viewer and quote form. */
(() => {
  'use strict';
  const viewer=document.querySelector('#product-viewer');
  const shell=document.querySelector('#viewer-shell');
  const gallery=document.querySelector('#viewer-gallery');
  if(!viewer||!shell||!gallery||document.querySelector('#dsp-flyer-style'))return;
  const style=document.createElement('style');style.id='dsp-flyer-style';
  style.textContent=`
  #product-viewer[data-product="flyers"]{--viewer-bg:#090909;--viewer-fg:#f6f3ee;--viewer-muted:#a7a7a7;--viewer-line:#303030;--viewer-card:#161616}
  #product-viewer[data-product="flyers"] .viewer-hero-copy,#product-viewer[data-product="flyers"] .viewer-copy-grid,#product-viewer[data-product="flyers"] #viewer-specs,#product-viewer[data-product="flyers"] #viewer-gallery,#product-viewer[data-product="flyers"] .viewer-cta,#product-viewer[data-product="flyers"] .dsp-flyers-moq{display:none!important}
  #product-viewer[data-product="flyers"] .viewer-content{padding:0;background:#090909}
  #product-viewer[data-product="flyers"] .viewer-hero{height:100svh;background:#0a0a0a}
  #product-viewer[data-product="flyers"] .viewer-hero>img{width:100%;height:100%;object-fit:cover}
  #product-viewer[data-product="flyers"] .viewer-hero-shade{background:linear-gradient(180deg,#0005,#0003 40%,#0007)}
  #product-viewer:not([data-product="flyers"]) .dsp-flyer-hero,#product-viewer:not([data-product="flyers"]) #dsp-flyer-page{display:none!important}
  .dsp-flyer-hero{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;color:white;overflow:hidden}
  .dsp-flyer-word{display:flex;justify-content:center;align-items:center;white-space:nowrap;font-family:Impact,'Arial Narrow',sans-serif;font-weight:400;font-size:clamp(100px,25vw,390px);line-height:.84;letter-spacing:-.02em;transform:scaleX(.64);transform-origin:center}
  .dsp-flyer-word span{display:inline-block;will-change:transform;animation:dsp-flyer-wave .95s cubic-bezier(.18,.7,.22,1) backwards;animation-delay:calc(var(--i)*65ms)}
  @keyframes dsp-flyer-wave{0%{transform:translateY(40%) skewY(-8deg);opacity:0}58%{transform:translateY(-8%);opacity:1}100%{transform:translateY(0);opacity:1}}
  .dsp-flyer-scroll{position:absolute;bottom:6vh;left:6vw;font-size:.7rem;letter-spacing:.18em;text-transform:uppercase;color:#eee}
  #dsp-flyer-page{color:#f6f3ee;overflow:hidden;background:#090909}
  #dsp-flyer-page h3,#dsp-flyer-page h4{font-family:Impact,'Arial Narrow',sans-serif;font-weight:400;text-transform:uppercase;letter-spacing:.01em;line-height:.98;margin:0 0 24px}
  #dsp-flyer-page h3{font-size:clamp(2.7rem,5vw,5.4rem)}
  #dsp-flyer-page p{line-height:1.65;color:#b8b8b8;margin:0 0 22px}
  .dsp-flyer-wrap{max-width:1500px;margin:auto;padding:clamp(55px,9vw,135px) clamp(22px,8vw,130px)}
  .dsp-flyer-intro{display:grid;grid-template-columns:1.3fr .8fr;gap:clamp(35px,8vw,120px);align-items:center}
  .dsp-flyer-intro-art{position:relative;isolation:isolate;padding:0 0 9% 9%}
  .dsp-flyer-intro-art:before{content:'';position:absolute;inset:9% 12% 0 0;background:#c35c83;z-index:-1}
  .dsp-flyer-intro-art img{width:100%;aspect-ratio:1;object-fit:cover;display:block}
  .dsp-flyer-moq{display:inline-block;border:1px solid #d3ae72;padding:12px 18px;color:#e6c990;font-size:.82rem;letter-spacing:.11em;text-transform:uppercase}
  .dsp-flyer-options{background:#151515}
  .dsp-flyer-options .dsp-flyer-wrap{padding-top:70px;padding-bottom:70px}
  .dsp-flyer-options h3{text-align:center;font-size:clamp(2rem,3.8vw,4rem)}
  .dsp-size-board{position:relative;max-width:1000px;margin:35px auto 90px;aspect-ratio:1000/330}
  .dsp-size{position:absolute;border:1px solid #aadfdf;background:#87d6db;color:#153235;display:grid;place-items:center;font-family:'Arial Narrow',Arial,sans-serif;font-weight:400;font-size:clamp(.8rem,2.2vw,2rem);transition:transform .2s,background .2s;cursor:pointer;padding:0}
  .dsp-size:hover,.dsp-size:focus-visible,.dsp-size[aria-pressed="true"]{background:#c7f2f3;transform:translateY(-4px);outline:2px solid #fff;outline-offset:3px}
  .dsp-folds{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(8px,2vw,32px);max-width:1000px;margin:auto}
  .dsp-fold{border:0;background:transparent;color:#f5f2ee;cursor:pointer;padding:12px 3px;text-align:center;min-width:0}
  .dsp-fold svg{display:block;width:100%;height:auto;max-height:215px;margin:auto;transition:transform .25s;overflow:visible}
  .dsp-fold:hover svg,.dsp-fold:focus-visible svg,.dsp-fold[aria-pressed="true"] svg{transform:translateY(-8px) rotate(-3deg)}
  .dsp-fold[aria-pressed="true"]{outline:1px solid #e6c990;outline-offset:4px}
  .dsp-fold span{display:block;font-family:'Arial Narrow',Arial,sans-serif;text-transform:uppercase;font-size:clamp(.7rem,1.35vw,1.15rem);margin-top:14px}
  .dsp-flyer-work{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-bottom:50px}
  .dsp-flyer-work img{display:block;width:100%;aspect-ratio:1;object-fit:cover}
  .dsp-flyer-order{display:grid;grid-template-columns:1.15fr .85fr;gap:clamp(30px,7vw,95px);align-items:start}
  .dsp-flyer-order>img{width:100%;display:block;aspect-ratio:4/5;object-fit:cover}
  .dsp-flyer-order form{display:grid;gap:18px;margin:26px 0 0}
  .dsp-flyer-order label{display:grid;gap:8px;font-size:.75rem;text-transform:uppercase;letter-spacing:.1em;color:#ccc}
  .dsp-flyer-order select,.dsp-flyer-order input{width:100%;padding:13px 14px;background:#87d6db;color:#122c2f;border:1px solid #87d6db;border-radius:0;font:inherit;font-size:1rem;letter-spacing:0;text-transform:none}
  .dsp-flyer-order select:focus-visible,.dsp-flyer-order input:focus-visible{outline:2px solid white;outline-offset:3px}
  .dsp-flyer-order button{background:#f5f1e9;color:#111;border:0;padding:17px 22px;font-weight:750;cursor:pointer;text-align:left;display:flex;justify-content:space-between}
  .dsp-flyer-next{position:relative;width:100%;height:100svh;min-height:420px;overflow:hidden;background:#111;border:0;padding:0;display:block;cursor:pointer;color:white;text-align:center}
  .dsp-flyer-next img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.67)}
  .dsp-flyer-next-cover{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
  .dsp-flyer-next-title{position:absolute;inset:0;display:grid;place-items:center;font-family:Impact,'Arial Narrow',sans-serif;font-size:clamp(4rem,15vw,15rem);font-weight:400;line-height:1;letter-spacing:.015em;transform:scaleX(.67);text-shadow:0 2px 20px #0004}
  .dsp-flyer-next small{position:absolute;bottom:5vh;left:0;right:0;color:#fff;letter-spacing:.15em;text-transform:uppercase}
  @media(max-width:760px){.dsp-flyer-intro,.dsp-flyer-order{grid-template-columns:1fr}.dsp-flyer-word{font-size:32vw;transform:scaleX(.67)}.dsp-size-board{margin-bottom:45px}.dsp-folds{grid-template-columns:repeat(3,1fr);gap:20px}.dsp-flyer-work{gap:10px}.dsp-flyer-next{height:80svh}}
  @media(prefers-reduced-motion:reduce){.dsp-flyer-word span{animation:none;transform:none!important}.dsp-fold svg,.dsp-size{transition:none}}
  `;
  document.head.append(style);
  const sizes=[['11 × 17',0,0,30.5,62.5],['9 × 16',32.2,0,28.7,50.5],['8.5 × 14',62.5,0,25,48.5],['8 × 8',32.2,54.5,14.5,45.5],['5.5 × 5.5',49.5,56,10,31.5],['8.5 × 11',62.5,52,19.7,48],['8.5 × 5.5',84,52,15.5,31.5]];
  const folds=[['Half fold',[[24,32,103,8,103,137,24,161],[24,32,113,62,113,202,24,172]]],['Z fold',[[24,10,83,30,83,158,24,140],[83,30,36,70,36,190,83,158],[36,70,101,94,101,218,36,194]]],['Tri fold',[[20,52,72,12,72,153,20,193],[72,12,112,48,112,184,72,153],[20,52,91,76,91,216,20,193]]],['Double parallel fold',[[26,45,66,12,66,151,26,182],[66,12,48,43,48,181,66,151],[26,45,60,69,60,208,26,182],[60,69,95,90,95,224,60,208]]],['Gate fold',[[11,28,129,28,129,183,11,183],[11,28,62,51,62,208,11,184],[129,28,78,51,78,208,129,184]]]];
  const hero=viewer.querySelector('.viewer-hero');let page, overlay, tick=false;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function syncSelected(){if(!page)return;const size=page.querySelector('#dsp-flyer-size').value,fold=page.querySelector('#dsp-flyer-fold').value;page.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.size===size)));page.querySelectorAll('[data-fold]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.fold===fold)));}
  function build(){
    overlay=document.createElement('div');overlay.className='dsp-flyer-hero';overlay.setAttribute('aria-hidden','true');overlay.innerHTML='<div class="dsp-flyer-word">'+[...'FLYERS'].map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('')+'</div><span class="dsp-flyer-scroll">Scroll to explore ↓</span>';hero.append(overlay);
    page=document.createElement('section');page.id='dsp-flyer-page';page.setAttribute('aria-label','Flyers and brochures');
    const foldMarkup=folds.map(([name,polys])=>`<button type="button" class="dsp-fold" data-fold="${name}" aria-pressed="false"><svg viewBox="0 0 140 235" aria-hidden="true">${polys.map((p,i)=>`<polygon points="${p.join(' ')}" fill="${i===0?'#f0aec6':i===polys.length-1?'#d77d9f':'#e598b4'}" stroke="#f9d4e1" stroke-width=".8"/>`).join('')}</svg><span>${name}</span></button>`).join('');
    page.innerHTML=`<section class="dsp-flyer-wrap dsp-flyer-intro"><div class="dsp-flyer-intro-art"><img src="flyers.webp" alt="Dream Studio flyer printing design example" loading="lazy"></div><div><h3>We do flyers.</h3><p>Promote your business, launch a campaign or introduce a new menu with custom flyers and brochures. Explore sizes and folding styles, then tell us what you need for a personalized quote.</p><span class="dsp-flyer-moq">Minimum order quantity: 200 flyers</span></div></section>
    <section class="dsp-flyer-options"><div class="dsp-flyer-wrap"><h3>Find your size.</h3><p style="text-align:center">Choose your preferred size (inches).</p><div class="dsp-size-board">${sizes.map(([s,x,y,w,h])=>`<button type="button" class="dsp-size" data-size="${s}" aria-pressed="false" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%">${s}</button>`).join('')}</div><h3>Choose your fold.</h3><p style="text-align:center">Select a folding style or request a flat flyer.</p><div class="dsp-folds">${foldMarkup}</div></div></section>
    <section class="dsp-flyer-wrap"><div class="dsp-flyer-work"><img src="portfolio-flyers-2.webp" alt="Flyer design example" loading="lazy"><img src="portfolio-flyers-3.webp" alt="Promotional print design example" loading="lazy"></div><div class="dsp-flyer-order"><img src="portfolio-flyers-4.webp" alt="Brochure printing design example" loading="lazy"><div><h3>Flyers &amp; brochures.</h3><p>Choose your preferences. We will confirm stock, size, folding availability, turnaround and pricing in your quote.</p><span class="dsp-flyer-moq">MOQ: 200 flyers</span><form id="dsp-flyer-request"><label>Size<select id="dsp-flyer-size">${sizes.map(([s])=>`<option>${s}</option>`).join('')}<option>Custom size</option></select></label><label>Quantity<input id="dsp-flyer-quantity" type="number" min="200" step="1" value="200" required></label><label>Folding<select id="dsp-flyer-fold"><option>No fold</option>${folds.map(([s])=>`<option>${s}</option>`).join('')}</select></label><button type="submit">Request a quote <span aria-hidden="true">↗</span></button></form></div></div></section>
    <button type="button" class="dsp-flyer-next" aria-label="Next project: Stationery"><img src="portfolio-stationery.webp" alt="" loading="lazy"><svg class="dsp-flyer-next-cover" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path id="dsp-flyer-wave-path" fill="#161616" d="M0 0 H1000 V1000 Q500 1000 0 1000 Z"/></svg><span class="dsp-flyer-next-title">NEXT PROJECT</span><small>Stationery →</small></button>`;
    gallery.before(page);
    const size=page.querySelector('#dsp-flyer-size'),fold=page.querySelector('#dsp-flyer-fold');size.value='8.5 × 11';
    page.querySelectorAll('[data-size]').forEach(b=>b.addEventListener('click',()=>{size.value=b.dataset.size;syncSelected()}));
    page.querySelectorAll('[data-fold]').forEach(b=>b.addEventListener('click',()=>{fold.value=b.dataset.fold;syncSelected()}));
    size.addEventListener('change',syncSelected);fold.addEventListener('change',syncSelected);syncSelected();
    page.querySelector('#dsp-flyer-request').addEventListener('submit',e=>{e.preventDefault();const form=document.querySelector('#quote-form');if(!form)return;const qty=page.querySelector('#dsp-flyer-quantity').value;form.elements.service.value='Flyers & brochures';form.elements.quantity.value=qty;const details=`Flyers / brochures\nSize: ${size.value} inches\nQuantity: ${qty}\nFolding: ${fold.value}`;form.elements.message.value=[form.elements.message.value.trim(),details].filter(Boolean).join('\n\n');document.querySelector('#viewer-quote-link')?.click();});
    page.querySelector('.dsp-flyer-next').addEventListener('click',()=>{history.pushState({product:'stationery'},'','#stationery');window.dispatchEvent(new PopStateEvent('popstate',{state:{product:'stationery'}}));});
  }
  function draw(){tick=false;if(viewer.dataset.product!=='flyers'||!page)return;const r=hero.getBoundingClientRect(),v=shell.getBoundingClientRect();const p=Math.max(0,Math.min(1,(v.top-r.top)/Math.max(1,r.height)));if(!reduced){overlay.querySelectorAll('.dsp-flyer-word span').forEach((s,i)=>{s.style.transform=`translateY(${p*(-100+Math.sin(i*.9+p*5)*54)}%)`;});overlay.style.opacity=String(1-p*.65);}const n=page.querySelector('.dsp-flyer-next').getBoundingClientRect();const q=reduced?1:Math.max(0,Math.min(1,(v.bottom-n.top)/Math.max(1,n.height)));const y=1000*(1-q*q),bend=160*Math.sin(Math.PI*q);page.querySelector('#dsp-flyer-wave-path').setAttribute('d',`M0 0 H1000 V${Math.max(0,y-bend*.45)} Q500 ${y+bend} 0 ${y} Z`);}
  function schedule(){if(!tick){tick=true;requestAnimationFrame(draw)}}
  function render(){if(viewer.dataset.product!=='flyers')return;if(!page)build();schedule();}
  new MutationObserver(render).observe(viewer,{attributes:true,attributeFilter:['data-product','class']});new MutationObserver(render).observe(gallery,{childList:true});shell.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);render();
})();
