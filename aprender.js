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
nq:`It's ${/^[aeiou]/.test(quem)?'an':'a'} ${quem}.`,no:obj==='water'?"It's water.":`It's ${/^[aeiou]/.test(obj)?'an':'a'} ${obj}.`,img:`aula/${id}.jpg`})).map((c,i)=>({...c,n:Math.floor(i/3)+1}));
const NIVEIS=HISTORIAS.NIVEIS;
C.push(...HISTORIAS.H.map(c=>({...c,img:`aula/${c.im||c.id}.jpg`})));
const FALA_NIVEL={5:"Let's learn colors!",6:"Let's learn numbers!",7:"Let's learn where things are!",8:"Let's learn about feelings!",9:"Let's have a conversation!",10:"Let's tell big stories!",
11:"Let's talk about family!",12:"Let's talk about the weather!",13:"Let's learn opposites!",14:"Let's go to the farm!",15:"Let's go for a ride!",16:"Let's talk about our day!",17:"Let's learn about jobs!",18:"Let's be good friends!",19:"Let's have a big conversation!",20:"Let's make your storybook!",
21:"Let's solve a mystery!",22:"Let's plan for tomorrow!",23:"Let's talk about yesterday!",24:"Let's compare!",25:"Let's solve a problem!",26:"Let's make your own story!"};
const partir=p=>typeof p==='string'?p.split('|').map(x=>{const i=x.startsWith('<')?x.lastIndexOf('>')+1:x.indexOf(' ');return [x.slice(0,i),x.slice(i+1)]}):p;
const VERBOS={playing:'🤸',eating:'😋',sleeping:'😴',reading:'📖',jumping:'🦘',swimming:'🏊'};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const feitas=()=>(U.S().au=U.S().au||{});
const proxima=()=>{const i=C.findIndex(c=>!feitas()[c.id]);return i<0?C.length:i};
let el=null,vivo=0,parada=null,vozes={},filme=[],cena='';
const $=s=>el.querySelector(s);
const dorme=ms=>new Promise(r=>setTimeout(r,ms));

function inicio(panel){
const n=proxima(),f=feitas(),fim=n>=C.length,atual=fim?NIVEIS.length:C[n].n;
const prox=fim?C[Math.floor(Math.random()*C.length)]:C[n];
const doNivel=k=>C.map((c,i)=>[c,i]).filter(([c])=>c.n===k),prontas=k=>doNivel(k).filter(([c])=>f[c.id]).length;
const ordem=[atual];if(atual<NIVEIS.length)ordem.push(atual+1);for(let k=atual-1;k>0;k--)ordem.push(k);
const cartao=([c,i])=>{const ab=i<=n;return `<button class="au-card ${i===n?'vez':''}" data-au="${i}" ${ab?'':'disabled'} aria-label="${c.curta}"><img src="${c.img}" alt="" loading="lazy"><span>${f[c.id]?'⭐'.repeat(Math.min(3,f[c.id])):ab?'▶':'🔒'}</span></button>`};
panel.innerHTML=`<div class="au-prog"><b>${NIVEIS[atual-1].e} Level ${atual}</b><div class="tres">${doNivel(atual).map(([c])=>`<i class="${f[c.id]?'ok':''}"></i>`).join('')}</div><span>🏆 ${NIVEIS.filter((_,k)=>prontas(k+1)===3).length}/${NIVEIS.length}</span></div><div class="au-hero" data-au="${C.indexOf(prox)}"><img src="${prox.img}" alt=""><span class="au-play">▶</span><b>${n?'A new story!':'Tap a story to start!'}</b></div>
${ordem.map(k=>{const N=NIVEIS[k-1],ok=prontas(k)===3,tr=k>atual;return `<div class="card au-nivel ${ok?'ok':''} ${tr?'tr':''} ${k===atual?'ja':''}"><div class="sec"><h3><u>${tr?'🔒':N.e}</u> ${k}. ${N.n}</h3><span class="au-premio ${ok?'ok':''}">${premio(k).map(i=>window.Camarim?Camarim.mini(i):'').join('')}${ok?'🏆':'🎁'}</span></div><div class="au-fila">${doNivel(k).map(cartao).join('')}</div></div>`}).join('')}`;
const pr=fechado();if(pr)panel.insertAdjacentHTML('afterbegin','<button class="au-presente" aria-label="Open your present"><em>🎁</em><b>You got a present!</b><em>👆</em></button>');
if(!pr&&temMistura()){panel.querySelector('.au-hero').insertAdjacentHTML('afterend','<button class="au-presente au-mix" aria-label="Surprise"><em>🎲</em><b>Surprise!</b><em>❓</em></button>');panel.querySelector('.au-mix').onclick=mistura}
panel.querySelectorAll('[data-au]').forEach(b=>b.onclick=()=>abrir(+b.dataset.au));
if(pr)panel.querySelector('.au-presente').onclick=()=>presente(pr);
}

