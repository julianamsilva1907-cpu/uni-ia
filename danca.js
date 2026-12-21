/* Dance: músicas em inglês, cada uma num cenário, com a Uni fazendo o passo que a letra pede. */
(()=>{
const PASSOS={clap:['👏','Clap your hands!'],jump:['🦘','Jump!'],turn:['🌀','Turn around!'],wiggle:['💃','Wiggle!']};
/* cada deixa: [segundo, passo, emoji, frase] */
const M=[
{n:'Clap and Jump',e:'🎈',d:[[16,'clap'],[20,'jump'],[32.2,'turn'],[34.3,'wiggle'],[36.4,'clap'],[37.4,'jump'],[38.4,'turn'],[39.3,'wiggle','👋','Say hi!']]},
{n:'Splash Dance',e:'🌴',d:[[12,'wiggle','🐠','Wiggle like a fish!'],[25,'jump','🐸','Jump like a frog!'],[28,'clap','🦀','Clap like a crab!'],[33,'turn','☀️','Turn around!'],[37,'wiggle','💃','Dancing is fun!']]},
{n:'Disco Unicorn',e:'🪩',d:[[11.4,'wiggle','🌈','Dance along!'],[15.7,'wiggle','↔️','Wiggle!'],[18,'turn'],[19.9,'clap'],[22.7,'jump'],[25.5,'wiggle','👋','Say hi!'],[36.9,'turn','✨','Shine so bright!']]},
{n:'Jungle Stomp',e:'🐒',d:[[16.8,'wiggle','🐘','Stomp like an elephant!'],[19,'jump','🐒','Jump like a monkey!'],[21.2,'wiggle','🌳','Swing your arms!'],[33.6,'turn'],[37.5,'clap']]},
{n:'Jingle Dance',e:'🎄',d:[[9.3,'clap','🔔','Clap your hands!'],[16.9,'jump','🦌','Jump like a reindeer!'],[27.2,'turn','🎄','Turn around!'],[35.5,'wiggle','❄️','Wiggle in the snow!'],[39,'wiggle','🎅','Merry Christmas!']]}
];
let el=null,som=null,tick=null,atual='';
const $=s=>el.querySelector(s);
function caixa(){
if(!el){el=document.createElement('div');el.id='danca';document.body.appendChild(el)}
el.classList.add('on');return el;
}
let vez=0;
function para(){vez++;clearInterval(tick);tick=null;if(som){som.pause();som=null}}
function fechar(){para();el&&el.classList.remove('on')}
function menu(){
para();window.Voz&&Voz.parar();caixa().style.backgroundImage='';el.className='on menu';
el.innerHTML=`<button class="dc-volta" aria-label="Back">←</button><h2>Let's dance! 💃</h2><div class="dc-lista">${M.map((m,i)=>`<button class="dc-musica" data-i="${i}" style="background-image:url(danca/c${i}.jpg)"><em>${m.e}</em><b>${m.n}</b><i>▶</i></button>`).join('')}</div>`;
$('.dc-volta').onclick=()=>{fechar();U.go('play')};
el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>tocar(+b.dataset.i));
U.say("Let's dance! Choose a song!");
}
function passo(nome){if(atual===nome)return;atual=nome;$('.dc-uni').src=`danca/${nome}.webp`}
function tocar(i){
const m=M[i];para();window.Voz&&Voz.parar();try{speechSynthesis.cancel()}catch(e){}
el.className='on show';el.style.backgroundImage=`url(danca/c${i}.jpg)`;
el.innerHTML=`<button class="dc-volta" aria-label="Back">←</button><div class="dc-barra"><i></i></div><div class="dc-estrelas">⭐ <b>0</b></div>
<img class="dc-uni" src="uni/parada.webp" alt=""><div class="dc-conta"></div><div class="dc-baixo"><div class="dc-frase"></div><div class="dc-seq"></div></div><button class="dc-botao" aria-label="Dance"><em>👏</em><b>TAP!</b></button>`;
$('.dc-volta').onclick=menu;
atual='';let comecou=false,deixa=-1,estrelas=0,livre=-1,marcou=false;
/* a sequência: o passo de agora grande, e os próximos ao lado */
const sequencia=k=>{$('.dc-seq').innerHTML=m.d.map(([,p,e],j)=>`<i class="${j<k?'ok':j===k?'agora':''}">${e||PASSOS[p][0]}</i>`).slice(Math.max(0,Math.min(k-1,m.d.length-5))).slice(0,5).join('')};
const mostra=(e,t)=>{const f=$('.dc-frase');f.innerHTML=`<em>${e}</em>${t}`;f.classList.remove('pop');void f.offsetWidth;f.classList.add('pop');const bt=$('.dc-botao em');if(bt)bt.innerHTML=e};
mostra('🎵','Get ready!');
$('.dc-botao').onclick=ev=>{
const s=document.createElement('span');s.className='dc-voa';s.textContent=['⭐','💖','🎵','✨'][estrelas%4];s.style.left=30+Math.random()*40+'%';el.appendChild(s);setTimeout(()=>s.remove(),1100);
if(!marcou){marcou=true;estrelas++;$('.dc-estrelas b').textContent=estrelas}
ev.currentTarget.classList.remove('bate');void ev.currentTarget.offsetWidth;ev.currentTarget.classList.add('bate');
};
som=new Audio(`danca/s${i}.mp3`);
som.onended=()=>fim(i,estrelas);
const tocaSom=()=>som&&som.play().catch(()=>mostra('👆','Tap to start the music!'));
sequencia(-1);
/* a Uni explica antes de a música começar */
(async id=>{
const espera=ms=>new Promise(r=>setTimeout(r,ms));
/* libera o áudio já no toque que escolheu a música */
som.muted=true;som.play().then(()=>{if(id===vez){som.pause();som.currentTime=0;som.muted=false}}).catch(()=>{if(som)som.muted=false});
mostra('👀','Watch me!');await U.say('Watch me! When the button shines, tap it and dance with me!');if(id!==vez)return;
mostra('👉','Ready?');await U.say('Ready?');if(id!==vez)return;
for(const [n,w] of [[3,'Three'],[2,'Two'],[1,'One']]){$('.dc-conta').textContent=n;await Promise.all([U.say(w+'!'),espera(700)]);if(id!==vez)return}
$('.dc-conta').textContent='';mostra('🎵','Go!');som.muted=false;tocaSom();comecou=true;
})(vez);
el.addEventListener('pointerdown',()=>{if(comecou&&som&&som.paused&&!som.ended)tocaSom()});
let batida=0;
tick=setInterval(()=>{
if(!som||!comecou)return;const t=som.currentTime;
$('.dc-barra i').style.width=t/(som.duration||45)*100+'%';
let k=-1;while(k+1<m.d.length&&m.d[k+1][0]<=t+.15)k++;
/* a cada ~2 segundos vale uma estrela nova */
const b=Math.floor(t/2);if(b!==batida){batida=b;marcou=false}
if(k>=0){if(k!==deixa){deixa=k;const [,p,e,f]=m.d[k];passo(p);mostra(e||PASSOS[p][0],f||PASSOS[p][1]);sequencia(k);const bt=$('.dc-botao');bt.classList.remove('novo');void bt.offsetWidth;bt.classList.add('novo')}}
else if(!som.paused){const l=Math.floor(t/4);if(l!==livre){livre=l;const p=Object.keys(PASSOS)[l%4];passo(p);mostra('🎵','Dance with me!')}}
},150);
}
async function fim(i,estrelas){
para();atual='';U.addStar(2);U.bump({fun:25});U.conta('danca');(U.S().danced=U.S().danced||{})[i]=(U.S().danced[i]||0)+1;U.save();
$('.dc-botao').remove();$('.dc-seq').innerHTML='';$('.dc-uni').src='uni/feliz.webp';$('.dc-frase').innerHTML='<em>🏆</em>Great dancing!';
const c=document.createElement('div');c.className='dc-fim';
c.innerHTML=`<button data-a="de">🔁</button><button data-a="mais" class="grande">🎵</button>`;el.appendChild(c);
c.querySelector('[data-a=de]').onclick=()=>tocar(i);c.querySelector('[data-a=mais]').onclick=menu;
U.say('Great dancing, {kid}!');
}
document.addEventListener('click',e=>{if(e.target.closest('.nb')&&el&&el.classList.contains('on'))fechar()},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&el&&el.classList.contains('show'))menu()});
Object.keys(PASSOS).forEach(p=>{const im=new Image();im.src=`danca/${p}.webp`});
window.Danca={abrir:menu,fechar,musicas:M};
})();
