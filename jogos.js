/* Sala de jogos: aventura com fases, doces, comilão, lógica dos unicórnios e quebra-cabeça */
(()=>{
const U=window.U;
const $=s=>el.querySelector(s);
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const cap=s=>s[0].toUpperCase()+s.slice(1);
const N=['one','two','three','four','five','six','seven','eight','nine','ten'];
const el=document.createElement('div');el.id='jogo';document.body.appendChild(el);
let vivo=0,limpar=[];
const prog=()=>{const S=U.S();if(!S.jg)S.jg={};return S.jg};
const estrelas=(g,n)=>(prog()[g]||[])[n]||0;
function parar(){vivo++;limpar.forEach(f=>f());limpar=[]}
function fechar(){parar();el.classList.remove('on')}
const JOGOS={
aventura:{nome:'Adventure',ic:'🗺️',n:24,say:"Let's go on an adventure!"},
doces:{nome:'Fruit Match',ic:'🍓',n:15,say:"Match three!"},
comilao:{nome:'Hungry Uni',ic:'🍒',n:10,say:"Eat all the fruit!"},
logica:{nome:'Unicorn Logic',ic:'🧠',n:28,say:"One unicorn in each color!"},
quebra:{nome:'Puzzle',ic:'🧩',n:24,say:"Let's build the puzzle!"},
acha:{nome:'Find Uni',ic:'🔎',n:30,say:"Can you find me?"},
erros:{nome:'Differences',ic:'👀',n:24,say:"Find the differences!"}
};
function tela(titulo,corpo,voltar,extra=''){
el.classList.add('on');
el.innerHTML=`<div class="j-top"><button class="j-back" aria-label="Back"><i>←</i><small>Back</small></button><b>${titulo}</b><span class="j-info">${extra}</span></div><div class="j-body">${corpo}</div>`;
$('.j-back').onclick=voltar;
}
function mapa(g){
parar();const J=JOGOS[g];
const feitas=prog()[g]||{};
let livre=1;while(feitas[livre])livre++;
let h='';
for(let i=1;i<=J.n;i++){const s=feitas[i]||0,ok=i<=livre;
h+=`<button class="j-fase ${ok?'':'lock'} ${i===livre?'agora':''}" data-n="${i}"><b>${ok?i:'🔒'}</b><small>${'⭐'.repeat(s)}</small></button>`}
tela(`${J.ic} ${J.nome}`,`<div class="j-mapa">${h}</div>`,fechar);
el.querySelectorAll('.j-fase').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n>livre){U.say("This level is locked. Finish the one before!");return}fase(g,n)});
const at=$('.j-fase.agora');at&&at.scrollIntoView({block:'center'});
}
function fase(g,n){
parar();const id=vivo;
FASE[g](n,id);
}
function venceu(g,n,stars){
const id=vivo;const p=prog();p[g]=p[g]||{};const novo=!p[g][n];p[g][n]=Math.max(p[g][n]||0,stars);
U.addStar(novo?stars:1);U.bump({fun:15});U.conta('jogo');
const prox=n<JOGOS[g].n;
const d=document.createElement('div');d.className='j-fim';
d.innerHTML=`<div class="j-card"><img src="uni/feliz.webp" alt=""><div class="j-stars">${'⭐'.repeat(stars)}</div><h3>${stars===3?'Amazing!':'Great job!'}</h3>${prox?'<button class="btn" id="j-next">Next level ▶</button>':''}<button class="btn alt" id="j-map">Levels</button><button class="btn alt" id="j-sair">✕ Exit</button></div>`;
el.appendChild(d);
U.say((stars===3?'Three stars! Amazing!':stars===2?'Two stars! Great job!':'One star! You did it!'));
if(prox)d.querySelector('#j-next').onclick=()=>fase(g,n+1);
d.querySelector('#j-map').onclick=()=>mapa(g);
d.querySelector('#j-sair').onclick=fechar;
}
const notaPorErros=e=>e<=1?3:e<=3?2:1;

/* ---------- aventura ---------- */
const UNI_ORD=['animals','food','colors','toys','clothes','numbers','family','body','actions'];
const figura=w=>w.sw?`<span class="j-cor" style="background:${w.sw}"></span>`:w.txt?`<span class="j-num">${w.txt}</span>`:`<span>${w.e}</span>`;
function palavras(n,q){const u=UNI_ORD[Math.floor((n-1)/2)%UNI_ORD.length];return shuffle(U.words().filter(w=>w.u.id===u)).slice(0,q)}
function bolhas(n,id){
const ws=palavras(n,Math.min(4+Math.floor(n/6),7)),total=Math.min(5+Math.floor(n/8),7);
let r=0,erros=0,alvo;
tela(`Level ${n}`,`<button class="j-pede"></button><div class="j-ceu"></div>`,()=>mapa('aventura'));
const ceu=$('.j-ceu');
const bs=ws.map((w,i)=>{const b=document.createElement('button');b.className='j-bolha';b.innerHTML=figura(w);ceu.appendChild(b);
return {b,w,x:(i+.5)/ws.length,y:Math.random(),v:.00004+Math.random()*.00003+n*.0000015,f:Math.random()*6}});
let t0=performance.now(),raf;
const mover=t=>{const dt=Math.min(50,t-t0);t0=t;const W=ceu.clientWidth,H=ceu.clientHeight,s=bs[0].b.offsetWidth;
bs.forEach(o=>{o.y-=o.v*dt;if(o.y<-.15)o.y=1.1;o.b.style.transform=`translate(${o.x*(W-s)+Math.sin(t/900+o.f)*14}px,${o.y*(H-s)}px)`});
raf=requestAnimationFrame(mover)};
raf=requestAnimationFrame(mover);limpar.push(()=>cancelAnimationFrame(raf));
const pergunta=()=>U.say(alvo.u.q(alvo));
const proxima=()=>{if(id!==vivo)return;if(r>=total){venceu('aventura',n,notaPorErros(erros));return}
r++;alvo=rnd(ws.filter(w=>w!==alvo));$('.j-pede').innerHTML=`🔊 ${alvo.u.q(alvo)} <small>${r}/${total}</small>`;pergunta()};
$('.j-pede').onclick=pergunta;
let trava=false;
bs.forEach(o=>o.b.onclick=async()=>{if(trava)return;
if(o.w===alvo){trava=true;o.b.classList.add('pop');U.chime(true);await U.say(cap(o.w.w)+'!');if(id!==vivo)return;o.b.classList.remove('pop');o.y=1.1;trava=false;proxima()}
else{erros++;U.chime(false);o.b.classList.add('nao');setTimeout(()=>o.b.classList.remove('nao'),450);U.say('That is '+o.w.w+'.')}});
proxima();
}
function pares(n,id){
const q=Math.min(3+Math.floor(n/5),8),ws=palavras(n,q);
let abertas=[],achou=0,erros=0;
tela(`Level ${n}`,`<div class="j-mesa"></div>`,()=>mapa('aventura'));
const cartas=shuffle([...ws,...ws]);
const mesa=$('.j-mesa');mesa.style.setProperty('--col',Math.ceil(Math.sqrt(cartas.length*1.4)));
cartas.forEach(w=>{const b=document.createElement('button');b.className='j-carta';b.innerHTML=`<i>🦄</i><div>${figura(w)}</div>`;mesa.appendChild(b);
b.onclick=async()=>{if(abertas.length>1||b.classList.contains('vira'))return;
b.classList.add('vira');abertas.push({b,w});U.say(cap(w.w)+'!');
if(abertas.length<2)return;
const [a,c]=abertas;await wait(900);if(id!==vivo)return;
if(a.w===c.w){a.b.classList.add('ok');c.b.classList.add('ok');U.chime(true);achou++;abertas=[];if(achou===ws.length)venceu('aventura',n,notaPorErros(erros-ws.length/2))}
else{erros++;a.b.classList.remove('vira');c.b.classList.remove('vira');abertas=[]}}});
U.say("Find the pairs!");
}
function cesta(n,id){
const total=Math.min(4+Math.floor(n/6),7),ws=palavras(n,8);
let r=0,erros=0,alvo;
tela(`Level ${n}`,`<button class="j-pede"></button><div class="j-alvo"><img src="uni/parada.png" alt=""><span>🧺</span></div><div class="j-bandeja"></div>`,()=>mapa('aventura'));
const pergunta=()=>U.say(alvo.u.q(alvo));
$('.j-pede').onclick=pergunta;
const proxima=()=>{if(id!==vivo)return;if(r>=total){venceu('aventura',n,notaPorErros(erros));return}
r++;alvo=rnd(ws.filter(w=>w!==alvo));
const ops=shuffle([alvo,...shuffle(ws.filter(w=>w!==alvo)).slice(0,Math.min(3+Math.floor(n/8),5))]);
$('.j-pede').innerHTML=`🔊 ${alvo.u.q(alvo)} <small>${r}/${total}</small>`;
const bd=$('.j-bandeja');bd.innerHTML='';
ops.forEach(w=>{const b=document.createElement('button');b.className='j-item';b.innerHTML=figura(w);bd.appendChild(b);
arrastar(b,async(x,y,toque)=>{const a=$('.j-alvo').getBoundingClientRect();
if(!toque&&!(x>a.left-30&&x<a.right+30&&y>a.top-30&&y<a.bottom+30))return false;
if(w!==alvo){erros++;U.chime(false);U.say('That is '+w.w+'.');return false}
b.style.visibility='hidden';U.chime(true);$('.j-alvo').classList.add('pula');await U.say(cap(w.w)+'!');if(id!==vivo)return;$('.j-alvo').classList.remove('pula');proxima();return true})});
pergunta()};
U.say("Put it in the basket!").then(()=>proxima());
}
function arrastar(b,soltar){
b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);const x0=e.clientX,y0=e.clientY;let andou=false;b.classList.add('pega');
b.onpointermove=m=>{const dx=m.clientX-x0,dy=m.clientY-y0;if(Math.hypot(dx,dy)>8)andou=true;b.style.transform=`translate(${dx}px,${dy}px) scale(1.12)`};
b.onpointerup=async u=>{b.onpointermove=b.onpointerup=null;b.classList.remove('pega');const ok=await soltar(u.clientX,u.clientY,!andou);if(!ok)b.style.transform=''}};
}