const nivelFeito=k=>{const l=C.filter(c=>c.n===k);return l.length>0&&l.every(c=>feitas()[c.id])};
const premio=k=>PREMIOS[k]||[];
const fechado=()=>NIVEIS.findIndex((_,i)=>nivelFeito(i+1)&&!(U.S().pres||{})[i+1])+1;
/* caixa de presente: ela toca para abrir, vê as peças e pode vestir na hora. Usada pelo Learn e pelo Write. */
async function caixa(P,abriu,{saiu,vestir}={}){
const id=++vivo;let d=document.getElementById('presente');if(!d){d=document.createElement('div');d.id='presente';document.body.appendChild(d)}
d.innerHTML=`<button class="pr-x" aria-label="Close">✕</button><button class="pr-caixa pulsa" aria-label="Open"><em>🎁</em></button>`;d.className='on';
const sai=()=>{if(id===vivo)vivo++;window.Voz&&Voz.parar();d.className=''};d.querySelector('.pr-x').onclick=()=>{sai();saiu&&saiu()};
const abre=new Promise(r=>d.querySelector('.pr-caixa').onclick=r);U.say('You got a present! Tap to open it!');await abre;if(id!==vivo)return;
abriu();
d.insertAdjacentHTML('beforeend',`<div class="pr-itens">${P.map(i=>`<div>${Camarim.mini(i)}</div>`).join('')}</div>`);d.querySelector('.pr-caixa').remove();
const it=[...d.querySelectorAll('.pr-itens>div')];
for(let i=0;i<P.length;i++){it[i].classList.add('on');it[i].animate&&it[i].animate([{transform:'scale(.2)'},{transform:'scale(1.1)'},{transform:'none'}],{duration:500});await U.say(Camarim.fala(P[i]));if(id!==vivo)return;await dorme(300);if(id!==vivo)return}
d.insertAdjacentHTML('beforeend','<button class="pr-vestir pulsa" aria-label="Wear it"><em>👗</em><b>👆</b></button>');
d.querySelector('.pr-vestir').onclick=()=>{sai();vestir&&vestir();Camarim.vestir(P);U.go('wear')};
U.say('Do you want to wear it?');
}
const presente=k=>caixa(premio(k),()=>{(U.S().pres=U.S().pres||{})[k]=1;U.save();U.addStar(3)},{saiu:sair,vestir:fechar});

function fechar(){vivo++;if(parada){parada();parada=null}window.Voz&&Voz.parar();try{speechSynthesis.cancel()}catch(e){}el&&el.classList.remove('on');document.body.classList.remove('au-on');}
function sair(){fechar();U.go('learn')}

