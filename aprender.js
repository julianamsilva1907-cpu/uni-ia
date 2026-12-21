/* Learn: histórias em cenas. Olhar, encontrar, responder, falar (com a voz da criança) e assistir à própria história. */
(()=>{
const P=(x,y)=>[x/4,y/3];
const C=[
['cat','cat','playing','ball',P(120,145),P(313,182),'The cat is playing with a red ball.','🐱','⚽'],
['dog','dog','playing','ball',P(115,135),P(315,200),'The dog is playing with a blue ball.','🐶','⚽'],
['monkey','monkey','playing','kite',P(110,190),P(320,60),'The monkey is playing with a kite.','🐵','🪁'],
['rabbit','rabbit','eating','carrot',P(110,170),P(300,115),'The rabbit is eating a carrot.','🐰','🥕'],
['banana','monkey','eating','banana',P(170,85),P(235,190),'The monkey is eating a banana.','🐵','🍌'],
['elephant','elephant','eating','apple',P(125,145),P(295,118),'The elephant is eating a red apple.','🐘','🍎'],
['dogbed','dog','sleeping','bed',P(200,165),P(320,240),'The dog is sleeping on the bed.','🐶','🛏️'],
['catchair','cat','sleeping','chair',P(195,155),P(315,235),'The cat is sleeping on the chair.','🐱','🪑'],
['bird','bird','sleeping','nest',P(185,135),P(250,215),'The bird is sleeping in the nest.','🐤','🪺'],
['bear','bear','reading','book',P(130,135),P(260,210),'The bear is reading a book.','🐻','📖'],
['frog','frog','jumping','log',P(225,90),P(160,225),'The frog is jumping over the log.','🐸','🪵'],
['duck','duck','swimming','water',P(135,165),P(325,235),'The duck is swimming in the water.','🦆','💧']
].map(([id,quem,verbo,obj,pq,po,cheia,eq,eo])=>({id,quem,verbo,obj,pq,po,cheia,eq,eo,curta:`The ${quem} is ${verbo}.`,
nq:`It's ${/^[aeiou]/.test(quem)?'an':'a'} ${quem}.`,no:obj==='water'?"It's water.":`It's ${/^[aeiou]/.test(obj)?'an':'a'} ${obj}.`,img:`aula/${id}.jpg`}));
const CAPS=[['🎈','Playing'],['🍽️','Eating'],['🌙','Sleeping'],['✨','Doing things']];
const VERBOS={playing:'🤸',eating:'😋',sleeping:'😴',reading:'📖',jumping:'🦘',swimming:'🏊'};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const feitas=()=>(U.S().au=U.S().au||{});
const proxima=()=>{const i=C.findIndex(c=>!feitas()[c.id]);return i<0?C.length:i};
let el=null,vivo=0,parada=null,vozes={};
const $=s=>el.querySelector(s);
const dorme=ms=>new Promise(r=>setTimeout(r,ms));

function inicio(panel){
const n=proxima(),f=feitas(),alvo=C[Math.min(n,C.length-1)];
const prox=n<C.length?C[n]:C[Math.floor(Math.random()*C.length)];
const tot=C.filter(c=>f[c.id]).length;
panel.innerHTML=`<div class="au-prog"><b>🏅 Level ${Math.min(4,Math.floor(tot/3)+1)}</b><div>${C.map(c=>`<i class="${f[c.id]?'ok':''}"></i>`).join('')}</div><span>${tot}/${C.length}</span></div><div class="au-hero" data-au="${C.indexOf(prox)}"><img src="${prox.img}" alt=""><span class="au-play">▶</span><b>${n?'A new story!':'Tap a story to start!'}</b></div>
<div class="card">${CAPS.map(([e,nome],k)=>`<div class="sec"><h3>${e} ${nome}</h3></div><div class="au-fila">${C.slice(k*3,k*3+3).map((c,j)=>{const i=k*3+j,ab=i<=n;return `<button class="au-card ${i===n?'vez':''}" data-au="${i}" ${ab?'':'disabled'} aria-label="${c.curta}"><img src="${c.img}" alt="" loading="lazy"><span>${f[c.id]?'⭐'.repeat(Math.min(3,f[c.id])):ab?'▶':'🔒'}</span></button>`}).join('')}</div>`).join('')}</div>`;
panel.querySelectorAll('[data-au]').forEach(b=>b.onclick=()=>abrir(+b.dataset.au));
void alvo;
}

function fechar(){vivo++;if(parada){parada();parada=null}window.Voz&&Voz.parar();try{speechSynthesis.cancel()}catch(e){}el&&el.classList.remove('on');document.body.classList.remove('au-on');}
function sair(){fechar();U.go('learn')}

function palco(c){
el.innerHTML=`<div class="au-top"><button class="au-volta" aria-label="Back">←</button><div class="au-passos">${['👀','👆','🎤','🎬'].map(e=>`<i>${e}</i>`).join('')}</div><button class="au-ouvir" aria-label="Listen again">🔊</button></div>
<div class="au-meio"><div class="au-cena"><img class="au-foto" src="${c.img}" alt=""><div class="au-pontos"></div></div></div>
<div class="au-lado"><img class="au-uni" src="uni/parada.webp" alt=""><div class="au-frase"></div><div class="au-acao"></div></div>
<div class="au-escolha"></div>`;
el.classList.remove('escolha','filme','fim');
$('.au-volta').onclick=sair;
}
let ultima='';
async function diz(t,id){
if(id!==vivo)return false;
ultima=t;const u=$('.au-uni'),o=$('.au-ouvir');u.classList.add('fala');o.onclick=()=>U.say(ultima);
await U.say(t);u.classList.remove('fala');return id===vivo;
}
const passo=n=>el.querySelectorAll('.au-passos i').forEach((i,k)=>i.className=k===n?'on':k<n?'ok':'');
function legenda(partes){$('.au-frase').innerHTML=partes.map(([e,t])=>`<span><em>${e}</em>${t}</span>`).join('')}
function ponto(xy,cls,rotulo){
const b=document.createElement('button');b.className='au-ponto '+cls;b.style.left=xy[0]+'%';b.style.top=xy[1]+'%';b.setAttribute('aria-label',rotulo||'spot');$('.au-pontos').appendChild(b);return b;
}

/* 1. olhar: tocar nos pontos que brilham */
async function olhar(c,id){
passo(0);if(!await diz("Let's look at the picture! Tap the shining spots!",id))return false;
for(const [xy,frase,emo,pal] of [[c.pq,c.nq,c.eq,c.quem],[c.po,c.no,c.eo,c.obj]]){
const b=ponto(xy,'brilha',pal);
await new Promise(r=>b.onclick=r);if(id!==vivo)return false;
U.chime(true);b.classList.remove('brilha');b.innerHTML=`<em>${emo}</em>`;b.classList.add('achado');legenda([[emo,pal]]);
if(!await diz(frase,id))return false;
}
$('.au-acao').innerHTML=`<button class="au-grande pulsa" aria-label="${c.verbo}"><em>${VERBOS[c.verbo]}</em></button>`;
await new Promise(r=>$('.au-grande').onclick=r);if(id!==vivo)return false;
$('.au-acao').innerHTML='';legenda([[c.eq,c.quem],[VERBOS[c.verbo],c.verbo]]);
$('.au-foto').classList.add('viva');
return diz(c.curta,id);
}

/* 2. encontrar: ouvir a pergunta e tocar na imagem */
function tocarEm(xy,pergunta,id){
return new Promise(r=>{
const cena=$('.au-cena');let erros=0;
cena.onclick=async e=>{
if(id!==vivo)return;
const q=cena.getBoundingClientRect(),dx=(e.clientX-q.left)/q.width*100-xy[0],dy=(e.clientY-q.top)/q.height*100-xy[1];
if(Math.hypot(dx,dy*.75)<17){cena.onclick=null;$('.au-pontos').innerHTML='';const p=ponto(xy,'certo');p.innerHTML='<em>⭐</em>';U.chime(true);await dorme(350);r(true)}
else{U.chime(false);erros++;if(erros===1)U.say('Good try! '+pergunta);else{$('.au-pontos').innerHTML='';ponto(xy,'brilha').style.pointerEvents='none';U.say('Look here!')}}
};
});
}
async function encontrar(c,id){
passo(1);$('.au-pontos').innerHTML='';
const lista=Math.random()<.5?[[c.po,`Where is the ${c.obj}?`,c.eo],[c.pq,`Who is ${c.verbo}?`,'❓']]:[[c.pq,`Where is the ${c.quem}?`,c.eq],[c.po,`Touch the ${c.obj}.`,c.eo]];
for(const [xy,q,e] of lista){
legenda([['👆',q]]);$('.au-frase span').classList.add('lido');
const espera=tocarEm(xy,q,id);if(!await diz(q,id))return false;await espera;if(id!==vivo)return false;
if(!await diz('Great job!',id))return false;
}
const outros=Object.keys(VERBOS).filter(v=>v!==c.verbo).sort(()=>Math.random()-.5).slice(0,2);
const ops=[c.verbo,...outros].sort(()=>Math.random()-.5),q=`What is the ${c.quem} doing?`;
$('.au-pontos').innerHTML='';legenda([[c.eq,q]]);$('.au-frase span').classList.add('lido');
el.classList.add('escolha');
$('.au-escolha').innerHTML=ops.map(v=>`<button class="au-op" data-v="${v}" aria-label="${v}"><em>${VERBOS[v]}</em><b>${v}</b></button>`).join('');
const botoes=[...el.querySelectorAll('.au-escolha .au-op')];
let ouvindo=true;
const certo=new Promise(r=>botoes.forEach(b=>b.onclick=()=>{
ouvindo=false;botoes.forEach(x=>x.classList.remove('falando'));
if(b.dataset.v===c.verbo){b.classList.add('ok');U.chime(true);r()}else{b.classList.add('nao');U.chime(false);U.say(cap(b.dataset.v)+'? Good try! '+q)}}));
if(!await diz(q,id))return false;
/* ela não lê: a Uni diz cada opção e acende o desenho */
for(const b of botoes){if(!ouvindo||id!==vivo)break;b.classList.add('falando');if(!await diz(cap(b.dataset.v)+'?',id))return false;b.classList.remove('falando');await dorme(150)}
if(ouvindo&&!await diz('Tap the picture!',id))return false;
await certo;if(id!==vivo)return false;
if(!await diz(cap(c.verbo)+'. Great job!',id))return false;
$('.au-escolha').innerHTML='';el.classList.remove('escolha');return true;
}

/* 3. falar: ela grava a própria voz; para sozinho quando faz silêncio */
async function gravar(id){
let fluxo;try{fluxo=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){return {semMic:true}}
if(id!==vivo){fluxo.getTracks().forEach(t=>t.stop());return {}}
const AC=new (window.AudioContext||window.webkitAudioContext)();await AC.resume().catch(()=>{});
const an=AC.createAnalyser();an.fftSize=1024;AC.createMediaStreamSource(fluxo).connect(an);
const rec=new MediaRecorder(fluxo),pedacos=[];rec.ondataavailable=e=>pedacos.push(e.data);
const dados=new Float32Array(an.fftSize),barras=[...el.querySelectorAll('.au-ondas i')];
let ruido=.008,falou=false,quieto=0;const t0=performance.now();
await new Promise(fim=>{
rec.start();
const tick=setInterval(()=>{
an.getFloatTimeDomainData(dados);let s=0;for(const v of dados)s+=v*v;const rms=Math.sqrt(s/dados.length),t=performance.now()-t0;
barras.forEach((b,i)=>b.style.height=Math.min(100,12+rms*900*(.6+.4*Math.sin(t/90+i)))+'%');
if(t<250){ruido=Math.max(ruido,rms);return}
if(rms>Math.max(.025,ruido*2.5)){falou=true;quieto=0}else quieto+=80;
if(falou&&quieto>1300||t>8000||!falou&&t>6000)acabar();
},80);
const acabar=()=>{clearInterval(tick);parada=null;rec.onstop=fim;try{rec.stop()}catch(e){fim()}fluxo.getTracks().forEach(t=>t.stop());AC.close()};
parada=acabar;
const b=el.querySelector('.au-mic');if(b)b.onclick=acabar;
});
return {falou,url:pedacos.length?URL.createObjectURL(new Blob(pedacos,{type:rec.mimeType})):null};
}
function ouvirDela(url){return new Promise(r=>{const a=new Audio(url);let t=setTimeout(r,9000);const f=()=>{clearTimeout(t);r()};a.onended=f;a.onerror=f;a.play().catch(f)})}
async function falar(c,frase,partes,id){
passo(2);legenda(partes);
const spans=[...el.querySelectorAll('.au-frase span')];
spans.forEach((s,i)=>setTimeout(()=>s.classList.add('lido'),350+i*650));
if(!await diz(frase,id))return false;
let tentativas=0;
while(id===vivo){
$('.au-acao').innerHTML=`<div class="au-vez">🗣️ Your turn!</div><button class="au-mic espera" aria-label="Speak"><em>🎤</em></button><p>Listen…</p>`;
let tocou=false;
const toque=new Promise(r=>$('.au-mic').onclick=()=>{tocou=true;r()});
/* primeiro o convite e o modelo, devagar; depois o dedo aponta o botão */
if(!await diz('Your turn! Repeat with me, please.',id))return false;
spans.forEach(s=>s.classList.remove('lido'));
spans.forEach((s,i)=>setTimeout(()=>s.classList.add('lido'),200+i*1100));
const devagar=()=>U.say(frase,{rate:.65,lento:true});$('.au-ouvir').onclick=devagar;
if(!tocou){ultima=frase;await devagar();if(id!==vivo)return false}
if(!tocou){const m=$('.au-mic');m.classList.remove('espera');m.classList.add('pulsa');m.insertAdjacentHTML('beforeend','<b>👆</b>');$('.au-acao p').textContent='Tap and speak!';U.say('Tap the button and say it.')}
await toque;if(id!==vivo)return false;
window.Voz&&Voz.parar();try{speechSynthesis.cancel()}catch(e){}U.chime(true);await dorme(450);
$('.au-acao').innerHTML=`<button class="au-mic ouvindo" aria-label="Done"><em>👂</em></button><div class="au-ondas">${'<i></i>'.repeat(9)}</div><p>I'm listening!</p>`;
const g=await gravar(id);if(id!==vivo)return false;
if(g.semMic){
$('.au-acao').innerHTML='<button class="au-grande pulsa" aria-label="I said it"><em>✅</em></button><p>Say it, then tap!</p>';
await new Promise(r=>$('.au-grande').onclick=r);if(id!==vivo)return false;return diz('Great job!',id);
}
if(!g.falou&&tentativas++<1){if(!await diz("Good try! Let's try again!",id))return false;continue}
if(g.falou&&g.url){
vozes[frase]=g.url;U.conta('fala');
$('.au-acao').innerHTML='<div class="au-mic toca"><em>🎧</em></div><p>That was you!</p>';
if(!await diz('Listen to you!',id))return false;
await ouvirDela(g.url);if(id!==vivo)return false;
}
if(!await diz(g.falou?'Great job!':'Good try!',id))return false;
$('.au-acao').innerHTML='<button class="au-op de-novo" aria-label="Again"><em>🔁</em></button><button class="au-grande pulsa vai" aria-label="Next"><em>➡️</em></button>';
const denovo=await new Promise(r=>{$('.de-novo').onclick=()=>r(true);$('.vai').onclick=()=>r(false)});
if(id!==vivo)return false;if(!denovo){$('.au-acao').innerHTML='';return true}
}
return false;
}

/* 4. assistir à própria história: a Uni diz e a voz dela responde */
async function historia(c,frases,id){
passo(3);$('.au-pontos').innerHTML='';$('.au-acao').innerHTML='';$('.au-frase').innerHTML='';
const foto=$('.au-foto');foto.classList.remove('viva');el.classList.add('filme');
if(!await diz("Now let's watch our story!",id))return false;
foto.classList.add('cine');
for(const [f,partes] of frases){
legenda(partes);el.querySelectorAll('.au-frase span').forEach(s=>s.classList.add('lido'));
if(!await diz(f,id))return false;
if(vozes[f]){$('.au-uni').classList.add('quieta');$('.au-acao').innerHTML='<div class="au-mic toca"><em>🌟</em></div>';await ouvirDela(vozes[f]);if(id!==vivo)return false;$('.au-acao').innerHTML='';$('.au-uni').classList.remove('quieta')}
await dorme(500);
}
return true;
}

async function abrir(i){
const c=C[i],id=++vivo,vez=feitas()[c.id]||0,n=proxima();
if(!el){el=document.createElement('div');el.id='aula';document.body.appendChild(el)}
el.className='on';document.body.classList.add('au-on');vozes={};
/* revisão: uma pergunta sobre uma história que ela já fez */
const antigas=C.filter(x=>x!==c&&feitas()[x.id]);
if(antigas.length&&!vez){
const v=antigas[Math.floor(Math.random()*antigas.length)];palco(v);passo(1);
const q=`Where is the ${v.obj}?`;legenda([['💭',q]]);$('.au-frase span').classList.add('lido');const espera=tocarEm(v.po,q,id);
if(!await diz('Do you remember? '+q,id))return;await espera;if(id!==vivo)return;
if(!await diz(v.cheia,id))return;await dorme(400);if(!await diz('A new story!',id))return;
}
palco(c);
const curta=[[c.eq,c.quem],[VERBOS[c.verbo],c.verbo]],cheia=[...curta,[c.eo,c.obj]];
if(!vez&&!await olhar(c,id))return;
if(!await encontrar(c,id))return;
/* primeira vez: frase curta e depois a completa. Repetindo a história: só a completa. */
if(!vez&&!await falar(c,c.curta,curta,id))return;
if(!await falar(c,c.cheia,cheia,id))return;
if(!await historia(c,vez?[[c.cheia,cheia]]:[[c.curta,curta],[c.cheia,cheia]],id))return;
feitas()[c.id]=vez+1;(U.S().auD=U.S().auD||{})[c.id]=Date.now();U.conta('story');U.bump({study:35});U.save();U.addStar(vez?1:3);U.bump({fun:8});
el.classList.add('fim');
$('.au-acao').innerHTML=`<div class="au-estrelas">⭐⭐⭐</div><button class="au-op mapa" aria-label="Stories"><em>🗺️</em></button>${i+1<C.length?'<button class="au-grande pulsa vai" aria-label="Next story"><em>▶️</em></button>':''}`;
$('.mapa').onclick=sair;const v=el.querySelector('.vai');if(v)v.onclick=()=>abrir(i+1);
diz('You did it! You are amazing!',id);
}
document.addEventListener('click',e=>{if(e.target.closest('.nb')&&el&&el.classList.contains('on'))fechar()},true);
window.Aprender={inicio,fechar,cenas:C};
})();
