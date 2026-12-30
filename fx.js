(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(c,p,h='',t='div')=>{const e=document.createElement(t);e.className=c;e.innerHTML=h;p.append(e);return e};
// split headlines into words
$$('.hero h1 .line>span,.page-hero h1 .line>span,main h2').forEach(n=>{n.innerHTML=n.textContent.trim().split(/\s+/).map((w,i)=>`<span class="w"><i style="transition-delay:${i*70}ms">${w}</i></span>`).join(' ')});
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('go');seen.unobserve(e.target)}}));
const start=()=>$$('.hero h1,.page-hero h1,main h2').forEach(e=>seen.observe(e));
// loading counter, once per visit
let shown;try{shown=sessionStorage.getItem('px-in');sessionStorage.setItem('px-in','1')}catch(e){}
if(!shown){const l=el('loader',document.body,'<img src="assets/mark-white.png" alt=""><b>0%</b>'),b=$('b',l),t0=performance.now();
const tick=t=>{const p=Math.min(1,(t-t0)/1300);b.textContent=Math.round(p*100)+'%';if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);
setTimeout(()=>{l.classList.add('done');start();setTimeout(()=>l.remove(),900)},1450)}else requestAnimationFrame(()=>requestAnimationFrame(start));
// living heroes: drifting light, spotlight, rotating badge
$$('.hero,.page-hero,.cta').forEach(h=>{[['#e9dcff','9s','-20%','-10%'],['#4a14c9','13s','45%','20%'],['#c48bff','11s','10%','55%']].forEach(([c,t,x,y])=>{const b=el('blob',h);b.style.cssText=`--c:${c};--t:${t};left:${x};top:${y}`});
const s=el('spot',h);let x=0,y=0,tx=0,ty=0,last=0,on=false;
h.addEventListener('pointermove',e=>{const r=h.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;last=performance.now()});
const run=t=>{if(!on)return;if(t-last>2500){tx=h.offsetWidth*(.5+.4*Math.sin(t/1700));ty=h.offsetHeight*(.5+.35*Math.cos(t/1300))}x+=(tx-x)*.08;y+=(ty-y)*.08;s.style.transform=`translate(${x}px,${y}px)`;requestAnimationFrame(run)};
new IntersectionObserver(([e])=>{const was=on;on=e.isIntersecting;if(on&&!was)requestAnimationFrame(run)}).observe(h);
if(!h.classList.contains('cta'))h.insertAdjacentHTML('beforeend','<svg class="ring" viewBox="0 0 200 200" aria-hidden="true"><path id="pxr" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" fill="none"/><text><textPath href="#pxr" textLength="486">INFLUENCE THAT FEELS REAL ✦ PREXEL ✦</textPath></text></svg>')});
// home phone: floating tags, rotating concepts, tilt
const c=$('.concept');if(c){const s=el('stage',c.parentNode);s.append(c);
[['♥ Creators','-8%','12%'],['▶ Short videos','62%','30%'],['✦ UGC','-12%','56%'],['★ Campaigns','58%','70%']].forEach(([t,x,y],i)=>{const k=el('chip',s,t,'span');k.style.cssText=`left:${x};top:${y};animation-delay:${-i*.8}s`});
const p=$('p',c),lines=["Your product, told in a creator's voice.",'A Kerala café, seen through a food creator.','A skincare routine, filmed for real.','A fashion drop, styled by local creators.'];let i=0;
setInterval(()=>{p.classList.add('swap');setTimeout(()=>{p.innerHTML='<small>Creative concept</small>'+lines[++i%lines.length];p.classList.remove('swap')},350)},2800);
$('.hero').addEventListener('pointermove',e=>{s.style.transform=`perspective(900px) rotateY(${(e.clientX/innerWidth-.5)*18}deg) rotateX(${(.5-e.clientY/innerHeight)*12}deg)`})}
// second ribbon and giant scrolling words on home
const t=$('.ticker');let k;if(t){const a=t.cloneNode(true);a.classList.add('alt');t.after(a);
const next=a.nextElementSibling;k=document.createElement('div');k.className='kinetic';k.setAttribute('aria-hidden','true');k.innerHTML='<div>BRANDS × CREATORS × BRANDS × CREATORS</div><div>REAL VOICES ✦ REAL REACH ✦ REAL VOICES</div>';next.after(k)}
// scroll-linked motion
const bar=el('progress',document.body),lights=$$('.big li,a.row');let q=false;
const move=()=>{q=false;const H=innerHeight,max=document.documentElement.scrollHeight-H;bar.style.transform=`scaleX(${max>0?scrollY/max:0})`;
if(k){const r=k.getBoundingClientRect(),d=(H-r.top)*.55;k.children[0].style.transform=`translateX(${-d}px)`;k.children[1].style.transform=`translateX(${d-900}px)`}
lights.forEach(n=>{const r=n.getBoundingClientRect(),m=r.top+r.height/2;n.classList.toggle('lit',m>H*.35&&m<H*.62)})};
addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(move)}},{passive:true});move();
// magnetic buttons (mouse only)
if(matchMedia('(pointer:fine)').matches)$$('.btn').forEach(b=>{b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.4}px)`};b.onpointerleave=()=>b.style.transform=''});
})();
// extra touches
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const add=(p,c,css,t='span',h='')=>{const e=document.createElement(t);e.className=c;e.style.cssText=css;e.innerHTML=h;e.setAttribute('aria-hidden','true');p.append(e);return e};
document.querySelectorAll('.hero,.page-hero,.cta').forEach(h=>[[8,12,26],[46,8,16],[88,22,34],[70,78,18],[4,82,22],[55,60,12]].forEach(([x,y,s],i)=>add(h,'star',`left:${x}%;top:${y}%;font-size:${s}px;animation-delay:${-i*.7}s`,'span','✦')));
document.querySelectorAll('section.mist').forEach((s,i)=>add(s,'orb',i%2?'right:-80px;bottom:-100px':'left:-100px;top:-80px'));
document.querySelectorAll('main h2').forEach(h=>h.insertAdjacentHTML('beforeend','<svg class="scribble" viewBox="0 0 170 18" aria-hidden="true"><path d="M4 11Q25 2 46 10T88 10T130 10T166 7"/></svg>'));
addEventListener('pointerdown',e=>{for(let i=0;i<7;i++){const a=i/7*6.283,b=add(document.body,'burst',`left:${e.clientX-9}px;top:${e.clientY-12}px;--x:${Math.cos(a)*46}px;--y:${Math.sin(a)*46}px`,'span','✦');setTimeout(()=>b.remove(),750)}});
})();