const UNI=n=>`uni/${n}-${window.PARADA?'s':'l'}.webp`;
const ICO={toque:'👆',acha:'👆',conta:'🔢',opcoes:'🤔',fala:'🎤',responde:'💬',escolhe:'👉',livre:'💖',ordem:'🔀',diz:'👂',cria:'💡',sozinha:'📖',monta:'🧩',qual:'🔎'};
function palco(c,icones=['👀','👆','🎤','🎬']){
cena=c.img;
el.innerHTML=`<div class="au-top"><button class="au-volta" aria-label="Back">←</button><div class="au-passos">${icones.map(e=>`<i>${e}</i>`).join('')}</div><button class="au-ouvir" aria-label="Listen again">🔊</button></div>
<div class="au-meio"><div class="au-cena"><img class="au-foto" src="${c.img}" alt=""><div class="au-pontos"></div></div></div>
<div class="au-lado"><img class="au-uni" src="${UNI('parada')}" alt=""><div class="au-frase"></div><div class="au-acao"></div></div>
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
function legenda(partes){$('.au-frase').innerHTML=partir(partes).map(([e,t])=>`<span><em>${e}</em>${t}</span>`).join('')}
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
const q=cena.getBoundingClientRect(),X=(e.clientX-q.left)/q.width*100,Y=(e.clientY-q.top)/q.height*100,perto=(x,y)=>Math.hypot(X-x,(Y-y)*.75)<17;
/* xy pode trazer um segundo ponto: braço ou perna do outro lado também valem */
if(perto(xy[0],xy[1])||xy.length>2&&perto(xy[2],xy[3])){cena.onclick=null;$('.au-pontos').innerHTML='';const p=ponto(xy,'certo');p.innerHTML='<em>⭐</em>';U.chime(true);await dorme(350);r(true)}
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
async function gravar(id,livre,longa){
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
if(falou&&quieto>(longa?3500:livre?2200:1300)||t>(longa?45000:livre?20000:8000)||!falou&&t>(longa?12000:livre?9000:6000))acabar();
},80);
const acabar=()=>{clearInterval(tick);parada=null;rec.onstop=fim;try{rec.stop()}catch(e){fim()}fluxo.getTracks().forEach(t=>t.stop());AC.close()};
parada=acabar;
const b=el.querySelector('.au-mic');if(b)b.onclick=acabar;
});
return {falou,dur:performance.now()-t0,url:pedacos.length?URL.createObjectURL(new Blob(pedacos,{type:rec.mimeType})):null};
}
function ouvirDela(url){return new Promise(r=>{const a=new Audio(url);let t=setTimeout(r,48000);const f=()=>{clearTimeout(t);r()};a.onended=f;a.onerror=f;a.play().catch(f)})}
/* o.q: ela responde sozinha a uma pergunta (a lâmpada ajuda). o.livre: resposta aberta. Sem o.q: repete com a Uni. */
async function falar(frase,partes,id,o={}){
const {q,livre,imgs}=o,dica=!q;
legenda(q?[...partir(partes).slice(0,1),['❓','']]:partes);
const acende=ms=>[...el.querySelectorAll('.au-frase span')].forEach((s,i)=>{s.classList.remove('lido');setTimeout(()=>s.classList.add('lido'),200+i*ms)});
acende(650);
if(livre)legenda(partes);
if(!o.jaDisse&&!await diz(q||frase,id))return false;
let tentativas=0,ajudou=false;
while(id===vivo){
$('.au-acao').innerHTML=`<div class="au-vez">🗣️ Your turn!</div>${q&&!livre?'<button class="au-ajuda" aria-label="Help"><em>💡</em></button>':''}<button class="au-mic espera" aria-label="Speak"><em>🎤</em></button><p>Listen…</p>`;
let tocou=false;
const toque=new Promise(r=>$('.au-mic').onclick=()=>{tocou=true;r()});
const devagar=()=>{legenda(partes);acende(1100);return U.say(frase,{rate:.65,lento:true})};
const pronto=()=>{const m=$('.au-mic');if(!m||tocou)return;m.classList.remove('espera');m.classList.add('pulsa');if(!m.querySelector('b'))m.insertAdjacentHTML('beforeend','<b>👆</b>');const p=$('.au-acao p');if(p)p.textContent='Tap and speak!'};
const aj=$('.au-ajuda');if(aj)aj.onclick=async()=>{aj.disabled=true;await U.say('You can say.');if(id===vivo&&!tocou)await devagar();aj.disabled=false};
if(dica||ajudou){
/* primeiro o convite e o modelo, devagar; depois o dedo aponta o botão */
if(!await diz('Your turn! Repeat with me, please.',id))return false;
if(!tocou){ultima=frase;$('.au-ouvir').onclick=devagar;await devagar();if(id!==vivo)return false}
if(!tocou){pronto();U.say('Tap the button and say it.')}
}else{
if(!await diz(livre?'Tell me!':'Now you answer!',id))return false;
$('.au-ouvir').onclick=()=>U.say(q);pronto();
}
await toque;if(id!==vivo)return false;
window.Voz&&Voz.parar();try{speechSynthesis.cancel()}catch(e){}U.chime(true);await dorme(450);if(id!==vivo)return false;
$('.au-acao').innerHTML=`<button class="au-mic ouvindo" aria-label="Done"><em>👂</em></button><div class="au-ondas">${'<i></i>'.repeat(9)}</div><p>I'm listening!</p>`;
const g=await gravar(id,livre,!!imgs);if(id!==vivo)return false;
if(g.semMic){
$('.au-acao').innerHTML='<button class="au-grande pulsa" aria-label="I said it"><em>✅</em></button><p>Say it, then tap!</p>';
await new Promise(r=>$('.au-grande').onclick=r);if(id!==vivo)return false;$('.au-acao').innerHTML='';
if(!livre)filme.push({img:cena,q,frase,partes});
if(!await diz('Great job!',id))return false;if(q&&!livre){legenda(partes);acende(300);return diz(frase,id)}return true;
}
if(!g.falou&&tentativas++<1){ajudou=!livre;if(!await diz("Good try! Let's try again!",id))return false;continue}
const item={img:cena,q,frase,partes,livre,imgs,dur:g.dur};
if(g.falou&&g.url){
item.voz=vozes[frase]=g.url;U.conta('fala');
$('.au-acao').innerHTML='<div class="au-mic toca"><em>🎧</em></div><p>That was you!</p>';
if(!await diz('Listen to you!',id))return false;
await ouvirDela(g.url);if(id!==vivo)return false;
}
if(!livre&&!await diz(g.falou?'Great job!':'Good try!',id))return false;
if(q&&!livre){legenda(partes);acende(300);if(!await diz(frase,id))return false}
$('.au-acao').innerHTML='<button class="au-op de-novo" aria-label="Again"><em>🔁</em></button><button class="au-grande pulsa vai" aria-label="Next"><em>➡️</em></button>';
const denovo=await new Promise(r=>{$('.de-novo').onclick=()=>r(true);$('.vai').onclick=()=>r(false)});
if(id!==vivo)return false;if(!denovo){if(item.voz||!livre)filme.push(item);$('.au-acao').innerHTML='';return true}
}
return false;
}

