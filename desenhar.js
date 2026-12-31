/* Draw: a Uni ensina a desenhar no papel de verdade.
   Primeiro a folha de linhas e formas. Depois, em cada desenho: preparar → passo a passo → colorir → foto → galeria.
   A criança faz tudo sozinha: voz, desenho se fazendo na tela e um botão verde grande. */
(()=>{
const U=window.U,{NIVEIS,AULAS,TREINO,EXEMPLO}=window.DESENHAR;
const el=document.createElement('div');el.id='desenhar';document.body.appendChild(el);
const $=s=>el.querySelector(s),$$=s=>[...el.querySelectorAll(s)];
let vez=0,limpar=[],ultima='',papelDesde=0;
const dorme=ms=>new Promise(r=>setTimeout(r,ms));
const feitos=()=>(U.S().des=U.S().des||{}),premiados=()=>(U.S().desP=U.S().desP||{});
/* cada nível completo dá uma peça de artista para o Dress up */
const PRE={1:['h23'],2:['a6'],3:['g8']};
const doNivel=k=>AULAS.filter(a=>a.n===k),nivelFeito=k=>doNivel(k).every(a=>feitos()[a.id]);
const nivelAberto=k=>k===1||nivelFeito(k-1);
const fechado=()=>NIVEIS.findIndex((_,i)=>nivelFeito(i+1)&&!premiados()[i+1])+1;
const sorteia=l=>l[Math.floor(Math.random()*l.length)];
const cores=a=>`desenhar/${a.id}.webp`;
const I={ok:'<path d="M5 13l4.500 4.500L19 7"/>',de:'<path d="M20 11a8 8 0 10-2.300 6.300M20 5v6h-6"/>',vo:'<path d="M14.500 5.500L8 12l6.500 6.500"/>',so:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.500 8.500a5 5 0 010 7M19 6a8.500 8.500 0 010 12"/>',ca:'<path d="M4 8h3.500L9 5.500h6L16.500 8H20a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z"/><circle cx="12" cy="13" r="3.600"/>',se:'<path d="M9.500 5.500L16 12l-6.500 6.500"/>',ga:'<rect x="3.500" y="5" width="17" height="14" rx="2"/><path d="M4 16l4.500-4.500 4 4 3-3 4.500 4.500"/><circle cx="15.500" cy="9.200" r="1.200"/>'};
const ico=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;

/* ---------- a tela não apaga enquanto ela desenha no papel (até 10 minutos sem tocar) ---------- */
let trava=null,solta=0;
async function acesa(){clearTimeout(solta);solta=setTimeout(apaga,6e5);try{if(!trava&&navigator.wakeLock){trava=await navigator.wakeLock.request('screen');trava.addEventListener('release',()=>trava=null)}}catch(e){}}
function apaga(){clearTimeout(solta);try{trava&&trava.release()}catch(e){}trava=null}
el.addEventListener('pointerdown',()=>{if(el.classList.contains('aula'))acesa()});

/* ---------- fotos dos desenhos: ficam só neste aparelho ---------- */
let banco=null;
const abreBanco=()=>banco||(banco=new Promise((r,x)=>{const q=indexedDB.open(window.TESTE?'uniia-desenhos-teste':'uniia-desenhos',1);q.onupgradeneeded=()=>q.result.createObjectStore('fotos',{keyPath:'id',autoIncrement:true});q.onsuccess=()=>r(q.result);q.onerror=()=>{banco=null;x(q.error)}}));
const noBanco=async(modo,f)=>{const d=await abreBanco();return new Promise((r,x)=>{const t=d.transaction('fotos',modo),q=f(t.objectStore('fotos'));t.oncomplete=()=>r(q.result);t.onerror=t.onabort=()=>x(t.error)})};
const guardaFoto=(aula,foto)=>noBanco('readwrite',s=>s.add({aula,foto,dia:Date.now()}));
const fotos=()=>noBanco('readonly',s=>s.getAll()).then(l=>l.reverse()).catch(()=>[]);
const apagaFoto=id=>noBanco('readwrite',s=>s.delete(id));

/* ---------- desenho que se faz sozinho, com o lápis na ponta do traço ---------- */
const traco=(t,cls)=>`<path class="${cls}${t.p?' cheio':''}" d="${t.d}"/>`;
const folha=(dentro,vb='0 0 400 400')=>`<svg class="ds-folha" viewBox="${vb}" aria-hidden="true">${dentro}</svg>`;
const linhas=a=>folha(a.p.flatMap(p=>p.t).map(t=>traco(t,'velho')).join(''));
async function risca(alvo,novos,id,larg=400,alt=400){
const lapis=$('.ds-lapis');
novos.forEach(p=>{p.n=p.getTotalLength();p.style.strokeDasharray=p.n+' '+(p.n+20);p.style.strokeDashoffset=p.n;p.style.opacity=0;if(p.classList.contains('cheio'))p.style.fillOpacity=0});
if(lapis)lapis.classList.add('on');
for(const p of novos){
const dur=Math.max(380,Math.min(3600,p.n/190*1000));p.style.opacity=1;
await new Promise(r=>{let t0=0;const q=t=>{if(id!==vez||!p.isConnected)return r();t0=t0||t;const k=Math.min(1,(t-t0)/dur),s=k<.5?2*k*k:1-2*(1-k)*(1-k);
p.style.strokeDashoffset=p.n*(1-s);
if(lapis){const o=p.getPointAtLength(p.n*s);lapis.style.left=o.x/larg*100+'%';lapis.style.top=o.y/alt*100+'%'}
if(k<1)requestAnimationFrame(q);else r()};requestAnimationFrame(q)});
if(id!==vez)return;
p.style.strokeDasharray='none';p.style.fillOpacity=1;await dorme(130);
}
if(lapis)lapis.classList.remove('on');
}

/* ---------- tela da aula ---------- */
const ETAPAS=a=>1+a.p.length+(a.id==='linhas'?0:2);
function palco(a){
el.className='on aula';
el.innerHTML=`<div class="ds-top"><button class="ds-b ds-volta" aria-label="Back">${ico('vo')}</button><div class="ds-passos">${'<i></i>'.repeat(ETAPAS(a))}</div><button class="ds-b ds-som" aria-label="Listen again">${ico('so')}</button></div>
<div class="ds-meio"><div class="ds-papel"></div></div>
<div class="ds-lado"><div class="ds-dupla"><div class="ds-mini"></div><img class="ds-uni" src="uni/parada-${window.PARADA?'s':'l'}.webp" alt=""></div><div class="ds-acao"></div></div>`;
$('.ds-volta').onclick=()=>{fechar();U.go('draw')};$('.ds-som').onclick=()=>ultima&&U.say(ultima);
}
const marca=n=>$$('.ds-passos i').forEach((i,k)=>i.className=k===n?'on':k<n?'ok':'');
async function diz(t,id){if(id!==vez)return false;ultima=t;const u=$('.ds-uni');u&&u.classList.add('fala');await U.say(t);u&&u.classList.remove('fala');return id===vez}
/* o botão verde: ela toca quando terminou no papel. O tempo no papel conta como estudo e não gasta o limite de tela */
function espera(id,extra='',ic='ok',rotulo='Done'){
$('.ds-acao').innerHTML=`${extra}<button class="ds-feito" aria-label="${rotulo}">${ico(ic)}</button>`;papelDesde=Date.now();
return new Promise(r=>$('.ds-feito').onclick=()=>{papelDesde=0;if(id===vez){U.chime(true);r()}});
}
const chama=()=>{const b=$('.ds-feito');b&&b.classList.add('pulsa')};

async function preparar(id){
marca(0);
$('.ds-papel').className='ds-papel solto';$('.ds-papel').innerHTML=`<div class="ds-coisas">${['lapis','borracha','papel'].map(n=>`<span><img src="desenhar/m-${n}.webp" alt=""></span>`).join('')}</div>`;
const s=$$('.ds-coisas span'),ok=espera(id);let pronto=false;ok.then(()=>pronto=true);
(async()=>{const f=diz('Get your pencil, your eraser and your paper.',id);
for(const [i,ms] of [[0,500],[1,900],[2,900]]){await dorme(ms);if(id!==vez||pronto)return;s[i].classList.add('on')}
if(!await f||pronto)return;chama();diz('Tap the green button when you are ready!',id)})();
await ok;return id===vez;
}
const ELOGIO=['Looking good!','Beautiful lines!','Keep going!','You are drawing so well!','Great job!'];
async function passos(a,id){
const papel=$('.ds-papel');papel.className='ds-papel';
$('.ds-mini').innerHTML=linhas(a);
let k=0,maior=-1;
while(k<a.p.length){
const P=a.p[k],nova=k>maior;marca(1+k);
papel.innerHTML=folha(a.p.slice(0,k).flatMap(p=>p.t).map(t=>traco(t,'velho')).join('')+P.t.map(t=>traco(t,'novo')).join(''))+'<img class="ds-lapis" src="desenhar/m-lapis.webp" alt="">';
const rodada=++vezPasso,vale=()=>id===vez&&rodada===vezPasso;
$$('path.novo').forEach(p=>p.style.opacity=0);
let ir;const fim=new Promise(r=>ir=r);
const ok=espera(id,`<button class="ds-b ds-antes" aria-label="Go back" ${k?'':'disabled'}>${ico('vo')}</button><button class="ds-b ds-denovo" aria-label="Watch again">${ico('de')}</button>`);
ok.then(()=>ir(1));
$('.ds-antes').onclick=()=>{papelDesde=0;ir(-1)};
$('.ds-denovo').onclick=async()=>{if(desenhando)return;$('.ds-feito').classList.remove('pulsa');desenhando=true;U.say(P.f);ultima=P.f;await risca(0,$$('path.novo'),id);desenhando=false;if(vale())chama()};
let desenhando=true;
(async()=>{
const antes=nova?(k?(k===a.p.length-1?'Last one! ':''):'Now watch me, and then draw it on your paper. '):'';
if(antes&&!await diz(antes.trim(),id)||!vale())return;
const f=diz(P.f,id);await risca(0,$$('path.novo'),id);desenhando=false;await f;ultima=P.f;if(!vale())return;
chama();
if(nova&&k===0){await diz('Tap the green button when you finish!',id);ultima=P.f}
else if(nova&&k===1){await diz("If you make a mistake, use your eraser. It's okay!",id);ultima=P.f}
else{const calma=setTimeout(()=>{if(vale()){U.say('Take your time.')}},45000);limpar.push(()=>clearTimeout(calma));fim.then(()=>clearTimeout(calma))}
})();
const d=await fim;vezPasso++;if(id!==vez)return false;
if(d>0){maior=Math.max(maior,k);if(k<a.p.length-1&&!await diz(ELOGIO[k%ELOGIO.length],id))return false}
else if(!await diz("Let's go back a little.",id))return false;
k=Math.max(0,k+d);
}
return true;
}
let vezPasso=0;
async function colorir(a,id){
marca(1+a.p.length);$('.ds-papel').innerHTML=linhas(a);$('.ds-mini').innerHTML='<img src="desenhar/m-cores.webp" alt="">';
const ok=espera(id);let pronto=false;ok.then(()=>pronto=true);
(async()=>{if(!await diz("Your drawing is ready! Now let's color it!",id)||pronto)return;$('.ds-mini').classList.add('salta');
if(!await diz('Get your colored pencils or your markers.',id)||pronto)return;
const i=new Image();i.className='ds-pintado';i.alt='';i.src=cores(a);$('.ds-papel').appendChild(i);
if(!await diz('This is mine! You can use the same colors, or choose your own.',id)||pronto)return;
chama();await diz('Tap the green button when you finish!',id);ultima='You can use the same colors, or choose your own.'})();
await ok;return id===vez;
}

/* ---------- foto do papel ---------- */
function reduz(fonte,w,h){const c=document.createElement('canvas'),l=Math.min(w,h),t=Math.min(800,l);c.width=c.height=t;c.getContext('2d').drawImage(fonte,(w-l)/2,(h-l)/2,l,l,0,0,t,t);return new Promise(r=>c.toBlob(r,'image/jpeg',.82))}
async function fotografar(a,id){
marca(2+a.p.length);const papel=$('.ds-papel');papel.className='ds-papel';papel.innerHTML='<div class="ds-cam"></div>';$('.ds-mini').innerHTML=`<img src="${cores(a)}" alt="">`;$('.ds-mini').classList.remove('salta');$('.ds-acao').innerHTML='';
let fluxo=null;const para=()=>{if(fluxo){fluxo.getTracks().forEach(t=>t.stop());fluxo=null}};limpar.push(para);
const fala=diz("Wow! Let's take a photo of your drawing!",id);
try{fluxo=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:960}},audio:false})}catch(e){}
if(id!==vez){para();return null}
let video=null;
if(fluxo){video=document.createElement('video');video.muted=true;video.playsInline=true;video.autoplay=true;video.srcObject=fluxo;$('.ds-cam').appendChild(video);video.play().catch(()=>{})}
else papel.innerHTML=linhas(a);
await fala;if(id!==vez){para();return null}
$('.ds-acao').innerHTML=`<button class="ds-b ds-pula" aria-label="No photo">${ico('se')}</button>${fluxo?`<button class="ds-feito cam pulsa" aria-label="Take the photo">${ico('ca')}</button>`:`<label class="ds-feito cam pulsa" aria-label="Take the photo">${ico('ca')}<input type="file" accept="image/*" capture="environment"></label>`}`;
papelDesde=Date.now();
const foto=await new Promise(r=>{
$('.ds-pula').onclick=()=>r(null);
if(fluxo)$('.ds-feito').onclick=async()=>{if(!video.videoWidth)return;U.chime(true);papel.classList.add('flash');r(await reduz(video,video.videoWidth,video.videoHeight))};
else $('.ds-feito input').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const b=await createImageBitmap(f);r(await reduz(b,b.width,b.height))}catch(x){r(null)}};
diz('Put your drawing in the camera, and tap the button.',id);
});
papelDesde=0;para();return id===vez?foto:null;
}
async function juntos(a,foto,id){
const url=URL.createObjectURL(foto);limpar.push(()=>URL.revokeObjectURL(url));
$('.ds-papel').className='ds-papel par';$('.ds-papel').innerHTML=`<span><img src="${url}" alt="Your drawing"></span><span><img src="${cores(a)}" alt="Uni's drawing"></span>`;
$('.ds-mini').innerHTML='';
const ok=new Promise(r=>{$('.ds-acao').innerHTML=`<button class="ds-b ds-denovo" aria-label="Another photo">${ico('ca')}</button><button class="ds-feito" aria-label="Keep it">${ico('ok')}</button>`;
$('.ds-denovo').onclick=()=>r(false);$('.ds-feito').onclick=()=>{U.chime(true);r(true)}});
(async()=>{if(await diz('Look! Your drawing and my drawing, together! I love your drawing!',id))chama()})();
return ok;
}

