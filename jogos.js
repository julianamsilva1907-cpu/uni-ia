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
const prog=()=>{const S=U.S();if(!S.jg)S.jg={};const j=S.jg;
/* cenários novos: o mapa dos dois jogos recomeça e o antigo fica guardado */
if(!j.cen2){j.cen2=1;for(const g of ['acha','erros'])if(j[g]){j[g+'_v1']=j[g];delete j[g]}}
return j};
const estrelas=(g,n)=>(prog()[g]||[])[n]||0;
function parar(){vivo++;limpar.forEach(f=>f());limpar=[]}
function fechar(){parar();el.classList.remove('on')}
const JOGOS={
aventura:{nome:'Adventure',ic:'🗺️',n:24,say:"Let's go on an adventure!"},
doces:{nome:'Fruit Match',ic:'🍓',n:15,say:"Match three!"},
comilao:{nome:'Hungry Uni',ic:'🍒',n:10,say:"Eat all the fruit!"},
logica:{nome:'Unicorn Logic',ic:'🧠',n:28,say:"One unicorn in each color!"},
quebra:{nome:'Puzzle',ic:'🧩',n:24,say:"Let's build the puzzle!"},
acha:{nome:'Find Uni',ic:'🔎',n:132,say:"Can you find me?"},
erros:{nome:'Differences',ic:'👀',n:40,say:"Find the differences!"}
};
function tela(titulo,corpo,voltar,extra=''){
el.classList.add('on');
el.innerHTML=`<div class="j-top"><button class="j-back" aria-label="Back"><i>←</i><small>Back</small></button><b>${titulo}</b><span class="j-info">${extra}</span></div><div class="j-body">${corpo}</div>`;
$('.j-back').onclick=voltar;
}
/* Find Uni: nível 1 vai até a fase 60 e nível 2 da 61 em diante */
let abaA=0;
function mapa(g){
parar();const J=JOGOS[g];
const feitas=prog()[g]||{};
let livre=1;while(feitas[livre])livre++;
let h='';
const dois=g==='acha',nv=dois?(abaA=livre>60?abaA||2:1):0,de=nv===2?61:1,ate=nv===1?60:J.n;
for(let i=de;i<=ate;i++){const s=feitas[i]||0,ok=i<=livre;
h+=`<button class="j-fase ${ok?'':'lock'} ${i===livre?'agora':''}" data-n="${i}"><b>${ok?i:'🔒'}</b><small>${'⭐'.repeat(s)}</small></button>`}
tela(`${J.ic} ${J.nome}`,`<div class="j-mapa">${dois?topoAcha(livre,feitas):''}${h}</div>`,fechar);
if(g==='acha')ligaTopo(livre);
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
const CENAS={"praia":[[208,782,285,854,246,818,"chapeu",[215,798,272,854],[219,808,266,855]],[548,149,632,230,590,189,"surpresa",[559,167,623,230],[566,178,619,227]],[1034,69,1137,156,1085,112,"inclina",[1049,87,1128,157],[1058,100,1122,156]],[546,401,608,484,577,442,"espia",[557,411,608,478],[566,418,609,478]],[546,707,630,786,588,746,"chapeu",[554,725,623,785],[571,737,618,776]],[1270,399,1345,473,1307,436,"surpresa",[1276,416,1333,470],[1280,426,1327,464]],[940,184,1043,271,991,227,"inclina",[949,202,1028,271],[955,214,1019,271]],[1353,29,1431,128,1392,78,"inclina",[1368,42,1431,117],[1381,50,1431,108]],[582,492,694,571,638,531,"espia",[591,509,678,571],[595,523,666,567]],[1172,866,1256,986,1214,926,"espia",[1189,875,1256,967],[1202,881,1256,955]],[227,63,300,165,263,114,"espia",[233,77,286,156],[234,85,275,149]],[815,834,892,942,853,888,"surpresa",[815,845,875,927],[815,850,863,917]],[1128,235,1213,314,1170,274,"surpresa",[1139,254,1203,310],[1147,265,1199,308]],[236,173,356,237,296,205,"espia",[256,186,347,231],[272,197,342,240]],[830,592,905,652,867,622,"surpresa",[836,606,888,651],[840,616,882,651]]],"cidade":[[37,614,110,700,73,657,"inclina",[52,627,113,695],[64,634,107,689]],[1184,350,1266,464,1225,407,"espia",[1202,363,1266,450],[1214,371,1263,436]],[322,535,393,643,357,589,"fone",[335,542,390,624],[346,546,389,613]],[1044,91,1113,213,1078,152,"fone",[1059,99,1112,182],[1071,104,1112,172]],[1182,169,1276,264,1229,216,"surpresa",[1191,190,1262,264],[1196,206,1254,264]],[367,434,455,498,411,466,"fone",[374,447,437,495],[379,457,434,500]],[376,248,456,333,416,290,"inclina",[376,260,440,326],[385,267,428,319]],[102,700,226,773,164,736,"espia",[112,716,201,773],[118,727,189,773]],[659,592,769,674,714,633,"fone",[668,609,750,674],[674,621,741,675]],[960,434,1010,514,985,474,"surpresa",[962,445,998,499],[962,451,990,496]],[670,828,752,896,711,862,"fone",[676,842,747,898],[681,852,737,894]],[1099,443,1181,535,1140,489,"inclina",[1099,456,1164,527],[1099,464,1151,521]],[746,106,826,217,786,161,"espia",[765,115,826,200],[779,121,826,190]],[883,864,977,944,930,904,"inclina",[891,884,962,942],[897,897,949,942]],[385,803,473,887,429,845,"surpresa",[394,824,460,887],[398,837,452,887]]],"disco":[[781,575,855,683,818,629,"fone",[794,582,855,664],[805,586,854,653]],[838,473,951,568,894,520,"inclina",[848,496,937,569],[854,512,921,565]],[1397,243,1496,318,1446,280,"surpresa",[1411,259,1487,317],[1419,271,1481,317]],[187,570,268,674,227,622,"espia",[204,583,268,669],[216,591,266,666]],[754,352,861,435,807,393,"fone",[769,371,851,435],[778,383,845,428]],[611,808,692,893,651,850,"inclina",[611,820,676,886],[615,827,664,880]],[1384,840,1458,948,1421,894,"surpresa",[1398,852,1458,934],[1409,857,1458,924]],[1290,421,1355,504,1322,462,"espia",[1300,431,1355,501],[1310,438,1355,490]],[847,81,936,161,891,121,"fone",[854,99,922,161],[859,112,914,155]],[1109,318,1193,394,1151,356,"surpresa",[1116,335,1180,394],[1120,345,1172,389]],[1082,532,1197,612,1139,572,"espia",[1091,549,1178,611],[1095,563,1142,602]],[631,535,695,650,663,592,"fone",[644,546,695,634],[653,553,695,625]],[1042,637,1124,756,1083,696,"surpresa",[1057,648,1124,738],[1070,655,1124,729]],[921,820,1008,941,964,880,"fone",[922,829,991,932],[922,835,978,919]],[440,511,517,633,478,572,"fone",[455,519,517,612],[467,524,507,592]],[1380,533,1474,625,1427,579,"inclina",[1394,554,1466,625],[1402,569,1460,625]],[1364,94,1431,170,1397,132,"inclina",[1369,104,1418,162],[1369,110,1408,156]],[401,194,474,283,437,238,"inclina",[414,207,469,275],[425,214,467,269]],[1015,152,1097,244,1056,198,"inclina",[1031,164,1095,234],[1044,172,1095,229]]],"espaco":[[1059,614,1125,730,1092,672,"astro",[1059,625,1112,683],[1059,631,1103,676]],[1341,566,1425,644,1383,605,"astro",[1350,584,1414,644],[1354,595,1407,645]],[244,810,323,876,283,843,"astro",[252,825,313,874],[247,833,305,879]],[1154,794,1216,910,1185,852,"astro",[1154,805,1201,893],[1151,811,1191,875]],[902,176,970,278,936,227,"astro",[909,186,957,243],[910,192,948,234]],[1419,651,1500,767,1459,709,"astro",[1422,662,1482,750],[1426,669,1470,739]],[171,657,241,750,206,703,"astro",[171,667,227,738],[171,672,217,730]],[982,663,1046,755,1014,709,"astro",[995,673,1046,748],[1005,678,1046,730]],[355,202,423,315,389,258,"astro",[368,212,423,299],[378,217,423,288]],[334,598,432,682,383,640,"astro",[344,618,419,682],[351,631,401,674]],[460,620,527,718,493,669,"astro",[467,629,514,706],[470,634,503,688]],[150,314,221,430,185,372,"astro",[151,325,206,413],[151,331,196,403]],[0,236,81,308,40,272,"astro",[0,252,71,308],[11,263,64,302]],[1371,798,1446,915,1408,856,"astro",[1386,809,1443,906],[1398,815,1438,892]],[955,777,1050,853,1002,815,"astro",[965,793,1038,852],[972,804,1031,851]],[139,103,220,180,179,141,"astro",[149,121,210,180],[157,133,204,176]]],"sorvete":[[661,909,743,1024,702,966,"surpresa",[678,922,743,1024],[691,930,743,1023]],[1041,524,1135,589,1088,556,"inclina",[1050,537,1123,588],[1056,547,1117,588]],[893,163,973,283,933,223,"espia",[893,177,956,256],[893,185,944,248]],[1228,412,1302,532,1265,472,"chef",[1243,425,1302,511],[1253,432,1302,507]],[358,88,467,186,412,137,"inclina",[368,111,451,186],[374,127,440,186]],[1432,865,1536,963,1484,914,"espia",[1443,889,1536,963],[1449,905,1536,963]],[1362,94,1458,178,1410,136,"inclina",[1370,113,1445,178],[1376,125,1437,174]],[1434,250,1507,333,1470,291,"inclina",[1434,261,1493,326],[1434,267,1482,319]],[693,176,753,284,723,230,"espia",[706,187,753,270],[716,194,760,260]],[574,774,645,853,609,813,"inclina",[577,784,630,844],[579,790,620,839]],[887,875,957,967,922,921,"espia",[887,885,943,955],[887,892,932,944]],[1362,340,1459,432,1410,386,"surpresa",[1370,362,1444,427],[1375,378,1436,426]]],"escola":[[1311,282,1384,381,1347,331,"inclina",[1313,296,1369,370],[1313,304,1356,365]],[1183,51,1282,126,1232,88,"fone",[1192,66,1268,123],[1197,76,1258,123]],[659,433,718,536,688,484,"fone",[659,444,707,522],[659,450,697,513]],[397,23,479,124,438,73,"surpresa",[397,35,462,149],[397,43,449,125]],[1348,197,1432,269,1390,233,"surpresa",[1359,212,1423,269],[1366,221,1419,269]],[1091,383,1180,477,1135,430,"inclina",[1091,396,1160,466],[1091,404,1146,460]],[1322,89,1397,192,1359,140,"espia",[1322,101,1382,180],[1322,108,1371,166]],[370,530,453,644,411,587,"espia",[388,543,453,630],[400,551,446,616]],[792,215,871,323,831,269,"fone",[808,222,863,304],[820,226,863,293]],[286,74,347,163,316,118,"inclina",[299,87,359,155],[310,94,359,149]],[886,63,976,146,931,104,"surpresa",[894,82,965,146],[898,93,956,146]],[481,430,556,550,518,490,"espia",[495,443,556,535],[506,451,556,526]]],"bale":[[555,731,645,850,600,790,"surpresa",[555,742,626,832],[555,749,612,822]],[711,408,783,496,747,452,"inclina",[711,420,770,488],[712,427,759,482]],[659,722,742,829,700,775,"surpresa",[676,733,742,814],[688,738,742,804]],[1263,768,1339,856,1301,812,"inclina",[1263,780,1324,848],[1264,787,1312,842]],[1052,396,1145,471,1098,433,"bailarina",[1062,411,1133,471],[1064,421,1125,469]],[886,72,979,155,932,113,"surpresa",[894,91,965,155],[898,102,956,155]],[1006,243,1094,337,1050,290,"inclina",[1009,256,1074,328],[1009,264,1060,322]],[1400,532,1515,614,1457,573,"espia",[1419,550,1506,614],[1432,563,1502,614]],[454,123,562,208,508,165,"bailarina",[465,141,547,208],[470,154,538,204]],[1059,130,1156,227,1107,178,"surpresa",[1073,152,1147,221],[1081,168,1142,221]],[1296,615,1378,700,1337,657,"inclina",[1312,627,1378,692],[1325,634,1377,686]],[1189,597,1267,678,1228,637,"surpresa",[1196,616,1255,674],[1200,629,1248,669]],[579,331,676,428,627,379,"surpresa",[593,353,667,428],[601,369,662,428]]],"mercado":[[698,746,775,860,736,803,"chef",[714,755,775,814],[726,760,775,811]],[1430,233,1505,306,1467,269,"surpresa",[1436,250,1493,303],[1440,260,1487,299]],[802,481,873,557,837,519,"inclina",[815,491,873,549],[825,498,869,544]],[708,600,792,719,750,659,"espia",[709,608,776,700],[709,614,762,689]],[260,704,379,798,319,751,"chef",[273,725,360,798],[282,738,353,798]],[212,337,296,455,254,396,"surpresa",[227,348,296,438],[240,355,292,429]],[1426,693,1527,770,1476,731,"chef",[1438,709,1515,770],[1445,718,1508,770]],[885,640,956,735,920,687,"surpresa",[885,649,943,722],[885,654,933,713]],[635,118,698,213,666,165,"chef",[645,129,698,204],[654,136,698,201]],[16,343,136,420,76,381,"espia",[36,359,127,417],[48,370,122,413]],[696,903,778,1006,737,954,"espia",[696,917,760,996],[695,925,747,989]],[331,238,409,306,370,272,"surpresa",[342,255,401,305],[349,265,397,304]],[1252,754,1326,830,1289,792,"inclina",[1253,764,1310,822],[1255,770,1299,816]],[666,359,756,431,711,395,"inclina",[674,375,742,431],[679,385,733,430]],[909,465,987,536,948,500,"surpresa",[916,479,975,535],[920,489,967,534]]],"festa":[[755,890,847,967,801,928,"fone",[772,907,841,965],[779,917,835,965]],[254,609,343,704,298,656,"inclina",[273,622,343,694],[287,630,343,689]],[9,700,81,823,45,761,"surpresa",[23,712,81,807],[34,717,81,794]],[1263,717,1336,800,1299,758,"inclina",[1277,727,1333,792],[1289,734,1332,787]],[541,638,637,715,589,676,"fone",[550,657,622,711],[556,670,612,709]],[146,695,207,791,176,743,"espia",[147,705,196,778],[148,712,187,772]],[435,633,484,711,459,672,"fone",[437,644,476,708],[437,650,467,704]],[71,869,171,949,121,909,"fone",[87,886,169,949],[96,898,157,949]],[951,168,1076,241,1013,204,"espia",[972,183,1067,241],[985,194,1062,241]],[1215,317,1300,436,1257,376,"surpresa",[1233,328,1300,418],[1247,335,1300,407]],[728,728,786,838,757,783,"fone",[728,740,775,825],[728,747,767,816]],[1355,382,1439,481,1397,431,"inclina",[1355,396,1421,470],[1355,404,1407,465]]],"parque":[[472,754,545,843,508,798,"inclina",[485,767,545,835],[496,774,544,829]],[568,77,656,196,612,136,"surpresa",[586,88,656,178],[600,95,656,169]],[1177,686,1295,757,1236,721,"parque",[1197,701,1281,757],[1201,710,1274,758]],[744,516,821,615,782,565,"espia",[760,528,821,606],[771,534,821,597]],[90,914,152,1024,121,969,"inclina",[94,925,140,1021],[94,931,130,1009]],[347,874,417,965,382,919,"surpresa",[360,887,416,989],[369,893,415,968]],[639,777,749,853,694,815,"parque",[657,794,736,853],[664,807,729,853]],[401,210,475,330,438,270,"espia",[415,223,474,315],[426,231,474,306]],[464,852,533,976,498,914,"inclina",[467,863,521,958],[467,869,510,946]],[1282,765,1363,857,1322,811,"inclina",[1280,776,1346,847],[1286,784,1333,842]],[295,503,369,623,332,563,"espia",[296,517,355,609],[297,525,344,600]],[1199,892,1296,974,1247,933,"surpresa",[1214,908,1287,973],[1230,920,1282,971]],[665,275,760,347,712,311,"chapeu",[677,291,750,346],[684,302,744,338]]],"mar":[[289,575,357,661,323,618,"mergulho",[301,586,357,652],[311,593,357,647]],[435,888,506,975,470,931,"mergulho",[435,900,492,965],[436,907,481,960]],[894,645,967,739,930,692,"mergulho",[894,656,953,728],[894,663,942,722]],[648,423,746,498,697,460,"mergulho",[655,439,737,504],[660,450,727,494]],[1435,488,1507,575,1471,531,"mergulho",[1439,500,1493,565],[1440,507,1482,560]],[1322,471,1400,565,1361,518,"mergulho",[1337,484,1395,555],[1348,490,1392,549]],[923,820,985,897,954,858,"mergulho",[933,831,983,889],[942,837,978,885]],[1346,774,1412,850,1379,812,"mergulho",[1346,784,1399,843],[1346,791,1389,838]],[885,365,993,448,939,406,"mergulho",[902,386,984,447],[913,399,979,447]],[540,560,602,637,571,598,"mergulho",[550,571,599,629],[559,577,597,625]],[832,14,927,94,879,54,"mergulho",[838,31,911,94],[842,42,901,94]],[125,599,245,694,185,646,"mergulho",[133,620,224,694],[138,633,212,694]],[422,568,493,655,457,611,"mergulho",[423,580,479,645],[428,587,468,640]],[49,135,126,221,87,178,"mergulho",[64,147,126,212],[76,154,126,207]],[1008,296,1116,376,1062,336,"mergulho",[1015,312,1097,376],[1020,323,1087,376]],[707,320,769,397,738,358,"mergulho",[717,331,767,389],[726,337,766,385]],[41,475,113,561,77,518,"mergulho",[55,486,108,552],[66,493,102,547]],[487,334,552,410,519,372,"mergulho",[490,344,539,403],[492,351,529,398]]],"castelo":[[1356,292,1431,364,1393,328,"princesa",[1361,306,1418,364],[1364,316,1411,363]],[868,383,940,484,904,433,"surpresa",[868,395,923,489],[869,403,910,466]],[538,801,601,884,569,842,"espia",[548,811,601,881],[558,818,597,870]],[405,735,485,855,445,795,"surpresa",[423,747,492,853],[436,754,483,840]],[648,400,730,519,689,459,"espia",[655,408,714,500],[655,414,700,489]],[950,109,1017,218,983,163,"espia",[952,121,1004,203],[952,128,994,195]],[810,539,866,648,838,593,"princesa",[810,549,857,637],[810,554,848,622]],[829,658,911,734,870,696,"princesa",[835,675,898,724],[840,685,891,724]],[1089,294,1164,366,1126,330,"surpresa",[1096,311,1155,370],[1100,321,1148,361]],[1360,612,1448,690,1404,651,"princesa",[1370,629,1437,690],[1376,640,1429,688]],[597,126,670,221,633,173,"surpresa",[612,136,670,209],[624,141,670,200]],[986,393,1064,465,1025,429,"princesa",[993,408,1052,460],[998,418,1047,456]],[1237,564,1332,643,1284,603,"princesa",[1247,580,1320,643],[1252,591,1312,643]],[588,277,672,361,630,319,"surpresa",[599,297,663,360],[606,310,659,359]],[329,262,411,343,370,302,"princesa",[335,281,400,340],[340,294,391,338]],[81,248,201,325,141,286,"espia",[90,264,181,325],[95,275,169,325]],[345,532,417,655,381,593,"princesa",[358,540,417,639],[370,545,416,625]]],"fadas":[[631,803,692,908,661,855,"fada",[643,813,692,892],[653,823,692,883]],[1313,434,1390,523,1351,478,"inclina",[1328,447,1387,515],[1340,454,1387,508]],[1059,394,1133,483,1096,438,"inclina",[1074,407,1133,475],[1086,414,1133,469]],[1000,621,1062,715,1031,668,"fada",[1012,631,1062,709],[1022,637,1058,680]],[381,691,470,784,425,737,"inclina",[400,702,470,774],[414,710,470,769]],[1361,591,1478,665,1419,628,"espia",[1370,607,1461,668],[1375,618,1449,664]],[731,31,816,102,773,66,"fada",[737,50,801,100],[741,64,791,100]],[34,628,137,730,85,679,"inclina",[49,652,128,730],[58,669,122,728]],[668,697,754,790,711,743,"fada",[675,719,741,790],[679,734,733,790]],[844,103,927,206,885,154,"espia",[844,117,909,196],[850,125,896,189]],[102,264,196,341,149,302,"surpresa",[115,279,186,337],[123,291,181,337]],[1391,385,1476,460,1433,422,"fada",[1397,404,1461,460],[1401,418,1454,460]],[1373,135,1450,220,1411,177,"inclina",[1387,147,1449,212],[1399,154,1448,207]]],"dinos":[[543,803,624,895,583,849,"inclina",[543,816,607,886],[542,824,594,882]],[1401,248,1521,325,1461,286,"espia",[1410,264,1498,325],[1415,275,1483,325]],[480,445,572,533,526,489,"chapeu",[488,465,559,533],[496,477,553,533]],[597,346,722,436,659,391,"espia",[607,367,702,431],[613,380,693,430]],[844,124,941,212,892,168,"chapeu",[857,145,931,212],[863,159,924,208]],[85,526,169,607,127,566,"surpresa",[97,545,161,604],[105,558,157,602]],[1361,463,1420,578,1390,520,"chapeu",[1370,474,1419,561],[1379,479,1419,551]],[810,756,887,849,848,802,"espia",[826,768,887,846],[837,774,886,837]],[1201,671,1291,747,1246,709,"inclina",[1215,687,1283,745],[1224,697,1278,743]],[865,434,953,504,909,469,"surpresa",[874,450,940,504],[878,459,932,504]],[1402,715,1467,797,1434,756,"espia",[1402,725,1456,793],[1408,732,1446,783]],[209,35,287,111,248,73,"surpresa",[216,54,275,111],[220,67,268,110]],[1144,540,1231,659,1187,599,"espia",[1145,548,1215,640],[1147,554,1201,629]]],"doces":[[743,481,819,557,781,519,"inclina",[759,491,818,549],[770,497,818,544]],[1191,159,1271,278,1231,218,"chef",[1191,174,1254,263],[1191,182,1241,254]],[1238,368,1305,456,1271,412,"inclina",[1240,380,1290,448],[1242,387,1278,442]],[1060,165,1135,261,1097,213,"surpresa",[1076,175,1135,260],[1087,180,1135,249]],[666,585,774,669,720,627,"chef",[691,604,757,663],[695,617,749,662]],[912,26,983,121,947,73,"surpresa",[924,36,975,109],[935,41,972,100]],[700,234,766,307,733,270,"inclina",[703,244,754,304],[704,250,745,299]],[960,261,1046,333,1003,297,"chef",[969,274,1022,324],[975,285,1028,324]],[284,181,343,256,313,218,"inclina",[300,192,341,247],[311,198,341,242]],[1100,636,1212,733,1156,684,"chef",[1114,659,1199,733],[1122,674,1192,732]],[1058,508,1135,596,1096,552,"inclina",[1058,520,1120,588],[1066,527,1108,582]],[516,340,586,460,551,400,"surpresa",[530,351,586,443],[540,357,586,432]],[111,774,197,857,154,815,"chef",[122,792,189,857],[129,806,183,857]]],"circo":[[659,171,756,268,707,219,"surpresa",[675,193,747,268],[681,209,742,268]],[424,665,490,769,457,717,"bailarina",[435,674,490,753],[445,680,487,738]],[539,663,628,757,583,710,"inclina",[539,676,608,748],[544,684,594,742]],[1109,406,1179,510,1144,458,"bailarina",[1123,415,1179,493],[1134,421,1179,485]],[1111,894,1180,973,1145,933,"inclina",[1115,904,1165,964],[1118,910,1155,958]],[551,759,626,864,588,811,"espia",[566,767,626,850],[577,774,626,841]],[791,380,860,475,825,427,"surpresa",[798,389,847,462],[798,394,837,453]],[346,19,436,95,391,57,"inclina",[354,35,422,95],[359,45,413,89]],[889,266,980,386,934,326,"espia",[909,275,975,367],[923,281,972,355]],[1008,744,1095,812,1051,778,"bailarina",[1020,756,1086,812],[1027,766,1081,812]],[997,569,1072,668,1034,618,"inclina",[1015,582,1071,657],[1029,590,1071,651]],[792,666,858,761,825,713,"surpresa",[807,676,859,749],[819,681,855,740]],[100,885,194,972,147,928,"inclina",[114,904,186,971],[122,917,180,970]],[521,415,586,497,553,456,"espia",[521,425,575,493],[526,432,565,483]]],"gelo":[[1135,419,1200,515,1167,467,"neve",[1148,429,1200,504],[1157,436,1200,502]],[1100,690,1172,810,1136,750,"neve",[1100,697,1158,788],[1100,700,1147,775]],[1425,584,1523,665,1474,624,"neve",[1432,600,1508,665],[1437,612,1499,665]],[774,673,837,795,805,734,"neve",[785,681,837,774],[795,685,837,761]],[564,124,646,199,605,161,"neve",[578,139,639,198],[584,150,636,199]],[1363,246,1453,328,1408,287,"neve",[1376,264,1444,327],[1385,276,1439,323]],[184,89,275,177,229,133,"neve",[191,110,262,177],[198,125,254,178]],[300,313,366,435,333,374,"neve",[314,321,366,414],[325,325,366,401]],[1252,272,1313,374,1282,323,"neve",[1252,279,1301,362],[1252,286,1291,351]],[407,753,463,854,435,803,"neve",[407,763,453,858],[408,769,445,847]],[46,808,91,891,68,849,"neve",[58,816,91,878],[66,821,91,869]],[118,714,178,827,148,770,"neve",[128,726,178,825],[137,733,178,818]],[932,418,988,529,960,473,"neve",[932,426,977,512],[932,433,969,502]],[550,414,610,513,580,463,"neve",[560,426,610,505],[569,433,610,502]],[653,417,712,517,682,467,"neve",[653,426,701,502],[656,432,692,491]],[828,424,887,499,857,461,"neve",[840,433,887,495],[848,439,887,493]],[246,801,329,883,287,842,"neve",[256,820,318,883],[260,832,311,883]]],"natal":[[451,698,533,819,492,758,"natal",[451,708,516,799],[453,713,504,788]],[24,656,111,746,67,701,"neve",[31,677,100,746],[37,692,93,746]],[0,858,90,925,45,891,"natal",[7,870,77,925],[13,880,70,917]],[652,493,716,592,684,542,"neve",[663,506,716,589],[673,512,715,579]],[870,633,943,755,906,694,"neve",[884,641,943,734],[895,645,943,721]],[366,533,439,655,402,594,"neve",[380,541,439,634],[391,545,439,621]],[440,185,516,304,478,244,"natal",[455,194,516,286],[466,200,515,248]],[596,395,702,476,649,435,"natal",[602,411,688,476],[608,422,678,473]],[780,641,870,717,825,679,"neve",[792,656,862,717],[800,665,858,717]],[787,178,872,252,829,215,"neve",[805,194,864,252],[806,205,859,253]],[339,418,389,501,364,459,"neve",[339,426,378,492],[334,433,370,502]],[1261,252,1316,340,1288,296,"neve",[1266,263,1303,326],[1263,269,1294,330]],[1131,435,1242,510,1186,472,"natal",[1142,451,1227,510],[1150,462,1218,516]],[530,64,582,175,556,119,"neve",[538,73,582,158],[545,79,578,118]]],"nuvens":[[843,181,937,275,890,228,"inclina",[851,203,923,274],[857,218,915,269]],[1339,518,1398,603,1368,560,"fada",[1349,528,1398,603],[1358,535,1398,601]],[97,165,153,252,125,208,"princesa",[106,174,153,251],[114,180,153,252]],[1081,472,1206,546,1143,509,"espia",[1090,488,1185,546],[1095,499,1169,546]],[397,313,495,390,446,351,"inclina",[412,329,487,382],[421,339,481,382]],[517,55,585,147,551,101,"espia",[517,65,571,138],[522,72,561,132]],[1387,344,1470,423,1428,383,"inclina",[1399,361,1462,423],[1406,371,1457,413]],[571,594,649,667,610,630,"fada",[578,608,636,663],[581,618,630,655]],[1107,306,1189,378,1148,342,"princesa",[1119,320,1182,378],[1126,330,1177,377]],[853,759,959,832,906,795,"inclina",[870,776,949,832],[878,788,943,832]],[1248,881,1327,948,1287,914,"fada",[1260,898,1320,948],[1267,910,1316,948]],[839,621,898,695,868,658,"princesa",[851,632,898,688],[860,637,898,687]],[652,74,729,145,690,109,"fada",[658,88,717,139],[662,98,710,137]],[734,95,812,167,773,131,"princesa",[745,111,804,162],[750,120,799,160]],[374,114,477,211,425,162,"inclina",[389,138,468,204],[398,155,462,204]]],"desfile":[[156,294,232,383,194,338,"inclina",[171,307,232,375],[183,314,231,369]],[1105,665,1175,776,1140,720,"surpresa",[1118,675,1175,748],[1128,680,1175,749]],[323,754,391,843,357,798,"inclina",[336,767,391,835],[347,774,390,829]],[1421,435,1513,515,1467,475,"princesa",[1435,453,1504,513],[1442,466,1499,518]],[1276,440,1348,519,1312,479,"inclina",[1291,450,1347,511],[1302,456,1344,506]],[889,654,962,730,925,692,"inclina",[888,664,946,722],[889,670,935,716]],[767,622,819,746,793,684,"princesa",[775,632,819,726],[783,638,819,715]],[1190,781,1254,864,1222,822,"espia",[1200,791,1254,854],[1210,798,1254,850]],[885,111,961,204,923,157,"inclina",[901,122,962,194],[914,130,961,188]],[1023,850,1108,927,1065,888,"princesa",[1040,869,1102,923],[1047,882,1095,923]],[751,182,829,263,790,222,"surpresa",[762,201,821,263],[770,214,817,263]],[794,842,872,910,833,876,"princesa",[806,858,864,904],[811,867,858,904]],[350,872,425,952,387,912,"surpresa",[356,891,413,952],[360,904,407,950]],[993,116,1048,240,1020,178,"princesa",[993,126,1036,219],[994,132,1027,208]]]};
const DIFS={"1":[[0,101,81,55,49,1],[1,491,305,41,51,1],[2,429,309,21,26,1],[3,516,162,68,43,1],[4,295,5,145,67,1],[5,46,46,50,49,0],[6,182,86,126,91,0],[7,586,109,54,165,0],[8,510,163,63,35,0],[9,326,339,61,60,0]],"2":[[0,146,41,85,93,1],[1,133,142,70,84,1],[2,536,154,85,85,1],[3,572,12,19,29,1],[4,513,65,31,19,1],[5,151,48,74,79,0],[6,139,148,58,71,0],[7,23,297,96,88,0],[8,650,296,95,86,0],[9,662,392,81,54,0],[10,27,395,81,56,0],[11,338,221,104,75,0]],"3":[[0,516,46,48,48,1],[1,44,310,38,38,1],[2,612,309,38,30,1],[3,542,183,78,86,1],[4,274,450,54,52,1],[5,579,47,46,51,1],[6,675,133,32,27,0],[7,633,185,115,86,0],[8,459,169,79,29,0],[9,237,383,54,45,0],[10,12,402,146,93,0],[11,508,416,81,50,0],[12,590,416,79,50,0],[13,669,415,77,51,0]],"4":[[0,0,302,51,51,1],[1,711,401,57,53,1],[2,23,460,70,48,1],[3,659,118,38,18,1],[4,687,269,71,57,1],[5,284,180,44,48,1],[6,530,294,84,84,0],[7,624,312,86,84,0],[8,65,25,69,64,0]],"5":[[0,500,143,76,100,1],[1,32,371,57,52,1],[2,418,143,76,100,1],[3,0,330,57,61,1],[4,419,94,76,34,0],[5,594,86,76,42,0],[6,507,142,60,29,0],[7,666,142,61,29,0],[8,669,262,82,74,0],[9,666,369,70,82,0],[10,510,427,150,69,0]],"6":[[0,239,6,76,70,1],[1,424,3,111,94,1],[2,194,435,101,56,1],[3,225,307,52,48,1],[4,409,423,250,80,1],[5,676,10,71,50,1],[6,50,146,44,97,1],[7,430,8,99,84,0],[8,52,59,89,54,0],[9,81,148,37,91,0],[10,577,332,87,86,0],[11,229,311,44,42,0],[12,19,346,177,71,0]],"7":[[0,422,121,72,73,1],[1,370,22,102,96,1],[2,484,29,75,38,1],[3,703,171,56,47,1],[4,11,213,60,51,1],[5,475,274,106,77,1],[6,483,431,83,48,0],[7,17,423,76,71,0],[8,13,290,78,67,0]],"8":[[0,369,311,35,35,1],[1,366,350,35,36,1],[2,475,235,67,71,1],[3,207,1,115,51,1],[4,635,105,47,47,0],[5,643,69,24,23,1],[6,424,18,72,38,1],[7,88,77,63,57,0],[8,652,183,61,56,0],[9,363,211,47,27,0],[10,519,458,82,54,0]],"9":[[0,7,408,51,49,1],[1,52,443,51,47,1],[2,672,397,50,48,1],[3,502,108,78,120,1],[4,537,346,53,77,1],[5,123,186,55,30,0],[6,400,279,86,49,0],[7,512,239,93,60,0],[8,618,371,116,90,0],[9,668,346,59,29,0]],"10":[[0,41,99,128,109,1],[1,91,217,124,101,1],[2,159,357,80,40,1],[3,9,312,147,61,1],[4,679,0,20,23,1],[5,618,56,27,17,1],[6,46,105,117,98,0],[7,96,223,106,88,0],[8,623,173,89,89,0],[9,529,218,88,88,0],[10,268,380,183,78,0]],"11":[[0,505,13,67,62,1],[1,622,13,81,83,1],[2,577,75,37,34,1],[3,713,15,38,35,1],[4,66,266,46,41,1],[5,264,398,42,37,1],[6,62,310,30,40,1],[7,352,0,59,55,0],[8,301,103,34,32,0],[9,510,123,35,33,0],[10,649,244,95,114,0],[11,252,369,66,78,0],[12,426,231,98,94,0],[13,547,348,59,39,0]],"12":[[0,79,77,65,60,1],[1,412,83,69,66,1],[2,494,111,61,54,1],[3,434,173,62,123,1],[4,228,297,99,90,1],[5,150,465,36,36,1],[6,584,465,35,36,1],[7,667,186,63,57,1],[8,224,465,38,39,1],[9,234,303,87,79,0],[10,81,81,57,54,0],[11,672,192,53,47,0],[12,440,245,50,46,0],[13,55,424,80,72,0],[14,494,424,79,72,0],[15,52,184,114,48,0],[16,0,107,55,55,0]],"13":[[0,518,64,68,68,1],[1,215,28,42,42,1],[2,144,98,41,39,1],[3,467,141,49,48,1],[4,483,351,30,31,1],[5,5,214,44,44,1],[6,731,101,29,31,1],[7,327,304,31,32,1],[8,314,4,76,76,0],[9,604,30,84,47,0],[10,623,100,48,46,0],[11,11,219,32,34,0],[12,24,259,46,87,0],[13,35,391,68,35,0],[14,571,400,167,50,0]],"14":[[0,517,15,75,46,1],[1,487,63,84,42,1],[2,573,67,129,118,1],[3,242,455,113,53,1],[4,363,475,41,25,1],[5,520,122,32,32,1],[6,474,99,27,29,1],[7,434,44,33,34,1],[8,404,382,129,107,0],[9,286,389,77,56,0],[10,522,20,65,37,0],[11,163,420,84,63,0],[12,504,290,123,79,0],[13,608,189,87,142,0]],"15":[[0,242,7,115,49,1],[1,115,58,83,76,1],[2,372,20,38,30,1],[3,511,17,39,35,1],[4,476,121,22,30,1],[5,435,69,27,32,1],[6,543,315,47,42,1],[7,407,265,113,132,0],[8,535,139,37,31,0],[9,488,46,58,49,0],[10,414,17,69,52,0],[11,613,406,61,60,0],[12,32,425,103,62,0]],"16":[[0,253,4,223,111,1],[1,495,286,84,48,1],[2,504,145,42,60,1],[3,558,142,27,27,1],[4,285,191,44,46,1],[5,674,280,61,113,0],[6,574,377,91,53,0],[7,59,54,43,40,0],[8,681,85,34,37,0],[9,707,78,34,34,0]],"17":[[0,292,19,61,61,1],[1,18,229,51,49,1],[2,69,459,48,41,1],[3,314,458,49,41,1],[4,695,459,41,34,1],[5,487,454,40,32,1],[6,109,7,105,92,0],[7,37,51,94,93,0],[8,566,56,81,86,0],[9,655,47,90,106,0],[10,210,441,53,38,0],[11,559,432,79,44,0],[12,296,18,51,52,0],[13,352,29,54,50,0]],"18":[[0,346,24,89,86,1],[1,713,102,45,45,1],[2,430,259,57,51,1],[3,405,305,50,43,1],[4,109,341,46,39,1],[5,633,31,37,31,1],[6,680,167,42,48,0],[7,469,213,84,50,0],[8,514,263,47,31,0],[9,392,148,60,61,0],[10,610,389,89,56,0],[11,108,420,83,79,0]],"19":[[0,431,453,58,48,1],[1,13,428,35,41,1],[2,90,382,28,29,1],[3,463,398,31,31,1],[4,380,67,29,29,1],[5,68,210,34,36,1],[6,529,211,37,46,1],[7,53,2,55,48,0],[8,315,37,37,34,0],[9,168,290,71,57,0],[10,104,423,77,28,0],[11,502,226,34,26,0],[12,560,292,89,51,0],[13,175,440,71,61,0]],"20":[[0,483,0,139,55,1],[1,597,454,43,43,1],[2,719,461,49,45,1],[3,87,8,52,30,1],[4,669,6,59,32,1],[5,425,238,91,102,0],[6,14,452,63,59,1],[7,178,58,72,69,0],[8,223,137,52,61,0],[9,373,17,54,37,0],[10,451,50,52,38,0],[11,34,185,54,53,0],[12,167,373,42,47,0]]};
const comClasse=c=>{el.classList.add(c);limpar.push(()=>el.classList.remove(c))};
const conta=(q,ic)=>`<button class="a-dica" aria-label="Help">💡</button><span class="a-conta">${`<i>${ic}</i>`.repeat(q)}</span>`;
const marca=(cx,cy,d,cls)=>{const m=document.createElement('span');m.className=cls;m.style.cssText=`left:${cx}%;top:${cy}%;width:${d}%`;return m};
function aoMudar(f){const h=()=>f();addEventListener('resize',h);limpar.push(()=>removeEventListener('resize',h));f()}
/* ajuda: só quando a criança toca na lâmpada */
function ajuda(id,mostra){
/* a lâmpada fica parada: nada pisca nem aparece sozinho */
let usos=0;const lamp=$('.a-dica:not(.a-zoom)');
lamp.onclick=()=>{U.say("Look here!");usos+=mostra()};
return {usos:()=>usos}}
/* a cena só aparece com todas as imagens prontas; depois adianta as do próximo nível */
let adianta=[];
function junto(caixa,id,prox){caixa.classList.add('espera');
Promise.all([...caixa.querySelectorAll('img')].map(i=>i.decode().catch(()=>{}))).then(()=>{caixa.classList.remove('espera');if(id===vivo)adianta=prox.map(s=>{const i=new Image();i.src=s;return i})})}
const FALA_CENA={praia:"I'm at the beach!",disco:"I'm at the party!",festa:"I'm at the party!",cidade:"I'm in the city!",espaco:"I'm in space!",parque:"I'm at the park!",gelo:"I'm in the snow!",natal:"I'm in the snow!",mar:"I'm in the sea!",doces:"I'm in candy land!",fadas:"I'm in the garden!",tulipas:"I'm in the garden!",sereias:"I'm in the sea!",oficina:"I'm at the toy store!",veneza:"I'm at the party!",teatro:"I'm at the ballet!",piratas:"I'm on the pirate ship!",borboletas:"I'm with the butterflies!",estacao:"I'm at the train station!",colheita:"I'm on the farm!",musica:"I'm at the concert!"};
const CENAS2={"lanternas":[[[1159,877,1212,971],[1160,889,1225,1010]],[[216,698,273,766],[216,688,268,774]],[[247,866,334,934],[230,864,308,939]],[[791,713,851,821],[776,709,851,824]],[[58,741,116,825],[49,761,116,849]],[[761,254,804,306],[759,247,805,334]],[[169,917,219,990],[168,922,235,1024]],[[242,268,284,347],[243,271,304,363]],[[1126,606,1180,673],[1119,623,1180,708]],[[630,446,672,504],[621,434,667,523]],[[736,199,796,246],[728,200,783,246]],[[1315,700,1366,767],[1315,701,1399,828]],[[40,469,104,520],[21,467,95,519]],[[397,904,468,959],[415,902,481,964]],[[1081,706,1126,773],[1081,696,1129,786]],[[1371,708,1426,812],[1344,708,1426,833]],[[199,452,240,510],[198,442,246,540]],[[631,829,711,891],[608,822,712,892]],[[1168,782,1229,855],[1165,801,1230,906]],[[391,150,424,198],[385,143,424,217]],[[1051,876,1131,939],[1066,873,1146,939]],[[462,485,509,573],[462,488,533,591]],[[826,178,880,223],[810,174,872,223]],[[117,651,187,710],[136,651,198,711]],[[117,136,161,185],[118,129,161,191]],[[798,927,852,1024],[779,927,852,1024]],[[446,276,493,361],[433,274,492,366]],[[843,545,898,613],[840,563,894,632]],[[837,430,894,524],[837,433,902,524]],[[1025,275,1070,357],[1017,278,1065,366]],[[512,571,588,629],[476,566,568,637]],[[1191,558,1257,607],[1192,548,1268,602]],[[1069,445,1121,537],[1072,436,1124,526]],[[1451,37,1497,78],[1464,37,1506,86]],[[1343,504,1402,554],[1337,505,1408,553]]],"oficina":[[[1022,199,1067,237],[1005,191,1057,236]],[[1061,890,1110,972],[1056,882,1119,1003]],[[515,955,578,1024],[512,918,578,1024]],[[321,767,367,847],[296,776,369,883]],[[577,511,618,581],[564,506,618,577]],[[55,956,117,1024],[53,927,120,1024]],[[1133,825,1204,893],[1145,822,1249,893]],[[129,162,170,215],[127,142,167,218]],[[1240,866,1284,942],[1225,861,1284,942]],[[215,896,284,960],[233,885,322,962]],[[503,715,556,813],[503,702,554,773]],[[870,764,910,843],[872,768,943,876]],[[1292,506,1343,582],[1288,477,1343,561]],[[1343,644,1395,707],[1347,627,1396,691]],[[278,339,325,390],[277,316,317,377]],[[73,504,135,551],[71,499,135,551]],[[1032,275,1069,339],[1019,271,1067,334]],[[137,686,196,737],[99,681,175,740]],[[391,567,438,648],[375,571,438,683]],[[461,85,507,123],[459,82,506,123]],[[837,664,902,731],[849,663,924,724]],[[685,620,737,715],[690,597,742,704]],[[304,531,339,600],[304,522,352,601]],[[794,424,838,491],[794,420,848,491]],[[427,436,480,531],[424,408,478,514]],[[915,869,979,932],[895,869,967,926]],[[260,222,312,269],[236,222,298,267]],[[792,119,834,151],[777,113,838,151]],[[1306,371,1341,443],[1277,373,1341,470]],[[1240,757,1281,817],[1229,730,1277,802]]],"veneza":[[[1129,905,1180,995],[1129,914,1190,988]],[[259,609,333,717],[259,601,339,719]],[[1451,709,1500,798],[1452,717,1508,788]],[[1366,570,1436,673],[1366,562,1412,639]],[[524,513,582,581],[521,503,569,569]],[[424,586,476,676],[426,579,487,682]],[[162,303,216,386],[169,300,216,386]],[[694,439,740,529],[695,450,764,547]],[[69,121,112,205],[69,115,118,198]],[[734,163,781,238],[755,157,783,220]],[[1302,720,1354,789],[1290,732,1340,806]],[[1181,815,1267,878],[1167,808,1259,878]],[[813,176,856,235],[814,173,853,256]],[[1070,773,1144,834],[1094,783,1162,828]],[[370,864,443,915],[392,861,461,918]],[[814,673,865,776],[816,684,892,798]],[[668,845,742,934],[673,837,754,958]],[[591,889,638,1017],[587,903,638,978]],[[619,676,687,783],[642,667,687,749]],[[241,854,314,937],[256,843,314,925]],[[736,637,789,708],[726,654,776,736]],[[1361,284,1408,370],[1354,278,1408,360]],[[753,793,822,877],[758,789,822,908]],[[97,419,139,509],[97,438,148,525]],[[786,889,868,959],[801,892,886,957]],[[809,288,853,352],[786,298,851,389]],[[1278,103,1334,163],[1270,97,1334,188]],[[201,418,267,510],[206,414,267,518]],[[451,772,526,855],[473,763,528,842]],[[183,789,235,877],[183,803,244,881]],[[1009,545,1053,640],[996,563,1053,657]],[[77,217,121,303],[79,233,128,304]],[[209,65,249,119],[216,57,254,110]],[[731,353,780,431],[731,347,787,436]],[[1095,627,1160,676],[1081,634,1145,686]]],"tulipas":[[[105,892,187,958],[89,896,171,964]],[[537,188,579,264],[534,195,594,278]],[[203,879,266,965],[201,877,266,967]],[[1360,751,1416,850],[1357,726,1421,829]],[[1242,122,1293,198],[1245,116,1293,179]],[[1033,228,1074,289],[1033,227,1070,294]],[[1177,759,1232,858],[1177,767,1251,876]],[[312,841,377,926],[312,813,381,928]],[[800,636,860,703],[801,645,860,703]],[[642,722,698,811],[642,722,698,802]],[[100,687,163,790],[100,662,161,760]],[[1017,555,1070,622],[1025,551,1076,611]],[[1344,425,1388,488],[1344,426,1381,488]],[[234,747,293,843],[234,729,288,827]],[[1044,766,1103,860],[1044,765,1108,855]],[[1312,490,1361,588],[1312,468,1361,558]],[[353,947,419,1024],[351,939,419,1024]],[[117,37,150,86],[112,43,154,109]],[[824,864,891,980],[824,860,910,991]],[[1208,653,1284,715],[1172,654,1258,715]],[[474,747,542,793],[445,746,530,807]],[[1409,858,1480,920],[1415,863,1480,920]],[[810,748,879,803],[790,751,872,804]],[[1077,890,1145,952],[1093,881,1182,939]],[[606,471,654,563],[600,467,647,522]],[[364,438,425,484],[365,442,424,485]],[[656,216,702,289],[657,217,700,270]],[[425,838,508,906],[385,838,479,915]],[[589,841,661,905],[574,843,646,905]],[[237,143,283,218],[243,129,285,206]],[[1410,936,1459,1017],[1410,937,1460,1019]],[[918,329,967,400],[892,331,962,437]],[[784,369,842,419],[796,370,854,419]],[[533,390,579,457],[537,392,581,463]],[[1056,317,1112,362],[1045,315,1100,363]],[[1427,495,1499,551],[1429,500,1498,552]]],"sereias":[[[851,645,943,707],[838,646,906,707]],[[1417,935,1473,1015],[1424,935,1462,1017]],[[144,725,188,800],[125,736,187,814]],[[291,346,340,407],[293,347,339,410]],[[117,810,181,904],[115,783,182,884]],[[1008,735,1064,816],[1012,742,1071,850]],[[1359,81,1420,127],[1369,87,1418,133]],[[299,95,345,151],[284,101,336,184]],[[234,830,328,897],[254,831,329,897]],[[1168,882,1218,963],[1137,883,1215,1011]],[[508,795,565,876],[510,798,554,862]],[[464,889,563,961],[442,897,525,954]],[[1336,285,1405,334],[1341,289,1388,329]],[[1083,116,1126,170],[1069,122,1118,203]],[[868,144,912,206],[862,147,910,208]],[[1452,716,1508,796],[1451,718,1536,843]],[[1032,859,1094,950],[1026,855,1079,928]],[[389,670,472,738],[395,675,459,736]],[[192,923,241,1002],[166,933,244,1024]],[[90,645,177,704],[58,645,136,704]],[[1413,403,1460,471],[1413,405,1473,510]],[[512,497,583,547],[525,501,578,547]],[[618,818,675,898],[618,817,677,900]],[[1281,451,1325,514],[1252,453,1318,552]],[[237,756,327,825],[259,761,322,825]],[[1328,901,1411,966],[1351,896,1427,954]],[[1226,648,1275,718],[1225,648,1279,741]],[[584,697,640,774],[584,704,647,804]],[[143,324,192,388],[143,325,184,399]],[[1304,738,1355,814],[1304,746,1380,860]],[[769,744,820,821],[763,743,820,847]],[[784,905,843,1004],[783,880,840,983]],[[805,479,848,552],[801,486,858,592]],[[444,251,493,314],[444,259,489,312]],[[694,209,760,256],[678,204,740,254]],[[1218,869,1311,927],[1249,875,1326,931]],[[1392,623,1465,682],[1397,627,1455,682]],[[1309,76,1346,130],[1294,82,1349,161]]],"biblioteca":[[[322,659,376,737],[322,680,378,749]],[[1332,813,1425,874],[1332,819,1411,874]],[[1062,727,1123,823],[1057,749,1119,829]],[[77,793,162,854],[109,796,201,862]],[[1220,483,1273,570],[1223,490,1273,578]],[[296,878,358,978],[302,903,364,982]],[[939,563,1008,666],[939,565,992,660]],[[1162,890,1217,962],[1156,921,1223,994]],[[656,368,712,455],[659,391,713,454]],[[90,651,139,742],[91,666,164,777]],[[851,483,935,538],[853,485,917,538]],[[420,485,502,543],[456,495,517,552]],[[697,707,761,809],[704,713,761,812]],[[749,920,813,1024],[738,947,813,1024]],[[563,539,646,595],[581,541,644,592]],[[937,842,1000,952],[940,849,1000,946]],[[390,659,438,745],[381,676,438,774]],[[83,534,161,582],[98,541,164,586]],[[464,682,535,770],[464,681,506,744]],[[1437,795,1504,904],[1437,803,1495,910]],[[1375,611,1442,706],[1395,605,1449,677]],[[1015,483,1079,586],[1015,486,1064,582]],[[1035,866,1132,945],[1066,885,1145,943]],[[456,921,545,1024],[466,930,545,1024]],[[977,343,1051,398],[962,349,1024,400]],[[862,724,941,777],[891,723,970,777]],[[1312,487,1371,577],[1310,489,1356,571]],[[1175,299,1226,380],[1175,317,1228,407]],[[1462,55,1507,124],[1459,60,1506,129]],[[891,335,942,422],[891,352,946,437]],[[333,460,404,513],[353,463,424,509]],[[593,18,632,89],[592,43,633,107]],[[1060,621,1131,723],[1060,628,1128,708]],[[1346,707,1428,764],[1370,718,1439,775]],[[575,869,659,915],[543,868,626,916]],[[1062,400,1113,483],[1057,423,1105,484]],[[314,750,398,811],[327,756,403,811]]],"teatro":[[[1328,288,1369,358],[1328,289,1368,365]],[[712,22,746,89],[708,24,745,86]],[[155,71,206,153],[156,65,199,142]],[[1392,248,1444,338],[1393,253,1444,343]],[[227,745,287,829],[227,730,282,827]],[[381,56,421,129],[381,57,422,125]],[[296,191,350,238],[302,192,351,234]],[[377,225,416,288],[369,233,430,312]],[[256,78,293,128],[259,80,293,131]],[[881,787,937,863],[864,794,939,895]],[[208,549,261,658],[197,551,261,665]],[[1412,389,1459,486],[1410,391,1463,489]],[[1134,552,1195,606],[1115,549,1184,605]],[[1129,193,1168,263],[1126,182,1164,255]],[[1293,390,1346,483],[1289,392,1346,487]],[[274,374,320,467],[278,368,324,452]],[[656,470,721,519],[660,471,716,509]],[[798,315,850,359],[782,311,842,359]],[[608,823,659,906],[605,822,659,911]],[[974,201,1023,280],[974,202,1023,275]],[[761,865,825,973],[761,867,826,965]],[[139,503,184,570],[138,502,186,587]],[[598,322,660,370],[616,320,678,358]],[[145,393,193,453],[149,394,195,457]],[[1048,175,1088,251],[1050,165,1084,234]],[[1291,76,1338,147],[1291,68,1333,134]],[[981,668,1044,712],[978,665,1041,711]],[[582,122,627,165],[567,122,616,167]],[[1371,741,1449,798],[1378,742,1454,797]],[[1414,33,1452,109],[1411,26,1444,98]],[[343,70,378,123],[343,71,377,127]],[[58,248,105,339],[49,238,96,326]],[[261,935,334,1024],[261,937,342,1024]]],"piratas":[[[1456,642,1526,696],[1437,637,1506,692]],[[636,644,707,704],[601,644,696,703]],[[1149,170,1213,211],[1139,166,1194,211]],[[915,456,996,506],[913,455,981,506]],[[77,266,119,351],[68,276,116,364]],[[174,473,256,532],[198,471,267,532]],[[1231,865,1303,932],[1250,871,1324,931]],[[1317,669,1372,767],[1317,684,1383,796]],[[456,321,509,405],[469,315,509,383]],[[97,747,161,856],[91,739,142,840]],[[295,13,333,85],[285,23,332,99]],[[712,493,783,554],[730,497,799,559]],[[238,788,307,895],[238,781,290,878]],[[329,512,380,616],[329,515,382,613]],[[1180,474,1230,564],[1179,487,1240,594]],[[923,676,962,767],[912,691,966,803]],[[654,759,708,851],[644,776,708,883]],[[1127,906,1181,1016],[1126,909,1184,1018]],[[889,130,952,175],[878,128,934,176]],[[1036,412,1114,463],[1054,410,1124,454]],[[1306,161,1350,242],[1306,171,1365,261]],[[292,940,345,1009],[274,948,342,1024]],[[1105,121,1144,195],[1106,121,1149,200]],[[40,505,85,594],[31,518,84,612]],[[524,58,564,122],[520,51,557,94]],[[1337,255,1370,321],[1335,260,1370,325]],[[252,315,306,381],[252,306,300,367]],[[1334,838,1385,925],[1319,854,1385,944]],[[103,913,172,1024],[96,913,172,1024]],[[1174,308,1221,377],[1176,316,1228,394]],[[1439,150,1493,194],[1428,153,1477,199]],[[498,655,552,765],[479,668,552,789]],[[328,208,373,285],[320,221,369,307]],[[1238,540,1300,631],[1235,539,1300,633]],[[116,478,152,559],[121,494,159,578]],[[951,181,990,249],[955,192,1002,267]],[[327,818,405,885],[338,819,441,880]],[[991,635,1076,696],[1016,636,1079,685]]],"borboletas":[[[1180,856,1236,940],[1180,854,1243,938]],[[687,284,768,341],[679,283,743,339]],[[0,828,102,891],[14,828,84,883]],[[387,925,441,1007],[367,932,443,1024]],[[820,309,855,379],[820,309,852,369]],[[1090,316,1164,363],[1098,313,1158,364]],[[817,149,885,199],[840,146,893,196]],[[796,499,854,591],[796,499,854,566]],[[1064,719,1154,777],[1052,722,1136,778]],[[286,289,324,366],[287,289,320,351]],[[1391,431,1445,507],[1379,439,1445,516]],[[717,947,786,1024],[724,947,786,1024]],[[1266,132,1298,190],[1266,131,1299,187]],[[561,830,658,887],[572,827,648,887]],[[494,116,566,161],[521,118,574,162]],[[145,620,230,677],[158,620,217,677]],[[474,793,561,856],[485,784,574,856]],[[957,863,1063,934],[971,864,1058,934]],[[596,493,644,564],[590,491,642,557]],[[176,238,247,282],[194,234,252,282]],[[585,581,673,639],[597,581,667,635]],[[722,834,774,929],[728,820,782,914]],[[739,593,816,652],[735,595,802,643]],[[301,491,354,567],[299,490,350,558]],[[1007,488,1088,535],[997,484,1060,534]],[[117,782,178,870],[102,791,179,912]],[[474,199,546,252],[476,200,535,252]],[[193,906,278,965],[191,906,271,965]],[[1355,932,1416,1024],[1366,916,1421,1010]],[[1408,182,1484,234],[1415,182,1473,234]],[[99,53,139,125],[91,46,130,120]],[[1025,404,1076,480],[1026,401,1077,461]],[[416,326,450,397],[416,333,469,397]],[[221,119,256,179],[222,118,257,184]],[[1229,644,1279,734],[1229,650,1297,750]],[[632,383,708,433],[641,381,704,433]],[[476,426,523,494],[476,426,524,490]],[[370,653,432,753],[371,653,432,750]],[[873,284,949,332],[895,281,957,333]],[[1318,166,1385,216],[1324,168,1374,216]],[[1179,341,1222,416],[1179,339,1222,422]],[[1406,524,1488,584],[1400,520,1466,581]],[[1239,19,1275,71],[1239,17,1275,61]]],"estacao":[[[475,807,542,862],[476,806,550,870]],[[799,764,839,821],[794,769,858,871]],[[1079,937,1123,1003],[1079,939,1127,1018]],[[1152,219,1197,297],[1160,210,1207,287]],[[1336,738,1402,784],[1335,736,1404,784]],[[532,511,578,565],[525,511,578,576]],[[184,717,243,820],[193,701,246,790]],[[839,434,895,523],[839,433,894,523]],[[1208,464,1257,546],[1208,473,1270,563]],[[418,231,476,287],[415,232,475,287]],[[612,523,662,608],[612,523,664,589]],[[186,31,228,74],[191,38,239,108]],[[266,820,325,926],[265,823,325,915]],[[937,612,998,668],[919,606,986,658]],[[931,841,981,943],[928,843,981,930]],[[1201,173,1253,216],[1194,172,1251,222]],[[77,910,141,966],[92,906,166,966]],[[328,271,371,325],[328,273,371,341]],[[1033,677,1071,742],[1031,687,1099,803]],[[64,255,104,326],[64,257,123,338]],[[333,76,376,148],[332,77,376,148]],[[390,70,426,141],[389,76,445,154]],[[655,244,716,288],[652,241,716,293]],[[626,78,668,154],[627,75,667,150]],[[645,693,722,755],[658,692,749,761]],[[803,193,853,234],[798,191,864,236]],[[769,287,806,360],[769,288,803,352]],[[356,469,412,561],[356,467,416,569]],[[1126,892,1194,999],[1137,873,1195,977]],[[333,814,393,918],[333,817,395,909]],[[718,784,769,849],[716,786,770,867]],[[587,852,644,941],[587,864,667,953]],[[781,73,816,137],[781,73,816,132]],[[698,330,744,402],[699,332,744,400]],[[989,196,1034,242],[987,196,1034,251]],[[1107,406,1145,457],[1109,407,1150,488]],[[306,453,348,534],[289,461,348,549]],[[98,592,159,650],[98,593,161,650]],[[1076,755,1139,803],[1074,751,1135,803]],[[752,855,823,924],[754,857,850,925]],[[180,212,239,258],[180,209,244,260]]],"colheita":[[[1160,231,1216,266],[1139,228,1200,279]],[[223,556,302,602],[222,555,302,602]],[[738,353,800,393],[709,350,788,391]],[[1247,737,1329,790],[1233,737,1303,798]],[[734,731,787,824],[720,731,787,852]],[[94,561,165,615],[96,560,162,615]],[[290,832,367,894],[301,833,395,894]],[[862,33,904,103],[853,43,892,100]],[[1287,116,1332,197],[1287,109,1320,165]],[[1217,582,1267,673],[1217,583,1267,667]],[[76,305,137,349],[51,305,128,351]],[[970,152,1034,196],[961,148,1015,196]],[[975,436,1053,488],[1000,433,1068,488]],[[920,203,976,271],[934,195,977,263]],[[235,354,298,441],[237,348,281,426]],[[864,243,907,321],[864,253,918,341]],[[1400,45,1432,103],[1393,41,1436,118]],[[37,221,93,294],[32,222,93,295]],[[630,544,705,600],[603,548,694,604]],[[1091,773,1163,815],[1117,767,1191,821]],[[1379,424,1443,469],[1401,425,1457,474]],[[227,226,271,304],[219,238,271,310]],[[230,932,306,1024],[233,932,306,1024]],[[287,658,332,725],[278,676,337,783]],[[1016,58,1056,116],[1016,55,1067,134]],[[909,512,963,611],[909,531,971,636]],[[69,161,135,202],[61,159,119,206]],[[1268,537,1322,605],[1263,538,1321,608]],[[671,643,749,707],[656,643,722,699]],[[919,50,952,114],[919,57,960,130]],[[1316,824,1393,933],[1317,817,1380,899]],[[855,406,898,492],[842,417,900,515]],[[71,670,137,770],[71,663,115,751]],[[1296,402,1357,443],[1284,399,1339,443]],[[1007,242,1055,324],[1007,250,1064,344]],[[72,84,122,150],[80,79,118,132]],[[109,928,165,1024],[109,944,175,1024]],[[100,458,145,540],[101,457,149,538]]],"musica":[[[1338,796,1394,879],[1338,794,1399,878]],[[460,824,522,946],[466,807,515,918]],[[908,801,954,894],[908,802,958,897]],[[102,939,161,1024],[99,937,161,1024]],[[248,425,291,494],[245,431,309,526]],[[120,352,188,410],[96,352,173,410]],[[1015,859,1070,940],[1015,860,1073,941]],[[348,750,404,832],[348,747,409,861]],[[620,836,673,923],[620,844,697,964]],[[129,554,175,660],[124,551,175,655]],[[1077,847,1125,925],[1055,855,1117,961]],[[508,119,547,184],[507,118,547,185]],[[942,689,996,794],[940,676,992,769]],[[154,689,200,763],[133,697,201,786]],[[100,101,153,139],[102,100,155,139]],[[222,327,274,378],[217,326,271,372]],[[339,683,405,731],[312,682,381,740]],[[1223,860,1269,940],[1224,860,1274,947]],[[562,617,617,697],[560,614,617,696]],[[1260,717,1340,776],[1278,720,1370,774]],[[865,948,929,1024],[865,943,929,1024]],[[303,943,370,1024],[303,926,359,1024]],[[689,683,731,754],[694,691,753,760]],[[464,745,540,796],[468,744,545,795]],[[716,181,775,234],[728,180,796,234]],[[1075,768,1145,821],[1059,764,1158,821]],[[859,444,902,514],[858,443,905,532]],[[1412,179,1458,255],[1417,164,1456,236]],[[1360,136,1395,195],[1354,135,1394,191]],[[420,318,464,414],[429,305,471,385]],[[1193,392,1247,485],[1193,389,1254,485]],[[235,526,302,584],[238,525,301,584]],[[1423,294,1473,328],[1437,291,1496,336]],[[1206,622,1249,695],[1207,621,1257,691]],[[1141,854,1195,944],[1145,832,1205,936]],[[957,312,1024,368],[947,311,1027,368]],[[337,372,379,464],[337,370,385,464]],[[1216,135,1274,178],[1220,132,1280,178]],[[642,524,687,596],[647,531,707,628]]]};
const ORDEM=['praia','sorvete','parque','disco','festa','fadas','escola','espaco','doces','mar','cidade','bale','gelo','dinos','circo','mercado','castelo','nuvens','desfile','natal'];
/* unicórnios que já moram no desenho: não são a Uni e não contam como erro */
const OUTROS={nuvens:[[600,125,720,210],[740,150,835,245],[345,195,470,300],[845,255,1005,385],[535,335,680,450],[680,395,840,515],[890,395,1055,530],[1120,360,1265,445],[830,595,1005,720],[735,690,905,800],[205,785,365,925],[1030,785,1250,950],[1250,825,1410,975]],desfile:[[105,450,385,685],[520,395,625,540],[750,405,935,600],[925,390,1105,585],[1075,200,1165,350],[1180,195,1285,350],[1285,220,1385,340],[1435,355,1520,450]]};
/* três graus de esconderijo: normal até o nível 4, menor até o 12, e depois só espiando, com o tom da cena */
const GRAU=n=>n<=4?0:n<=12?1:2,ARQ=(nome,i,g)=>`jg/uni${g===2?6:5}/${nome}${i}${['','p','m'][g]}.webp`;
/* do nível 61 em diante: cenários lotados, a Uni fantasiada e, a partir do 73, outras Unis com a fantasia errada.
   Cada linha é uma volta pelos seis cenários: [quantas procurar, de outra cor, com outra fantasia, cena espelhada] */
const ORDEM2=['tulipas','lanternas','oficina','sereias','veneza','biblioteca'];
const VOLTAS=[[8,4,0,0],[9,6,0,1],[8,3,5,0],[9,4,6,1],[10,4,8,0],[10,5,9,1]];
/* do 97 ao 132: os cenários do dia 31/12, sempre com outras Unis de fantasia errada */
const ORDEM3=['colheita','estacao','piratas','borboletas','teatro','musica'];
const VOLTAS3=[[9,5,6,0],[9,6,7,1],[10,5,9,0],[10,6,10,1],[10,8,11,0],[10,9,12,1]];
const J2=nome=>`jg/uni${ORDEM3.includes(nome)?8:7}/`;
const NOVA=n=>n>96?{nome:ORDEM3[(n-97)%6],v:VOLTAS3[Math.min(5,Math.floor((n-97)/6))]}:n>60?{nome:ORDEM2[(n-61)%6],v:VOLTAS[Math.min(5,Math.floor((n-61)/6))]}:null;
const PROX=n=>{const c=NOVA(n);if(!c){const nome=ORDEM[(n-1)%20];return [`jg/uni3/${nome}.webp`,...CENAS[nome].map((_,i)=>{const g=GRAU(n);return ARQ(nome,i,g===1&&!_[7]?0:g)})]}
const p=J2(c.nome);return [`${p}${c.nome}.webp`,`${p}p_${c.nome}.webp`,`${p}rosto_${c.nome}.webp`,...CENAS2[c.nome].flatMap((_,i)=>c.v[2]?[`${p}${c.nome}${i}.webp`,`${p}${c.nome}${i}x.webp`]:[`${p}${c.nome}${i}.webp`])]};
/* sorteia os lugares da cena nova: as certas, as de outra cor e as de outra fantasia */
function sorteia2(nome,[q,cor,fan,esp]){
const L=CENAS2[nome],bate=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3],c=b=>[(b[0]+b[2])/2,(b[1]+b[3])/2],usa=[],vagas=new Set(L.keys());
const longe=(i,g)=>{let m=-1,nota=-1e9;for(const j of vagas){const p=c(L[j][0]),t=Math.min(600,...g.map(k=>{const o=c(L[k][0]);return Math.hypot(p[0]-o[0],p[1]-o[1])}))+Math.random()*(g.length?170:900);if(t>nota){nota=t;m=j}}vagas.delete(m);return m};
const certas=[];while(certas.length<q)certas.push(longe(0,certas));certas.forEach(i=>usa.push({i,ok:true,b:L[i][0]}));
/* a de outra fantasia é maior: só entra onde não cobre nenhuma outra */
let f=0;for(const i of shuffle([...vagas])){if(f>=fan)break;const b=L[i][1];if(usa.some(o=>bate(o.b,b)))continue;usa.push({i,ok:false,x:true,b});vagas.delete(i);f++}
let k=0;for(const i of shuffle([...vagas])){if(k>=cor)break;const b=L[i][0];if(usa.some(o=>bate(o.b,b)))continue;usa.push({i,ok:false,b});vagas.delete(i);k++}
return usa.map(o=>{let [x0,y0,x1,y1]=o.b;if(esp)[x0,x1]=[1536-x1,1536-x0];return {i:o.i,ok:o.ok,x:o.x,src:`${J2(nome)}${nome}${o.i}${o.x?'x':''}.webp`,b:[x0,y0,x1,y1,(x0+x1)/2,(y0+y1)/2,nome]}}).sort((a,b)=>a.b[3]-b.b[3]);
}
function acha(n,id){
abaA=n>60?2:1;
comClasse('j-acha');
const nv=NOVA(n);if(nv)return procura(n,id,nv.nome,sorteia2(nv.nome,nv.v),nv.v[0],nv);
const nome=ORDEM[(n-1)%20],grau=GRAU(n);
/* unicórnios de outra cor: poucos no começo, até 7 no fim */
let falsas=n<=2?0:n<=5?2:n<=10?3:n<=20?4:n<=30?5:n<=40?6:7;
const vagos=CENAS[nome].length,q=Math.max(6,Math.min(n<=3?6:n<=8?7:n<=14?8:9,vagos-falsas));falsas=Math.min(falsas,vagos-q);
procura(n,id,nome,sorteia1(nome,grau,q,falsas,0),q,null);
}
/* espalha pela cena toda, sem repetir pose nem canto */
function sorteia1(nome,grau,q,falsas,esp){
const L=CENAS[nome].map(b=>{const g=grau===2?b[8]:grau===1?b[7]:0,c=g?g:b.slice(0,4),x0=esp?1536-c[2]:c[0],x1=esp?1536-c[0]:c[2];return [x0,c[1],x1,c[3],g||esp?(x0+x1)/2:b[4],g?(c[1]+c[3])/2:b[5],b[6],g?grau:0]});
const usa=[],vagas=new Set(L.keys());
while(usa.length<q+falsas&&vagas.size){let m=null,nota=-1e9;for(const i of vagas){const d=Math.min(520,...usa.map(j=>Math.hypot(L[i][4]-L[j][4],L[i][5]-L[j][5])));const t=d-usa.filter(j=>L[j][6]===L[i][6]).length*45+Math.random()*(usa.length?130:900);if(t>nota){nota=t;m=i}}usa.push(m);vagas.delete(m)}
const certas=new Set(shuffle(usa).slice(0,q));
return usa.map(i=>({i,ok:certas.has(i),b:L[i],src:ARQ(nome,i,L[i][7])})).sort((a,b)=>a.b[3]-b.b[3]);
}