/* escolher um desenho: a Uni lê cada opção e acende. certo<0: qualquer uma vale (é a vontade dela) */
async function escolher(ops,certo,q,id,mista=true){
const L=ops.map((o,i)=>[...o,i]);if(mista)L.sort(()=>Math.random()-.5);
$('.au-pontos').innerHTML='';$('.au-acao').innerHTML='';legenda([['🤔',q]]);$('.au-frase span').classList.add('lido');el.classList.add('escolha');
$('.au-escolha').innerHTML=L.map(o=>`<button class="au-op" data-i="${o[o.length-1]}" aria-label="${o[1]||'picture'}">${o[0].startsWith('aula/')?`<img class="au-mini" src="${o[0]}" alt="">`:`<em>${o[0]}</em><b>${o[1].replace('?','')}</b>`}</button>`).join('');
const bs=[...el.querySelectorAll('.au-escolha .au-op')];let ouvindo=true;
const fala=i=>ops[i][1]?cap(ops[i][1].replace('?',''))+'? ':'';
const feito=new Promise(r=>bs.forEach(b=>b.onclick=()=>{
if(id!==vivo)return;ouvindo=false;bs.forEach(x=>x.classList.remove('falando'));const i=+b.dataset.i;
if(certo<0||i===certo){bs.forEach(x=>x.onclick=null);b.classList.add('ok');U.chime(true);r(i)}else{b.classList.add('nao');U.chime(false);U.say(fala(i)+'Good try! '+q)}}));
if(!await diz(q,id))return -1;
for(const b of bs){if(!ouvindo||id!==vivo||!fala(+b.dataset.i))break;b.classList.add('falando');if(!await diz(fala(+b.dataset.i),id))return -1;b.classList.remove('falando');await dorme(150)}
if(ouvindo&&!await diz('Tap the picture!',id))return -1;
const i=await feito;if(id!==vivo)return -1;await dorme(450);if(id!==vivo)return -1;
$('.au-escolha').innerHTML='';el.classList.remove('escolha');return i;
}
/* escolhas dela na história: {a.f} vira o texto da opção escolhida */
let escolhas={};
const troca=v=>typeof v==='string'?v.replace(/\{(\w)\.(\w+)\}/g,(t,k,c)=>escolhas[k]&&escolhas[k][c]!=null?escolhas[k][c]:t):Array.isArray(v)?v.map(troca):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,troca(x)])):v;
const carregar=nome=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=`aula/${nome}.jpg`});
function trocar(nome){cena=`aula/${nome}.jpg`;$('.au-pontos').innerHTML='';$('.au-foto').src=cena}

