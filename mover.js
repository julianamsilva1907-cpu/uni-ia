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
async function diz(t,id){const s=som;if(s)s.volume=s.base*vol()*.45;await U.say(t);if(s)s.volume=s.base*vol();return id===vez}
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
const AR=[{id:'balao',ic:'🎈',n:'Balloon',img:'star',f:balao},{id:'vela',ic:'🌸',n:'Flower',img:'butterfly',f:vela},{id:'astro',ic:'🌟',n:'Star',img:'moon',f:astro}];
function menuAr(){
cartas('🌬️ Breathe',AR.map(a=>({ic:a.ic,n:a.n,img:a.img,v:M().ar[a.id],go:a.f})),abrir);
U.say("Let's breathe!");
}
function fimAr(k,de){M().ar[k]=(M().ar[k]||0)+1;U.bump({energy:12,love:10,fun:10});fim('Great job!',2,de,menuAr);diz('Great job!',vez)}
/* segura o dedo: o ar entra e o balão cresce. Solta: o ar sai e ele murcha */
async function balao(){
para();const id=vez,T=5;musica('calma.mp3',.5);
tela(`<div class="mv-ceu"><div class="mv-diz">👇</div><div class="mv-balao"><u></u></div><div class="mv-mao">👆</div><img class="mv-uni" src="uni/feliz.webp" alt="">${pontos(T,0)}</div>`,menuAr);
const b=$('.mv-balao'),mao=$('.mv-mao'),c=$('.mv-ceu'),t=$('.mv-diz');let n=0,t0=0,preso=false,livre=true,cheio=null;
const pulsa=mao.animate([{transform:'none'},{transform:'translateY(26px) scale(.86)'}],{duration:700,direction:'alternate',iterations:Infinity});
let tam=.4;const vai=(s,ms)=>{b.animate([{transform:`scale(${tam})`},{transform:`scale(${s})`}],{duration:ms,easing:'ease-in-out',fill:'forwards'});tam=s};
c.onpointerdown=e=>{if(!livre||preso)return;preso=true;t0=Date.now();mao.style.opacity=0;t.textContent='Breathe in…';vai(1,3300);diz('Breathe in.',id);
cheio=setTimeout(()=>{if(id===vez&&preso){t.textContent='☝️ Breathe out…';U.chime(true)}},3300)};
const solta=async()=>{if(!preso||id!==vez)return;preso=false;livre=false;clearTimeout(cheio);const foi=Math.min(1,(Date.now()-t0)/3300);tam=.4+.6*foi;
if(foi<.55){vai(.4,900);t.textContent='One more time.';await diz('One more time.',id)}
else{t.textContent='Breathe out…';vai(.4,3600);diz('Breathe out.',id);await dorme(3700);if(id!==vez)return;n++;marca(T,n)}
if(id!==vez)return;
if(n>=T){t.textContent='🎈';b.animate([{transform:'scale(.4)'},{transform:'scale(.8)',offset:.3},{transform:'translateY(-140vh) scale(.6)'}],{duration:3800,easing:'ease-in',fill:'forwards'});await diz('Fly, balloon, fly!',id);await dorme(1600);if(id===vez)fimAr('balao',balao);return}
livre=true;mao.style.opacity=1;t.textContent='👇'};
addEventListener('pointerup',solta);addEventListener('pointercancel',solta);limpar.push(()=>{removeEventListener('pointerup',solta);removeEventListener('pointercancel',solta);clearTimeout(cheio);pulsa.cancel()});
diz('Touch the balloon and breathe in. Let go and breathe out.',id);
}
/* cheira a flor, sopra a vela e toca nela para apagar */
async function vela(){
para();const id=vez,T=5;musica('calma.mp3',.5);
tela(`<div class="mv-ceu" style="background:linear-gradient(#ffd9ec,#e6dcff 60%,#c9f3dd)"><div class="mv-diz"></div><button class="mv-flor"></button><img class="mv-uni" src="uni/feliz.webp" alt="">${pontos(T,0)}</div>`,menuAr);
const f=$('.mv-flor'),t=$('.mv-diz');
for(let k=0;k<T;k++){
f.innerHTML=['🌸','🌻','🌷','🌹','🌼'][k];t.textContent='👃 Smell the flower.';
f.animate([{transform:'translate(-50%,-50%) scale(.7)'},{transform:'translate(-50%,-50%) scale(1.12)'}],{duration:3400,easing:'ease-in-out',fill:'forwards'});
if(!await diz('Smell the flower.',id))return;await dorme(2000);if(id!==vez)return;
f.innerHTML='🕯️';t.textContent='🌬️ Blow the candle.';f.animate([{transform:'translate(-50%,-50%) scale(1)'}],{duration:1,fill:'forwards'});
let ok;const tocou=new Promise(r=>ok=r);limpar.push(()=>ok());f.onclick=()=>ok();
diz('Blow the candle.',id);const treme=f.animate([{rotate:'-3deg'},{rotate:'3deg'}],{duration:500,direction:'alternate',iterations:Infinity});
await tocou;f.onclick=null;treme.cancel();if(id!==vez)return;
U.chime(true);f.innerHTML='💨';f.animate([{transform:'translate(-50%,-50%) scale(.6)',opacity:1},{transform:'translate(20%,-80%) scale(1.2)',opacity:0}],{duration:1300,fill:'none'});
marca(T,k+1);await dorme(1250);if(id!==vez)return;
}
fimAr('vela',vela);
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
const MUNDO=[{n:'Forest',g:['#9ccb52','#92c249'],r:['#ecd09a','#e4c58a'],c:['cena0','flor']},{n:'Snow',g:['#e6ebff','#d9e0fb'],r:['#b4c3f3','#a7b8ee'],c:['cena1','cena1']},{n:'Beach',g:['#f3d296','#edc987'],r:['#cf9a66','#c48e59'],c:['cena2','flor']}];
const NIVEL=[{ic:'🐢',v:2.5,gap:5,n:12,o:['jump','left','right']},{ic:'🐇',v:2.9,gap:4.3,n:15,o:['jump','left','right','duck','freeze']},{ic:'🚀',v:3.4,gap:3.6,n:19,o:['jump','left','right','duck','freeze','spin']}];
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
para();const id=vez,W0=MUNDO[w],L=NIVEL[j],dedo=!!M().dedo,ZU=1.6,ZF=11;
musica(`s${w}.mp3`,.6);const musicaCorre=som;som.pause();
tela(`<div class="mv-pista" style="background:${W0.g[0]}"><div class="mv-fundo" style="background-image:url(mover/fundo${w}.jpg)"></div><canvas></canvas><div class="mv-gelo" hidden></div><div class="mv-ordem" hidden></div><div class="mv-pts">⭐ <b>0</b></div><div class="mv-trilha"><i></i></div><div class="mv-conta"></div></div>`,menuRun);
const P={};await Promise.all(['corre1','corre2','pula','abaixa','portal','pular'+w,'baixo'+w,'lado'+w,...W0.c].map(async n=>{P[n]=await imagem(n)}));
const estrelaImg=document.createElement('canvas');estrelaImg.width=estrelaImg.height=64;{const x=estrelaImg.getContext('2d');x.translate(32,33);x.beginPath();for(let i=0;i<10;i++){const r=i%2?13:29,a=i*Math.PI/5-Math.PI/2;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.lineJoin='round';x.lineWidth=5;x.strokeStyle='#ff9d00';x.stroke();x.fillStyle='#ffdf3d';x.fill()}
if(id!==vez)return;
const cv=$('canvas'),g=cv.getContext('2d'),caixa=$('.mv-pista'),ordem=$('.mv-ordem'),pts=$('.mv-pts b'),trilha=$('.mv-trilha i'),gelo=$('.mv-gelo');
let W,H,hor,yU,hU,faixa;const mede=()=>{W=cv.width=caixa.clientWidth;H=cv.height=caixa.clientHeight;hor=H*.45;yU=H*.9;hU=Math.min(H*.44,W*.5);faixa=Math.min(W*.24,hU*.85)};
mede();addEventListener('resize',mede);limpar.push(()=>removeEventListener('resize',mede));
/* o percurso: cada ordem tem a hora em que chega na Uni */
const lista=sorteia(L).map((o,i)=>({o,t:4+i*L.gap,feito:false,arm:!dedo})),FIM=lista[lista.length-1].t+3;
const estrelas=[];lista.forEach((c,i)=>{for(let k=1;k<=3;k++)estrelas.push({t:c.t+L.gap*(.32+k*.12),x:0});if(c.o==='left'||c.o==='right')estrelas.push({t:c.t,x:c.o==='left'?-1:1})});
const cena=[];for(let t=-3,k=0;t<FIM+4;t+=.42,k++)cena.push({t,x:(k%2?1:-1)*(2.15+(k*7%5)*.28),n:W0.c[k%5===3||k%5===4?1:0]});
let t=0,n=0,erros=0,ultimo=performance.now(),raf,ato=null,atoT=0,parado=true,uniX=0,mexeu=false,tropeco=0,atual=-1;
const mostra=c=>{ordem.hidden=!c;if(c){ordem.innerHTML=ORDEM[c.o][1]+ORDEM[c.o][0];ordem.classList.toggle('certo',dedo&&c.arm);ordem.animate([{scale:.6},{scale:1.08},{scale:1}],{duration:260})}};
const fala=s=>diz(s,id);
const desenha=(im,x,y,h,op={})=>{if(!im)return;const w2=h*im.width/im.height;g.save();g.translate(x,y);if(op.sx!=null)g.scale(op.sx,op.sy??1);if(op.rot)g.rotate(op.rot);g.globalAlpha=op.a??1;g.drawImage(im,-w2/2,-h,w2,h);g.restore()};
const zDe=tt=>ZU+(tt-t)*L.v;
const lugar=(z,x)=>{const s=ZU/z;return[W/2+x*faixa*s,hor+(yU-hor)*s,s]};
function uni(){
const pu=ato==='jump'?Math.sin(Math.min(1,atoT/.85)*Math.PI)*hU*.5:0,bob=parado||ato==='freeze'?0:Math.abs(Math.sin(t*9))*hU*.045;
const x=W/2+uniX*faixa;g.fillStyle='#0003';g.beginPath();g.ellipse(x,yU,hU*.27*(1-pu/hU*.7),hU*.055,0,0,7);g.fill();
const im=ato==='jump'?P.pula:ato==='duck'?P.abaixa:Math.floor(t*4.6)%2?P.corre1:P.corre2;
const h=ato==='duck'?hU*.62:ato==='jump'?hU*.95:hU;
desenha(im,x,yU-pu-bob,h,{sx:ato==='spin'?Math.cos(atoT/.95*Math.PI*4):1,rot:tropeco>0?Math.sin(tropeco*22)*.13:0,a:tropeco>0&&Math.floor(tropeco*9)%2?.5:1});
}
function quadro(agora){
const dt=Math.min(.05,(agora-ultimo)/1000);ultimo=agora;if(!parado)t+=dt;
if(ato){atoT+=dt;const dura=ato==='jump'?.85:ato==='spin'?.95:ato==='freeze'?99:.9;if(atoT>dura)ato=null}
if(tropeco>0)tropeco-=dt;
const alvo=ato==='left'?-1:ato==='right'?1:0;uniX+=(alvo-uniX)*Math.min(1,dt*9);
/* ordens */
const prox=lista[n];
if(prox&&!parado){
if(atual!==n&&prox.t-t<(ZF-ZU)/L.v*.92){atual=n;mostra(prox)}
if(!prox.dito&&prox.t-t<1.15){prox.dito=true;if(prox.o!=='freeze')fala(ORDEM[prox.o][0])}
const cedo=prox.o==='left'||prox.o==='right'?.3:prox.o==='jump'?.38:.35;
if(!prox.feito&&prox.t-t<cedo){prox.feito=true;
if(prox.o==='freeze')congela();
else if(prox.arm){ato=prox.o;atoT=0;if(dedo)U.chime(true)}
else{erros++;tropeco=.9;fala('Oops! Keep going!')}}
if(prox.feito&&prox.t+.45<t){n++;mostra(null)}
}
for(const e of estrelas)if(!e.ok&&e.t<=t){e.ok=true;if(Math.abs(e.x-uniX)<.55){e.pego=true;mexeu++;pts.textContent=mexeu}}
trilha.style.width=Math.min(100,t/FIM*100)+'%';
/* chão e estrada */
g.clearRect(0,0,W,H);g.fillStyle=W0.g[0];g.fillRect(0,hor,W,H-hor);
const base=t*L.v,z0=.9;
for(let k=Math.ceil(base+ZF+4);k>=Math.floor(base+z0);k--){const za=Math.max(z0,k-base),zb=k+1-base;if(zb<=z0)continue;const[,ya,sa]=lugar(za,0),[,yb,sb]=lugar(zb,0),c=((k%2)+2)%2;
g.fillStyle=W0.g[c];g.fillRect(0,yb,W,ya-yb+1);const r=faixa*1.75;g.fillStyle=W0.r[c];g.beginPath();g.moveTo(W/2-r*sa,ya+1);g.lineTo(W/2+r*sa,ya+1);g.lineTo(W/2+r*sb,yb);g.lineTo(W/2-r*sb,yb);g.fill()}
/* tudo que está na pista, do mais longe para o mais perto */
const D=[];
for(const c of cena){const z=zDe(c.t);if(z>.85&&z<ZF+3)D.push([z,()=>{const[x,y,s]=lugar(z,c.x);desenha(P[c.n],x,y,hU*(c.n==='flor'?.55:1.45)*s,{a:Math.min(1,(ZF+3-z)/2)})}])}
for(const e of estrelas){const z=zDe(e.t);if(!e.ok&&z<ZF)D.push([z,()=>{const[x,y,s]=lugar(z,e.x);const q=hU*.24*s;g.drawImage(estrelaImg,x-q/2,y-hU*.42*s-q/2,q,q)}])}
for(const c of lista){if(c.o==='freeze')continue;const z=zDe(c.t);if(z<.85||z>ZF)continue;
const[n1,h,x0]=c.o==='jump'?['pular'+w,.4,0]:c.o==='duck'?['baixo'+w,1.02,0]:c.o==='spin'?['portal',1.35,0]:['lado'+w,.72,c.o==='left'?.22:-.22];
D.push([z,()=>{const[x,y,s]=lugar(z,x0);desenha(P[n1],x,y,hU*h*s,{a:Math.min(1,(ZF-z)/1.2)*(z<1.15?Math.max(0,(z-.85)/.3):1),sx:c.o==='duck'?1.25:1})}])}
D.push([ZU,uni]);D.sort((a,b)=>b[0]-a[0]);for(const d of D)d[1]();
if(t>=FIM){acaba();return}
raf=requestAnimationFrame(quadro);
}
async function congela(){
parado=true;ato='freeze';atoT=0;gelo.hidden=false;musicaCorre.pause();const antes=erros;
await fala("Freeze! Don't move!");if(id!==vez)return;await dorme(2200);if(id!==vez)return;
gelo.hidden=true;ato=null;musicaCorre.play().catch(()=>{});parado=false;fala(erros>antes?'Oops! Go!':'Go!');
}
/* com o dedo: vale o movimento feito enquanto a ordem está na tela; a Uni faz na hora certa */
if(dedo){
let ini=null;
const faz=o=>{if(ato==='freeze'){if(!lista[n].mexeu){lista[n].mexeu=true;erros++;tropeco=.6}return}
const c=lista[n];if(!c||atual!==n||c.feito||c.arm||c.o==='freeze')return;
if(c.o===o){c.arm=true;ordem.classList.add('certo')}else ordem.animate([{translate:'-14px'},{translate:'14px'},{translate:0}],{duration:240})};
caixa.onpointerdown=e=>{ini=[e.clientX,e.clientY]};
caixa.onpointerup=e=>{if(!ini)return;const dx=e.clientX-ini[0],dy=e.clientY-ini[1];ini=null;
faz(Math.hypot(dx,dy)<28?'spin':Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'jump':'duck'))};
const tecla=e=>{const o={ArrowUp:'jump',ArrowDown:'duck',ArrowLeft:'left',ArrowRight:'right',' ':'spin'}[e.key];o&&faz(o)};
addEventListener('keydown',tecla);limpar.push(()=>removeEventListener('keydown',tecla));
}
function acaba(){
const s=!dedo||erros<=1?3:erros<=4?2:1,m=M(),k=w+'-'+j;m.run[k]=Math.max(m.run[k]||0,s);
U.bump({fun:25,love:8});fim('What a great run!',s,()=>corrida(w,j),menuRun);diz('What a great run!',id);
}
limpar.push(()=>cancelAnimationFrame(raf));
raf=requestAnimationFrame(quadro);
if(!await fala(dedo?'Use your finger! Swipe with me!':'Stand up! Make some space! Run with me!'))return;
await dorme(dedo?300:1200);if(id!==vez)return;
for(const[a,b]of[[3,'Three!'],[2,'Two!'],[1,'One!']]){$('.mv-conta').textContent=a;await Promise.all([U.say(b),dorme(750)]);if(id!==vez)return}
$('.mv-conta').textContent='';musicaCorre.currentTime=0;musicaCorre.play().catch(()=>{});parado=false;fala('Go!');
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
