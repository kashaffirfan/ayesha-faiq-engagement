{
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Confetti ---------- */
const cc=$('confetti'),cx=cc.getContext('2d');let parts=[],running=false;
const cols=['#c9b5e8','#a688d3','#ffffff','#e9dcfb','#c4a56b','#f4d7e6'];
function sizeC(){const d=devicePixelRatio||1;cc.width=innerWidth*d;cc.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0)}
sizeC();addEventListener('resize',sizeC);
function burst(x,y,n){
  if(reduce)return;
  for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=3+Math.random()*7;
    parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-4,r:Math.random()*6,vr:(Math.random()-.5)*.3,w:5+Math.random()*7,c:cols[i%cols.length],h:Math.random()<.35,l:0})}
  if(!running){running=true;requestAnimationFrame(loop)}
}
function loop(){
  cx.clearRect(0,0,innerWidth,innerHeight);
  parts=parts.filter(p=>p.l<220&&p.y<innerHeight+40);
  for(const p of parts){p.l++;p.vy+=.16;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;
    cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.globalAlpha=Math.max(0,1-p.l/220);
    if(p.h){cx.beginPath();const s=p.w/10;cx.moveTo(0,3*s);cx.bezierCurveTo(-10*s,-4*s,-4*s,-10*s,0,-4*s);cx.bezierCurveTo(4*s,-10*s,10*s,-4*s,0,3*s);cx.fill()}
    else cx.fillRect(-p.w/2,-p.w/4,p.w,p.w/2);
    cx.restore()}
  if(parts.length)requestAnimationFrame(loop);else{running=false;cx.clearRect(0,0,innerWidth,innerHeight)}
}

/* ---------- Envelope ---------- */
const env=$('env'),intro=$('intro');let opened=false;
function openEnv(){
  if(opened)return;opened=true;
  intro.classList.add('opening');env.classList.add('untie');
  song.volume=.6;song.currentTime=118;song.play().catch(()=>{});
  const r=$('seal').getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,50);
  setTimeout(()=>env.classList.add('flap'),reduce?0:900);
  setTimeout(()=>env.classList.add('rise'),reduce?0:1800);
  setTimeout(()=>{intro.classList.add('done');document.body.classList.remove('locked');burst(innerWidth/2,innerHeight*.35,90)},reduce?200:3300);
}
$('seal').addEventListener('click',openEnv);

/* ---------- Petals ---------- */
if(!reduce){const pe=$('petals');let h='';
  for(let i=0;i<14;i++){const s=10+Math.random()*12;
    h+=`<svg width="${s}" height="${s*1.2}" style="left:${Math.random()*100}%;animation-duration:${14+Math.random()*12}s;animation-delay:${-Math.random()*20}s"><use href="#petal"/></svg>`}
  pe.innerHTML=h}

/* ---------- Scratch card ---------- */
const fo=$('foil'),fx=fo.getContext('2d');let started=false,done=false,last=null,moves=0;
function paint(){
  if(started||done)return;
  const r=fo.getBoundingClientRect(),d=devicePixelRatio||1,w=r.width,h=r.height;if(!w)return;
  fo.width=w*d;fo.height=h*d;fx.setTransform(d,0,0,d,0,0);fx.globalCompositeOperation='source-over';
  const g=fx.createLinearGradient(0,0,w,h);g.addColorStop(0,'#c7b1ec');g.addColorStop(.45,'#ece2fb');g.addColorStop(.55,'#dccbf5');g.addColorStop(1,'#a98cd6');
  fx.fillStyle=g;fx.fillRect(0,0,w,h);
  for(let i=0;i<120;i++){fx.fillStyle=`rgba(255,255,255,${Math.random()*.7})`;fx.beginPath();fx.arc(Math.random()*w,Math.random()*h,Math.random()*1.6,0,7);fx.fill()}
  fx.textAlign='center';fx.fillStyle='#4a3466';
  fx.font='italic 500 24px "Cormorant Garamond", Georgia, serif';fx.fillText('Scratch to reveal the date',w/2,h/2);
  fx.font='300 14px Jost, sans-serif';fx.fillStyle='#5f4a7c';fx.fillText('gently — it’s a little shy',w/2,h/2+26);
}
paint();document.fonts&&document.fonts.ready.then(paint);
new ResizeObserver(paint).observe(fo);
function pt(e){const r=fo.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function scratch(a,b){fx.globalCompositeOperation='destination-out';fx.lineWidth=40;fx.lineCap='round';fx.lineJoin='round';fx.beginPath();fx.moveTo(a.x,a.y);fx.lineTo(b.x,b.y);fx.stroke()}
fo.addEventListener('pointerdown',e=>{if(done)return;started=true;fo.setPointerCapture(e.pointerId);last=pt(e);scratch(last,{x:last.x+.1,y:last.y})});
fo.addEventListener('pointermove',e=>{if(!last||done)return;const p=pt(e);scratch(last,p);last=p;if(++moves%10===0)check()});
addEventListener('pointerup',()=>{if(last){last=null;check()}});
function check(){
  const {width:w,height:h}=fo;const data=fx.getImageData(0,0,w,h).data;let clear=0,tot=0;
  for(let i=3;i<data.length;i+=4*37){tot++;if(data[i]<40)clear++}
  if(clear/tot>.45)reveal();
}
function reveal(){
  if(done)return;done=true;fo.classList.add('gone');
  $('before').classList.add('hidden');$('revealed').classList.remove('hidden');
  const r=fo.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,120);
}
$('cheat').addEventListener('click',reveal);