/* os passos das histórias novas (níveis 5 a 20) */
const PASSOS={
async toque(p,id){
if(!await diz('Tap the shining spots!',id))return false;
for(const [xy,frase,emo,pal] of p.slice(1)){const b=ponto(xy,'brilha',pal);await new Promise(r=>b.onclick=r);if(id!==vivo)return false;
U.chime(true);b.className='au-ponto achado';b.innerHTML=`<em>${emo}</em>`;legenda([[emo,pal]]);$('.au-frase span').classList.add('lido');if(!await diz(frase,id))return false}
$('.au-pontos').innerHTML='';return true},
async acha([,q,xy,e],id){
legenda([[e,q]]);$('.au-frase span').classList.add('lido');const espera=tocarEm(xy,q,id);if(!await diz(q,id))return false;await espera;return id===vivo&&diz('Great job!',id)},
async conta([,pts,e,final],id){
const N=['One!','Two!','Three!','Four!'],K=['1️⃣','2️⃣','3️⃣','4️⃣'];let n=0;legenda([[e,'?']]);
const bs=pts.map(xy=>ponto(xy,'brilha','count'));
const fim=new Promise(r=>bs.forEach(b=>b.onclick=()=>{b.onclick=null;const k=n++;b.className='au-ponto achado';b.innerHTML=`<em>${K[k]}</em>`;legenda([[e,k+1]]);$('.au-frase span').classList.add('lido');U.chime(true);const fala=U.say(N[k]);if(n===pts.length)fala.then(r)}));
if(!await diz('Count with me! Tap each one!',id))return false;await fim;if(id!==vivo)return false;await dorme(300);
const ok=await diz(final,id);$('.au-pontos').innerHTML='';return ok},
async opcoes([,q,ops,certo,frase],id){return await escolher(ops,certo,q,id)>=0&&diz('Great job! '+frase,id)},
fala:([,f,partes],id)=>falar(f,partes,id),
responde:([,q,f,partes],id)=>falar(f,partes,id,{q}),
async escolhe([,q,ops,resp],id){
const i=await escolher(ops,-1,q,id,false);if(i<0)return false;const [,,f,partes]=ops[i];
if(!await falar(f,partes,id))return false;filme.length&&(filme[filme.length-1].q=q);return diz(resp,id)},
async livre([,q,resp,partes],id){return await falar(q,partes,id,{q,livre:true})&&diz(resp,id)},
async cria([,k,q,ops,resp],id){
const i=await escolher(ops.map(o=>[o[0],o[1]]),-1,q,id,false);if(i<0)return false;
escolhas[k]={e:ops[i][0],s:ops[i][2],...ops[i][3]};return diz(resp,id)},
/* os quadros da história ficam na tela e ela conta tudo sozinha, com tempo para pensar */
async sozinha([,q,nomes,resp],id){
$('.au-pontos').innerHTML=`<div class="au-quadros">${nomes.map(n=>`<img src="aula/${n}.jpg" alt="">`).join('')}</div>`;
const ok=await falar(q,'📖 my story',id,{q,livre:true,imgs:nomes});if(!ok)return false;
if(!await diz(resp,id))return false;$('.au-pontos').innerHTML='';return true},
async cena([,nome],id){await Promise.race([carregar(nome),dorme(2500)]);if(id!==vivo)return false;trocar(nome);U.chime(true);await dorme(700);return id===vivo},
async ordem([,q,nomes],id){return await escolher(nomes.map(n=>[`aula/${n}.jpg`,'']),0,q,id)>=0&&diz('Great job!',id)},
async qual([,q,nomes],id){return await escolher(nomes.map(n=>[`aula/${n}.jpg`,'']),0,q,id)>=0&&diz('Great job!',id)},
/* montar a frase: ela ouve e toca os desenhos na ordem em que as palavras aparecem */
async monta([,f,partes],id){
const L=partir(partes),n=L.length,M=L.map((_,i)=>i);do M.sort(()=>Math.random()-.5);while(M.every((v,i)=>v===i));
let k=0,erros=0;const vagas=()=>{legenda(L.map(([e,t],i)=>i<k?[e,t]:['❔','']));[...el.querySelectorAll('.au-frase span')].forEach((s,i)=>s.classList.toggle('lido',i<k))};
$('.au-pontos').innerHTML='';vagas();el.classList.add('escolha');
$('.au-escolha').innerHTML=M.map(i=>`<button class="au-op" data-i="${i}" aria-label="${L[i][1]}"><em>${L[i][0]}</em><b>${L[i][1]}</b></button>`).join('');
const bs=[...el.querySelectorAll('.au-escolha .au-op')],dica=()=>bs.forEach(b=>b.classList.toggle('falando',erros>1&&+b.dataset.i===k));
const fim=new Promise(r=>bs.forEach(b=>b.onclick=async()=>{if(id!==vivo||b.disabled)return;
if(+b.dataset.i===k){k++;erros=0;b.disabled=true;b.classList.add('ok','posta');U.chime(true);vagas();dica();const v=U.say(cap(L[k-1][1])+'.');if(k===n){await v;r()}}
else{erros++;U.chime(false);b.classList.add('nao');setTimeout(()=>b.classList.remove('nao'),500);dica();U.say('Good try! '+f)}}));
if(!await diz("Let's build the sentence! Listen!",id))return false;if(!k&&!await diz(f,id))return false;
const o=$('.au-ouvir');ultima=f;o.onclick=()=>U.say(f);
await fim;if(id!==vivo)return false;await dorme(250);if(id!==vivo)return false;
$('.au-escolha').innerHTML='';el.classList.remove('escolha');return diz(f+(/[.!?]$/.test(f)?'':'.')+' Great job!',id)},
async diz([,f,partes],id){legenda(partes);el.querySelectorAll('.au-frase span').forEach(s=>s.classList.add('lido'));if(!await diz(f,id))return false;await dorme(500);return id===vivo}
};
async function roteiro(c,vez,id){
/* repetindo a história, sobra só a parte em que ela fala */
const P=c.p.filter(p=>!vez||!['toque','opcoes','acha','qual'].includes(p[0])),vis=P.filter(p=>p[0]!=='cena');
palco(c,[...vis.map(p=>ICO[p[0]]),'🎬']);el.classList.add('novo');
escolhas={};
const prepara=()=>c.p.forEach(p=>{const n=p[0]==='cena'&&troca(p[1]);if(n&&!n.includes('{'))carregar(n)});prepara();
for(const p of P){
if(p[0]!=='cena')passo(vis.indexOf(p));$('.au-acao').innerHTML='';
if(!await PASSOS[p[0]](troca(p),id))return false;
if(p[0]==='cria')prepara();
}
passo(vis.length);return historia(id,false);
}