async function aula(a){
fechar();const id=++vez,ja=feitos()[a.id]||0,n=AULAS.indexOf(a);
palco(a);acesa();new Image().src=cores(a);
$('.ds-papel').innerHTML=linhas(a);$('.ds-mini').innerHTML='';
const novo=a.n>1&&!ja&&!doNivel(a.n).some(x=>feitos()[x.id]);
if(novo&&!await diz('A new level! '+NIVEIS[a.n-1].fala,id))return;
if(!await diz(`Let's draw ${a.q} ${a.nome}!`,id))return;
if(!await preparar(id)||!await passos(a,id)||!await colorir(a,id))return;
let foto=null;
for(;;){foto=await fotografar(a,id);if(id!==vez)return;if(!foto)break;const ok=await juntos(a,foto,id);if(id!==vez)return;if(ok){guardaFoto(a.id,foto).catch(()=>{});break}}
/* no fim ela conta o que desenhou, junto com a Uni */
marca(99);if(!foto){$('.ds-papel').className='ds-papel';$('.ds-papel').innerHTML=`<img class="ds-pintado" src="${cores(a)}" alt="">`}
$('.ds-mini').innerHTML='';$('.ds-acao').innerHTML='';
feitos()[a.id]=ja+1;U.conta('desenho');U.bump({study:35,fun:10});U.save();U.addStar(ja?1:3);
const subiu=!ja&&nivelFeito(a.n),pr=subiu&&!premiados()[a.n],prox=AULAS[n+1];
$('.ds-acao').innerHTML=`<button class="ds-b ds-gal" aria-label="My drawings">${ico('ga')}</button>${pr?'<button class="ds-feito presente pulsa" aria-label="Open your present"><em>🎁</em></button>':`<button class="ds-feito pulsa" aria-label="Next">${ico('se')}</button>`}`;
$('.ds-gal').onclick=galeria;
$('.ds-feito').onclick=()=>pr?presente(a.n):prox&&nivelAberto(prox.n)&&!feitos()[prox.id]?aula(prox):(fechar(),U.go('draw'));
if(!await diz(`Say it with me! This is my ${a.nome}!`,id))return;
await dorme(1800);if(id!==vez)return;
if(await diz(subiu?'Level up! You finished the level!':'You did it! You are amazing!',id)&&pr){await dorme(300);if(id===vez)presente(a.n)}
}
/* ---------- primeiro passo: linhas e formas soltas, sorteadas a cada vez ---------- */
async function treino(){
fechar();const id=++vez,a=TREINO(),S=U.S(),ja=S.desL||0;
palco(a);acesa();$('.ds-papel').innerHTML=linhas(a);
if(!await diz("Let's draw lines and shapes!",id))return;
if(!await preparar(id)||!await passos(a,id))return;
marca(99);$('.ds-mini').innerHTML='';$('.ds-papel').innerHTML=linhas(a);
S.desL=ja+1;U.bump({study:15,fun:5});U.save();U.addStar(ja?1:3);
const prox=AULAS.find(x=>!feitos()[x.id]&&nivelAberto(x.n));
$('.ds-acao').innerHTML=`<button class="ds-b ds-denovo" aria-label="Do it again">${ico('de')}</button><button class="ds-feito" aria-label="Next">${ico('se')}</button>`;
$('.ds-denovo').onclick=treino;$('.ds-feito').onclick=()=>prox?aula(prox):(fechar(),U.go('draw'));
if(await diz('You did it! You are amazing!',id)&&await diz('Now we are ready to draw!',id))chama();
}
const presente=k=>Aprender.caixa(PRE[k],()=>{premiados()[k]=1;U.save();U.addStar(3)},{saiu:()=>{fechar();U.go('draw')},vestir:fechar});