/* ---------- fase surpresa (sem fim) e desafio do dia ---------- */
/* d = dificuldade de 0 a 8: sobe quando ela acerta e desce quando erra muito; n = surpresas vencidas; dia = último desafio feito; dias = desafios feitos; ult = cenas recentes */
const sup=()=>{const j=prog(),x=j.sup=j.sup||{};x.d=x.d||0;x.n=x.n||0;x.dias=x.dias||0;x.ult=x.ult||[];if(x.d1==null)x.d1=x.d;return x};
const diaN=()=>{const h=new Date();return Math.floor(Date.UTC(h.getFullYear(),h.getMonth(),h.getDate())/864e5)};
/* por dificuldade: [certas, de outra cor, com outra fantasia] nos cenários cheios e [certas, de outra cor] nos outros */
const DUROS=[[8,4,5],[9,4,6],[9,5,7],[10,5,8],[10,5,9],[10,6,10],[10,7,11],[10,8,12],[10,9,14]];
const LEVES=[[7,4],[7,5],[8,5],[8,6],[9,6],[9,7],[10,7],[10,8],[10,9]];
/* cada nível tem a sua dificuldade: d1 no nível 1 e d no nível 2 */
const nivelSup=nv=>Math.max(0,Math.min(8,Math.floor(nv===1?sup().d1:sup().d)));
/* a surpresa abre no fim do nível 1 (fase 60) e, no nível 2, depois da 96 */
const abre=(nv,livre)=>livre>(nv===1?60:96);
const livreA=()=>{const f=prog().acha||{};let l=1;while(f[l])l++;return l};
/* no nível 2 só entram os cenários por onde ela já passou */
const listaDo=nv=>nv===1?ORDEM:[...ORDEM2,...ORDEM3.filter((_,i)=>livreA()>97+i)];
const novaCena=nv=>{const l=listaDo(nv),fora=sup().ult.filter(c=>l.includes(c)).slice(0,Math.floor(l.length*.65));
return {nome:rnd(l.filter(c=>!fora.includes(c))),esp:Math.random()<.5?1:0}};
/* o do dia passa por todos os cenários do nível antes de repetir */
const cenaDoDia=nv=>{const d=diaN(),t=listaDo(nv);return {nome:t[d%t.length],esp:Math.floor(d/t.length)%2}};
function topoAcha(livre,feitas){const ab=abre(abaA,livre),x=sup(),feito=x.dia===diaN(),k=feito?((x.dias-1)%7)+1:x.dias%7;
const n=(de,ate)=>{let c=0;for(let i=de;i<=ate;i++)if(feitas[i])c++;return c},aba=(k,rosto,f,tot,ok)=>`<button class="a-aba${abaA===k?' on':''}${ok?'':' lock'}" data-k="${k}" aria-label="Level ${k}"><img src="${rosto}" alt=""><span><b>Level ${k}</b><small><i style="width:${f/tot*100}%"></i></small></span>${ok?'':'<em>🔒</em>'}</button>`;
return `<div class="a-topo">${aba(1,'jg/uni5/rosto.webp',n(1,60),60,true)}${aba(2,'jg/uni8/rosto_piratas.webp',n(61,132),72,livre>60)}<button class="a-esp${ab?'':' lock'}" data-e="sup" aria-label="Surprise"><i>${ab?'🎲':'🔒'}</i><span><b>Surprise</b><small>${x.n?'🏆 '+x.n:'✨'}</small></span></button><button class="a-esp dia${ab?'':' lock'}${feito?' feito':''}" data-e="dia" aria-label="Today"><i>${ab?feito?'✅':'🎁':'🔒'}</i><span><b>Today</b><small>${Array.from({length:7},(_,i)=>`<u class="${i<k?'ok':''}"></u>`).join('')}</small></span></button></div>`}
function ligaTopo(livre){
el.querySelectorAll('.a-aba').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(k===2&&livre<=60){U.say("This level is locked. Finish the one before!");return}
abaA=k;mapa('acha');U.say(k===1?'Level one!':'Level two!')});
el.querySelectorAll('.a-esp').forEach(b=>b.onclick=()=>{
if(!abre(abaA,livre)){U.say("This level is locked. Finish the one before!");return}
if(b.dataset.e==='dia'&&sup().dia===diaN()){U.say("See you tomorrow!");return}
especial(b.dataset.e==='dia',abaA)});if(abre(abaA,livre)&&(livre>JOGOS.acha.n||abaA===1))$('.j-mapa').scrollTop=0}
function especial(dia,nivel){
parar();const id=vivo;comClasse('j-acha');
abaA=nivel;const x=sup(),d=nivelSup(nivel),hoje=diaN(),{nome,esp}=dia?cenaDoDia(nivel):novaCena(nivel);
const cheia=nivel===2;let xs,q,nv=null;
if(cheia){const v=[...DUROS[d],esp];nv={nome,v};xs=sorteia2(nome,v)}
else{const vagos=CENAS[nome].length,c=Math.min(LEVES[d][0],vagos-4);xs=sorteia1(nome,2,c,Math.min(LEVES[d][1],vagos-c),esp)}
q=xs.filter(o=>o.ok).length;
if(!dia){x.ult=[nome,...x.ult].slice(0,40);U.save()}
procura(0,id,nome,xs,q,nv,{esp,oi:dia?"Today is a special day!":"Surprise!",fim:stars=>{
if(!dia)x.n++;const qd=nivel===1?'d1':'d';x[qd]=Math.max(0,Math.min(8,x[qd]+(stars===3?.5:stars===2?.25:-.5)));
const vale=dia&&x.dia!==hoje;let ganha=1;
if(vale){x.dia=hoje;x.dias++;ganha=x.dias%7?5:15}
U.addStar(ganha);U.bump({fun:15});U.conta('jogo');U.save();
const k=((x.dias-1)%7)+1,c=document.createElement('div');c.className='j-fim';
c.innerHTML=`<div class="j-card"><img src="${nv?`${J2(nome)}p_${nome}.webp`:'uni/feliz.webp'}" alt=""><div class="j-stars">${'⭐'.repeat(stars)}</div>${dia?`<div class="a-sete">${Array.from({length:7},(_,i)=>`<u class="${i<k?'ok':''}">${i===6?'🎁':''}</u>`).join('')}</div>`:''}<h3>${vale?`🎁 +${ganha} ⭐`:stars===3?'Amazing!':'Great job!'}</h3><button class="btn" id="j-next">🎲 ${dia?'Surprise':'Play again'} ▶</button><button class="btn alt" id="j-map">Levels</button><button class="btn alt" id="j-sair">✕ Exit</button></div>`;
el.appendChild(c);
U.say((stars===3?'Three stars! Amazing!':stars===2?'Two stars! Great job!':'One star! You did it!')+(vale?' You got a present!':''));
c.querySelector('#j-next').onclick=()=>especial(false,nivel);c.querySelector('#j-map').onclick=()=>mapa('acha');c.querySelector('#j-sair').onclick=fechar}});
}
function procura(n,id,nome,xs,q,nv,m){
const vira=(nv?nv.v[3]:m&&m.esp)?' vira':'',rosto=nv?`${J2(nome)}rosto_${nome}.webp`:'jg/uni5/rosto.webp';
tela(m?'':`Level ${n}`,`<div class="a-mundo"><div class="a-cena${vira}"><img class="a-fundo" src="${nv?J2(nome):'jg/uni3/'}${nome}.webp" alt="" draggable="false">${xs.map(o=>`<img class="a-uni ${o.ok||o.x?'':'outra c'+(o.i%3)}" src="${o.src}" alt="" draggable="false" style="left:${o.b[0]/15.36}%;top:${o.b[1]/10.24}%;width:${(o.b[2]-o.b[0])/15.36}%">`).join('')}</div></div><button class="a-lado e" aria-label="Left">‹</button><button class="a-lado d" aria-label="Right">›</button>`,()=>mapa('acha'),`<button class="a-dica a-zoom" aria-label="Zoom">🔍</button>`+conta(q,`<img src="${rosto}" alt="">`));
const mundo=$('.a-mundo'),cena=$('.a-cena'),imgs=[...el.querySelectorAll('.a-uni')];
xs.forEach((o,k)=>o.e=imgs[k]);
const lados=()=>{if(id!==vivo||!cena.isConnected)return;const m=mundo.scrollWidth-mundo.clientWidth;$('.a-lado.e').classList.toggle('on',m>4&&mundo.scrollLeft>8);$('.a-lado.d').classList.toggle('on',m>4&&mundo.scrollLeft<m-8)};
let zoom=false;
const ajusta=()=>{const c=$('.a-mundo');if(!c)return;const W=c.clientWidth,H=c.clientHeight,deitado=innerWidth>innerHeight;
const w=(deitado?Math.min(W,H*1.5):Math.max(W,H*1.5))*(zoom?nv?2.4:1.8:1),fx=(mundo.scrollLeft+W/2)/(cena.clientWidth||1),fy=(mundo.scrollTop+H/2)/(cena.clientHeight||1);
cena.style.width=Math.floor(w)+'px';const ct=$('.a-cartao');if(ct)ct.style.width=zoom?'52px':Math.max(52,Math.min(124,(el.clientWidth-(deitado?Math.min(W,H*1.5):W))/2-14))+'px';mundo.scrollLeft=fx*cena.clientWidth-W/2;mundo.scrollTop=fy*cena.clientHeight-H/2;lados()};
aoMudar(ajusta);
/* lupa: aproxima a cena, e o dedo arrasta para todos os lados */
const aproxima=z=>{zoom=z;$('.a-zoom').classList.toggle('on',zoom);mundo.classList.toggle('perto',zoom);ajusta()};
$('.a-zoom').onclick=()=>aproxima(!zoom);
mundo.onscroll=lados;
$('.a-lado.e').onclick=()=>mundo.scrollBy({left:-mundo.clientWidth*.7,behavior:'smooth'});
$('.a-lado.d').onclick=()=>mundo.scrollBy({left:mundo.clientWidth*.7,behavior:'smooth'});
let k=0,erros=0,fim=false;
const poe=(o,cls,t)=>{const m=marca(o.b[4]/15.36,o.b[5]/10.24,Math.max(6,(o.b[2]-o.b[0])/15.36+1.5),cls);cena.appendChild(m);if(t)setTimeout(()=>m.remove(),t);return m};
/* achou: a Uni inteira pula do esconderijo, comemora e volta */
const salta=o=>{const i=new Image(),W=cena.clientWidth,H=cena.clientHeight,h=mundo.clientHeight*.3;i.className='a-salta';i.src=nv?`${J2(nome)}p_${nome}.webp`:`jg/uni4/p_${o.b[6]}.webp`;
i.decode().then(()=>{const w=h*i.naturalWidth/i.naturalHeight,x=Math.max(4,Math.min(W-w-4,o.b[4]/1536*W-w/2)),y=Math.max(H*.09,Math.min(H-h-4,o.b[5]/1024*H-h*.6));
i.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;cena.appendChild(i);
i.animate([{transform:'translateY(25%) scale(.25)',opacity:0},{transform:'translateY(-14%) scale(1.08)',opacity:1,offset:.16},{transform:'none',offset:.28},{transform:'translateY(-10%) rotate(-5deg)',offset:.42},{transform:'none',offset:.55},{transform:'translateY(-7%) rotate(5deg)',offset:.68},{transform:'none',opacity:1,offset:.82},{transform:'translateY(25%) scale(.25)',opacity:0}],{duration:1900,easing:'ease-out'}).onfinish=()=>i.remove()}).catch(()=>{})};
/* primeiro toque: só aproxima da região. Segundo toque: circula a Uni */
let alvo=null;
const aj=ajuda(id,()=>{const novo=!alvo||alvo.f;if(novo){alvo=rnd(xs.filter(o=>o.ok&&!o.f));if(!alvo)return 0}
const o=alvo;if(!zoom)aproxima(true);const fora=novo?.22:0,lado=()=>(Math.random()<.5?-1:1)*fora;
mundo.scrollTo({left:o.b[4]/1536*cena.clientWidth-mundo.clientWidth*(.5+lado()),top:o.b[5]/1024*cena.clientHeight-mundo.clientHeight*(.5+lado()),behavior:'smooth'});
if(novo)return .5;poe(o,'a-luz',3600);return 1});
junto(mundo,id,!m&&n<JOGOS.acha.n?PROX(n+1):[]);
/* mostra antes quem é para procurar: a fantasia deste cenário */
if(nv){const quem=()=>{if($('.a-quem'))return;const d=document.createElement('div');d.className='a-quem';d.innerHTML=`<img src="${J2(nome)}p_${nome}.webp" alt="Uni">`;$('.j-body').appendChild(d);const sai=()=>{d.classList.add('foi');setTimeout(()=>d.remove(),400)};d.onclick=sai;setTimeout(sai,3000)};
const c=document.createElement('button');c.className='a-cartao';c.setAttribute('aria-label','Find this Uni');c.innerHTML=`<img src="${rosto}" alt="">`;c.onclick=quem;$('.j-body').appendChild(c);ajusta();quem()}
cena.onclick=async e=>{if(fim)return;
const r=cena.getBoundingClientRect(),s=1536/r.width,x=(e.clientX-r.left)*s,y=(e.clientY-r.top)*s,tol=22*s;
/* o toque vale para a Uni mais perto do dedo */
const o=xs.filter(o=>!o.f&&x>o.b[0]-tol&&x<o.b[2]+tol&&y>o.b[1]-tol&&y<o.b[3]+tol).sort((a,b)=>Math.hypot(x-a.b[4],y-a.b[5])-Math.hypot(x-b.b[4],y-b.b[5]))[0];
if(!o){const ox=m&&m.esp?1536-x:x;if((OUTROS[nome]||[]).some(b=>ox>b[0]&&ox<b[2]&&y>b[1]&&y<b[3])){U.say("That's not me! Look again!");return}
const mt=marca(x/15.36,y/10.24,4,"a-toque");cena.appendChild(mt);setTimeout(()=>mt.remove(),500);return}
if(!o.ok){erros++;U.chime(false);o.e.classList.add('nao');setTimeout(()=>o.e.classList.remove('nao'),500);
if(o.x){const c=$('.a-cartao');c.classList.remove('olha');void c.offsetWidth;c.classList.add('olha')}
U.say("That's not me! Look again!");return}
o.f=true;k++;U.chime(true);poe(o,'a-achou');o.e.classList.add('viu');salta(o);el.querySelectorAll('.a-conta i')[k-1].classList.add('ok');
if(k<q){U.say(k===1?"One! You found me!":cap(N[k-1])+'!');return}
fim=true;await U.say(cap(N[k-1])+"! You found them all!");if(id!==vivo)return;const nota=notaPorErros(Math.floor(erros/(nv?2:1)+aj.usos()*2));m?m.fim(nota):venceu('acha',n,nota)};
$('.a-fundo').onload=()=>{mundo.scrollLeft=(mundo.scrollWidth-mundo.clientWidth)/2;lados()};
U.say(((m?m.oi+' ':'')+(FALA_CENA[nome]||'')+" Can you find me?").trim());
}
/* do cenário mais simples para o mais cheio */
const DIF_ORD=[1,4,3,2,8,5,7,6,10,9,16,12,13,11,15,14,20,17,19,18];
function erros7(n,id){
comClasse('j-dif');
const nome=DIF_ORD[(n-1)%20],L=DIFS[nome],q=n<=4?3:n<=8?4:n<=14?5:n<=20?6:n<=24?5:n<=30?6:7;
/* b[5]: 1 = algo some, aparece, muda de lugar ou de tamanho; 0 = troca de cor. A maior parte é sempre do primeiro tipo */
const bate=(a,b)=>a[1]<b[1]+b[3]&&b[1]<a[1]+a[3]&&a[2]<b[2]+b[4]&&b[2]<a[2]+a[4];
const tipo=t=>[...L.keys()].filter(i=>L[i][5]===t),obj=shuffle(tipo(1)),cores=tipo(0),cor=n<=20?[...shuffle(cores.slice(0,4)),...cores.slice(4)]:shuffle(cores);
const fila=[...obj.slice(0,Math.ceil(q*.65)),...cor.slice(0,Math.floor(q*.35)),...obj.slice(Math.ceil(q*.65)),...cor.slice(Math.floor(q*.35))];
const usa=[];for(const i of fila){if(usa.length>=q)break;if(!usa.some(j=>bate(L[i],L[j])))usa.push(i)}
const xs=usa.map(i=>({b:L[i]})),fundo=`<img src="jg/dif4/${nome}.webp" alt="" draggable="false">`;
tela(`Level ${n}`,`<div class="d-par"><div class="d-q">${fundo}</div><div class="d-q">${fundo}${xs.map(o=>`<img class="d-p" src="jg/dif4/${nome}_${o.b[0]}.webp" alt="" draggable="false" style="left:${o.b[1]/7.68}%;top:${o.b[2]/5.12}%;width:${o.b[3]/7.68}%">`).join('')}</div></div>`,()=>mapa('erros'),conta(q,'⭐'));
const qs=[...el.querySelectorAll('.d-q')],px=DIF_ORD[n%20];
junto($('.d-par'),id,[`jg/dif4/${px}.webp`,...DIFS[px].map(b=>`jg/dif4/${px}_${b[0]}.webp`)]);
aoMudar(()=>{const c=$('.j-body');if(!c||!qs[0].isConnected)return;const W=c.clientWidth-20,H=c.clientHeight-20,d=innerWidth>innerHeight;
const w=d?Math.min((W-10)/2,H*1.5):Math.min(W,(H-10)/2*1.5);qs.forEach(x=>x.style.width=Math.floor(w)+'px')});
let k=0,erros=0,fim=false,fala=0;
const poe=(o,cls,t)=>qs.forEach(c=>{const b=o.b,m=marca((b[1]+b[3]/2)/7.68,(b[2]+b[4]/2)/5.12,Math.max(8,Math.max(b[3],b[4])/7.68+2),cls);c.appendChild(m);if(t)setTimeout(()=>m.remove(),t)});
/* primeiro toque: mostra só a região. Segundo toque: circula a diferença */
let alvo=null;
const aj=ajuda(id,()=>{if(alvo&&!alvo.f){poe(alvo,'a-luz',3600);return 1}
alvo=rnd(xs.filter(o=>!o.f));if(!alvo)return 0;const b=alvo.b,d=()=>(Math.random()-.5)*14,cx=(b[1]+b[3]/2)/7.68+d(),cy=(b[2]+b[4]/2)/5.12+d();
qs.forEach(c=>{const m=marca(cx,cy,44,'a-area');c.appendChild(m);setTimeout(()=>m.remove(),5000)});return .5});
qs.forEach(c=>c.onclick=async e=>{if(fim)return;
const r=c.getBoundingClientRect(),s=768/r.width,x=(e.clientX-r.left)*s,y=(e.clientY-r.top)*s,tol=18*s,perto=o=>Math.hypot(x-o.b[1]-o.b[3]/2,y-o.b[2]-o.b[4]/2);
const o=xs.filter(o=>!o.f&&x>o.b[1]-tol&&x<o.b[1]+o.b[3]+tol&&y>o.b[2]-tol&&y<o.b[2]+o.b[4]+tol).sort((a,b)=>perto(a)-perto(b))[0];
if(!o){if(xs.some(o=>o.f&&perto(o)<Math.max(o.b[3],o.b[4])/2+tol))return;
erros++;const m=marca(x/7.68,y/5.12,7,'a-toque');c.appendChild(m);setTimeout(()=>m.remove(),500);if(Date.now()-fala>5000){fala=Date.now();U.say("Look again!")}return}
o.f=true;k++;U.chime(true);poe(o,'a-achou');el.querySelectorAll('.a-conta i')[k-1].classList.add('ok');fala=Date.now();
if(k<q){U.say(k===1?"One! You found one!":cap(N[k-1])+'!');return}
fim=true;await U.say(cap(N[k-1])+"! You found them all!");if(id!==vivo)return;venceu('erros',n,notaPorErros(Math.floor(erros/3+aj.usos()*2)))});
U.say("Find the differences!");
}
const FASE={aventura:(n,id)=>[bolhas,pares,cesta][(n-1)%3](n,id),doces,comilao,logica,quebra,acha,erros:erros7};
window.Jogos={
lista:JOGOS,estrelas,
total:g=>Object.values(prog()[g]||{}).length,
abrir(g){abaA=0;mapa(g);U.say(JOGOS[g].say)},
fechar
};
})();