/* 4. assistir à própria história: a Uni diz e a voz dela responde */
async function historia(id,junto){
$('.au-pontos').innerHTML='';$('.au-acao').innerHTML='';$('.au-frase').innerHTML='';
const foto=$('.au-foto');foto.classList.remove('viva');el.classList.add('filme');
if(!await diz("Now let's watch our story!",id))return false;
foto.classList.add('cine');
/* quando ela contou a história inteira sozinha, o filme é só dela */
if(filme.some(f=>f.imgs&&f.voz))filme=filme.filter(f=>f.imgs);
for(const f of filme){
if(!f.voz&&f.livre)continue;
if(cena!==f.img){cena=f.img;foto.src=cena}
legenda(f.partes);el.querySelectorAll('.au-frase span').forEach(s=>s.classList.add('lido'));
/* níveis novos: a Uni pergunta e quem conta é ela */
if(f.q&&!f.imgs&&!await diz(f.q,id))return false;
if((junto||!f.voz)&&!f.livre&&!await diz(f.frase,id))return false;
if(f.voz){$('.au-uni').classList.add('quieta');$('.au-acao').innerHTML='<div class="au-mic toca"><em>🌟</em></div>';let vira=0,k=0;if(f.imgs){const mostra=()=>{cena=`aula/${f.imgs[k]}.jpg`;foto.src=cena};mostra();vira=setInterval(()=>{if(id===vivo&&k<f.imgs.length-1){k++;mostra()}},Math.max(1200,(f.dur||6000)/f.imgs.length))}
await ouvirDela(f.voz);clearInterval(vira);if(id!==vivo)return false;$('.au-acao').innerHTML='';$('.au-uni').classList.remove('quieta')}
await dorme(500);if(id!==vivo)return false;
}
return true;
}