/* ---------- doces ---------- */
const FRUTAS=[['apple','🍎'],['banana','🍌'],['strawberry','🍓'],['grapes','🍇'],['carrot','🥕'],['cake','🍰']];
function doces(n,id){
const W=n<4?5:6,H=n<4?6:7,tipos=Math.min(n<3?4:n<9?5:6,6);
const alvoN=n<6?1:2,meta=8+n,alvos=shuffle([...Array(tipos).keys()]).slice(0,alvoN).map(t=>({t,q:meta}));
let jogadas=18+Math.floor(n/2)+alvoN*3,sel=null,ocupado=false;
const g=[];
tela(`Level ${n}`,`<div class="j-metas"></div><div class="j-tab" style="--w:${W};--h:${H}"></div>`,()=>mapa('doces'));
const tab=$('.j-tab');
const tipo=()=>Math.floor(Math.random()*tipos);
for(let y=0;y<H;y++){g[y]=[];for(let x=0;x<W;x++){let t;do{t=tipo()}while((x>1&&g[y][x-1]===t&&g[y][x-2]===t)||(y>1&&g[y-1][x]===t&&g[y-2][x]===t));g[y][x]=t}}
const cel=[];
for(let i=0;i<W*H;i++){const b=document.createElement('button');b.className='j-doce';tab.appendChild(b);cel.push(b)}
const pinta=cai=>{cel.forEach((b,i)=>{const t=g[Math.floor(i/W)][i%W];b.textContent=t<0?'':FRUTAS[t][1];b.classList.toggle('sel',sel===i);b.classList.toggle('some',t<0);if(cai&&cai.has(i)){b.classList.remove('cai');void b.offsetWidth;b.classList.add('cai')}});
$('.j-metas').innerHTML=alvos.map(a=>`<span class="${a.q<=0?'ok':''}">${FRUTAS[a.t][1]} ${a.q<=0?'✔':a.q}</span>`).join('')+`<span>👆 ${jogadas}</span>`};
const achar=()=>{const s=new Set();
for(let y=0;y<H;y++)for(let x=0;x<W-2;x++){const t=g[y][x];if(t>=0&&g[y][x+1]===t&&g[y][x+2]===t)[0,1,2].forEach(k=>s.add(y*W+x+k))}
for(let x=0;x<W;x++)for(let y=0;y<H-2;y++){const t=g[y][x];if(t>=0&&g[y+1][x]===t&&g[y+2][x]===t)[0,1,2].forEach(k=>s.add((y+k)*W+x))}
return s};
const troca=(a,b)=>{const ay=Math.floor(a/W),ax=a%W,by=Math.floor(b/W),bx=b%W;[g[ay][ax],g[by][bx]]=[g[by][bx],g[ay][ax]]};
const temJogada=()=>{for(let i=0;i<W*H;i++)for(const j of [i+1,i+W]){if(j>=W*H||(j===i+1&&j%W===0))continue;troca(i,j);const n=achar().size;troca(i,j);if(n)return true}return false};
const embaralha=()=>{do{const f=shuffle(g.flat());for(let y=0;y<H;y++)for(let x=0;x<W;x++)g[y][x]=f[y*W+x]}while(achar().size||!temJogada())};
async function resolve(){
let combo=0,m;
while((m=achar()).size){
combo++;const vistos={};
m.forEach(i=>{const t=g[Math.floor(i/W)][i%W];vistos[t]=(vistos[t]||0)+1;cel[i].classList.add('boom')});
alvos.forEach(a=>{if(vistos[a.t])a.q-=vistos[a.t]});
U.chime(true);
if(combo===1)U.say(cap(FRUTAS[+Object.keys(vistos)[0]][0])+'!');else if(combo===2)U.say("Wow, a combo!");
await wait(330);if(id!==vivo)return;
m.forEach(i=>{g[Math.floor(i/W)][i%W]=-1;cel[i].classList.remove('boom')});
const caiu=new Set();
for(let x=0;x<W;x++){let y2=H-1;for(let y=H-1;y>=0;y--)if(g[y][x]>=0){if(y!==y2){g[y2][x]=g[y][x];g[y][x]=-1;caiu.add(y2*W+x)}y2--}
for(;y2>=0;y2--){g[y2][x]=tipo();caiu.add(y2*W+x)}}
pinta(caiu);await wait(300);if(id!==vivo)return;
}
}
async function joga(a,b){
if(ocupado)return;const d=Math.abs(a-b);
if(!(d===W||(d===1&&Math.floor(a/W)===Math.floor(b/W))))return;
ocupado=true;sel=null;troca(a,b);pinta(new Set([a,b]));await wait(200);if(id!==vivo)return;
if(!achar().size){troca(a,b);pinta(new Set([a,b]));U.chime(false)}
else{jogadas--;await resolve();if(id!==vivo)return;pinta();
if(alvos.every(x=>x.q<=0)){venceu('doces',n,jogadas>=8?3:jogadas>=4?2:1);return}
if(jogadas<=0){await U.say("So close! Let's try again!");if(id===vivo)fase('doces',n);return}}
if(!temJogada()){embaralha();pinta(new Set(cel.keys()))}
ocupado=false;
}
cel.forEach((b,i)=>{b.onpointerdown=e=>{e.preventDefault();if(ocupado)return;
if(sel!==null&&sel!==i){const s=sel;sel=null;const d=Math.abs(s-i);if(d===W||d===1){joga(s,i);return}}
sel=i;pinta();const x0=e.clientX,y0=e.clientY;b.setPointerCapture(e.pointerId);
b.onpointermove=m=>{const dx=m.clientX-x0,dy=m.clientY-y0;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;b.onpointermove=null;
const hor=Math.abs(dx)>Math.abs(dy),j=hor?i+Math.sign(dx):i+W*Math.sign(dy);if(j>=0&&j<W*H)joga(i,j)};
b.onpointerup=()=>b.onpointermove=null}});
if(!temJogada())embaralha();pinta();U.say("Match three!");
}

