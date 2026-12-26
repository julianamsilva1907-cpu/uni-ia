/* Move: yoga em forma de história, respiração e corrida musical */
(()=>{
const U=window.U,el=document.createElement('div');el.id='mover';document.body.appendChild(el);
const $=s=>el.querySelector(s),$$=s=>[...el.querySelectorAll(s)];
let vez=0,som=null,limpar=[];
const dorme=ms=>new Promise(r=>setTimeout(r,ms));
const M=()=>{const S=U.S();S.mv=S.mv||{};['yoga','ar','run'].forEach(k=>S.mv[k]=S.mv[k]||{});return S.mv};
const vol=()=>Math.min(1,window.UVol?UVol():1);
function para(){vez++;limpar.forEach(f=>f());limpar=[];if(som){som.pause();som=null}window.Voz&&Voz.parar()}
function fechar(){para();el.className='';el.innerHTML=''}
function musica(f,v){som=new Audio('mover/'+f);som.loop=true;som.base=v;som.volume=v*vol();som.play().catch(()=>{})}
/* fala com a música mais baixa; devolve se a tela ainda é a mesma */
async function diz(t,id,b=.45){const s=som;if(s)s.volume=s.base*vol()*b;await U.say(t);if(s)s.volume=s.base*vol();return id===vez}
function tela(h,volta,cls=''){el.className='on '+cls;el.innerHTML=`<button class="mv-volta" aria-label="Back">←</button>${h}`;$('.mv-volta').onclick=volta}
const pontos=(n,k)=>`<div class="mv-pontos">${Array.from({length:n},(_,i)=>`<i class="${i<k?'ok':i===k?'agora':''}"></i>`).join('')}</div>`;
const marca=(n,k)=>{const p=$('.mv-pontos');if(p)p.outerHTML=pontos(n,k)};
function fim(texto,estrelas,denovo,menu){
U.addStar(estrelas);U.conta('mover');U.save();
const d=document.createElement('div');d.className='mv-fim';
d.innerHTML=`<div><img class="u" src="uni/feliz.webp" alt=""><b>${'⭐'.repeat(estrelas)}</b><h3>${texto}</h3><p><button data-f="de" aria-label="Again">🔁</button><button class="g" data-f="me" aria-label="More">▶</button></p></div>`;
el.appendChild(d);d.querySelector('[data-f=de]').onclick=denovo;d.querySelector('[data-f=me]').onclick=menu;
}
function cartas(titulo,l,volta){
para();tela(`<h2 class="mv-tit">${titulo}</h2><div class="mv-cartas">${l.map((c,i)=>`<button class="mv-carta" data-i="${i}" style="background-image:url(mover/${c.img}.jpg)"><b><em>${c.ic}</em>${c.n}</b>${c.v?`<i>✓ ${c.v}</i>`:''}</button>`).join('')}</div>`,volta);
$$('[data-i]').forEach(b=>b.onclick=()=>l[+b.dataset.i].go());
}

/* ---------- yoga ---------- */
/* o terceiro valor é o lado: poses de um lado só são feitas também do outro, com a foto espelhada */
const POSE={
lion:['🦁',"Let's be a lion!",'Sit on your knees. Open your mouth. Roar!'],
snake:['🐍',"Let's be a snake!",'Lie on your tummy. Push up your chest. Hiss!'],
tree:['🌳',"Let's be a tree!",'Stand on one leg. Put your arms up high!',1],
frog:['🐸',"Let's be a frog!",'Bend your knees. Touch the floor. Ribbit!'],
butterfly:['🦋',"Let's be a butterfly!",'Sit down. Put your feet together. Move your wings!'],
cat:['🐱',"Let's be a cat!",'Hands and knees on the floor. Make your back round.'],
dog:['🐶',"Let's be a dog!",'Hands on the floor. Bottom up high. Woof!'],
bunny:['🐰',"Let's be a sleepy bunny!",'Sit on your knees. Put your head down.'],
rocket:['🚀',"Let's be a rocket!",'Stand up tall. Put your arms up. Blast off!'],
star:['⭐',"Let's be a star!",'Open your legs. Open your arms. Shine!'],
moon:['🌙',"Let's be the moon!",'Put your arms up. Bend to the side.',1],
plane:['✈️',"Let's be an airplane!",'Stand on one leg. Open your arms. Fly!',1]};
const AV=[{id:'jungle',ic:'🦁',n:'Jungle',p:['lion','snake','frog','tree']},{id:'garden',ic:'🦋',n:'Garden',p:['butterfly','cat','dog','bunny']},{id:'sky',ic:'🚀',n:'Sky',p:['rocket','star','moon','plane']}];
function menuYoga(){
cartas('🧘 Yoga',AV.map(a=>({ic:a.ic,n:a.n,img:a.p[0],v:M().yoga[a.id],go:()=>yoga(a)})),abrir);
U.say("Let's do yoga! Choose an adventure!");
}
/* uma respiração: a bolha cresce enquanto o ar entra e diminui enquanto sai */
async function respira(id){
const u=$('.mv-ar u'),d=$('.mv-diz');if(!u)return false;
d.textContent='Breathe in…';u.animate([{transform:'scale(.45)'},{transform:'scale(1)'}],{duration:3200,easing:'ease-in-out',fill:'forwards'});
diz('Breathe in.',id);await dorme(3500);if(id!==vez)return false;
d.textContent='Breathe out…';u.animate([{transform:'scale(1)'},{transform:'scale(.45)'}],{duration:4000,easing:'ease-in-out',fill:'forwards'});
diz('Breathe out.',id);await dorme(4200);return id===vez;
}
async function yoga(a,de=0){
para();const id=vez;if(!de)musica('calma.mp3',.55);else musica('calma.mp3',.55);
for(let k=de;k<a.p.length;k++){
const n=a.p[k],[ic,nome,como,lados]=POSE[n];
tela(`<div class="mv-yoga"><div class="mv-foto"><img src="mover/${n}.jpg" alt=""></div><div class="mv-lado">${pontos(a.p.length+1,k)}<div class="mv-nome">${nome}</div><div class="mv-ar"><u></u><b>${ic}</b></div><div class="mv-diz"></div><button class="mv-prox">Next ▶</button></div></div>`,menuYoga);
$('.mv-prox').onclick=()=>k+1<a.p.length?yoga(a,k+1):descanso(a);
$('.mv-foto').animate([{transform:'scale(.9)',opacity:.3},{transform:'none',opacity:1}],{duration:450,easing:'ease-out'});
if(!await diz(nome,id))return;
/* a instrução vai aos poucos, uma frase por vez, com tempo de fazer */
for(const f of como.match(/[^.!?]+[.!?]/g)){const t=f.trim();$('.mv-diz').textContent=t;if(!await diz(t,id))return;await dorme(1100);if(id!==vez)return}
if(!await respira(id))return;
if(lados){$('.mv-foto img').animate([{transform:'none'},{transform:'scaleX(-1)'}],{duration:500,fill:'forwards'});$('.mv-diz').textContent='Now the other side!';if(!await diz('Now the other side!',id))return;await dorme(900);if(id!==vez)return}
if(!await respira(id))return;
$('.mv-diz').textContent='⭐ Beautiful!';U.chime(true);if(!await diz(k%2?'Great job!':'Beautiful!',id))return;await dorme(500);if(id!==vez)return;
}
descanso(a);
}
async function descanso(a){
const m=som;som=null;para();const id=vez;som=m;if(!som)musica('calma.mp3',.55);
tela(`<div class="mv-noite" style="background-image:url(mover/rest.jpg)"></div><div class="mv-noite" style="background:none"><div class="mv-diz">Now we rest.</div><div class="mv-tempo"><i></i></div></div>`,menuYoga);
const n=$$('.mv-noite')[1];
for(let i=0;i<7;i++){const v=document.createElement('div');v.className='mv-vaga';v.style.left=8+Math.random()*84+'%';v.style.top=10+Math.random()*60+'%';n.appendChild(v);
v.animate([{transform:'none',opacity:.2},{transform:`translate(${Math.random()*120-60}px,${Math.random()*80-40}px)`,opacity:1}],{duration:3500+Math.random()*2500,direction:'alternate',iterations:Infinity,easing:'ease-in-out'})}
for(const f of ['Now we rest.','Lie down.','Close your eyes.','Listen to the music.']){$('.mv-diz').textContent=f;if(!await diz(f,id))return;await dorme(1200);if(id!==vez)return}
$('.mv-diz').textContent='💤';
$('.mv-tempo i').animate([{width:0},{width:'100%'}],{duration:25000,fill:'forwards'});
await dorme(25000);if(id!==vez)return;
$('.mv-diz').textContent='☀️';if(!await diz('Wake up slowly. Open your eyes. I feel so good!',id))return;
M().yoga[a.id]=(M().yoga[a.id]||0)+1;U.bump({energy:20,love:12,fun:12});
fim('Beautiful!',3,()=>yoga(a),menuYoga);
}

/* ---------- respiração ---------- */
const AR=[{id:'balao',ic:'🎈',n:'Balloon',img:'arbalao',f:balao},{id:'vela',ic:'🎂',n:'Birthday',img:'arbolo',f:vela},{id:'astro',ic:'🌟',n:'Star',img:'moon',f:astro}];
function menuAr(){
cartas('🌬️ Breathe',AR.map(a=>({ic:a.ic,n:a.n,img:a.img,v:M().ar[a.id],go:a.f})),abrir);
U.say("Let's breathe!");
}
function fimAr(k,de){M().ar[k]=(M().ar[k]||0)+1;U.bump({energy:12,love:10,fun:10});fim('Great job!',2,de,menuAr);diz('Great job!',vez)}
/* confete e brilhos */
function festa(c,n=34){const cores=['#ff5fa2','#ffd84d','#5fe0e6','#9b5cf6','#4fd37a','#fff'];
for(let i=0;i<n;i++){const d=document.createElement('div');d.className='mv-conf';d.style.cssText=`left:${Math.random()*100}%;background:${cores[i%6]};${i%3?'':'border-radius:50%'}`;c.appendChild(d);
d.animate([{transform:'translateY(-30px) rotate(0)'},{transform:`translate(${Math.random()*160-80}px,${c.clientHeight+40}px) rotate(${Math.random()*900}deg)`}],{duration:1900+Math.random()*1700,delay:Math.random()*700,easing:'ease-in',fill:'both'}).onfinish=()=>d.remove()}}
function brilho(c,x,y,n=12,r=130){for(let i=0;i<n;i++){const d=document.createElement('div'),a=i/n*6.28+Math.random()*.4,q=r*(.6+Math.random()*.6);d.className='mv-br';d.textContent='✦';d.style.cssText=`left:${x}px;top:${y}px;color:${['#fff','#ffe45c','#ffb3dc'][i%3]}`;c.appendChild(d);
d.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*q}px),calc(-50% + ${Math.sin(a)*q}px)) scale(1.3)`,opacity:0}],{duration:900+Math.random()*500,easing:'ease-out',fill:'both'}).onfinish=()=>d.remove()}}
/* viagem de balão: segurar enche (ar entra), soltar faz subir para um lugar novo (ar sai) */
async function balao(){
para();const id=vez,T=5;musica('calma.mp3',.5);
tela(`<div class="mv-ceu"><div class="mv-alto"></div><div class="mv-viagem"><img class="cesto" src="mover/balao.webp" alt=""><u class="mv-fogo"></u><img class="pano" src="mover/balao.webp" alt=""></div><div class="mv-mao">👆</div><div class="mv-diz">👇</div>${pontos(T,0)}</div>`,menuAr);
const c=$('.mv-ceu'),alto=$('.mv-alto'),v=$('.mv-viagem'),pano=$('.pano'),fogo=$('.mv-fogo'),mao=$('.mv-mao'),t=$('.mv-diz');
let n=0,t0=0,preso=false,livre=true,cheio=null,tam=.8,ceu=0;
const passo=()=>(alto.offsetHeight-c.clientHeight)/T;
const enche=(s,ms)=>{const de=getComputedStyle(pano).transform;pano.getAnimations().forEach(a=>a.cancel());pano.animate([{transform:de==='none'?`scale(${tam})`:de},{transform:`scale(${s})`}],{duration:ms,easing:'ease-in-out',fill:'forwards'});tam=s};
enche(.8,1);
const pulsa=mao.animate([{transform:'none'},{transform:'translateY(22px) scale(.86)'}],{duration:700,direction:'alternate',iterations:Infinity});
v.animate([{rotate:'-2.2deg',translate:'0 -5px'},{rotate:'2.2deg',translate:'0 5px'}],{duration:2600,direction:'alternate',iterations:Infinity,easing:'ease-in-out'});
c.onpointerdown=e=>{if(!livre||preso)return;preso=true;t0=Date.now();mao.style.opacity=0;t.textContent='Breathe in…';fogo.classList.add('on');enche(1.1,3300);diz('Breathe in.',id);
cheio=setTimeout(()=>{if(id===vez&&preso){t.textContent='Breathe out…';U.chime(true);brilho(c,c.clientWidth/2,c.clientHeight*.35,10,150)}},3300)};
const solta=async()=>{if(!preso||id!==vez)return;preso=false;livre=false;clearTimeout(cheio);fogo.classList.remove('on');const foi=Math.min(1,(Date.now()-t0)/3300);
if(foi<.55){enche(.8,900);t.textContent='One more time.';await diz('One more time.',id)}
else{t.textContent='Breathe out…';enche(.8,3800);n++;const de=ceu;ceu=passo()*n;
alto.animate([{transform:`translateY(${de}px)`},{transform:`translateY(${ceu}px)`}],{duration:3800,easing:'ease-in-out',fill:'forwards'});
v.animate([{transform:'none'},{transform:'translateY(-7%)',offset:.45},{transform:'none'}],{duration:3900,easing:'ease-in-out'});
diz('Breathe out.',id);await dorme(3900);if(id!==vez)return;marca(T,n);U.chime(true);brilho(c,c.clientWidth/2,c.clientHeight*.4,14,190);if(n<T&&!await diz('Wow!',id))return}
if(id!==vez)return;
if(n>=T){t.textContent='🌙';festa(c);v.animate([{transform:'none'},{transform:'translateY(6%)',offset:.2},{transform:'translate(26vw,-120vh) scale(.5)'}],{duration:4200,easing:'ease-in',fill:'forwards'});await diz('Fly, balloon, fly!',id);await dorme(2200);if(id===vez)fimAr('balao',balao);return}
livre=true;mao.style.opacity=1;t.textContent='👇'};
const vira=()=>{ceu=passo()*n;alto.getAnimations().forEach(a=>a.cancel());alto.style.transform=`translateY(${ceu}px)`};
addEventListener('resize',vira);addEventListener('pointerup',solta);addEventListener('pointercancel',solta);
limpar.push(()=>{removeEventListener('resize',vira);removeEventListener('pointerup',solta);removeEventListener('pointercancel',solta);clearTimeout(cheio);pulsa.cancel()});
diz('Touch the balloon and breathe in. Let go and breathe out.',id);
}
/* microfone só para sentir o sopro: mede o volume, não grava nada */
async function ouvido(id){
let m;try{m=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}catch(e){return null}
if(id!==vez){m.getTracks().forEach(x=>x.stop());return null}
const x=new(window.AudioContext||window.webkitAudioContext)(),a=x.createAnalyser(),d=new Float32Array(1024);a.fftSize=1024;x.createMediaStreamSource(m).connect(a);x.resume().catch(()=>{});
limpar.push(()=>{m.getTracks().forEach(q=>q.stop());x.close().catch(()=>{})});
return()=>{a.getFloatTimeDomainData(d);let s=0;for(const q of d)s+=q*q;return Math.sqrt(s/d.length)};
}
/* festa no jardim: cheira a flor (ar entra) e sopra a vela do bolo (ar sai) */
async function vela(){
para();const id=vez,T=5;musica('calma.mp3',.5);
tela(`<div class="mv-ceu mv-jardim"><div class="mv-cena">${[0,1,2,3,4].map(i=>`<div class="mv-vela" style="left:${36.6+i*3.05}%;--c:${['#ff5fa2','#ffd84d','#5fc8ff','#a57bff','#5fd98a'][i]}"><s></s><u></u></div>`).join('')}</div><img class="mv-flor" alt=""><div class="mv-ramo"></div><button class="mv-sopro" aria-label="Blow" hidden>🌬️<i></i></button><div class="mv-diz"></div>${pontos(T,0)}</div>`,menuAr);
const c=$('.mv-ceu'),cena=$('.mv-cena'),f=$('.mv-flor'),ramo=$('.mv-ramo'),t=$('.mv-diz'),botao=$('.mv-sopro'),velas=$$('.mv-vela');let perto=false;
const mede=()=>{const W=c.clientWidth,H=c.clientHeight,w=Math.max(W,H*1.771),h=w/1.771;cena.style.cssText=`width:${w}px;height:${h}px;left:${Math.min(0,Math.max(W-w,W/2-w*.47))}px;top:${(H-h)/2}px`};
mede();addEventListener('resize',mede);limpar.push(()=>removeEventListener('resize',mede));
const zoom=p=>{if(p===perto)return;const a='none',b='scale(1.75)';cena.animate([{transform:p?a:b},{transform:p?b:a}],{duration:1100,easing:'ease-in-out',fill:'forwards'});perto=p};
let nivel=null;ouvido(id).then(x=>nivel=x);
for(let k=0;k<T;k++){
f.src=`mover/f${k}.webp`;f.style.opacity=1;t.textContent='👃 Smell the flower.';
f.animate([{transform:'translate(-50%,-50%) scale(.05) rotate(-120deg)'},{transform:'translate(-50%,-50%) scale(.75) rotate(0)',offset:.3},{transform:'translate(-50%,-50%) scale(1.15) rotate(8deg)'}],{duration:4200,easing:'ease-in-out',fill:'forwards'});
const chuva=setInterval(()=>{if(id===vez)brilho(c,f.offsetLeft,f.offsetTop,5,150)},650);limpar.push(()=>clearInterval(chuva));
const foi=await diz('Smell the flower.',id);if(foi)await dorme(2300);clearInterval(chuva);if(!foi||id!==vez)return;
/* a flor vira parte do ramo */
f.animate([{transform:'translate(-50%,-50%) scale(1.15)',opacity:1},{transform:'translate(-40vw,34vh) scale(.2)',opacity:.2}],{duration:600,easing:'ease-in',fill:'forwards'});
const q=document.createElement('img');q.src=f.src;ramo.appendChild(q);q.animate([{transform:'scale(0)'},{transform:'scale(1.25)',offset:.7},{transform:'none'}],{duration:500,delay:450,fill:'backwards'});
zoom(true);t.textContent='🌬️ Blow the candle.';const vv=velas[k],fogo=vv.querySelector('u');vv.classList.add('vez');
await dorme(500);if(!await diz('Blow the candle.',id))return;
/* sopro de verdade; tocar também apaga */
let ok;const apagou=new Promise(r=>ok=r);limpar.push(()=>ok());botao.hidden=false;c.onpointerdown=e=>{if(!e.target.closest('.mv-volta'))ok()};
const s=som;if(s)s.volume=s.base*vol()*.25;
let base=0,m=0,forte=0,raf,antes=performance.now();const t0=performance.now();
const ouve=()=>{const ag=performance.now(),dt=Math.min(120,ag-antes);antes=ag;if(nivel&&!document.hidden){const v=nivel();if(performance.now()-t0<450){base+=v;m++}else{const b=Math.max(.012,m?base/m:0),x=Math.min(1,v/Math.max(.03,b*2.6));fogo.style.transform=`skewX(${-x*42}deg) scale(${1-x*.35})`;botao.lastChild.style.transform=`scaleX(${Math.min(1,Math.max(forte/240,x*.5))})`;forte=x>=1?forte+dt:Math.max(0,forte-dt*.5);if(forte>=240){ok();return}}}raf=requestAnimationFrame(ouve)};
raf=requestAnimationFrame(ouve);await apagou;cancelAnimationFrame(raf);c.onpointerdown=null;if(id!==vez)return;
if(s)s.volume=s.base*vol();botao.hidden=true;botao.lastChild.style.transform='scaleX(0)';fogo.style.transform='';vv.classList.remove('vez');vv.classList.add('fim');U.chime(true);
const r=vv.getBoundingClientRect(),z=c.getBoundingClientRect();brilho(c,r.left-z.left+r.width/2,r.top-z.top,12,110);marca(T,k+1);
await dorme(1300);if(id!==vez)return;if(k<T-1){zoom(false);await dorme(700);if(id!==vez)return}
}
zoom(false);t.textContent='🎉';festa(c,50);await dorme(2600);if(id===vez)fimAr('vela',vela);
}
/* concentração: a estrela passeia devagar e só anda com o dedo por perto */
async function astro(){
para();const id=vez;musica('calma.mp3',.55);
tela(`<div class="mv-ceu noite"><div class="mv-diz">⭐ 👆</div><div class="mv-astro">🌟</div><div class="mv-barra"><i></i></div></div>`,menuAr);
const c=$('.mv-ceu'),a=$('.mv-astro'),barra=$('.mv-barra i');let p=0,dedo=null,t0=performance.now(),raf,rastro=0;const TOTAL=36;
const onde=e=>{const r=c.getBoundingClientRect();dedo=[e.clientX-r.left,e.clientY-r.top]};
c.onpointerdown=c.onpointermove=e=>{if(e.type==='pointerdown'||e.buttons||e.pointerType==='touch')onde(e)};
c.onpointerup=c.onpointercancel=()=>dedo=null;
const passo=t=>{const dt=Math.min(.05,(t-t0)/1000);t0=t;const W=c.clientWidth,H=c.clientHeight;
const x=W/2+Math.sin(p*.42)*W*.36,y=H*.5+Math.sin(p*.84)*H*.25,perto=dedo&&Math.hypot(dedo[0]-x,dedo[1]-y)<115;
if(perto){p+=dt;rastro+=dt;if(rastro>.22){rastro=0;const s=document.createElement('div');s.className='mv-vaga';s.style.cssText=`left:${x-5}px;top:${y-5}px`;c.appendChild(s);s.animate([{opacity:1},{opacity:0,transform:'scale(.2)'}],{duration:1800}).onfinish=()=>s.remove()}}
a.style.transform=`translate(${x}px,${y}px) scale(${perto?1.12:.9})`;a.style.opacity=perto?1:.75;barra.style.width=p/TOTAL*100+'%';
if(p>=TOTAL){fimAr('astro',astro);return}
raf=requestAnimationFrame(passo)};
raf=requestAnimationFrame(passo);limpar.push(()=>cancelAnimationFrame(raf));
diz('Follow the star with your finger.',id);
}

/* ---------- corrida ---------- */
const seta=(g,c)=>`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="${c}"/><g transform="rotate(${g} 50 50)" fill="#fff"><path d="M50 14L82 50H63V84H37V50H18z"/></g></svg>`;
const ORDEM={
jump:['Jump!',seta(0,'#22b868')],duck:['Duck down!',seta(180,'#ff8a2a')],left:['Go left!',seta(270,'#3d8bff')],right:['Go right!',seta(90,'#ff4f97')],
spin:['Spin around!','<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#9b5cf6"/><path d="M74 50a24 24 0 1 1-9-19" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M56 38l22 4 1-24z" fill="#fff"/></svg>'],
freeze:['Freeze!','<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#29b6e8"/><rect x="30" y="26" width="14" height="48" rx="5" fill="#fff"/><rect x="56" y="26" width="14" height="48" rx="5" fill="#fff"/></svg>']};
/* cada mundo tem a batida da música (bpm e o segundo da primeira batida) e os obstáculos: pular (largura) e desviar */
const MUNDO=[{n:'Forest',bpm:128.15,ini:.393,g:['#9ccb52','#92c249'],r:['#ecd09a','#e4c58a'],c:['cena0','flor'],pula:[['pular0',0],['o00',1.25],['o01',.95],['o02',1.3]],lado:[['lado0',.75],['o03',.85],['o04',.85],['o05',.75,1]]},
{n:'Snow',bpm:132.05,ini:.432,g:['#e6ebff','#d9e0fb'],r:['#b4c3f3','#a7b8ee'],c:['cena1','cena1'],pula:[['pular1',0],['o11',.7],['o12',1.05],['o15',1.35]],lado:[['lado1',.75],['o10',.8,1],['o13',.65,1],['o14',.7]]},
{n:'Beach',bpm:124.1,ini:.382,g:['#f3d296','#edc987'],r:['#cf9a66','#c48e59'],c:['cena2','flor'],pula:[['pular2',0],['o21',1.2],['o24',1]],lado:[['lado2',.75],['o20',.75,1],['o22',.85,1],['o23',.8],['o25',.8]]}];
/* v: passos de estrada por batida; gap: batidas entre um obstáculo e outro */
const NIVEL=[{ic:'🐢',v:1.25,gap:[8,8,4,8],n:18,o:['jump','left','right']},{ic:'🐇',v:1.5,gap:[8,4,4,4],n:26,o:['jump','left','right','duck','freeze']},{ic:'🚀',v:2,gap:[4,4,4,4,4,8],n:30,o:['jump','left','right','duck','freeze','spin']}];
function menuRun(){
para();const m=M();
tela(`<h2 class="mv-tit">🏃 Run!</h2><div class="mv-esc"><div class="mv-modo"><button class="${m.dedo?'':'on'}" data-m="0"><em>🤸</em>My body</button><button class="${m.dedo?'on':''}" data-m="1"><em>👆</em>My finger</button></div>
<div class="mv-mundos">${MUNDO.map((w,i)=>`<div class="mv-mundo" style="background-image:url(mover/fundo${i}.jpg)">${NIVEL.map((l,j)=>`<button data-r="${i}${j}" aria-label="${w.n} ${j+1}">${l.ic}<small>${'⭐'.repeat(m.run[i+'-'+j]||0)}</small></button>`).join('')}</div>`).join('')}</div></div>`,abrir);
$$('[data-m]').forEach(b=>b.onclick=()=>{m.dedo=b.dataset.m==='1';U.save();$$('[data-m]').forEach(x=>x.classList.toggle('on',x===b));U.say(m.dedo?'Use your finger! Swipe with me!':'Stand up! Make some space!')});
$$('[data-r]').forEach(b=>b.onclick=()=>corrida(+b.dataset.r[0],+b.dataset.r[1]));
U.say('Choose a place!');
}
const imgs={};
const imagem=n=>imgs[n]||(imgs[n]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=`mover/${n}.webp`}));
function sorteia(L){
const l=[];while(l.length<L.n){const o=L.o[Math.floor(Math.random()*L.o.length)];
if(o===l[l.length-1]&&o!=='jump')continue;if(o===l[l.length-1]&&o===l[l.length-2])continue;if(o==='freeze'&&l.length<2)continue;if(o==='freeze'&&l.slice(-4).includes('freeze'))continue;l.push(o)}
L.o.forEach((o,i)=>{if(!l.includes(o))l[2+i*2]=o});return l}
async function corrida(w,j){
para();const id=vez,W0=MUNDO[w],L=NIVEL[j],dedo=!!M().dedo,ZU=1.6,ZF=11,SEG=60/W0.bpm;
musica(`s${w}.mp3`,.6);const musicaCorre=som;som.pause();
tela(`<div class="mv-pista" style="background:${W0.g[0]}"><div class="mv-fundo" style="background-image:url(mover/fundo${w}.jpg)"></div><canvas></canvas><div class="mv-gelo" hidden></div><div class="mv-ordem" hidden></div><div class="mv-pts">⭐ <b>0</b></div><div class="mv-trilha"><i></i></div><div class="mv-conta"></div></div>`,menuRun);
const P={};await Promise.all(['corre','pula','abaixa','portal','baixo'+w,...W0.c,...W0.pula.map(x=>x[0]),...W0.lado.map(x=>x[0])].map(async n=>{P[n]=await imagem(n)}));
const estrelaImg=document.createElement('canvas');estrelaImg.width=estrelaImg.height=64;{const x=estrelaImg.getContext('2d');x.translate(32,33);x.beginPath();for(let i=0;i<10;i++){const r=i%2?13:29,a=i*Math.PI/5-Math.PI/2;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.lineJoin='round';x.lineWidth=5;x.strokeStyle='#ff9d00';x.stroke();x.fillStyle='#ffdf3d';x.fill()}
if(id!==vez)return;
const cv=$('canvas'),g=cv.getContext('2d'),caixa=$('.mv-pista'),fundo=$('.mv-fundo'),ordem=$('.mv-ordem'),pts=$('.mv-pts'),trilha=$('.mv-trilha i'),gelo=$('.mv-gelo');
let W,H,hor,yU,hU,faixa;const mede=()=>{W=cv.width=caixa.clientWidth;H=cv.height=caixa.clientHeight;hor=H*.45;yU=H*.9;hU=Math.min(H*.44,W*.5);faixa=Math.min(W*.24,hU*.85)};
mede();addEventListener('resize',mede);limpar.push(()=>removeEventListener('resize',mede));
/* o percurso é contado em batidas da música: cada obstáculo cai certinho numa batida forte */
let b0=8,ip=0,il=0;const lista=sorteia(L).map((o,i,l)=>{if(i)b0+=l[i-1]==='freeze'?8:L.gap[(i-1)%L.gap.length];
return{o,b:b0,feito:false,arm:!dedo,ob:o==='jump'?W0.pula[ip++%W0.pula.length]:null,ls:o==='left'||o==='right'?[W0.lado[il++%W0.lado.length],W0.lado[il%W0.lado.length]]:null}}),FIM=lista[lista.length-1].b+8;
/* estrelas em toda batida livre; no pulo ficam no alto, no desvio ficam no caminho livre */
const estrelas=[];lista.forEach((c,i)=>{const a=i?lista[i-1].b:3;for(let b=a+1.5;b<c.b-1;b+=1)estrelas.push({b,x:0});
if(c.o==='left'||c.o==='right')estrelas.push({b:c.b,x:c.o==='left'?-1:1});if(c.o==='jump')estrelas.push({b:c.b,x:0,alto:1})});
for(let b=FIM-6;b<FIM-1;b+=.5)estrelas.push({b,x:Math.sin(b*1.6)*.5});
const cena=[];for(let b=-6,k=0;b<FIM+8;b+=1,k++)cena.push({b,x:(k%2?1:-1)*(2.15+(k*7%5)*.28),n:W0.c[k%5===3||k%5===4?1:0]});
const po=[];
let T=0,B=-W0.ini/SEG,n=0,erros=0,ultimo=performance.now(),raf,ato=null,atoT=0,parado=true,uniX=0,pontosE=0,tropeco=0,atual=-1,aAnt=0,passoAnt=0,curva=0,fundoX=0;
const mostra=c=>{ordem.hidden=!c;if(c){ordem.innerHTML=ORDEM[c.o][1]+ORDEM[c.o][0];ordem.classList.toggle('certo',dedo&&c.arm);ordem.animate([{scale:.6},{scale:1.08},{scale:1}],{duration:260})}};
const fala=s=>diz(s,id,.7);
const desenha=(im,x,y,h,op={})=>{if(!im)return;const w2=h*im.width/im.height;g.save();g.translate(x,y);if(op.sx!=null)g.scale(op.sx,op.sy??1);if(op.rot)g.rotate(op.rot);g.globalAlpha=op.a??1;g.drawImage(im,-w2/2,-h,w2,h);g.restore()};
const zDe=b=>ZU+(b-B)*L.v;
const lugar=(z,x)=>{const s=ZU/z,l=Math.max(0,1-s);return[W/2+x*faixa*s+curva*l*l,hor+(yU-hor)*s,s]};
const poeira=(x,y,k,cor,f=1)=>{for(let i=0;i<k;i++)po.push({x:x+(Math.random()-.5)*hU*.3,y,vx:(Math.random()-.5)*hU*1.6*f,vy:-Math.random()*hU*.9*f,v:1,r:hU*(.02+Math.random()*.035),cor})};
const DURA={jump:.85,spin:.95,freeze:99};
function uni(){
const pu=ato==='jump'?Math.sin(Math.min(1,atoT/.85)*Math.PI)*hU*.55:0,x=W/2+uniX*faixa;
g.fillStyle='#0003';g.beginPath();g.ellipse(x,yU,hU*.27*(1-pu/hU*.7),hU*.055,0,0,7);g.fill();
const op={rot:tropeco>0?Math.sin(tropeco*22)*.13:(ato==='left'?-1:ato==='right'?1:0)*Math.sin(Math.min(1,atoT/.9)*Math.PI)*.14,a:tropeco>0&&Math.floor(tropeco*9)%2?.5:1};
if(ato==='jump')desenha(P.pula,x,yU-pu,hU*.95,op);
else if(ato==='duck')desenha(P.abaixa,x,yU,hU*.62,op);
else if(P.corre){/* uma passada por batida: os quadros vão e voltam no ritmo */
const q=parado||ato==='freeze'?3:Math.round(3.5-3.5*Math.cos(B*Math.PI)),lw=P.corre.width/8,h=hU*1.08,w2=h*lw/P.corre.height;
g.save();g.translate(x,yU);if(ato==='spin')g.scale(Math.cos(atoT/.95*Math.PI*4),1);g.rotate(op.rot);g.globalAlpha=op.a;g.drawImage(P.corre,q*lw,0,lw,P.corre.height,-w2/2,-h+hU*.075,w2,h);g.restore()}
}
function quadro(agora){
const dt=Math.min(.05,(agora-ultimo)/1000);ultimo=agora;
if(!parado){T+=dt;const a=musicaCorre.currentTime;if(a!==aAnt){aAnt=a;T+=(a-T)*(Math.abs(a-T)>.4?1:.12)}B=(T-W0.ini)/SEG}
const pulso=parado?0:Math.max(0,1-(((B%1)+1)%1)*2.4);
if(ato){atoT+=dt;if(atoT>(DURA[ato]||.9)){if(ato==='jump')poeira(W/2+uniX*faixa,yU,8,'#ffffffcc');ato=null}}
if(tropeco>0)tropeco-=dt;
const alvo=ato==='left'?-1:ato==='right'?1:0;uniX+=(alvo-uniX)*Math.min(1,dt*10);
curva=Math.sin(Math.max(0,B)*.11)*W*.2;
const fx=Math.round(-curva*.12-uniX*8);if(fx!==fundoX){fundoX=fx;fundo.style.transform=`translateX(${fx}px)`}
if(!parado&&Math.floor(B)!==passoAnt){passoAnt=Math.floor(B);if(ato!=='jump')poeira(W/2+uniX*faixa,yU,3,'#ffffffaa',.5)}
/* ordens */
const prox=lista[n];
if(prox&&!parado){
const falta=(prox.b-B)*SEG;
if(atual!==n&&prox.b-B<Math.min(6,(ZF-ZU)/L.v)){atual=n;mostra(prox)}
if(!prox.dito&&prox.b-B<2.4){prox.dito=true;if(prox.o!=='freeze')fala(ORDEM[prox.o][0])}
const cedo=prox.o==='left'||prox.o==='right'?.32:prox.o==='jump'?.425:.4;
if(!prox.feito&&falta<cedo){prox.feito=true;
if(prox.o==='freeze')congela();
else if(prox.arm){prox.bom=true;ato=prox.o;atoT=0;if(dedo)U.chime(true)}
else{erros++;tropeco=.9;fala('Oops! Keep going!')}}
if(prox.feito&&prox.b+.6<B){if(prox.bom){const x=W/2+uniX*faixa;['#ffd84d','#ff7fb8','#7fe3ff'].forEach(c=>poeira(x,yU-hU*.5,5,c,1.3));pts.animate([{scale:1},{scale:1.25},{scale:1}],{duration:260})}n++;mostra(null)}
}
for(const e of estrelas)if(!e.ok&&e.b<=B){e.ok=true;if(Math.abs(e.x-uniX)<.6&&(!e.alto||ato==='jump')){pontosE++;pts.lastChild.textContent=pontosE;po.push({x:W/2+e.x*faixa,y:yU-hU*(e.alto?1.1:.45),vx:0,vy:-hU*.6,v:1,r:hU*.07,cor:'#ffe45c'})}}
trilha.style.width=Math.min(100,Math.max(0,B)/FIM*100)+'%';
/* chão e estrada */
g.clearRect(0,0,W,H);g.fillStyle=W0.g[0];g.fillRect(0,hor,W,H-hor);
const base=B*L.v,z0=.9;
for(let k=Math.ceil(base+ZF+4);k>=Math.floor(base+z0);k--){const za=Math.max(z0,k-base),zb=k+1-base;if(zb<=z0)continue;const[xa,ya,sa]=lugar(za,0),[,yb]=lugar(zb,0),c=((k%2)+2)%2;
g.fillStyle=W0.g[c];g.fillRect(0,yb,W,ya-yb+1);const r=faixa*1.75;g.fillStyle=W0.r[c];g.beginPath();const m=[];for(let q=0;q<=4;q++)m.push(lugar(za+(zb-za)*q/4,0));m.forEach(([x,y,s],q)=>g.lineTo(x-r*s,q?y:y+1));m.reverse().forEach(([x,y,s],q)=>g.lineTo(x+r*s,q<4?y:y+1));g.fill();
/* bolinhas na beira que acendem na batida */
if(c){g.fillStyle=pulso>.45?'#fff':'#ffffff88';for(const l of[-1,1]){g.beginPath();g.arc(xa+l*r*sa,ya,Math.max(1,hU*.045*sa*(1+pulso*.5)),0,7);g.fill()}}}
/* tudo que está na pista, do mais longe para o mais perto */
const D=[],some=z=>Math.min(1,(ZF-z)/1.2)*(z<1.15?Math.max(0,(z-.85)/.3):1);
for(const c of cena){const z=zDe(c.b);if(z>.85&&z<ZF+3)D.push([z,()=>{const[x,y,s]=lugar(z,c.x);desenha(P[c.n],x,y,hU*(c.n==='flor'?.55:1.45)*s,{a:Math.min(1,(ZF+3-z)/2),sx:1-pulso*.03,sy:1+pulso*.06})}])}
for(const e of estrelas){const z=zDe(e.b);if(!e.ok&&z<ZF)D.push([z-.01,()=>{const[x,y,s]=lugar(z,e.x);const q=hU*.24*s*(1+pulso*.25);g.drawImage(estrelaImg,x-q/2,y-hU*(e.alto?1.15:.42)*s-q/2,q,q)}])}
const coisa=(z,[nome,larg,pulo],x0)=>{const im=P[nome];if(!im)return;const[x,y,s]=lugar(z,x0),h=larg?hU*larg*im.height/im.width:hU*.4,sobe=pulo?Math.abs(Math.sin(B*Math.PI))*hU*.16*s:0;
if(pulo){g.fillStyle='#0002';g.beginPath();g.ellipse(x,y,hU*.25*s,hU*.05*s,0,0,7);g.fill()}desenha(im,x,y-sobe,h*s,{a:some(z)})};
for(const c of lista){if(c.o==='freeze')continue;const z=zDe(c.b);if(z<.85||z>ZF)continue;
if(c.ob)D.push([z,()=>coisa(z,c.ob,0)]);
else if(c.ls){const l=c.o==='left'?1:-1;D.push([z+.01,()=>coisa(z,c.ls[1],l*1.02)],[z,()=>coisa(z,c.ls[0],l*.12)])}
else D.push([z,()=>{const[x,y,s]=lugar(z,0),d=c.o==='duck';desenha(P[d?'baixo'+w:'portal'],x,y,hU*(d?1.02:1.35)*s,{a:some(z),sx:d?1.25:1})}])}
{const z=zDe(FIM-1);if(z>.85&&z<ZF)D.push([z,()=>{const[x,y,s]=lugar(z,0);desenha(P.portal,x,y,hU*1.9*s,{a:some(z)})}])}
D.push([ZU,uni]);D.sort((a,b)=>b[0]-a[0]);for(const d of D)d[1]();
for(let i=po.length;i--;){const p=po[i];p.v-=dt*1.9;if(p.v<=0){po.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=hU*1.8*dt;g.globalAlpha=p.v;g.fillStyle=p.cor;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()}g.globalAlpha=1;
if(B>=FIM){acaba();return}
raf=requestAnimationFrame(quadro);
}
async function congela(){
parado=true;ato='freeze';atoT=0;gelo.hidden=false;musicaCorre.pause();const antes=erros;
await fala("Freeze! Don't move!");if(id!==vez)return;await dorme(2200);if(id!==vez)return;
gelo.hidden=true;ato=null;musicaCorre.play().catch(()=>{});parado=false;fala(erros>antes?'Oops! Go!':'Go!');
}
/* com o dedo: vale o movimento feito enquanto a ordem está na tela, já no meio do risco, sem esperar soltar */
if(dedo){
let ini=null;
const faz=o=>{if(ato==='freeze'){if(!lista[n].mexeu){lista[n].mexeu=true;erros++;tropeco=.6}return}
const c=lista[n];if(!c||atual!==n||c.feito||c.arm||c.o==='freeze')return;
if(c.o===o){c.arm=true;ordem.classList.add('certo')}else ordem.animate([{translate:'-14px'},{translate:'14px'},{translate:0}],{duration:240})};
caixa.onpointerdown=e=>{ini=[e.clientX,e.clientY]};
caixa.onpointermove=e=>{if(!ini)return;const dx=e.clientX-ini[0],dy=e.clientY-ini[1];if(Math.hypot(dx,dy)<34)return;ini=null;faz(Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'jump':'duck'))};
caixa.onpointerup=()=>{if(ini)faz('spin');ini=null};caixa.onpointercancel=()=>ini=null;
const tecla=e=>{const o={ArrowUp:'jump',ArrowDown:'duck',ArrowLeft:'left',ArrowRight:'right',' ':'spin'}[e.key];o&&faz(o)};
addEventListener('keydown',tecla);limpar.push(()=>removeEventListener('keydown',tecla));
}
function acaba(){
const s=!dedo||erros<=1?3:erros<=4?2:1,m=M(),k=w+'-'+j;m.run[k]=Math.max(m.run[k]||0,s);
festa(caixa,40);U.bump({fun:25,love:8});fim('What a great run!',s,()=>corrida(w,j),menuRun);diz('What a great run!',id);
}
limpar.push(()=>cancelAnimationFrame(raf));
raf=requestAnimationFrame(quadro);
if(!await fala(dedo?'Use your finger! Swipe with me!':'Stand up! Make some space! Run with me!'))return;
await dorme(dedo?300:1200);if(id!==vez)return;
for(const[a,b]of[[3,'Three!'],[2,'Two!'],[1,'One!']]){$('.mv-conta').textContent=a;await Promise.all([U.say(b),dorme(750)]);if(id!==vez)return}
$('.mv-conta').textContent='';musicaCorre.currentTime=0;T=aAnt=0;musicaCorre.play().catch(()=>{});parado=false;fala('Go!');
}

/* ---------- entrada ---------- */
function abrir(){
const m=M(),q=o=>Object.values(o).reduce((a,b)=>a+(typeof b==='number'?b:0),0);
cartas("Let's move! 🤸",[{ic:'🧘',n:'Yoga',img:'butterfly',v:q(m.yoga),go:menuYoga},{ic:'🌬️',n:'Breathe',img:'rest',v:q(m.ar),go:menuAr},{ic:'🏃',n:'Run!',img:'corrida',go:menuRun}],()=>{fechar();U.go('play')});
U.say("Let's move!");
}
/* saiu do app no meio: para a música e volta ao começo */
document.addEventListener('visibilitychange',()=>{if(document.hidden&&el.classList.contains('on'))abrir()});
window.Mover={abrir,fechar};
})();