/* lição surpresa: de vez em quando, um cartão à parte com 3 perguntas de histórias já feitas e 1 pergunta solta. Nunca entra no meio de uma história. */
const nFeitas=()=>C.filter(c=>feitas()[c.id]).length;
const temMistura=()=>{const n=nFeitas();if((U.S().mixEm||0)>n)U.S().mixEm=n;return n>=6&&n-(U.S().mixEm||0)>=5};
/* passos que dependem de uma escolha dela não servem para revisar */
const revisaveis=v=>{const cand=[];let im=v.im||v.id;v.p.forEach(p=>{if(p[0]==='cena')im=p[1];if(['opcoes','acha','responde'].includes(p[0])&&!JSON.stringify([im,p]).includes('{'))cand.push([im,p])});return cand};
async function mistura(){
const id=++vivo,S=U.S();montar();filme=[];
const v=C.filter(c=>feitas()[c.id]&&(!c.p||revisaveis(c).length)).sort(()=>Math.random()-.5).slice(0,3),k=S.mixN||0,solta=HISTORIAS.SOLTAS[k%HISTORIAS.SOLTAS.length];
for(let i=0;i<v.length;i++){if(!await revisar(v[i],id,i,!i))return;filme=[];await dorme(350);if(id!==vivo)return}
palco({img:`aula/${solta[0]}.jpg`},['💭','💭','💭','💖']);passo(3);
if(!await PASSOS.livre(['livre',...solta.slice(1)],id))return;
S.mixEm=nFeitas();S.mixN=k+1;U.conta('story');U.bump({study:35,fun:8});U.save();U.addStar(3);
el.classList.add('fim');$('.au-frase').innerHTML='';
$('.au-acao').innerHTML='<div class="au-estrelas">⭐⭐⭐</div><button class="au-op mapa" aria-label="Stories"><em>🗺️</em></button>';$('.mapa').onclick=sair;
diz('You did it! You are amazing!',id);
}
function montar(){if(!el){el=document.createElement('div');el.id='aula';document.body.appendChild(el)}el.className='on';document.body.classList.add('au-on');vozes={}}