/* ---------- comilão ---------- */
const MAPAS=[
['.....#.....','.###.#.###.','.#.......#.','...##.##...','.#...P...#.','.###.#.###.','.....#.....'],
['...#...#...','.#...#...#.','.###.#.###.','.....P.....','.#.##.##.#.','.#...#...#.','...#...#...'],
['.....#.....','.##.....##.','...#.#.#...','##.#.P.#.##','...#.#.#...','.##.....##.','.....#.....']
];
function comilao(n,id){
const m=MAPAS[(n-1)%3],H=m.length,W=m[0].length;
let uni,vidas=3,fim=false;const comida=new Map(),nuvens=[];
m.forEach((l,y)=>[...l].forEach((c,x)=>{if(c==='P')uni={x,y}}));
const ini={x:uni.x,y:uni.y};
const tipos=shuffle(FRUTAS.slice(0,5)).slice(0,2+Math.min(2,Math.floor(n/3)));
m.forEach((l,y)=>[...l].forEach((c,x)=>{if(c==='.'&&(x+y*2)%(n<3?3:2)===0)comida.set(x+','+y,rnd(tipos))}));
const cantos=[[0,0],[W-1,0],[0,H-1],[W-1,H-1]];
/* a nuvem primeiro fica mais rápida; a segunda só chega no nível 7, de novo devagar */
const QTD=n<7?1:2,VEL=[820,700,600,510,430,370,660,560,480,410][n-1]||410;
for(let i=0;i<QTD;i++)nuvens.push({x:cantos[i][0],y:cantos[i][1],ix:cantos[i][0],iy:cantos[i][1],dx:0,dy:0});
tela(`Level ${n}`,`<div class="j-lab" style="--w:${W};--h:${H}"></div><div class="j-setas"><button data-d="0,-1">▲</button><button data-d="-1,0">◀</button><button data-d="0,1">▼</button><button data-d="1,0">▶</button></div>`,()=>mapa('comilao'),'❤️❤️❤️');
const lab=$('.j-lab');lab.style.setProperty('--nv',VEL*.9+'ms');
const pos=(e,o)=>{e.style.left=o.x/W*100+'%';e.style.top=o.y/H*100+'%'};
const novo=(cls,txt,o)=>{const d=document.createElement('div');d.className=cls;d.textContent=txt;lab.appendChild(d);pos(d,o);return d};
m.forEach((l,y)=>[...l].forEach((c,x)=>{if(c==='#')novo('j-muro','',{x,y})}));
const fe=new Map();comida.forEach((f,k)=>{const [x,y]=k.split(',').map(Number);fe.set(k,novo('j-fruta',f[1],{x,y}))});
const eu=novo('j-uni','',uni);
nuvens.forEach(c=>c.e=novo('j-nuvem','',c));
const pode=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&m[y][x]!=='#';
/* A Uni vai até onde o dedo está. Dedo parado ou toque: ela segue até lá. Risco rápido: vai naquela direção até a parede */
const PASSO=200,mira=novo('j-mira','',uni);mira.hidden=true;
let alvo=null,seta=null,uma=null,andou=0,relogio;
const agora=()=>performance.now();
const aponta=o=>{alvo=o;mira.hidden=!o;if(o)pos(mira,o);acorda()};
const acorda=()=>{clearTimeout(relogio);relogio=setTimeout(anda,Math.max(0,andou+PASSO-agora()))};
/* caminho mais curto; desvia da nuvem quando existe outro jeito */
const caminho=(o,desvia)=>{const de=new Map([[uni.x+','+uni.y,null]]),fila=[[uni.x,uni.y]];
for(const[x,y]of fila){if(x===o.x&&y===o.y){let k=x+','+y,p=k;while(de.get(k)){p=k;k=de.get(k)}return p.split(',').map(Number)}
for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=x+a,v=y+c,k=u+','+v;if(!pode(u,v)||de.has(k)||(desvia&&nuvens.some(q=>q.x===u&&q.y===v)))continue;de.set(k,x+','+y);fila.push([u,v])}}
return null};
const casa=e=>{const r=lab.getBoundingClientRect(),fx=(e.clientX-r.left)/r.width*W-.5,fy=(e.clientY-r.top)/r.height*H-.5;let m0=null,d0=1e9;
for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(pode(x,y)){const d=Math.hypot(x-fx,y-fy);if(d<d0){d0=d;m0={x,y}}}return m0};
const reto=(dx,dy)=>{let x=uni.x,y=uni.y;while(pode(x+dx,y+dy)){x+=dx;y+=dy}if(x!==uni.x||y!==uni.y)aponta({x,y})};
el.querySelectorAll('.j-setas button').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}seta=uma=b.dataset.d.split(',').map(Number);aponta(null)};
b.onpointerup=b.onpointercancel=()=>{seta=null}});
let dedo=null;
const area=lab.parentElement;area.style.touchAction='none';
area.onpointerdown=e=>{if(e.target.closest('button')||dedo)return;const o=casa(e);dedo={id:e.pointerId,x:e.clientX,y:e.clientY,t:agora(),segue:Math.hypot(o.x-uni.x,o.y-uni.y)<1.6,e};
try{area.setPointerCapture(e.pointerId)}catch(_){}
if(dedo.segue)aponta(o);else{const d=dedo;setTimeout(()=>{if(dedo===d){d.segue=true;aponta(casa(d.e))}},140)}};
area.onpointermove=e=>{if(!dedo||e.pointerId!==dedo.id)return;dedo.e=e;if(dedo.segue){const o=casa(e);if(!alvo||o.x!==alvo.x||o.y!==alvo.y)aponta(o)}};
area.onpointerup=e=>{if(!dedo||e.pointerId!==dedo.id)return;const dx=e.clientX-dedo.x,dy=e.clientY-dedo.y,risco=agora()-dedo.t<260&&Math.hypot(dx,dy)>24;dedo=null;
if(risco)Math.abs(dx)>Math.abs(dy)?reto(Math.sign(dx),0):reto(0,Math.sign(dy));else aponta(casa(e))};
area.onpointercancel=()=>dedo=null;
const DIR={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
const tecla=e=>{const k=DIR[e.key];if(!k)return;e.preventDefault();if(e.type==='keydown'){if(!e.repeat){seta=uma=k;aponta(null)}}else if(seta===k)seta=null};
addEventListener('keydown',tecla);addEventListener('keyup',tecla);limpar.push(()=>{removeEventListener('keydown',tecla);removeEventListener('keyup',tecla)});
let comidas=0,pausa=0;
const bateu=()=>{if(fim||agora()<pausa)return;if(!nuvens.some(c=>c.x===uni.x&&c.y===uni.y))return;
vidas--;U.chime(false);$('.j-info').textContent='❤️'.repeat(vidas);
if(vidas<=0){fim=true;U.say("So close! Let's try again!").then(()=>{if(id===vivo)fase('comilao',n)});return}
U.say("Oops!");Object.assign(uni,ini);dedo=seta=uma=null;aponta(null);nuvens.forEach(c=>{c.x=c.ix;c.y=c.iy;pos(c.e,c)});pos(eu,uni);pausa=agora()+1000};
function anda(){
if(fim)return;let p=null;const s=seta||uma;uma=null;
if(s)p=pode(uni.x+s[0],uni.y+s[1])?[uni.x+s[0],uni.y+s[1]]:null;
else if(alvo&&(alvo.x!==uni.x||alvo.y!==uni.y))p=caminho(alvo,true)||caminho(alvo,false);
if(!p){if(!dedo)mira.hidden=true;return}
if(p[0]!==uni.x)eu.classList.toggle('esq',p[0]<uni.x);
[uni.x,uni.y]=p;pos(eu,uni);andou=agora();
const k=uni.x+','+uni.y;
if(comida.has(k)){const f=comida.get(k);comida.delete(k);fe.get(k).remove();U.chime(true);if(comidas++%3===0)U.say(cap(f[0])+'!');
if(!comida.size){fim=true;venceu('comilao',n,vidas);return}}
bateu();if(!fim)acorda()}
const t2=setInterval(()=>{if(fim||agora()<pausa)return;nuvens.forEach(c=>{
let op=[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>pode(c.x+a,c.y+b));
const sem=op.filter(([a,b])=>!(a===-c.dx&&b===-c.dy));if(sem.length)op=sem;
[c.dx,c.dy]=rnd(op);c.x+=c.dx;c.y+=c.dy;pos(c.e,c)});bateu()},VEL);
limpar.push(()=>{fim=true;area.onpointerdown=area.onpointermove=area.onpointerup=area.onpointercancel=null;area.style.touchAction='';clearTimeout(relogio);clearInterval(t2)});
U.say(n>1?"Watch out for the cloud!":"Eat all the fruit!");
}