/* ---------- galeria: o desenho dela ao lado do da Uni ---------- */
async function galeria(){
fechar();const id=++vez;el.className='on gal';el.innerHTML=`<div class="ds-top"><button class="ds-b ds-volta" aria-label="Back">${ico('vo')}</button><b>🖼️ My drawings</b><span class="ds-b vazio"></span></div><div class="ds-parede"></div>`;
$('.ds-volta').onclick=()=>{fechar();U.go('draw')};
const l=await fotos();if(id!==vez)return;
const urls=l.map(f=>URL.createObjectURL(f.foto));limpar.push(()=>urls.forEach(u=>URL.revokeObjectURL(u)));
$('.ds-parede').innerHTML=l.length?l.map((f,i)=>`<div class="ds-quadro"><button data-q="${i}" aria-label="Open"><img src="${urls[i]}" alt="" loading="lazy"></button><button class="ds-lixo" data-x="${f.id}" aria-label="Delete">🗑️</button></div>`).join(''):'<p class="ds-nada"><em>✏️</em></p>';
$$('[data-q]').forEach(b=>b.onclick=()=>{const f=l[+b.dataset.q],a=AULAS.find(x=>x.id===f.aula);if(!a)return;
const d=document.createElement('button');d.className='ds-lupa';d.setAttribute('aria-label','Close');d.innerHTML=`<span><img src="${urls[+b.dataset.q]}" alt=""></span><span><img src="${cores(a)}" alt=""></span>`;d.onclick=()=>d.remove();el.appendChild(d);U.say('Your drawing and my drawing, together!')});
/* apagar pede dois toques */
$$('[data-x]').forEach(b=>b.onclick=async()=>{if(!b.classList.contains('certeza')){b.classList.add('certeza');b.textContent='🗑️❓';setTimeout(()=>{if(b.isConnected){b.classList.remove('certeza');b.textContent='🗑️'}},3000);return}
await apagaFoto(+b.dataset.x).catch(()=>{});galeria()});
U.say(l.length?'Look at all your drawings!':'Tap a drawing to start!');
}

