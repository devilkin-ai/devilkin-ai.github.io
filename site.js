const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)]
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,phone=matchMedia('(max-width: 899px)')
// a sentence goes to Telegram or Gmail, ready to send
const go=(via,text)=>{const t=encodeURIComponent(text)
  if(via=='tg')return open('https://t.me/devilkinai?text='+t,'_blank','noopener')
  const m='devilkin.dev@gmail.com',s=encodeURIComponent(L.subj)
  if(matchMedia('(pointer: coarse)').matches)location.href=`mailto:${m}?subject=${s}&body=${t}`
  else open(`https://mail.google.com/mail/?view=cm&fs=1&to=${m}&su=${s}&body=${t}`,'_blank','noopener')}
$$('[data-via]').forEach(b=>b.onclick=()=>{const a=$('textarea',b.closest('dialog,form')),v=a.value.trim();go(b.dataset.via,b.closest('dialog')?(v||L.tgstart):v?v:L.tgstart)})
$$('[data-write]').forEach(a=>a.onclick=e=>{if(a.dataset.write=='gm'&&!matchMedia('(pointer: coarse)').matches){e.preventDefault();go('gm','')}})
// windows
const show=d=>{d.showModal();document.body.classList.add('still')}
$$('dialog').forEach(d=>{d.onclick=e=>{if(e.target==d)d.close()};d.onclose=()=>document.body.classList.remove('still')})
$$('[data-store]').forEach(b=>b.onclick=()=>{const d=$('#store'),a=b.dataset.store=='a';$('h2',d).textContent=a?L.d2:L.d1;$('.dp',d).textContent=a?L.d2p:L.d1p;show(d)})
// the ticket: the stub comes off, then the window opens; closed again, the ticket is whole
$$('[data-pass]').forEach(b=>b.onclick=()=>{if(b.classList.contains('torn'))return;const d=$('#store');$('h2',d).textContent=L.d1;$('.dp',d).textContent=L.d1p
  b.classList.add('torn');setTimeout(()=>{show(d);d.addEventListener('close',()=>b.classList.remove('torn'),{once:true})},calm?0:760)})
$$('[data-open]').forEach(b=>b.onclick=()=>{const d=$('#write'),a=$('textarea',d);a.value=L['t_'+b.dataset.open];show(d);if(!phone.matches){a.focus();a.setSelectionRange(a.value.length,a.value.length)}})
// the newsletter
$$('.kit').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const m=$('.msg',f),b=$('button',f);b.disabled=true
  try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}),j=await r.json().catch(()=>({}))
    if(!r.ok||j.status=='failed')throw 0;f.classList.add('done');m.textContent=f.dataset.ok}
  catch{m.textContent=f.dataset.bad;b.disabled=false}})
// examples write themselves until you type
const ask=$('.ask textarea');if(ask&&!calm){let i=0,n=0,back=0
  const tick=()=>{const s=L.ex[i];if(document.activeElement==ask||ask.value)return setTimeout(tick,1500)
    n+=back?-1:1;ask.placeholder=s.slice(0,n)||' ';let w=back?22:62
    if(n>=s.length&&!back){back=1;w=2200}else if(n<=0){back=0;i=(i+1)%L.ex.length;w=300}
    setTimeout(tick,w)};setTimeout(()=>{n=L.ex[0].length;tick()},1800)}
// phones turn a little: after the mouse, or with the scroll on a phone
const T=$$('[data-tilt]');if(!calm){
  if(matchMedia('(hover: hover)').matches)T.forEach(e=>{e.onpointermove=v=>{const r=e.getBoundingClientRect();e.style.setProperty('--mx',((v.clientX-r.left)/r.width*2-1).toFixed(2));e.style.setProperty('--my',((v.clientY-r.top)/r.height*2-1).toFixed(2))};e.onpointerleave=()=>{e.style.setProperty('--mx',0);e.style.setProperty('--my',0)}})
  else{let w=0;addEventListener('scroll',()=>{if(w)return;w=requestAnimationFrame(()=>{w=0;T.forEach(e=>{const r=e.getBoundingClientRect(),c=(r.top+r.height/2)/innerHeight*2-1;if(c>-2&&c<2)e.style.setProperty('--mx',(c*.7).toFixed(2))})})},{passive:true})}}
// contacts in the bar once the writing field is gone
const f=$('.ask');if(f)new IntersectionObserver(([e])=>document.body.classList.toggle('past',!e.isIntersecting&&e.boundingClientRect.top<80)).observe(f);else document.body.classList.add('past')
// Lazy Stretch: tap a part, drag the day, watch the film
$$('.bc').forEach(b=>b.onclick=()=>{$$('.bc').forEach(x=>{x.classList.toggle('up',x==b);x.setAttribute('aria-pressed',x==b)});$('.part').textContent=b.getAttribute('aria-label')})
const R=$('.sld input');if(R){const V=[14,12,9,6],c=R.closest('.cm');const set=()=>{c.style.setProperty('--k',R.value);c.style.setProperty('--cm',V[R.value]);$('.gv').textContent=V[R.value]+' '+L.cm;$$('.ln i').forEach((i,k)=>i.classList.toggle('on',k==R.value));R.setAttribute('aria-valuetext',`${V[R.value]} ${L.cm}`)};R.oninput=set;set()}
$$('[data-film]').forEach(b=>b.onclick=()=>{const d=$('.dev',b.closest('.pn')),r=$('.fr',d);if(d.classList.contains('on')){$('video',r)?.remove();d.classList.remove('on');return}
  const v=document.createElement('video');Object.assign(v,{src:'/img/film.mp4',poster:'/img/film.webp',muted:true,loop:true,playsInline:true});r.append(v);d.classList.add('on');v.play();d.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})})