/* ---------- lógica: um unicórnio por linha, coluna e cor, sem se encostar ---------- */
const TINTAS=['#ff6fae','#3d8bff','#ffd21f','#22b868','#9b5cf6','#ff8a2a','#5fe0e6','#b07a4f'];
/* tabuleiros prontos, todos com uma única solução. Cada partida gira, espelha e troca as cores */
const BANCO={4:'0000110211221322 0011201122332233 1002102233323332 2000211121112133 2001200122112233 2001201121112131 2011200122212333 2011211123312333',5:'0000000111223112231122214 0000010000332243332434444 0000011000112201422344222 0000102331223312223142231 0000122211242212422324443 0000200112333123332233342 1000011000422004222344333 1100011000112331223314433 1100011300113221333344333 1144011422314223444234442 1220012230222334443344433 2011122411224134443344444 2111021133223334433344333 2221022110222334423344433',6:'000000100000100002333322333344553334 000022010022312222333422353442355444 000222011222032222033222335444335554 022222002221302244333334335344555554 100000111000222000442230442233444455 110002111002111222351222355422555522 111022111022122222444553445555445555 111204131244133244333244335444355444 112330122333222333443333444455555555 211130222133222333222333444333455553 221110221113221113224333224353555553 222000222011223333233333433535445555 222100222103222233242333444433544433 312220312222312222334255444555445555',7:'0000022100022210002223332222334442234444554444655 0011122111112211312223331422334142253444225544662 0221111222233122243332244355224533562455556666555 0222211222221122233112222344223333422255546655555 1002222102222213222225352422555544455555545555556 1100022110022241222224133222463222246222256662222 1100044150224455002445533344555634455566645555664 1111100111111022311002233344223344455334665444446 1111100511222051222225322222522222456622246666224 1112024132222413222241332244153324455622445666244 1122003112222344253334555333444555346445534666555 3300000332112032222203355222335642255566665566666 3330011333111123331113333144333333435333443533666 5221110552211152221115542331554431155566665556666',8:'0011222203112222334422223444422233444445634445556666655577766655 1110000031000000330022003333320053334222533332225773762655777666 1111002431110224311302443333444433344444357777443577776737777777 1111111012113333222223332233335642223556472555564725556677755566 1111122011111222411132224333322644333226333556663335576635557766 1113333011233335222333354444335544443355466443554466333544467733 1133300011133000211333502433355524633355666373356666775566777755 2201111122011111224411112224333322244433224444536444445566444775 2220211144222311442233114442355544455566447555564477666647776666 2221000022111000223350402233554423355444666555446665444476655554 2222001322222013222233332222353324555533644555536666657366666777 3111122031111222331512225355544455555544557556645775664477755664 3300011133221111333222143335521433352244335555463355554673555446 3310000031100022333300023355554433555444535555445555564655755666'};
function tabuleiro(T,n){
const l=BANCO[T].split(' ');let r=l[(n+Math.floor(Math.random()*l.length))%l.length].match(new RegExp(`.{${T}}`,'g')).map(x=>[...x].map(Number));
if(Math.random()<.5)r=r.map(x=>x.reverse());
for(let k=Math.floor(Math.random()*4);k--;)r=r[0].map((_,x)=>r.map(l=>l[x]).reverse());
const c=shuffle([...Array(T).keys()]);return r.map(x=>x.map(v=>c[v]));
}
function logica(n,id){
const T=n<=3?4:n<=8?5:n<=14?6:n<=20?7:8,reg=tabuleiro(T,n),L=T;
const v=Array.from({length:L},()=>Array(L).fill(0));let toques=0,fim=false;
tela(`Level ${n}`,`<div class="j-grade" style="--w:${L};--h:${L}"></div><div class="j-ajuda"><button class="j-limpa" aria-label="Clear"><em>🧹</em><b>Clear</b></button><p class="j-dica">🦄 in every color, row and column. No touching!</p></div>`,()=>mapa('logica'));
$('.j-limpa').onclick=()=>{if(fim||!v.flat().some(Boolean))return;v.forEach(l=>l.fill(0));toques=0;pinta();U.say("Let's start again!")};
const gr=$('.j-grade');
const cel=[];
for(let y=0;y<L;y++)for(let x=0;x<L;x++){const b=document.createElement('button');b.style.background=TINTAS[reg[y][x]];gr.appendChild(b);cel.push({b,x,y});
b.onclick=()=>{if(fim)return;v[y][x]=(v[y][x]+1)%3;toques++;pinta()}}
function pinta(){
const u=cel.filter(c=>v[c.y][c.x]===2);
const ruim=new Set();
u.forEach(a=>u.forEach(b=>{if(a!==b&&(a.x===b.x||a.y===b.y||reg[a.y][a.x]===reg[b.y][b.x]||(Math.abs(a.x-b.x)<2&&Math.abs(a.y-b.y)<2))){ruim.add(a);ruim.add(b)}}));
cel.forEach(c=>{const s=v[c.y][c.x];c.b.innerHTML=s===2?'🦄':s===1?'<i>✕</i>':'';c.b.classList.toggle('ruim',ruim.has(c))});
if(ruim.size){U.chime(false);U.say("Unicorns don't like to touch.")}
else if(u.length===L){fim=true;venceu('logica',n,toques<=L*L*1.3?3:toques<=L*L*2?2:1)}
else if(u.length)U.chime(true);
}
U.say("One unicorn in each color!");
}