async function revisar(v,id,vezN=0,abre=true){
palco(v,['💭','💭','💭','💖']);passo(vezN);
if(abre&&!await diz('Do you remember?',id))return false;
if(!v.p){const q=`Where is the ${v.obj}?`;legenda([['💭',q]]);$('.au-frase span').classList.add('lido');const espera=tocarEm(v.po,q,id);
if(!await diz(q,id))return false;await espera;return id===vivo&&diz(v.cheia,id)}
const cand=revisaveis(v);
if(!cand.length)return true;const [nome,p]=cand[Math.floor(Math.random()*cand.length)];trocar(nome);
return PASSOS[p[0]](p,id);
}

async function abrir(i){
const c=C[i],id=++vivo,ja=feitas()[c.id]||0,vez=window.TESTE?0:ja,n=proxima();
montar();
filme=[];const novoNivel=!vez&&c.n>4&&!C.some(x=>x.n===c.n&&feitas()[x.id]);
if(novoNivel){
const N=NIVEIS[c.n-1];palco(c,[N.e]);passo(0);$('.au-pontos').innerHTML=`<div class="au-chega"><em>${N.e}</em><b>Level ${c.n}</b><span>${N.n}</span></div>`;U.chime(true);
if(!await diz('A new level! '+FALA_NIVEL[c.n],id))return;await dorme(500);if(id!==vivo)return;
}
if(c.p){if(!await roteiro(c,vez,id))return}
else{
palco(c);
const curta=[[c.eq,c.quem],[VERBOS[c.verbo],c.verbo]],cheia=[...curta,[c.eo,c.obj]];
if(!vez&&!await olhar(c,id))return;
if(!await encontrar(c,id))return;
passo(2);
/* primeira vez: repete a frase curta e a completa. Voltando à história: ela responde sozinha. */
if(!vez){if(!await falar(c.curta,curta,id)||!await falar(c.cheia,cheia,id))return}
else if(!await falar(c.cheia,cheia,id,{q:`What is the ${c.quem} doing?`}))return;
passo(3);if(!await historia(id,!vez))return;
}
feitas()[c.id]=ja+1;(U.S().auD=U.S().auD||{})[c.id]=Date.now();U.conta('story');U.bump({study:35});U.save();U.addStar(vez?1:3);U.bump({fun:8});
el.classList.add('fim');
const subiu=!ja&&C.filter(x=>x.n===c.n).every(x=>feitas()[x.id]),premia=subiu&&!(U.S().pres||{})[c.n];
if(subiu)$('.au-pontos').innerHTML=`<div class="au-chega"><em>🏆</em><b>Level ${c.n}</b><span>${NIVEIS[c.n-1].n}</span></div>`;
$('.au-frase').innerHTML='';
$('.au-acao').innerHTML=`<div class="au-estrelas">⭐⭐⭐</div><button class="au-op mapa" aria-label="Stories"><em>🗺️</em></button>${premia?'<button class="au-grande pulsa vai" aria-label="Open your present"><em>🎁</em></button>':i+1<C.length?'<button class="au-grande pulsa vai" aria-label="Next story"><em>▶️</em></button>':''}`;
$('.mapa').onclick=sair;const v=el.querySelector('.vai');if(v)v.onclick=()=>premia?presente(c.n):abrir(i+1);
if(premia&&await diz('Level up! You finished the level!',id)){await dorme(300);if(id===vivo)presente(c.n);return}
diz(subiu?'Level up! You finished the level! You are amazing!':'You did it! You are amazing!',id);
}
document.addEventListener('click',e=>{if(e.target.closest('.nb')&&el&&el.classList.contains('on'))fechar()},true);
window.Aprender={caixa,inicio,fechar,mistura,cenas:C,niveis:NIVEIS,nivelFeito};
})();
