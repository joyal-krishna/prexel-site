(()=>{const C=window.PREXEL||{},$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const h=$('header');addEventListener('scroll',()=>h.classList.toggle('scrolled',scrollY>8),{passive:true});
const m=$('.menu'),n=$('nav');m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('open'));
addEventListener('keydown',e=>{if(e.key==='Escape'){n.classList.remove('open');m.setAttribute('aria-expanded',false)}});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});$$('.reveal').forEach(e=>io.observe(e));
const links={email:v=>'mailto:'+v,whatsapp:v=>'https://wa.me/'+v,instagram:v=>v};
$$('[data-c]').forEach(a=>{const k=a.dataset.c,v=C[k];if(v){a.href=links[k](v);if(a.dataset.show!==undefined)a.textContent=k==='whatsapp'?'+'+v:v}else if(a.dataset.show!==undefined){a.textContent='To be added';a.removeAttribute('href')}else a.hidden=true});
if(C.whatsapp){const a=document.createElement('a');a.className='btn wa';a.target='_blank';a.rel='noopener';a.href=links.whatsapp(C.whatsapp);a.textContent='WhatsApp';document.body.append(a)}
if(C.analyticsId&&$('#consent')){const c=$('#consent'),load=()=>{const s=document.createElement('script');s.src='https://www.googletagmanager.com/gtag/js?id='+C.analyticsId;document.head.append(s);window.dataLayer=[];function g(){dataLayer.push(arguments)}g('js',new Date);g('config',C.analyticsId)};
let p;try{p=localStorage.getItem('px-consent')}catch(e){}if(p==='yes')load();else if(!p)c.hidden=false;
c.onclick=e=>{const v=e.target.dataset.v;if(!v)return;try{localStorage.setItem('px-consent',v)}catch(x){}c.hidden=true;if(v==='yes')load()}}
$$('form[data-form]').forEach(f=>{const out=f.querySelector('.status'),b=f.querySelector('button');
const check=el=>{let t='';el.setCustomValidity('');if(el.type==='tel'&&el.value&&el.value.replace(/\D/g,'').length<8)el.setCustomValidity('Enter a valid phone number.');if(!el.validity.valid)t=el.validity.valueMissing?'This field is required.':el.validity.typeMismatch?(el.type==='email'?'Enter a valid email.':'Enter a full link starting with https://'):el.validationMessage;
el.classList.toggle('bad',!!t);el.setAttribute('aria-invalid',!!t);let s=el.parentElement.querySelector('.err');if(t){if(!s){s=document.createElement('span');s.className='err';el.parentElement.append(s)}s.textContent=t}else s&&s.remove();return !t};
f.addEventListener('input',e=>e.target.classList.contains('bad')&&check(e.target));
f.onsubmit=async e=>{e.preventDefault();out.className='status';out.textContent='';const bad=[...f.elements].filter(x=>x.name&&x.name!=='company_url'&&!check(x));if(bad.length){bad[0].focus();return}
if(!C.formEndpoint){out.classList.add('no');out.textContent='Preview mode: your details are valid but were NOT sent. Form delivery is not connected yet.';return}
b.disabled=true;const label=b.textContent;b.textContent='Sending…';
try{const d=new URLSearchParams(new FormData(f));d.append('form',f.dataset.form);const r=await fetch(C.formEndpoint,{method:'POST',body:d});const j=await r.json();if(!j.ok)throw 0;f.reset();out.classList.add('ok');out.textContent=f.dataset.done}
catch(x){out.classList.add('no');out.textContent='Sorry, that did not go through. Please try again, or contact us by email or WhatsApp.'}
b.disabled=false;b.textContent=label}});
})();