/* ---------- quebra-cabeça ---------- */
const QUADROS=Array.from({length:12},(_,i)=>`jg/q${i}.jpg`);
const CORTES=[[2,3],[3,3],[3,3],[3,4],[3,4],[4,4],[4,4],[4,5],[4,5],[4,6],[4,6],[4,6],[5,6],[5,6],[5,6],[5,7],[5,7],[5,7],[6,7],[6,7],[6,7],[6,8],[6,8],[6,8]];
/* contorno de uma peça de encaixe: e = [cima, direita, baixo, esquerda], 1 sai, -1 entra, 0 reto */
function contorno(c,x,y,w,h,e){
const s=Math.min(w,h),P=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],Nn=[[0,-1],[1,0],[0,1],[-1,0]];
c.moveTo(x,y);
for(let k=0;k<4;k++){const a=P[k],b=P[(k+1)%4],o=Nn[k];
if(!e[k]){c.lineTo(...b);continue}
const pt=(t,d)=>[a[0]+(b[0]-a[0])*t+o[0]*d*s*e[k],a[1]+(b[1]-a[1])*t+o[1]*d*s*e[k]];
c.bezierCurveTo(...pt(.2,0),...pt(.43,-.02),...pt(.4,.07));
c.bezierCurveTo(...pt(.29,.27),...pt(.71,.27),...pt(.6,.07));
c.bezierCurveTo(...pt(.57,-.02),...pt(.8,0),...pt(1,0));}
c.closePath();
}
async function quebra(n,id){
/* 1 a 12: mais peças a cada fase. 13 a 24: figuras novas, de 30 a 48 peças; do 19 em diante o quadro vem sem o desenho dos encaixes */
const src=QUADROS[n<=6?n-1:n<=12?n-7:n<=18?n-7:n-13],[L,C]=CORTES[n-1];
tela(`Level ${n}`,`<div class="j-quebra"><div class="j-lado"><img class="j-modelo" src="${src}" alt=""><div class="j-quadro"></div></div><div class="j-pecas"></div></div>`,()=>mapa('quebra'));
const img=new Image();img.src=src;try{await img.decode()}catch(e){}if(id!==vivo)return;
const corpo=$('.j-body'),BW=corpo.clientWidth-28,BH=corpo.clientHeight-20,deitado=BW>BH;
const mh=Math.round(Math.min(150,BH*(deitado?.24:.16)));
const bw=Math.floor(Math.min(deitado?BW*.56:BW,(BH*(deitado?1:.62)-mh-14)*4/3)),bh=Math.floor(bw*3/4);
const w=bw/C,h=bh/L,m=Math.ceil(Math.min(w,h)*.24),pw=w+2*m,ph=h+2*m,dpr=window.devicePixelRatio||1;
const q=$('.j-quadro'),pc=$('.j-pecas');
$('.j-modelo').style.height=mh+'px';q.style.width=bw+'px';q.style.height=bh+'px';
const tw=deitado?BW-bw-24:BW,th=deitado?BH:BH-mh-bh-30,N_=L*C;
const V_=Math.min(N_,16);let s=0,cols=1;for(let k=1;k<=V_;k++){const t=Math.min((tw-6*k)/k/pw,(th-6*Math.ceil(V_/k))/Math.ceil(V_/k)/ph,1);if(t>s){s=t;cols=k}}
pc.style.width=cols*(pw*s+6)+'px';
const tela_=(cw,ch)=>{const cv=document.createElement('canvas');cv.width=cw*dpr;cv.height=ch*dpr;const c=cv.getContext('2d');c.scale(dpr,dpr);return [cv,c]};
const sinal=()=>Math.random()<.5?1:-1;
const hor=Array.from({length:L+1},(_,y)=>Array.from({length:C},()=>y&&y<L?sinal():0));
const ver=Array.from({length:L},()=>Array.from({length:C+1},(_,x)=>x&&x<C?sinal():0));
const bordas=(x,y)=>[-hor[y][x],ver[y][x+1],hor[y+1][x],-ver[y][x]];
const [guia,gc]=tela_(bw,bh);guia.className='j-guia';gc.strokeStyle='#ffffff55';gc.lineWidth=2;
for(let y=0;y<L;y++)for(let x=0;x<C;x++){gc.beginPath();contorno(gc,x*w,y*h,w,h,bordas(x,y));if(n<19)gc.stroke()}
q.appendChild(guia);
const fila=[];
let postas=0;
shuffle([...Array(N_).keys()]).forEach((i,ordem)=>{const x=i%C,y=Math.floor(i/C),e=bordas(x,y);
const [p,c]=tela_(pw,ph);p.className='j-peca';
c.beginPath();contorno(c,m,m,w,h,e);c.save();c.clip();c.drawImage(img,m-x*w,m-y*h,bw,bh);c.restore();
c.lineWidth=2.5;c.strokeStyle='#fff';c.stroke();
let casa;if(ordem<V_){casa=document.createElement('div');casa.className='j-casa';casa.style.cssText=`width:${pw*s}px;height:${ph*s}px`;pc.appendChild(casa)}
const naBandeja=()=>{p.style.cssText=`width:${pw*s}px;height:${ph*s}px`;casa.appendChild(p)};
if(casa)naBandeja();else fila.push(c=>{casa=c;naBandeja()});
let pega=null;
const mover=ev=>{if(!pega||ev.pointerId!==pega)return;p.style.left=ev.clientX-pw/2+'px';p.style.top=ev.clientY-ph/2+'px'};
const soltar=ev=>{if(!pega||ev.pointerId!==pega)return;pega=null;
const r=q.getBoundingClientRect(),dx=ev.clientX-(r.left+x*w+w/2),dy=ev.clientY-(r.top+y*h+h/2);
if(ev.type!=='pointerup'||Math.hypot(dx,dy)>Math.min(w,h)*.5){U.chime(false);naBandeja();return}
p.style.cssText=`position:absolute;left:${x*w-m}px;top:${y*h-m}px;width:${pw}px;height:${ph}px`;p.classList.add('ok');q.appendChild(p);postas++;U.chime(true);const prox=fila.shift();prox&&prox(casa);
if(postas===N_){q.classList.add('pronto');const t=img.cloneNode();t.className='j-inteira';q.appendChild(t);setTimeout(()=>{if(id===vivo)venceu('quebra',n,3)},1400)}
else if(postas%3===1)U.say("It fits!")};
p.onpointerdown=ev=>{if(pega||p.classList.contains('ok'))return;ev.preventDefault();pega=ev.pointerId;
p.style.cssText=`position:fixed;z-index:9;width:${pw}px;height:${ph}px`;el.appendChild(p);mover(ev)};
addEventListener('pointermove',mover);addEventListener('pointerup',soltar);addEventListener('pointercancel',soltar);
limpar.push(()=>{removeEventListener('pointermove',mover);removeEventListener('pointerup',soltar);removeEventListener('pointercancel',soltar)});
});
const gira=matchMedia('(orientation:landscape)'),virou=()=>{if(id===vivo&&postas<N_)fase('quebra',n)};
gira.addEventListener('change',virou);limpar.push(()=>gira.removeEventListener('change',virou));
U.say("Let's build the puzzle!");
}

