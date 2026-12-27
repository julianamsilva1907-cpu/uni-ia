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
acha:{nome:'Find Uni',ic:'🔎',n:40,say:"Can you find me?"},
erros:{nome:'Differences',ic:'👀',n:40,say:"Find the differences!"}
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
const CENAS={"praia":[[106,204,180,276,141,242,"chapeu"],[142,476,239,564,194,520,"inclina"],[538,919,614,1012,574,960,"inclina"],[838,469,905,556,870,509,"chapeu"],[1333,596,1416,671,1368,630,"surpresa"],[996,810,1134,889,1061,850,"espia"],[1047,225,1133,314,1087,269,"chapeu"],[792,562,878,657,834,610,"surpresa"],[1141,878,1228,978,1181,927,"chapeu"]],"cidade":[[124,23,179,84,149,55,"surpresa"],[292,675,412,744,347,710,"espia"],[713,454,786,532,747,493,"surpresa"],[634,736,692,811,660,767,"chapeu"],[1251,505,1356,571,1305,541,"espia"],[1323,867,1406,952,1366,906,"inclina"],[1086,304,1188,384,1130,345,"inclina"],[760,562,856,647,811,604,"inclina"]],"disco":[[436,113,502,182,467,150,"fone"],[45,737,150,805,100,773,"espia"],[621,110,697,172,662,143,"inclina"],[666,849,738,914,697,881,"fone"],[1133,83,1203,168,1162,120,"fone"],[1374,892,1439,952,1402,923,"surpresa"],[995,826,1085,915,1038,869,"fone"],[382,886,468,950,424,921,"fone"],[382,738,474,823,429,780,"inclina"]],"espaco":[[283,169,345,230,313,201,"astro"],[195,680,273,748,236,715,"inclina"],[617,416,705,469,659,443,"espia"],[766,302,831,370,797,334,"astro"],[1369,411,1427,468,1397,440,"astro"],[1214,611,1273,691,1239,647,"fone"],[1010,799,1101,872,1054,832,"astro"],[653,895,736,957,695,925,"astro"],[31,354,119,423,72,388,"astro"],[1283,905,1366,976,1325,939,"astro"]],"sorvete":[[183,247,273,334,231,291,"surpresa"],[57,747,175,844,121,797,"inclina"],[713,258,821,331,767,295,"parque"],[511,871,625,989,569,933,"surpresa"],[1350,766,1493,879,1411,825,"inclina"],[953,893,1082,976,1016,934,"parque"],[177,802,275,899,225,854,"surpresa"],[378,824,511,933,451,880,"inclina"]],"escola":[[70,873,157,970,113,921,"surpresa"],[661,570,782,664,722,620,"espia"],[626,138,773,258,707,200,"inclina"],[1412,827,1533,948,1475,892,"surpresa"],[1024,391,1125,474,1073,434,"espia"],[1384,226,1508,332,1443,278,"inclina"],[911,396,999,481,957,440,"surpresa"],[488,805,601,884,546,847,"espia"],[1019,872,1151,981,1093,925,"inclina"]],"bale":[[262,283,345,362,304,325,"bailarina"],[676,881,761,963,717,924,"bailarina"],[853,865,935,939,894,904,"bailarina"],[1424,287,1526,386,1476,341,"bailarina"],[980,163,1066,246,1020,209,"bailarina"],[1053,743,1137,831,1094,783,"bailarina"],[1176,840,1254,923,1211,879,"bailarina"]],"mercado":[[254,658,343,753,300,706,"surpresa"],[87,439,164,527,126,480,"chef"],[658,330,803,448,722,393,"inclina"],[410,823,497,920,451,873,"surpresa"],[1392,727,1481,819,1440,769,"chef"],[929,476,1061,594,997,537,"inclina"],[1028,249,1110,328,1066,289,"surpresa"],[344,187,419,266,380,224,"chef"],[1311,449,1422,537,1359,494,"inclina"],[986,686,1074,767,1030,730,"surpresa"],[362,496,446,589,401,540,"chef"]],"festa":[[278,227,373,313,321,271,"inclina"],[231,729,331,837,279,785,"surpresa"],[786,257,868,327,827,295,"fone"],[860,789,958,876,911,831,"inclina"],[1403,582,1503,691,1451,637,"surpresa"],[653,523,763,611,702,570,"inclina"],[905,536,987,620,946,579,"surpresa"],[1230,702,1329,791,1278,747,"fone"],[1171,816,1290,912,1236,866,"inclina"]],"parque":[[617,386,723,465,670,425,"parque"],[777,353,875,439,828,396,"inclina"],[1262,581,1341,664,1300,624,"surpresa"],[1369,576,1481,655,1424,615,"parque"],[225,846,347,949,280,900,"inclina"],[796,823,884,917,841,869,"surpresa"],[29,388,144,454,85,424,"parque"],[188,494,294,585,244,542,"inclina"],[1109,532,1188,614,1146,574,"surpresa"]],"mar":[[257,285,360,360,302,325,"mergulho"],[494,400,623,491,567,451,"mergulho"],[873,392,1028,493,937,447,"mergulho"],[789,746,955,852,885,805,"mergulho"],[1305,211,1416,287,1353,253,"mergulho"],[1167,919,1274,994,1229,960,"mergulho"],[288,675,402,755,338,718,"mergulho"],[612,697,725,782,673,740,"mergulho"],[1023,671,1126,744,1064,706,"mergulho"],[1233,821,1336,892,1276,858,"mergulho"]],"castelo":[[261,146,332,211,291,181,"princesa"],[299,574,399,684,347,629,"surpresa"],[534,868,626,943,580,908,"princesa"],[664,865,730,935,696,901,"surpresa"],[1311,752,1409,847,1351,801,"princesa"],[965,618,1049,702,1003,662,"princesa"],[1022,803,1122,894,1070,845,"princesa"],[1427,492,1513,575,1470,536,"surpresa"]],"fadas":[[248,171,308,231,277,202,"fada"],[285,611,371,693,331,650,"inclina"],[871,351,931,425,900,389,"fada"],[570,689,655,763,616,726,"inclina"],[1418,827,1491,912,1452,868,"fada"],[1075,276,1158,347,1119,313,"inclina"],[1174,134,1284,226,1233,179,"inclina"],[493,800,607,900,555,849,"inclina"]],"dinos":[[218,839,300,910,254,874,"inclina"],[133,222,221,320,176,271,"surpresa"],[782,677,853,752,816,716,"chapeu"],[619,855,701,933,662,893,"inclina"],[1370,843,1462,949,1415,899,"surpresa"],[247,732,333,818,290,777,"surpresa"],[1308,436,1392,510,1350,476,"chapeu"],[798,881,904,971,853,925,"inclina"],[3,629,87,711,44,671,"chapeu"]],"doces":[[443,795,543,874,490,833,"parque"],[682,400,774,489,725,443,"inclina"],[884,679,976,777,931,730,"surpresa"],[1305,383,1434,473,1369,428,"parque"],[1338,715,1421,800,1380,754,"inclina"],[740,762,830,852,784,808,"surpresa"],[1148,548,1257,608,1199,580,"parque"],[364,722,448,814,406,768,"surpresa"]],"circo":[[213,261,278,322,244,294,"surpresa"],[60,569,127,626,93,601,"bailarina"],[504,707,587,770,540,741,"inclina"],[1294,609,1362,677,1327,644,"bailarina"],[1243,279,1322,349,1284,313,"inclina"],[745,836,833,924,788,881,"surpresa"],[338,825,418,893,378,862,"bailarina"],[1154,889,1268,979,1204,935,"inclina"],[35,316,117,410,74,360,"surpresa"]],"gelo":[[289,443,353,505,316,475,"neve"],[154,792,232,884,194,839,"neve"],[771,867,835,938,798,903,"neve"],[1268,601,1332,662,1295,633,"neve"],[1410,801,1475,880,1445,842,"neve"],[543,662,614,743,576,704,"neve"],[992,862,1062,929,1027,898,"neve"],[1180,636,1256,719,1223,677,"neve"],[1283,396,1358,466,1316,433,"neve"]],"natal":[[156,809,238,877,198,839,"natal"],[104,359,182,427,142,390,"natal"],[819,343,911,419,867,380,"natal"],[613,257,726,348,663,301,"natal"],[1225,433,1338,520,1289,475,"natal"],[1001,833,1093,901,1040,867,"natal"],[712,839,804,917,756,874,"natal"],[1170,624,1261,709,1212,661,"natal"],[265,656,349,733,305,690,"natal"],[40,695,157,782,90,736,"natal"],[1396,822,1484,891,1438,856,"natal"]],"nuvens":[[208,488,263,549,235,518,"fada"],[839,130,916,212,879,172,"princesa"],[609,479,664,543,637,510,"fada"],[777,787,861,863,818,825,"princesa"],[1333,272,1401,349,1366,311,"fada"],[1420,245,1498,308,1457,278,"princesa"],[202,280,265,344,233,314,"fada"],[1408,765,1487,843,1450,805,"princesa"],[79,868,157,944,121,907,"princesa"],[1202,420,1265,490,1232,454,"fada"]],"desfile":[[56,639,139,710,92,675,"inclina"],[291,835,391,912,340,877,"princesa"],[658,810,731,889,696,851,"surpresa"],[545,235,621,302,584,268,"inclina"],[1038,798,1121,868,1078,836,"princesa"],[818,850,923,934,867,896,"inclina"],[131,702,217,789,173,748,"surpresa"],[257,31,324,89,284,63,"princesa"]]};
const DIFS={"1":[[2,181,85,128,93],[4,585,108,56,167],[6,325,338,63,62],[1,45,45,52,51],[5,509,162,65,37],[3,308,82,38,54],[0,369,432,45,41],[7,13,278,44,38]],"2":[[4,22,296,98,90],[5,649,295,97,88],[9,337,220,106,77],[0,534,153,88,87],[2,150,47,76,81],[7,26,394,83,58],[6,661,391,83,56],[3,138,147,60,73],[1,539,332,49,48],[8,363,30,33,53]],"3":[[6,11,401,148,95],[3,632,184,117,88],[7,507,415,83,52],[8,589,415,81,52],[9,668,414,79,53],[0,449,11,59,55],[1,325,59,48,60],[5,236,382,56,47],[4,458,168,81,31],[2,674,132,34,29]],"4":[[6,625,23,117,76],[5,623,311,88,86],[4,529,293,86,86],[2,377,64,88,77],[1,447,16,67,97],[9,64,24,71,66],[3,520,95,55,81],[8,363,333,45,59],[0,71,144,39,35],[7,265,92,39,34]],"5":[[9,509,426,152,71],[6,668,261,84,76],[7,665,368,72,84],[3,593,85,78,44],[8,315,405,73,47],[2,418,93,78,36],[1,300,69,43,63],[5,665,141,63,31],[4,506,141,62,31],[0,44,166,37,35]],"6":[[8,18,345,179,73],[2,429,7,101,86],[6,576,331,89,88],[0,236,3,81,76],[4,51,58,91,56],[5,80,147,39,93],[3,357,47,43,77],[7,228,310,46,44],[1,388,399,39,36]],"7":[[5,16,422,78,73],[6,12,289,80,69],[4,482,430,85,50],[1,419,27,49,64],[7,215,81,52,58],[2,376,63,58,51],[3,268,58,35,69],[0,669,281,41,37]],"8":[[7,389,123,110,68],[6,518,457,84,55],[1,87,76,65,59],[4,651,182,63,58],[3,625,55,65,35],[2,248,58,35,50],[5,362,210,49,29],[0,395,317,38,37]],"9":[[5,617,370,118,92],[4,511,238,95,62],[3,399,278,88,51],[1,323,11,30,68],[0,184,390,45,43],[8,667,345,61,31],[7,523,124,37,50],[2,122,185,57,32],[6,548,349,30,41]],"10":[[7,267,379,185,80],[2,45,104,119,100],[3,95,222,108,90],[4,622,172,91,91],[5,528,217,90,90],[8,251,53,122,58],[6,362,117,25,56],[1,432,42,35,30],[0,188,176,33,31]],"11":[[8,648,243,97,116],[10,425,230,100,96],[0,499,8,78,73],[9,251,368,68,80],[4,351,0,61,56],[11,546,347,61,41],[12,336,410,51,42],[2,69,268,43,39],[7,364,112,26,58],[6,509,122,37,35],[5,300,102,36,34],[1,579,76,35,34],[3,188,47,32,31]],"12":[[2,233,302,89,81],[8,54,423,82,74],[9,493,423,81,74],[10,51,183,116,50],[0,408,81,75,71],[1,492,109,65,59],[5,80,80,59,56],[11,0,106,56,57],[6,671,191,55,49],[7,439,244,52,48],[4,253,37,27,59],[3,444,328,31,29]],"13":[[10,570,399,169,52],[1,313,3,78,78],[2,685,9,70,69],[4,519,65,66,66],[8,23,258,48,89],[3,603,29,86,49],[0,209,23,53,52],[9,34,390,70,37],[5,622,99,50,48],[6,286,90,32,62],[7,10,218,34,36]],"14":[[2,403,381,131,109],[10,607,188,89,144],[9,0,444,170,68],[7,503,289,125,81],[8,505,363,114,51],[5,162,419,86,65],[3,285,388,79,58],[0,484,60,90,47],[4,521,19,67,39],[11,348,41,34,66],[1,295,51,36,35],[6,443,93,25,42]],"15":[[2,406,264,115,134],[9,31,424,105,64],[8,612,405,63,62],[7,413,16,71,54],[6,487,45,60,51],[3,286,81,39,66],[5,120,62,41,56],[10,53,128,34,44],[4,534,138,39,33],[0,517,378,28,26],[1,55,214,28,25]],"16":[[4,673,279,63,115],[5,573,376,93,55],[6,648,410,72,45],[2,248,85,33,65],[7,58,53,45,42],[8,680,84,36,39],[3,511,152,29,48],[9,706,77,36,36],[1,563,40,35,33],[0,350,144,33,29]],"17":[[3,108,6,107,94],[6,654,46,92,108],[4,36,50,96,95],[5,565,55,83,88],[10,558,431,81,46],[12,351,28,56,52],[11,295,17,53,54],[0,636,447,54,48],[9,209,440,55,40],[2,668,227,39,37],[7,348,89,27,51],[8,195,406,52,25],[1,31,159,30,26]],"18":[[10,107,419,85,81],[8,609,388,91,58],[2,468,212,86,52],[5,391,147,62,63],[9,661,447,93,36],[6,349,32,40,62],[4,299,81,28,58],[3,513,262,49,33],[11,597,194,41,39],[7,116,114,25,38],[0,514,34,29,27],[1,598,147,29,26]],"19":[[8,559,291,91,53],[9,174,439,73,63],[5,167,289,73,59],[0,52,1,57,50],[6,103,422,79,30],[4,376,114,29,52],[3,314,36,39,36],[2,67,147,35,37],[1,87,53,32,35],[7,501,225,36,28]],"20":[[2,177,57,74,71],[3,222,136,54,63],[7,33,184,56,55],[5,372,16,56,39],[6,450,49,54,40],[8,166,372,44,49],[4,354,181,30,52],[1,560,29,35,31],[9,358,384,28,38],[0,55,294,31,29]]};
const comClasse=c=>{el.classList.add(c);limpar.push(()=>el.classList.remove(c))};
const conta=(q,ic)=>`<button class="a-dica" aria-label="Help">💡</button><span class="a-conta">${`<i>${ic}</i>`.repeat(q)}</span>`;
const marca=(cx,cy,d,cls)=>{const m=document.createElement('span');m.className=cls;m.style.cssText=`left:${cx}%;top:${cy}%;width:${d}%`;return m};
function aoMudar(f){const h=()=>f();addEventListener('resize',h);limpar.push(()=>removeEventListener('resize',h));f()}
/* ajuda: a lâmpada, ou sozinha depois de um tempo sem achar nada */
function ajuda(id,mostra){
let t,usos=0;const arma=()=>{clearTimeout(t);t=setTimeout(()=>{if(id===vivo){mostra();arma()}},24000)};
limpar.push(()=>clearTimeout(t));arma();
$('.a-dica:not(.a-zoom)').onclick=()=>{usos++;U.say("Look here!");mostra();arma()};
return {arma,usos:()=>usos}}
const FALA_CENA={praia:"I'm at the beach!",disco:"I'm at the party!",festa:"I'm at the party!",cidade:"I'm in the city!",espaco:"I'm in space!",parque:"I'm at the park!",gelo:"I'm in the snow!",natal:"I'm in the snow!",mar:"I'm in the sea!",doces:"I'm in candy land!",fadas:"I'm in the garden!"};
const ORDEM=['praia','sorvete','parque','disco','festa','fadas','escola','espaco','doces','mar','cidade','bale','gelo','dinos','circo','mercado','castelo','nuvens','desfile','natal'];
/* unicórnios que já moram no desenho: não são a Uni e não contam como erro */
const OUTROS={nuvens:[[600,125,720,210],[740,150,835,245],[345,195,470,300],[845,255,1005,385],[535,335,680,450],[680,395,840,515],[890,395,1055,530],[1120,360,1265,445],[830,595,1005,720],[735,690,905,800],[205,785,365,925],[1030,785,1250,950],[1250,825,1410,975]],desfile:[[105,450,385,685],[520,395,625,540],[750,405,935,600],[925,390,1105,585],[1075,200,1165,350],[1180,195,1285,350],[1285,220,1385,340],[1435,355,1520,450]]};
function acha(n,id){
comClasse('j-acha');
const nome=ORDEM[(n-1)%20],volta=n>20?1:0,L=CENAS[nome],q=n<=5?4:n<=12?5:n<=30?6:7,falsas=volta?n>30?3:2:0;
const fila=shuffle([...L.keys()]);
const usa=[];
for(const longe of [150,90,50,0])for(const i of fila){if(usa.length>=q+falsas)break;if(usa.includes(i))continue;if(usa.every(j=>Math.hypot(L[i][4]-L[j][4],L[i][5]-L[j][5])>longe))usa.push(i)}
const certas=new Set(usa.slice(0,q));
const xs=usa.map(i=>({i,ok:certas.has(i),b:L[i]})).sort((a,b)=>a.b[3]-b.b[3]);
tela(`Level ${n}`,`<div class="a-mundo"><div class="a-cena"><img class="a-fundo" src="jg/uni3/${nome}.webp" alt="" draggable="false">${xs.map(o=>`<img class="a-uni ${o.ok?'':'outra'}" src="jg/uni3/${nome}${o.i}.webp" alt="" draggable="false" style="left:${o.b[0]/15.36}%;top:${o.b[1]/10.24}%;width:${(o.b[2]-o.b[0])/15.36}%">`).join('')}</div></div><button class="a-lado e" aria-label="Left">‹</button><button class="a-lado d" aria-label="Right">›</button>`,()=>mapa('acha'),`<button class="a-dica a-zoom" aria-label="Zoom">🔍</button>`+conta(q,'🦄'));
const mundo=$('.a-mundo'),cena=$('.a-cena'),imgs=[...el.querySelectorAll('.a-uni')];
xs.forEach((o,k)=>o.e=imgs[k]);
const lados=()=>{if(id!==vivo||!cena.isConnected)return;const m=mundo.scrollWidth-mundo.clientWidth;$('.a-lado.e').classList.toggle('on',m>4&&mundo.scrollLeft>8);$('.a-lado.d').classList.toggle('on',m>4&&mundo.scrollLeft<m-8)};
let zoom=false;
const ajusta=()=>{const c=$('.a-mundo');if(!c)return;const W=c.clientWidth,H=c.clientHeight,deitado=innerWidth>innerHeight;
const w=(deitado?Math.min(W,H*1.5):Math.max(W,H*1.5))*(zoom?1.8:1),fx=(mundo.scrollLeft+W/2)/(cena.clientWidth||1),fy=(mundo.scrollTop+H/2)/(cena.clientHeight||1);
cena.style.width=Math.floor(w)+'px';mundo.scrollLeft=fx*cena.clientWidth-W/2;mundo.scrollTop=fy*cena.clientHeight-H/2;lados()};
aoMudar(ajusta);
/* lupa: aproxima a cena, e o dedo arrasta para todos os lados */
$('.a-zoom').onclick=()=>{zoom=!zoom;$('.a-zoom').classList.toggle('on',zoom);mundo.classList.toggle('perto',zoom);ajusta()};
mundo.onscroll=lados;
$('.a-lado.e').onclick=()=>mundo.scrollBy({left:-mundo.clientWidth*.7,behavior:'smooth'});
$('.a-lado.d').onclick=()=>mundo.scrollBy({left:mundo.clientWidth*.7,behavior:'smooth'});
let k=0,erros=0,fim=false;
const poe=(o,cls,t)=>{const m=marca(o.b[4]/15.36,o.b[5]/10.24,Math.max(6,(o.b[2]-o.b[0])/15.36+1.5),cls);cena.appendChild(m);if(t)setTimeout(()=>m.remove(),t);return m};
/* achou: a Uni inteira pula do esconderijo, comemora e volta */
const salta=o=>{const i=new Image(),W=cena.clientWidth,H=cena.clientHeight,h=mundo.clientHeight*.3;i.className='a-salta';i.src=`jg/uni3/p_${o.b[6]}.webp`;
i.decode().then(()=>{const w=h*i.naturalWidth/i.naturalHeight,x=Math.max(4,Math.min(W-w-4,o.b[4]/1536*W-w/2)),y=Math.max(H*.09,Math.min(H-h-4,o.b[5]/1024*H-h*.6));
i.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;cena.appendChild(i);
i.animate([{transform:'translateY(25%) scale(.25)',opacity:0},{transform:'translateY(-14%) scale(1.08)',opacity:1,offset:.16},{transform:'none',offset:.28},{transform:'translateY(-10%) rotate(-5deg)',offset:.42},{transform:'none',offset:.55},{transform:'translateY(-7%) rotate(5deg)',offset:.68},{transform:'none',opacity:1,offset:.82},{transform:'translateY(25%) scale(.25)',opacity:0}],{duration:1900,easing:'ease-out'}).onfinish=()=>i.remove()}).catch(()=>{})};
const aj=ajuda(id,()=>{const o=rnd(xs.filter(o=>o.ok&&!o.f));if(!o)return;
mundo.scrollTo({left:o.b[4]/1536*cena.clientWidth-mundo.clientWidth/2,top:o.b[5]/1024*cena.clientHeight-mundo.clientHeight/2,behavior:'smooth'});poe(o,'a-luz',3600)});
cena.onclick=async e=>{if(fim)return;
const r=cena.getBoundingClientRect(),s=1536/r.width,x=(e.clientX-r.left)*s,y=(e.clientY-r.top)*s,tol=22*s;
/* o toque vale para a Uni mais perto do dedo */
const o=xs.filter(o=>!o.f&&x>o.b[0]-tol&&x<o.b[2]+tol&&y>o.b[1]-tol&&y<o.b[3]+tol).sort((a,b)=>Math.hypot(x-a.b[4],y-a.b[5])-Math.hypot(x-b.b[4],y-b.b[5]))[0];
if(!o){if((OUTROS[nome]||[]).some(b=>x>b[0]&&x<b[2]&&y>b[1]&&y<b[3])){U.say("That's not me! Look again!");return}
const m=marca(x/15.36,y/10.24,4,'a-toque');cena.appendChild(m);setTimeout(()=>m.remove(),500);return}
if(!o.ok){erros++;U.chime(false);o.e.classList.add('nao');setTimeout(()=>o.e.classList.remove('nao'),500);U.say("That's not me! Look again!");return}
o.f=true;k++;U.chime(true);poe(o,'a-achou');o.e.classList.add('viu');salta(o);el.querySelectorAll('.a-conta i')[k-1].classList.add('ok');aj.arma();
if(k<q){U.say(k===1?"One! You found me!":cap(N[k-1])+'!');return}
fim=true;await U.say(cap(N[k-1])+"! You found them all!");if(id!==vivo)return;venceu('acha',n,notaPorErros(erros+aj.usos()*2))};
$('.a-fundo').onload=()=>{mundo.scrollLeft=(mundo.scrollWidth-mundo.clientWidth)/2;lados()};
U.say(((FALA_CENA[nome]||'')+" Can you find me?").trim());
}
/* do cenário mais simples para o mais cheio */
const DIF_ORD=[1,4,3,2,8,5,7,6,10,9,16,12,13,11,15,14,20,17,19,18];
function erros7(n,id){
comClasse('j-dif');
const nome=DIF_ORD[(n-1)%20],L=DIFS[nome],q=n<=4?3:n<=8?4:n<=14?5:n<=20?6:n<=24?5:n<=30?6:7;
/* a lista vem da diferença maior para a menor; na segunda volta entram também as pequenas */
const ord=[...L.keys()],fila=n<=20?[...shuffle(ord.slice(0,q+2)),...ord.slice(q+2)]:[...shuffle(ord.slice(3)),...ord.slice(0,3)];
const bate=(a,b)=>a[1]<b[1]+b[3]&&b[1]<a[1]+a[3]&&a[2]<b[2]+b[4]&&b[2]<a[2]+a[4];
const usa=[];for(const i of fila){if(usa.length>=q)break;if(!usa.some(j=>bate(L[i],L[j])))usa.push(i)}
const xs=usa.map(i=>({b:L[i]})),fundo=`<img src="jg/dif2/${nome}.webp" alt="" draggable="false">`;
tela(`Level ${n}`,`<div class="d-par"><div class="d-q">${fundo}</div><div class="d-q">${fundo}${xs.map(o=>`<img class="d-p" src="jg/dif2/${nome}_${o.b[0]}.webp" alt="" draggable="false" style="left:${o.b[1]/7.68}%;top:${o.b[2]/5.12}%;width:${o.b[3]/7.68}%">`).join('')}</div></div>`,()=>mapa('erros'),conta(q,'⭐'));
const qs=[...el.querySelectorAll('.d-q')];
aoMudar(()=>{const c=$('.j-body');if(!c||!qs[0].isConnected)return;const W=c.clientWidth-20,H=c.clientHeight-20,d=innerWidth>innerHeight;
const w=d?Math.min((W-10)/2,H*1.5):Math.min(W,(H-10)/2*1.5);qs.forEach(x=>x.style.width=Math.floor(w)+'px')});
let k=0,erros=0,fim=false,fala=0;
const poe=(o,cls,t)=>qs.forEach(c=>{const b=o.b,m=marca((b[1]+b[3]/2)/7.68,(b[2]+b[4]/2)/5.12,Math.max(8,Math.max(b[3],b[4])/7.68+2),cls);c.appendChild(m);if(t)setTimeout(()=>m.remove(),t)});
const aj=ajuda(id,()=>{const o=rnd(xs.filter(o=>!o.f));o&&poe(o,'a-luz',3600)});
qs.forEach(c=>c.onclick=async e=>{if(fim)return;
const r=c.getBoundingClientRect(),s=768/r.width,x=(e.clientX-r.left)*s,y=(e.clientY-r.top)*s,tol=18*s,perto=o=>Math.hypot(x-o.b[1]-o.b[3]/2,y-o.b[2]-o.b[4]/2);
const o=xs.filter(o=>!o.f&&x>o.b[1]-tol&&x<o.b[1]+o.b[3]+tol&&y>o.b[2]-tol&&y<o.b[2]+o.b[4]+tol).sort((a,b)=>perto(a)-perto(b))[0];
if(!o){if(xs.some(o=>o.f&&perto(o)<Math.max(o.b[3],o.b[4])/2+tol))return;
erros++;const m=marca(x/7.68,y/5.12,7,'a-toque');c.appendChild(m);setTimeout(()=>m.remove(),500);if(Date.now()-fala>5000){fala=Date.now();U.say("Look again!")}return}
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