/* ---------- Countdown ---------- */
const target=new Date('2026-12-25T20:00:00+05:00').getTime();
const pad=n=>String(n).padStart(2,'0');
function tick(){
  let s=Math.max(0,Math.floor((target-Date.now())/1000));
  if(s===0){$('cdNote').textContent='It’s today! Put on something lilac and come celebrate.'}
  $('cdD').textContent=Math.floor(s/86400);s%=86400;
  $('cdH').textContent=pad(Math.floor(s/3600));s%=3600;
  $('cdM').textContent=pad(Math.floor(s/60));$('cdS').textContent=pad(s%60);
}
tick();setInterval(tick,1000);

/* ---------- Relationship status ---------- */
const rows=[
  ['Strangers',100,'100% ✓',''],
  ['“Just friends” (sure…)',100,'100% ✓',''],
  ['Families said yes',100,'100% ✓',''],
  ['Engaged',99,'99%… loading','load'],
  ['Married',12,'coming soon, inshaAllah','soon']
];
const st=$('status');
st.innerHTML=rows.map(r=>`<li class="${r[3]}"><span class="lb">${r[0]}</span><span class="pc">${r[2]}</span><span class="tr"><span class="fill" data-w="${r[1]}"></span></span></li>`).join('');
const stObs=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){st.querySelectorAll('.fill').forEach((f,i)=>setTimeout(()=>f.style.width=f.dataset.w+'%',i*250));stObs.disconnect()}},{threshold:.3});
stObs.observe(st);

/* ---------- Predictions ---------- */
const preds=[
  'Faiq will check his pocket for the ring at least 17 times.',
  'Ayesha will look stunning. Not a prediction \u2014 a fact.',
  'Ayesha\u2019s side vs Faiq\u2019s side dance-off. Both will claim victory.',
  'Someone will cry happy tears. It might be Faiq.',
  'The mithai will disappear faster than the guests arrive.',
  'Two smiles so big, the photographer won\u2019t need to say \u201ccheese\u201d.'
];
const lilies=['lily1','lily2','lily3'];
const pr=$('pred');
pr.innerHTML=preds.map((t,i)=>`<button class="fc" aria-pressed="false"><span class="in"><span class="fa"><img src="assets/images/${lilies[i%3]}.webp" alt=""><b>Prediction ${i+1}</b><span>tap to reveal</span></span><span class="bk">${t}</span></span></button>`).join('');
pr.addEventListener('click',e=>{const c=e.target.closest('.fc');if(!c)return;const on=c.classList.toggle('on');c.setAttribute('aria-pressed',on);if(on){const r=c.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,24)}});

/* ---------- Sweet note ---------- */
function body(){const n=$('nName').value.trim(),t=$('nText').value.trim();return t+(n?`\n\n\u2014 ${n}`:'')}
const TO='ayeshasalman899@gmail.com,faiqahmed@gmail.com';
$('noteForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const msg=$('noteMsg'),btn=$('sendBtn'),name=$('nName').value.trim(),text=$('nText').value.trim();
  if(!text){msg.textContent='Write a little something first \u2014 even one line makes their day.';$('nText').focus();return}
  btn.disabled=true;btn.textContent='Sending\u2026';
  try{
    const r=await fetch('/api/note',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,message:text,website:$('nWeb').value})});
    if(!r.ok)throw 0;
    msg.textContent='Sent! Ayesha & Faiq will love it \u2665';$('nText').value='';btn.textContent='Sent';
    burst(innerWidth/2,innerHeight*.6,60);
  }catch(_){
    btn.disabled=false;btn.textContent='Send note';
    const href=`mailto:${TO}?subject=${encodeURIComponent('A sweet note for Ayesha & Faiq'+(name?' from '+name:''))}&body=${encodeURIComponent(body())}`;
    msg.innerHTML=`Hmm, that didn\u2019t go through. <a href="${href}">Send it from your email app instead</a>.`;
  }
});
$('copyBtn').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(body());$('noteMsg').textContent='Copied!'}catch(_){$('noteMsg').textContent='Couldn\u2019t copy here \u2014 please select and copy your note.'}});

/* ---------- Music ---------- */
const song=$('song'),mb=$('musicBtn');
song.addEventListener('canplay',()=>mb.hidden=false,{once:true});
function setMb(){mb.classList.toggle('playing',!song.paused);mb.setAttribute('aria-label',song.paused?'Play music':'Pause music')}
song.addEventListener('play',setMb);song.addEventListener('pause',setMb);
mb.addEventListener('click',()=>{song.paused?song.play().catch(()=>{}):song.pause()});
}