/* ---------- encontre a Uni e jogo das diferenças ---------- */
const CENAS={"praia":[[337,609,393,702,355,649],[1028,415,1084,508,1047,457],[949,616,998,709,967,654],[200,504,252,596,217,547],[839,641,884,732,867,681],[741,354,786,433,757,392],[666,681,716,774,698,713],[1256,755,1301,806,1277,778],[543,421,583,503,568,452],[1297,555,1341,641,1311,592],[1196,429,1235,510,1220,463],[819,534,861,613,833,565],[1178,606,1222,688,1207,638],[882,413,924,493,908,441],[645,256,683,329,660,278],[1400,313,1438,386,1413,339],[317,698,356,771,341,730],[1462,473,1502,548,1488,500]],"disco":[[764,729,839,871,789,800],[1113,679,1189,821,1163,748],[1206,639,1283,781,1231,710],[564,729,633,871,604,800],[1446,588,1517,720,1493,653],[213,573,286,705,236,637],[348,624,431,760,372,683],[94,508,169,630,117,563],[670,604,754,740,729,664],[1080,471,1147,593,1123,531],[476,490,549,612,500,544],[786,526,866,655,809,579],[981,587,1061,721,1038,646],[1475,489,1535,600,1497,544],[1154,377,1210,480,1191,428],[724,459,793,574,771,509],[1249,501,1321,622,1300,552],[217,767,277,832,246,795],[394,418,460,526,413,466],[170,379,229,484,208,426]],"cidade":[[927,708,992,813,948,750],[147,606,196,702,167,655],[466,586,522,684,486,636],[1351,660,1408,761,1387,710],[613,778,675,889,655,827],[658,639,707,739,688,686],[710,735,769,840,728,780],[77,547,122,640,104,592],[331,485,378,568,348,521],[1216,622,1273,720,1255,663],[837,651,899,746,880,684],[234,505,293,600,273,543],[127,339,166,383,146,362],[1352,430,1390,507,1376,467],[768,254,814,333,785,280],[450,432,497,518,463,465],[670,348,710,422,695,383],[892,260,941,339,923,283]],"espaco":[[1252,673,1314,789,1281,741],[1170,215,1233,331,1197,282],[224,623,286,739,253,689],[1148,661,1210,777,1183,727],[937,323,999,439,970,388],[525,465,587,581,552,531],[868,490,930,606,895,556],[1495,677,1558,793,1530,742],[812,463,874,579,846,528],[1265,475,1325,591,1291,539],[1099,486,1159,602,1133,550],[620,340,680,456,644,404],[743,200,807,316,771,258],[288,498,351,614,317,558],[1140,418,1203,534,1169,475],[619,249,678,365,649,309],[196,82,266,151,232,115],[1085,300,1144,416,1115,359],[1412,337,1473,453,1439,390],[390,248,450,364,417,305],[1518,514,1573,630,1545,569],[47,746,117,806,79,775]],"parque":[[149,781,205,884,185,830],[864,737,914,825,880,774],[1151,709,1194,791,1167,750],[221,651,261,733,235,691],[590,743,642,834,606,781],[1079,728,1126,810,1108,768],[385,711,429,799,399,750],[1288,682,1333,764,1317,720],[613,643,660,725,628,683],[358,662,397,744,382,701],[729,751,781,844,765,791],[991,743,1042,831,1026,781],[893,636,941,715,907,672],[783,650,822,729,795,687],[827,613,864,688,841,649],[522,659,566,741,536,694],[748,610,783,685,769,645],[346,533,383,606,358,568],[1293,623,1335,700,1306,656],[395,428,434,501,408,464],[158,618,196,692,181,652],[712,527,746,600,731,560],[1421,638,1467,715,1452,667],[1136,659,1178,738,1164,690],[285,530,323,603,298,561]],"neve":[[1437,785,1492,883,1458,833],[858,704,904,790,875,739],[1261,717,1306,803,1288,754],[540,809,576,900,558,841],[1003,725,1051,813,1019,759],[1180,776,1230,869,1214,812],[477,677,523,759,493,717],[754,655,800,735,769,687],[931,565,971,642,946,601],[1319,636,1358,716,1333,674],[622,739,668,784,644,760],[1123,651,1163,731,1147,684],[157,158,197,231,171,187],[863,527,907,601,877,555],[854,382,900,455,885,416],[1256,554,1293,629,1279,585],[1193,624,1236,703,1221,652],[194,447,234,521,220,480],[703,446,743,519,715,475],[593,241,638,315,624,269],[266,175,309,248,295,204],[1081,480,1127,553,1108,510]],"mar":[[942,695,1023,829,970,748],[372,658,452,787,421,724],[907,489,974,610,933,552],[819,686,883,759,850,721],[1355,671,1428,805,1398,715],[715,495,776,564,744,529],[543,672,617,794,566,716],[564,414,621,481,591,446],[378,406,444,514,399,453],[1085,296,1138,391,1105,347],[1250,408,1306,516,1285,459],[34,445,95,496,67,472],[1358,500,1427,617,1403,547],[545,299,594,392,575,346],[1103,461,1163,518,1133,488],[689,403,745,504,708,441],[868,364,919,469,894,395],[637,336,688,429,671,377],[1290,164,1339,201,1316,185],[271,157,315,195,290,178]],"doces":[[1095,695,1142,781,1121,741],[1001,696,1045,789,1026,741],[455,626,502,710,481,669],[1061,743,1108,789,1085,765],[608,660,657,748,624,696],[1381,596,1428,680,1397,636],[227,400,269,475,249,439],[265,598,308,682,292,637],[1250,548,1297,632,1265,584],[900,786,958,882,941,828],[178,523,216,603,191,561],[172,653,221,741,205,692],[327,665,374,753,343,700],[755,670,805,758,789,707],[497,486,538,563,522,523],[1378,496,1414,573,1400,532],[280,540,329,620,294,574],[70,513,112,592,83,547],[930,224,971,291,945,255],[509,663,559,749,544,696],[1204,521,1253,600,1239,555],[416,545,461,625,446,577],[611,234,650,303,636,263]],"brinquedos":[[455,620,521,747,496,683],[547,735,634,868,574,788],[195,764,256,900,229,808],[846,706,931,831,905,756],[1038,782,1103,857,1070,816],[1199,104,1266,217,1222,146],[356,783,405,900,382,828],[1301,531,1354,642,1333,582],[230,673,308,795,284,723],[593,502,652,609,612,555],[328,503,383,616,362,556],[261,393,310,489,291,438],[1017,426,1071,522,1035,473],[1457,576,1508,634,1482,603],[439,413,485,501,455,457],[1362,156,1417,254,1384,192],[959,383,1018,474,975,420],[719,272,757,309,737,291],[445,16,483,88,458,41],[199,40,240,113,226,62]],"jardim":[[1451,700,1507,763,1478,731],[209,715,263,771,235,743],[1239,690,1288,748,1261,718],[1453,305,1500,358,1476,333],[619,765,668,821,642,793],[464,785,516,837,489,811],[511,632,559,723,527,666],[842,700,893,749,865,724],[147,507,194,557,169,531],[236,584,287,636,260,608],[562,714,609,767,583,737],[893,301,934,369,916,330],[847,578,887,653,871,615],[1050,655,1087,731,1071,688],[397,405,435,478,420,439],[650,662,699,744,683,692],[1165,605,1203,680,1185,633],[1279,587,1318,660,1294,612],[605,413,639,486,616,442],[500,418,532,444,514,432]]};
const DIFS={"festa":[[0,371,42,147,162],[1,406,320,72,94],[2,250,366,105,88],[3,572,437,184,145],[4,202,214,44,41],[5,87,263,37,51],[6,152,46,51,50],[7,594,594,52,30],[8,365,446,159,28],[9,172,253,61,56],[10,623,384,46,39]],"cachorro":[[0,430,193,105,103],[1,154,425,173,92],[2,58,46,210,115],[3,59,593,141,61],[4,686,414,128,42],[5,448,464,38,35],[6,332,233,32,30],[7,698,305,31,25],[8,262,562,32,32],[9,334,669,51,31]],"banho":[[0,587,136,116,179],[1,62,499,71,126],[2,357,249,63,63],[3,409,347,105,101],[4,119,622,140,56],[5,417,74,64,111],[6,490,584,71,69],[7,90,62,134,159],[8,342,293,46,42],[9,437,307,39,33]],"sol":[[0,13,182,305,154],[1,409,562,100,69],[2,88,464,110,103],[3,327,298,59,47],[4,154,545,92,60],[5,570,526,72,52],[6,435,353,51,47],[7,486,98,82,108],[8,632,168,38,66],[9,320,398,27,28],[10,687,428,25,26]],"cozinha":[[0,441,456,101,80],[1,120,574,97,79],[2,384,271,52,49],[3,818,269,84,87],[4,713,155,71,55],[5,1,210,81,48],[6,697,518,41,39],[7,392,106,82,99],[8,519,312,49,39],[9,527,269,23,26]],"boneco":[[0,476,256,182,128],[1,262,176,128,43],[2,341,456,39,38],[3,224,329,215,176],[4,631,505,151,141],[5,771,307,60,60],[6,361,597,92,36],[7,598,375,33,34],[8,588,93,39,37],[9,271,281,46,42],[10,516,51,30,31]],"fazenda":[[0,341,141,101,97],[1,432,378,173,88],[2,218,288,52,50],[3,264,439,86,82],[4,60,364,100,106],[5,487,482,59,51],[6,506,126,92,49],[7,530,642,70,41],[8,561,488,51,48],[9,281,331,20,23]],"piquenique":[[0,285,316,89,54],[1,691,333,152,142],[2,393,486,77,84],[3,622,228,38,33],[4,262,450,59,65],[5,559,246,63,45],[6,96,156,121,150],[7,272,526,144,50],[8,256,188,73,75],[9,557,577,18,21],[10,259,168,32,27]],"bicicleta":[[0,257,151,174,125],[1,774,178,68,72],[2,232,319,194,75],[3,602,418,63,86],[4,395,252,52,45],[5,575,94,56,51],[6,58,379,68,66],[7,194,106,46,31],[8,366,283,55,43],[9,502,294,16,17]],"cama":[[0,21,341,105,80],[1,503,545,50,49],[2,770,33,106,250],[3,290,256,51,50],[4,320,529,78,52],[5,428,419,45,27],[6,34,418,88,73],[7,664,469,50,47],[8,350,67,84,118],[9,416,287,34,35],[10,68,594,33,35]],"pirata":[[0,114,249,100,81],[1,153,85,131,96],[2,482,131,62,59],[3,626,298,76,128],[4,412,434,181,62],[5,307,325,99,125],[6,493,403,60,49],[7,396,424,73,48],[8,511,260,41,31],[9,197,450,34,36]],"banda":[[0,467,502,97,90],[1,267,582,81,45],[2,130,394,204,180],[3,784,43,83,79],[4,310,259,61,60],[5,729,299,45,43],[6,101,271,65,120],[7,617,174,58,47],[8,199,316,48,48],[9,198,530,28,27]]};
const comClasse=c=>{el.classList.add(c);limpar.push(()=>el.classList.remove(c))};
const conta=(q,ic)=>`<button class="a-dica" aria-label="Help">💡</button><span class="a-conta">${`<i>${ic}</i>`.repeat(q)}</span>`;
const marca=(cx,cy,d,cls)=>{const m=document.createElement('span');m.className=cls;m.style.cssText=`left:${cx}%;top:${cy}%;width:${d}%`;return m};
function aoMudar(f){const h=()=>f();addEventListener('resize',h);limpar.push(()=>removeEventListener('resize',h));f()}
/* ajuda: a lâmpada, ou sozinha depois de um tempo sem achar nada */
function ajuda(id,mostra){
let t,usos=0;const arma=()=>{clearTimeout(t);t=setTimeout(()=>{if(id===vivo){mostra();arma()}},24000)};
limpar.push(()=>clearTimeout(t));arma();
$('.a-dica').onclick=()=>{usos++;U.say("Look here!");mostra();arma()};
return {arma,usos:()=>usos}}
const FALA_CENA={praia:"I'm at the beach!",disco:"I'm at the party!",cidade:"I'm in the city!",espaco:"I'm in space!",parque:"I'm at the park!",neve:"I'm in the snow!",mar:"I'm in the sea!",doces:"I'm in candy land!",brinquedos:"I'm at the toy store!",jardim:"I'm in the garden!"};
const ORDEM=['praia','disco','cidade','espaco','parque','neve','mar','doces','brinquedos','jardim'];
const ACHA_Q=[4,4,5,5,5,6,6,6,7,7, 7,7,7,8,8,8,8,9,9,9, 9,9,9,10,10,10,10,10,10,10];
function acha(n,id){
comClasse('j-acha');
const nome=ORDEM[(n-1)%10],volta=Math.floor((n-1)/10),L=CENAS[nome],q=ACHA_Q[n-1],falsas=[0,3,6][volta];
/* os lugares vêm do mais fácil para o mais escondido */
const ord=[...L.keys()],meio=9;
const fila=volta===0?[...shuffle(ord.slice(0,meio)),...shuffle(ord.slice(meio))]:[...shuffle(ord.slice(meio)).slice(0,volta*2+1),...shuffle(ord)];
const usa=[];
for(const longe of [95,70,45])for(const i of fila){if(usa.length>=q+falsas)break;if(usa.includes(i))continue;if(usa.every(j=>Math.hypot(L[i][4]-L[j][4],L[i][5]-L[j][5])>longe))usa.push(i)}
const certas=new Set(usa.slice(0,q));
const xs=usa.map(i=>({i,ok:certas.has(i),b:L[i]})).sort((a,b)=>a.b[3]-b.b[3]);
tela(`Level ${n}`,`<div class="a-mundo"><div class="a-cena"><img class="a-fundo" src="jg/uni/${nome}.webp" alt="" draggable="false">${xs.map(o=>`<img class="a-uni ${o.ok?'':'outra'}" src="jg/uni2/${nome}${o.i}.webp" alt="" draggable="false" style="left:${o.b[0]/16}%;top:${o.b[1]/9}%;width:${(o.b[2]-o.b[0])/16}%">`).join('')}</div></div><button class="a-lado e" aria-label="Left">‹</button><button class="a-lado d" aria-label="Right">›</button>`,()=>mapa('acha'),conta(q,'🦄'));
const mundo=$('.a-mundo'),cena=$('.a-cena'),imgs=[...el.querySelectorAll('.a-uni')];
xs.forEach((o,k)=>o.e=imgs[k]);
const lados=()=>{const m=mundo.scrollWidth-mundo.clientWidth;$('.a-lado.e').classList.toggle('on',m>4&&mundo.scrollLeft>8);$('.a-lado.d').classList.toggle('on',m>4&&mundo.scrollLeft<m-8)};
aoMudar(()=>{const c=$('.a-mundo');if(!c)return;const W=c.clientWidth,H=c.clientHeight,deitado=innerWidth>innerHeight;
const w=deitado?Math.min(W,H*16/9):Math.max(W,H*16/9);cena.style.width=Math.floor(w)+'px';lados()});
mundo.onscroll=lados;
$('.a-lado.e').onclick=()=>mundo.scrollBy({left:-mundo.clientWidth*.7,behavior:'smooth'});
$('.a-lado.d').onclick=()=>mundo.scrollBy({left:mundo.clientWidth*.7,behavior:'smooth'});
let k=0,erros=0,fim=false;
const poe=(o,cls,t)=>{const m=marca(o.b[4]/16,o.b[5]/9,Math.max(6,(o.b[2]-o.b[0])/16+1.5),cls);cena.appendChild(m);if(t)setTimeout(()=>m.remove(),t);return m};
/* achou: a Uni inteira pula do esconderijo, comemora e volta */
const salta=o=>{const i=new Image(),W=cena.clientWidth,H=cena.clientHeight,h=H*.3;i.className='a-salta';i.src=`jg/uni2/${nome}${o.i}i.webp`;
i.decode().then(()=>{const w=h*i.naturalWidth/i.naturalHeight,x=Math.max(4,Math.min(W-w-4,o.b[4]/1600*W-w/2)),y=Math.max(H*.09,Math.min(H-h-4,o.b[5]/900*H-h*.6));
i.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;cena.appendChild(i);
i.animate([{transform:'translateY(25%) scale(.25)',opacity:0},{transform:'translateY(-14%) scale(1.08)',opacity:1,offset:.16},{transform:'none',offset:.28},{transform:'translateY(-10%) rotate(-5deg)',offset:.42},{transform:'none',offset:.55},{transform:'translateY(-7%) rotate(5deg)',offset:.68},{transform:'none',opacity:1,offset:.82},{transform:'translateY(25%) scale(.25)',opacity:0}],{duration:1900,easing:'ease-out'}).onfinish=()=>i.remove()}).catch(()=>{})};
const aj=ajuda(id,()=>{const o=rnd(xs.filter(o=>o.ok&&!o.f));if(!o)return;
mundo.scrollTo({left:o.b[4]/1600*cena.clientWidth-mundo.clientWidth/2,behavior:'smooth'});poe(o,'a-luz',3600)});
cena.onclick=async e=>{if(fim)return;
const r=cena.getBoundingClientRect(),s=1600/r.width,x=(e.clientX-r.left)*s,y=(e.clientY-r.top)*s,tol=22*s;
/* o toque vale para a Uni mais perto do dedo */
const o=xs.filter(o=>!o.f&&x>o.b[0]-tol&&x<o.b[2]+tol&&y>o.b[1]-tol&&y<o.b[3]+tol).sort((a,b)=>Math.hypot(x-a.b[4],y-a.b[5])-Math.hypot(x-b.b[4],y-b.b[5]))[0];
if(!o){const m=marca(x/16,y/9,4,'a-toque');cena.appendChild(m);setTimeout(()=>m.remove(),500);return}
if(!o.ok){erros++;U.chime(false);o.e.classList.add('nao');setTimeout(()=>o.e.classList.remove('nao'),500);U.say("That's not me! Look again!");return}
o.f=true;k++;U.chime(true);poe(o,'a-achou');o.e.classList.add('viu');salta(o);el.querySelectorAll('.a-conta i')[k-1].classList.add('ok');aj.arma();
if(k<q){U.say(k===1?"One! You found me!":cap(N[k-1])+'!');return}
fim=true;await U.say(cap(N[k-1])+"! You found them all!");if(id!==vivo)return;venceu('acha',n,notaPorErros(erros+aj.usos()*2))};
$('.a-fundo').onload=()=>{mundo.scrollLeft=(mundo.scrollWidth-mundo.clientWidth)/2;lados()};
U.say((FALA_CENA[nome]||'')+" Can you find me?");
}
const DIF_ORD=['festa','cachorro','banho','sol','cozinha','boneco','fazenda','piquenique','bicicleta','cama','pirata','banda'];
function erros7(n,id){
comClasse('j-dif');
const nome=DIF_ORD[(n-1)%12],L=DIFS[nome],q=n<=4?3:n<=8?4:n<=12?5:n<=18?6:7;
/* a lista vem da diferença mais visível para a mais discreta */
const ord=[...L.keys()],fila=n<=12?[...shuffle(ord.slice(0,q+2)),...ord.slice(q+2)]:shuffle(ord);
const bate=(a,b)=>a[1]<b[1]+b[3]&&b[1]<a[1]+a[3]&&a[2]<b[2]+b[4]&&b[2]<a[2]+a[4];
const usa=[];for(const i of fila){if(usa.length>=q)break;if(!usa.some(j=>bate(L[i],L[j])))usa.push(i)}
const xs=usa.map(i=>({b:L[i]})),fundo=`<img src="jg/dif/${nome}.webp" alt="" draggable="false">`;
tela(`Level ${n}`,`<div class="d-par"><div class="d-q">${fundo}</div><div class="d-q">${fundo}${xs.map(o=>`<img class="d-p" src="jg/dif/${nome}${o.b[0]}.webp" alt="" draggable="false" style="left:${o.b[1]/9.6}%;top:${o.b[2]/7.2}%;width:${o.b[3]/9.6}%">`).join('')}</div></div>`,()=>mapa('erros'),conta(q,'⭐'));
const qs=[...el.querySelectorAll('.d-q')];
aoMudar(()=>{const c=$('.j-body');if(!c||!qs[0].isConnected)return;const W=c.clientWidth-20,H=c.clientHeight-20,d=innerWidth>innerHeight;
const w=d?Math.min((W-10)/2,H*4/3):Math.min(W,(H-10)/2*4/3);qs.forEach(x=>x.style.width=Math.floor(w)+'px')});
let k=0,erros=0,fim=false,fala=0;
const poe=(o,cls,t)=>qs.forEach(c=>{const b=o.b,m=marca((b[1]+b[3]/2)/9.6,(b[2]+b[4]/2)/7.2,Math.max(9,Math.max(b[3],b[4])/9.6+2),cls);c.appendChild(m);if(t)setTimeout(()=>m.remove(),t)});
const aj=ajuda(id,()=>{const o=rnd(xs.filter(o=>!o.f));o&&poe(o,'a-luz',3600)});
qs.forEach(c=>c.onclick=async e=>{if(fim)return;
const r=c.getBoundingClientRect(),s=960/r.width,x=(e.clientX-r.left)*s,y=(e.clientY-r.top)*s,tol=20*s,perto=o=>Math.hypot(x-o.b[1]-o.b[3]/2,y-o.b[2]-o.b[4]/2);
const o=xs.filter(o=>!o.f&&x>o.b[1]-tol&&x<o.b[1]+o.b[3]+tol&&y>o.b[2]-tol&&y<o.b[2]+o.b[4]+tol).sort((a,b)=>perto(a)-perto(b))[0];
if(!o){if(xs.some(o=>o.f&&perto(o)<Math.max(o.b[3],o.b[4])/2+tol))return;
erros++;const m=marca(x/9.6,y/7.2,7,'a-toque');c.appendChild(m);setTimeout(()=>m.remove(),500);if(Date.now()-fala>5000){fala=Date.now();U.say("Look again!")}return}
o.f=true;k++;U.chime(true);poe(o,'a-achou');el.querySelectorAll('.a-conta i')[k-1].classList.add('ok');aj.arma();fala=Date.now();
if(k<q){U.say(k===1?"One! You found one!":cap(N[k-1])+'!');return}
fim=true;await U.say(cap(N[k-1])+"! You found them all!");if(id!==vivo)return;venceu('erros',n,notaPorErros(Math.floor(erros/3)+aj.usos()*2))});
U.say("Find the differences!");
}
const FASE={aventura:(n,id)=>[bolhas,pares,cesta][(n-1)%3](n,id),doces,comilao,logica,quebra,acha,erros:erros7};
window.Jogos={
lista:JOGOS,estrelas,
total:g=>Object.values(prog()[g]||{}).length,
abrir(g){mapa(g);U.say(JOGOS[g].say)},
fechar
};
})();