/* ---------- entrada da aba ---------- */
function inicio(panel){
const f=feitos(),prox=AULAS.find(a=>!f[a.id])||sorteia(AULAS),total=AULAS.filter(a=>f[a.id]).length,pr=fechado(),atual=prox.n,treinou=U.S().desL||0,comeca=!treinou&&!total;
const cartao=a=>{const ab=nivelAberto(a.n);return `<button class="au-card ds-card ${a===prox&&!f[a.id]&&!comeca?'vez':''} ${ab?'':'presa'}" data-ds="${a.id}" aria-label="${a.nome}">${f[a.id]?`<img src="${cores(a)}" alt="" loading="lazy">`:linhas(a)}<span>${f[a.id]?'⭐'.repeat(Math.min(3,f[a.id])):ab?'✏️':'🔒'}</span></button>`};
panel.innerHTML=`<div class="au-prog"><b>${NIVEIS[atual-1].e} Level ${atual}</b><div class="tres">${doNivel(atual).map(a=>`<i class="${f[a.id]?'ok':''}"></i>`).join('')}</div><button class="ds-gbt" aria-label="My drawings">🖼️</button></div>
${pr?'<button class="au-presente" aria-label="Open your present"><em>🎁</em><b>You got a present!</b><em>👆</em></button>':''}
<div class="au-hero ds-hero" data-ds="${comeca?'linhas':prox.id}">${linhas(comeca?EXEMPLO:prox)}<img src="desenhar/m-lapis.webp" alt=""><span class="au-play">▶</span><b>${total===AULAS.length?'Draw it again!':"Let's draw!"}</b></div>
<div class="card au-nivel ${treinou?'ok':''}"><div class="sec"><h3><u>〰️</u> Lines and shapes</h3>${treinou?'<span>'+'⭐'.repeat(Math.min(3,treinou))+'</span>':''}</div><button class="ds-faixa ${comeca?'vez':''}" data-ds="linhas" aria-label="Lines and shapes">${folha(EXEMPLO.p.map((p,i)=>i<3?p.t[0].d:'').slice(0,1).map(d=>`<path class="velho" d="${d}"/>`).join('')+`<g transform="translate(400 -256)">${EXEMPLO.p.slice(3).map(p=>traco(p.t[0],'velho')).join('')}</g>`,'0 0 800 108')}</button></div>
${NIVEIS.map((N,i)=>{const k=i+1,ok=nivelFeito(k),tr=!nivelAberto(k);return `<div class="card au-nivel ${ok?'ok':''} ${tr?'tr':''} ${k===atual?'ja':''}"><div class="sec"><h3><u>${tr?'🔒':N.e}</u> ${k}. ${N.n}</h3><span class="au-premio ${ok?'ok':''}">${PRE[k].map(p=>Camarim.mini(p)).join('')}${ok?'🏆':'🎁'}</span></div><div class="au-fila">${doNivel(k).map(cartao).join('')}</div></div>`}).join('')}`;
panel.querySelectorAll('[data-ds]').forEach(b=>b.onclick=()=>{if(b.dataset.ds==='linhas'){treino();return}const a=AULAS.find(x=>x.id===b.dataset.ds);if(!nivelAberto(a.n)){U.chime(false);U.say('Finish the other drawing first!');return}aula(a)});
panel.querySelector('.ds-gbt').onclick=galeria;
if(pr)panel.querySelector('.au-presente').onclick=()=>presente(pr);
U.say("Let's draw on real paper! What do you want to draw?");
}
function fechar(){vez++;vezPasso++;papelDesde=0;limpar.forEach(f=>f());limpar=[];apaga();window.Voz&&Voz.parar();el.className='';el.innerHTML=''}
document.addEventListener('click',e=>{if(e.target.closest('.nb')&&el.classList.contains('on'))fechar()},true);
window.Desenhar={inicio,fechar,galeria,treino,aula:id=>aula(AULAS.find(a=>a.id===id)),fotos,
liberada:id=>{const k=Object.keys(PRE).find(n=>PRE[n].includes(id));return !k||!!premiados()[k]||nivelFeito(+k)},
/* desenhando no papel agora: conta como estudo por até 4 minutos por passo */
noPapel:()=>papelDesde>0&&!document.hidden&&Date.now()-papelDesde<24e4,
resumo:()=>({feitos:AULAS.filter(a=>feitos()[a.id]).length,total:AULAS.length,nomes:AULAS.filter(a=>feitos()[a.id]).map(a=>[a.nome,feitos()[a.id]])}),
abreTudo(){U.S().desL=U.S().desL||1;AULAS.forEach(a=>feitos()[a.id]=feitos()[a.id]||1);NIVEIS.forEach((_,i)=>premiados()[i+1]=1)}};
})();
