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
const CENAS={"praia":[[208,782,285,854,246,818,"chapeu",[215,798,272,854]],[548,149,632,230,590,189,"surpresa",[559,167,623,230]],[1034,69,1137,156,1085,112,"inclina",[1049,87,1128,157]],[546,401,608,484,577,442,"espia",[557,411,608,478]],[546,707,630,786,588,746,"chapeu",[554,725,623,785]],[1270,399,1345,473,1307,436,"surpresa",[1276,416,1333,470]],[940,184,1043,271,991,227,"inclina",[949,202,1028,271]],[1353,29,1431,128,1392,78,"inclina",[1368,42,1431,117]],[582,492,694,571,638,531,"espia",[591,509,678,571]],[1172,866,1256,986,1214,926,"espia",[1189,875,1256,967]],[227,63,300,165,263,114,"espia",[233,77,286,156]],[815,834,892,942,853,888,"surpresa",[815,845,875,927]],[1128,235,1213,314,1170,274,"surpresa",[1139,254,1203,310]],[236,173,356,237,296,205,"espia",[256,186,347,231]],[830,592,905,652,867,622,"surpresa",[836,606,888,651]]],"cidade":[[37,614,110,700,73,657,"inclina",[52,627,113,695]],[1184,350,1266,464,1225,407,"espia",[1202,363,1266,450]],[322,535,393,643,357,589,"fone",[335,542,390,624]],[1044,91,1113,213,1078,152,"fone",[1059,99,1112,182]],[1182,169,1276,264,1229,216,"surpresa",[1191,190,1262,264]],[367,434,455,498,411,466,"fone",[374,447,437,495]],[376,248,456,333,416,290,"inclina",[376,260,440,326]],[102,700,226,773,164,736,"espia",[112,716,201,773]],[659,592,769,674,714,633,"fone",[668,609,750,674]],[960,434,1010,514,985,474,"surpresa",[962,445,998,499]],[670,828,752,896,711,862,"fone",[676,842,747,898]],[1099,443,1181,535,1140,489,"inclina",[1099,456,1164,527]],[746,106,826,217,786,161,"espia",[765,115,826,200]],[883,864,977,944,930,904,"inclina",[891,884,962,942]],[385,803,473,887,429,845,"surpresa",[394,824,460,887]]],"disco":[[781,575,855,683,818,629,"fone",[794,582,855,664]],[838,473,951,568,894,520,"inclina",[848,496,937,569]],[1397,243,1496,318,1446,280,"surpresa",[1411,259,1487,317]],[187,570,268,674,227,622,"espia",[204,583,268,669]],[754,352,861,435,807,393,"fone",[769,371,851,435]],[611,808,692,893,651,850,"inclina",[611,820,676,886]],[1384,840,1458,948,1421,894,"surpresa",[1398,852,1458,934]],[1290,421,1355,504,1322,462,"espia",[1300,431,1355,501]],[847,81,936,161,891,121,"fone",[854,99,922,161]],[1109,318,1193,394,1151,356,"surpresa",[1116,335,1180,394]],[1082,532,1197,612,1139,572,"espia",[1091,549,1178,611]],[631,535,695,650,663,592,"fone",[644,546,695,634]],[1042,637,1124,756,1083,696,"surpresa",[1057,648,1124,738]],[921,820,1008,941,964,880,"fone",[922,829,991,932]],[440,511,517,633,478,572,"fone",[455,519,517,612]],[1380,533,1474,625,1427,579,"inclina",[1394,554,1466,625]],[1364,94,1431,170,1397,132,"inclina",[1369,104,1418,162]],[401,194,474,283,437,238,"inclina",[414,207,469,275]],[1015,152,1097,244,1056,198,"inclina",[1031,164,1095,234]]],"espaco":[[1059,614,1125,730,1092,672,"astro",[1059,625,1112,683]],[1341,566,1425,644,1383,605,"astro",[1350,584,1414,644]],[244,810,323,876,283,843,"astro",[252,825,313,874]],[1154,794,1216,910,1185,852,"astro",[1154,805,1201,893]],[902,176,970,278,936,227,"astro",[909,186,957,243]],[1419,651,1500,767,1459,709,"astro",[1422,662,1482,750]],[171,657,241,750,206,703,"astro",[171,667,227,738]],[982,663,1046,755,1014,709,"astro",[995,673,1046,748]],[355,202,423,315,389,258,"astro",[368,212,423,299]],[334,598,432,682,383,640,"astro",[344,618,419,682]],[460,620,527,718,493,669,"astro",[467,629,514,706]],[150,314,221,430,185,372,"astro",[151,325,206,413]],[0,236,81,308,40,272,"astro",[0,252,71,308]],[1371,798,1446,915,1408,856,"astro",[1386,809,1443,906]],[955,777,1050,853,1002,815,"astro",[965,793,1038,852]],[139,103,220,180,179,141,"astro",[149,121,210,180]]],"sorvete":[[661,909,743,1024,702,966,"surpresa",[678,922,743,1024]],[1041,524,1135,589,1088,556,"inclina",[1050,537,1123,588]],[893,163,973,283,933,223,"espia",[893,177,956,256]],[1228,412,1302,532,1265,472,"chef",[1243,425,1302,511]],[358,88,467,186,412,137,"inclina",[368,111,451,186]],[1432,865,1536,963,1484,914,"espia",[1443,889,1536,963]],[1362,94,1458,178,1410,136,"inclina",[1370,113,1445,178]],[1434,250,1507,333,1470,291,"inclina",[1434,261,1493,326]],[693,176,753,284,723,230,"espia",[706,187,753,270]],[574,774,645,853,609,813,"inclina",[577,784,630,844]],[887,875,957,967,922,921,"espia",[887,885,943,955]],[1362,340,1459,432,1410,386,"surpresa",[1370,362,1444,427]]],"escola":[[1311,282,1384,381,1347,331,"inclina",[1313,296,1369,370]],[1183,51,1282,126,1232,88,"fone",[1192,66,1268,123]],[659,433,718,536,688,484,"fone",[659,444,707,522]],[397,23,479,124,438,73,"surpresa",[397,35,462,149]],[1348,197,1432,269,1390,233,"surpresa",[1359,212,1423,269]],[1091,383,1180,477,1135,430,"inclina",[1091,396,1160,466]],[1322,89,1397,192,1359,140,"espia",[1322,101,1382,180]],[370,530,453,644,411,587,"espia",[388,543,453,630]],[792,215,871,323,831,269,"fone",[808,222,863,304]],[286,74,347,163,316,118,"inclina",[299,87,359,155]],[886,63,976,146,931,104,"surpresa",[894,82,965,146]],[481,430,556,550,518,490,"espia",[495,443,556,535]]],"bale":[[555,731,645,850,600,790,"surpresa",[555,742,626,832]],[711,408,783,496,747,452,"inclina",[711,420,770,488]],[659,722,742,829,700,775,"surpresa",[676,733,742,814]],[1263,768,1339,856,1301,812,"inclina",[1263,780,1324,848]],[1052,396,1145,471,1098,433,"bailarina",[1062,411,1133,471]],[886,72,979,155,932,113,"surpresa",[894,91,965,155]],[1006,243,1094,337,1050,290,"inclina",[1009,256,1074,328]],[1400,532,1515,614,1457,573,"espia",[1419,550,1506,614]],[454,123,562,208,508,165,"bailarina",[465,141,547,208]],[1059,130,1156,227,1107,178,"surpresa",[1073,152,1147,221]],[1296,615,1378,700,1337,657,"inclina",[1312,627,1378,692]],[1189,597,1267,678,1228,637,"surpresa",[1196,616,1255,674]],[579,331,676,428,627,379,"surpresa",[593,353,667,428]]],"mercado":[[698,746,775,860,736,803,"chef",[714,755,775,814]],[1430,233,1505,306,1467,269,"surpresa",[1436,250,1493,303]],[802,481,873,557,837,519,"inclina",[815,491,873,549]],[708,600,792,719,750,659,"espia",[709,608,776,700]],[260,704,379,798,319,751,"chef",[273,725,360,798]],[212,337,296,455,254,396,"surpresa",[227,348,296,438]],[1426,693,1527,770,1476,731,"chef",[1438,709,1515,770]],[885,640,956,735,920,687,"surpresa",[885,649,943,722]],[635,118,698,213,666,165,"chef",[645,129,698,204]],[16,343,136,420,76,381,"espia",[36,359,127,417]],[696,903,778,1006,737,954,"espia",[696,917,760,996]],[331,238,409,306,370,272,"surpresa",[342,255,401,305]],[1252,754,1326,830,1289,792,"inclina",[1253,764,1310,822]],[666,359,756,431,711,395,"inclina",[674,375,742,431]],[909,465,987,536,948,500,"surpresa",[916,479,975,535]]],"festa":[[755,890,847,967,801,928,"fone",[772,907,841,965]],[254,609,343,704,298,656,"inclina",[273,622,343,694]],[9,700,81,823,45,761,"surpresa",[23,712,81,807]],[1263,717,1336,800,1299,758,"inclina",[1277,727,1333,792]],[541,638,637,715,589,676,"fone",[550,657,622,711]],[146,695,207,791,176,743,"espia",[147,705,196,778]],[435,633,484,711,459,672,"fone",[437,644,476,708]],[71,869,171,949,121,909,"fone",[87,886,169,949]],[951,168,1076,241,1013,204,"espia",[972,183,1067,241]],[1215,317,1300,436,1257,376,"surpresa",[1233,328,1300,418]],[728,728,786,838,757,783,"fone",[728,740,775,825]],[1355,382,1439,481,1397,431,"inclina",[1355,396,1421,470]]],"parque":[[472,754,545,843,508,798,"inclina",[485,767,545,835]],[568,77,656,196,612,136,"surpresa",[586,88,656,178]],[1177,686,1295,757,1236,721,"parque",[1197,701,1281,757]],[744,516,821,615,782,565,"espia",[760,528,821,606]],[90,914,152,1024,121,969,"inclina",[94,925,140,1021]],[347,874,417,965,382,919,"surpresa",[360,887,416,989]],[639,777,749,853,694,815,"parque",[657,794,736,853]],[401,210,475,330,438,270,"espia",[415,223,474,315]],[464,852,533,976,498,914,"inclina",[467,863,521,958]],[1282,765,1363,857,1322,811,"inclina",[1280,776,1346,847]],[295,503,369,623,332,563,"espia",[296,517,355,609]],[1199,892,1296,974,1247,933,"surpresa",[1214,908,1287,973]],[665,275,760,347,712,311,"chapeu",[677,291,750,346]]],"mar":[[289,575,357,661,323,618,"mergulho",[301,586,357,652]],[435,888,506,975,470,931,"mergulho",[435,900,492,965]],[894,645,967,739,930,692,"mergulho",[894,656,953,728]],[648,423,746,498,697,460,"mergulho",[655,439,737,504]],[1435,488,1507,575,1471,531,"mergulho",[1439,500,1493,565]],[1322,471,1400,565,1361,518,"mergulho",[1337,484,1395,555]],[923,820,985,897,954,858,"mergulho",[933,831,983,889]],[1346,774,1412,850,1379,812,"mergulho",[1346,784,1399,843]],[885,365,993,448,939,406,"mergulho",[902,386,984,447]],[540,560,602,637,571,598,"mergulho",[550,571,599,629]],[832,14,927,94,879,54,"mergulho",[838,31,911,94]],[125,599,245,694,185,646,"mergulho",[133,620,224,694]],[422,568,493,655,457,611,"mergulho",[423,580,479,645]],[49,135,126,221,87,178,"mergulho",[64,147,126,212]],[1008,296,1116,376,1062,336,"mergulho",[1015,312,1097,376]],[707,320,769,397,738,358,"mergulho",[717,331,767,389]],[41,475,113,561,77,518,"mergulho",[55,486,108,552]],[487,334,552,410,519,372,"mergulho",[490,344,539,403]]],"castelo":[[1356,292,1431,364,1393,328,"princesa",[1361,306,1418,364]],[868,383,940,484,904,433,"surpresa",[868,395,923,489]],[538,801,601,884,569,842,"espia",[548,811,601,881]],[405,735,485,855,445,795,"surpresa",[423,747,492,853]],[648,400,730,519,689,459,"espia",[655,408,714,500]],[950,109,1017,218,983,163,"espia",[952,121,1004,203]],[810,539,866,648,838,593,"princesa",[810,549,857,637]],[829,658,911,734,870,696,"princesa",[835,675,898,724]],[1089,294,1164,366,1126,330,"surpresa",[1096,311,1155,370]],[1360,612,1448,690,1404,651,"princesa",[1370,629,1437,690]],[597,126,670,221,633,173,"surpresa",[612,136,670,209]],[986,393,1064,465,1025,429,"princesa",[993,408,1052,460]],[1237,564,1332,643,1284,603,"princesa",[1247,580,1320,643]],[588,277,672,361,630,319,"surpresa",[599,297,663,360]],[329,262,411,343,370,302,"princesa",[335,281,400,340]],[81,248,201,325,141,286,"espia",[90,264,181,325]],[345,532,417,655,381,593,"princesa",[358,540,417,639]]],"fadas":[[631,803,692,908,661,855,"fada",[643,813,692,892]],[1313,434,1390,523,1351,478,"inclina",[1328,447,1387,515]],[1059,394,1133,483,1096,438,"inclina",[1074,407,1133,475]],[1000,621,1062,715,1031,668,"fada",[1012,631,1062,709]],[381,691,470,784,425,737,"inclina",[400,702,470,774]],[1361,591,1478,665,1419,628,"espia",[1370,607,1461,668]],[731,31,816,102,773,66,"fada",[737,50,801,100]],[34,628,137,730,85,679,"inclina",[49,652,128,730]],[668,697,754,790,711,743,"fada",[675,719,741,790]],[844,103,927,206,885,154,"espia",[844,117,909,196]],[102,264,196,341,149,302,"surpresa",[115,279,186,337]],[1391,385,1476,460,1433,422,"fada",[1397,404,1461,460]],[1373,135,1450,220,1411,177,"inclina",[1387,147,1449,212]]],"dinos":[[543,803,624,895,583,849,"inclina",[543,816,607,886]],[1401,248,1521,325,1461,286,"espia",[1410,264,1498,325]],[480,445,572,533,526,489,"chapeu",[488,465,559,533]],[597,346,722,436,659,391,"espia",[607,367,702,431]],[844,124,941,212,892,168,"chapeu",[857,145,931,212]],[85,526,169,607,127,566,"surpresa",[97,545,161,604]],[1361,463,1420,578,1390,520,"chapeu",[1370,474,1419,561]],[810,756,887,849,848,802,"espia",[826,768,887,846]],[1201,671,1291,747,1246,709,"inclina",[1215,687,1283,745]],[865,434,953,504,909,469,"surpresa",[874,450,940,504]],[1402,715,1467,797,1434,756,"espia",[1402,725,1456,793]],[209,35,287,111,248,73,"surpresa",[216,54,275,111]],[1144,540,1231,659,1187,599,"espia",[1145,548,1215,640]]],"doces":[[743,481,819,557,781,519,"inclina",[759,491,818,549]],[1191,159,1271,278,1231,218,"chef",[1191,174,1254,263]],[1238,368,1305,456,1271,412,"inclina",[1240,380,1290,448]],[1060,165,1135,261,1097,213,"surpresa",[1076,175,1135,260]],[666,585,774,669,720,627,"chef",[691,604,757,663]],[912,26,983,121,947,73,"surpresa",[924,36,975,109]],[700,234,766,307,733,270,"inclina",[703,244,754,304]],[960,261,1046,333,1003,297,"chef",[969,274,1022,324]],[284,181,343,256,313,218,"inclina",[300,192,341,247]],[1100,636,1212,733,1156,684,"chef",[1114,659,1199,733]],[1058,508,1135,596,1096,552,"inclina",[1058,520,1120,588]],[516,340,586,460,551,400,"surpresa",[530,351,586,443]],[111,774,197,857,154,815,"chef",[122,792,189,857]]],"circo":[[659,171,756,268,707,219,"surpresa",[675,193,747,268]],[424,665,490,769,457,717,"bailarina",[435,674,490,753]],[539,663,628,757,583,710,"inclina",[539,676,608,748]],[1109,406,1179,510,1144,458,"bailarina",[1123,415,1179,493]],[1111,894,1180,973,1145,933,"inclina",[1115,904,1165,964]],[551,759,626,864,588,811,"espia",[566,767,626,850]],[791,380,860,475,825,427,"surpresa",[798,389,847,462]],[346,19,436,95,391,57,"inclina",[354,35,422,95]],[889,266,980,386,934,326,"espia",[909,275,975,367]],[1008,744,1095,812,1051,778,"bailarina",[1020,756,1086,812]],[997,569,1072,668,1034,618,"inclina",[1015,582,1071,657]],[792,666,858,761,825,713,"surpresa",[807,676,859,749]],[100,885,194,972,147,928,"inclina",[114,904,186,971]],[521,415,586,497,553,456,"espia",[521,425,575,493]]],"gelo":[[1135,419,1200,515,1167,467,"neve",[1148,429,1200,504]],[1100,690,1172,810,1136,750,"neve",[1100,697,1158,788]],[1425,584,1523,665,1474,624,"neve",[1432,600,1508,665]],[774,673,837,795,805,734,"neve",[785,681,837,774]],[564,124,646,199,605,161,"neve",[578,139,639,198]],[1363,246,1453,328,1408,287,"neve",[1376,264,1444,327]],[184,89,275,177,229,133,"neve",[191,110,262,177]],[300,313,366,435,333,374,"neve",[314,321,366,414]],[1252,272,1313,374,1282,323,"neve",[1252,279,1301,362]],[407,753,463,854,435,803,"neve",[407,763,453,858]],[46,808,91,891,68,849,"neve",[58,816,91,878]],[118,714,178,827,148,770,"neve",[128,726,178,825]],[932,418,988,529,960,473,"neve",[932,426,977,512]],[550,414,610,513,580,463,"neve",[560,426,610,505]],[653,417,712,517,682,467,"neve",[653,426,701,502]],[828,424,887,499,857,461,"neve",[840,433,887,495]],[246,801,329,883,287,842,"neve",[256,820,318,883]]],"natal":[[451,698,533,819,492,758,"natal",[451,708,516,799]],[24,656,111,746,67,701,"neve",[31,677,100,746]],[0,858,90,925,45,891,"natal",[7,870,77,925]],[652,493,716,592,684,542,"neve",[663,506,716,589]],[870,633,943,755,906,694,"neve",[884,641,943,734]],[366,533,439,655,402,594,"neve",[380,541,439,634]],[440,185,516,304,478,244,"natal",[455,194,516,286]],[596,395,702,476,649,435,"natal",[602,411,688,476]],[780,641,870,717,825,679,"neve",[792,656,862,717]],[787,178,872,252,829,215,"neve",[805,194,864,252]],[339,418,389,501,364,459,"neve",[339,426,378,492]],[1261,252,1316,340,1288,296,"neve",[1266,263,1303,326]],[1131,435,1242,510,1186,472,"natal",[1142,451,1227,510]],[530,64,582,175,556,119,"neve",[538,73,582,158]]],"nuvens":[[843,181,937,275,890,228,"inclina",[851,203,923,274]],[1339,518,1398,603,1368,560,"fada",[1349,528,1398,603]],[97,165,153,252,125,208,"princesa",[106,174,153,251]],[1081,472,1206,546,1143,509,"espia",[1090,488,1185,546]],[397,313,495,390,446,351,"inclina",[412,329,487,382]],[517,55,585,147,551,101,"espia",[517,65,571,138]],[1387,344,1470,423,1428,383,"inclina",[1399,361,1462,423]],[571,594,649,667,610,630,"fada",[578,608,636,663]],[1107,306,1189,378,1148,342,"princesa",[1119,320,1182,378]],[853,759,959,832,906,795,"inclina",[870,776,949,832]],[1248,881,1327,948,1287,914,"fada",[1260,898,1320,948]],[839,621,898,695,868,658,"princesa",[851,632,898,688]],[652,74,729,145,690,109,"fada",[658,88,717,139]],[734,95,812,167,773,131,"princesa",[745,111,804,162]],[374,114,477,211,425,162,"inclina",[389,138,468,204]]],"desfile":[[156,294,232,383,194,338,"inclina",[171,307,232,375]],[1105,665,1175,776,1140,720,"surpresa",[1118,675,1175,748]],[323,754,391,843,357,798,"inclina",[336,767,391,835]],[1421,435,1513,515,1467,475,"princesa",[1435,453,1504,513]],[1276,440,1348,519,1312,479,"inclina",[1291,450,1347,511]],[889,654,962,730,925,692,"inclina",[888,664,946,722]],[767,622,819,746,793,684,"princesa",[775,632,819,726]],[1190,781,1254,864,1222,822,"espia",[1200,791,1254,854]],[885,111,961,204,923,157,"inclina",[901,122,962,194]],[1023,850,1108,927,1065,888,"princesa",[1040,869,1102,923]],[751,182,829,263,790,222,"surpresa",[762,201,821,263]],[794,842,872,910,833,876,"princesa",[806,858,864,904]],[350,872,425,952,387,912,"surpresa",[356,891,413,952]],[993,116,1048,240,1020,178,"princesa",[993,126,1036,219]]]};
const DIFS={"1":[[0,280,177,152,85,1],[7,586,109,54,165,0],[1,52,436,82,72,1],[3,209,13,72,70,1],[8,326,339,61,60,0],[2,504,161,73,43,1],[5,46,46,50,49,0],[6,309,83,36,52,0],[4,370,433,43,39,1]],"2":[[8,23,297,96,88,0],[9,650,296,95,86,0],[0,535,154,88,89,1],[2,135,349,90,77,1],[6,151,48,74,79,0],[11,27,395,81,56,0],[10,662,392,81,54,0],[3,223,429,65,66,1],[7,139,148,58,71,0],[1,366,276,61,58,1],[4,530,438,60,56,1],[5,540,333,47,46,1],[12,364,31,31,51,0]],"3":[[9,12,402,146,93,0],[7,633,185,115,86,0],[0,164,43,78,73,1],[10,508,416,81,50,0],[11,590,416,79,50,0],[4,450,12,57,53,1],[5,326,60,46,58,0],[2,579,47,46,51,1],[8,459,169,79,29,0],[3,574,139,52,43,1],[1,244,387,48,45,1],[6,675,133,32,27,0]],"4":[[9,626,24,115,74,0],[0,384,394,93,88,1],[8,624,312,86,84,0],[7,530,294,84,84,0],[5,448,17,65,95,0],[3,263,16,74,72,1],[12,65,25,69,64,0],[6,521,96,53,79,0],[11,364,334,43,57,0],[1,284,180,44,48,1],[2,203,8,44,41,1],[4,72,145,37,33,1],[10,266,93,37,32,0]],"5":[[2,141,120,122,99,1],[12,510,427,150,69,0],[9,669,262,82,74,0],[10,666,369,70,82,0],[0,25,4,62,67,1],[1,388,421,64,64,1],[11,316,406,71,45,0],[6,594,86,76,42,0],[5,419,94,76,34,0],[4,301,70,41,61,0],[8,666,142,61,29,0],[7,507,142,60,29,0],[3,45,167,35,33,1]],"6":[[9,19,346,177,71,0],[4,430,8,99,84,0],[7,577,332,87,86,0],[1,233,80,89,82,1],[2,322,371,112,54,1],[3,237,4,79,74,1],[6,52,59,89,54,0],[0,50,146,44,97,1],[5,358,48,41,75,0],[8,229,311,44,42,0]],"7":[[0,653,162,87,73,1],[7,17,423,76,71,0],[8,13,290,78,67,0],[6,483,431,83,48,0],[4,420,28,47,62,0],[9,216,82,50,56,0],[1,267,432,50,50,1],[5,269,59,33,67,0],[2,336,252,41,37,1],[3,670,282,39,35,1]],"8":[[0,559,278,107,68,1],[10,390,124,108,66,0],[9,519,458,82,54,0],[4,88,77,63,57,0],[7,652,183,61,56,0],[1,53,434,54,49,1],[2,120,323,47,45,1],[6,626,56,63,33,0],[3,364,349,40,40,1],[5,249,59,33,48,0],[8,363,211,47,27,0]],"9":[[8,618,371,116,90,0],[7,512,239,93,60,0],[6,400,279,86,49,0],[0,62,372,64,61,1],[2,403,120,60,52,1],[4,324,12,28,66,0],[3,185,391,43,41,1],[1,272,206,44,40,1],[10,524,125,35,48,0],[5,123,186,55,30,0],[9,549,350,28,39,0]],"10":[[10,268,380,183,78,0],[5,46,105,117,98,0],[6,96,223,106,88,0],[7,623,173,89,89,0],[8,529,218,88,88,0],[1,333,184,116,64,1],[3,472,101,76,90,1],[11,252,54,120,56,0],[0,603,417,79,75,1],[2,57,428,71,67,1],[9,363,118,23,54,0],[4,433,43,33,28,1]],"11":[[8,649,244,95,114,0],[10,426,231,98,94,0],[9,252,369,66,78,0],[5,352,0,59,55,0],[1,106,169,57,54,1],[2,368,378,47,54,1],[3,319,149,50,47,1],[11,547,348,59,39,0],[0,576,74,40,38,1],[4,70,269,41,37,1],[7,510,123,35,33,0],[6,301,103,34,32,0]],"12":[[4,231,300,93,85,1],[9,55,424,80,72,0],[10,494,424,79,72,0],[6,81,81,57,54,0],[11,0,107,55,55,0],[1,377,57,54,56,1],[2,36,195,57,51,1],[7,672,192,53,47,0],[0,530,161,51,48,1],[8,440,245,50,46,0],[3,224,465,38,39,1],[5,254,38,25,57,0]],"13":[[13,571,400,167,50,0],[7,686,10,68,67,0],[8,520,66,64,64,0],[11,24,259,46,87,0],[5,621,98,53,52,1],[6,210,24,51,50,1],[12,35,391,68,35,0],[1,142,96,45,44,1],[4,481,251,49,39,1],[9,287,91,30,60,0],[2,33,442,40,40,1],[0,335,28,35,32,1],[10,11,219,32,34,0],[3,327,304,31,32,1]],"14":[[5,404,382,129,107,0],[10,0,445,169,67,0],[9,504,290,123,79,0],[6,286,389,77,56,0],[4,485,61,88,45,1],[0,275,29,62,51,1],[2,629,151,54,46,1],[7,522,20,65,37,0],[11,349,42,32,64,0],[3,181,429,47,42,1],[1,393,285,33,32,1],[8,444,94,23,40,0]],"15":[[3,44,277,69,96,1],[10,32,425,103,62,0],[4,612,404,65,67,1],[9,414,17,69,52,0],[0,194,158,58,55,1],[8,488,46,58,49,0],[5,287,82,37,64,0],[7,121,63,39,54,0],[1,445,321,42,42,1],[11,54,129,32,42,0],[2,579,61,35,38,1],[6,535,139,37,31,0]],"16":[[6,574,377,91,53,0],[1,505,19,83,58,1],[0,397,164,57,68,1],[4,285,191,44,46,1],[2,400,384,45,44,1],[5,249,86,31,63,0],[7,59,54,43,40,0],[8,681,85,34,37,0],[3,684,332,34,36,1]],"17":[[10,655,47,90,106,0],[8,37,51,94,93,0],[9,566,56,81,86,0],[0,527,228,110,62,1],[2,133,15,60,58,1],[4,413,231,36,95,1],[15,352,29,54,50,0],[14,296,18,51,52,0],[6,637,448,52,46,1],[3,571,364,45,48,1],[13,210,441,53,38,0],[1,487,453,42,39,1],[5,261,90,40,40,1],[7,669,228,37,35,1],[11,349,90,25,49,0],[12,196,407,50,23,0]],"18":[[10,108,420,83,79,0],[6,469,213,84,50,0],[8,392,148,60,61,0],[0,611,445,60,57,1],[3,317,20,70,45,1],[4,664,49,49,48,1],[2,579,231,44,41,1],[7,300,82,26,56,0],[1,65,234,34,31,1],[9,117,115,23,36,0],[5,239,409,26,26,1]],"19":[[12,560,292,89,51,0],[4,413,191,48,56,1],[6,53,2,55,48,0],[1,192,268,47,56,1],[11,104,423,77,28,0],[3,232,50,43,47,1],[2,703,384,42,42,1],[5,529,211,37,46,1],[10,377,115,27,50,0],[9,315,37,37,34,0],[0,531,27,34,34,1],[8,68,148,33,35,0],[7,88,54,30,33,0]],"20":[[3,506,46,103,58,1],[6,178,58,72,69,0],[0,494,363,54,47,1],[8,373,17,54,37,0],[9,451,50,52,38,0],[10,167,373,42,47,0],[4,344,427,42,38,1],[2,85,228,38,41,1],[7,355,182,28,50,0],[1,237,150,33,30,1],[11,359,385,26,36,0],[5,676,121,26,30,1]]};
const comClasse=c=>{el.classList.add(c);limpar.push(()=>el.classList.remove(c))};
const conta=(q,ic)=>`<button class="a-dica" aria-label="Help">💡</button><span class="a-conta">${`<i>${ic}</i>`.repeat(q)}</span>`;
const marca=(cx,cy,d,cls)=>{const m=document.createElement('span');m.className=cls;m.style.cssText=`left:${cx}%;top:${cy}%;width:${d}%`;return m};
function aoMudar(f){const h=()=>f();addEventListener('resize',h);limpar.push(()=>removeEventListener('resize',h));f()}
/* ajuda: só quando a criança toca na lâmpada */
function ajuda(id,mostra){
/* a ajuda nunca vem sozinha: depois de um tempo a lâmpada só pisca para lembrar que existe */
let t,usos=0;const lamp=$('.a-dica:not(.a-zoom)'),arma=()=>{clearTimeout(t);lamp.classList.remove('chama');t=setTimeout(()=>{if(id===vivo)lamp.classList.add('chama')},45000)};
limpar.push(()=>clearTimeout(t));arma();
lamp.onclick=()=>{U.say("Look here!");usos+=mostra();arma()};
return {arma,usos:()=>usos}}
/* a cena só aparece com todas as imagens prontas; depois adianta as do próximo nível */
let adianta=[];
function junto(caixa,id,prox){caixa.classList.add('espera');
Promise.all([...caixa.querySelectorAll('img')].map(i=>i.decode().catch(()=>{}))).then(()=>{caixa.classList.remove('espera');if(id===vivo)adianta=prox.map(s=>{const i=new Image();i.src=s;return i})})}
const FALA_CENA={praia:"I'm at the beach!",disco:"I'm at the party!",festa:"I'm at the party!",cidade:"I'm in the city!",espaco:"I'm in space!",parque:"I'm at the park!",gelo:"I'm in the snow!",natal:"I'm in the snow!",mar:"I'm in the sea!",doces:"I'm in candy land!",fadas:"I'm in the garden!"};
const ORDEM=['praia','sorvete','parque','disco','festa','fadas','escola','espaco','doces','mar','cidade','bale','gelo','dinos','circo','mercado','castelo','nuvens','desfile','natal'];
/* unicórnios que já moram no desenho: não são a Uni e não contam como erro */
const OUTROS={nuvens:[[600,125,720,210],[740,150,835,245],[345,195,470,300],[845,255,1005,385],[535,335,680,450],[680,395,840,515],[890,395,1055,530],[1120,360,1265,445],[830,595,1005,720],[735,690,905,800],[205,785,365,925],[1030,785,1250,950],[1250,825,1410,975]],desfile:[[105,450,385,685],[520,395,625,540],[750,405,935,600],[925,390,1105,585],[1075,200,1165,350],[1180,195,1285,350],[1285,220,1385,340],[1435,355,1520,450]]};
function acha(n,id){
comClasse('j-acha');
const nome=ORDEM[(n-1)%20],volta=n>20?1:0,q=n<=3?6:n<=8?7:n<=14?8:9,falsas=volta?n>30?3:2:0;
/* do nível 11 em diante a Uni fica menor e mais escondida */
const L=CENAS[nome].map(b=>n>10&&b[7]?[...b[7],(b[7][0]+b[7][2])/2,(b[7][1]+b[7][3])/2,b[6],'p']:[...b.slice(0,7),'']);
/* espalha pela cena toda, sem repetir pose nem canto */
const usa=[],vagas=new Set(L.keys());
while(usa.length<q+falsas&&vagas.size){let m=null,nota=-1e9;for(const i of vagas){const d=Math.min(520,...usa.map(j=>Math.hypot(L[i][4]-L[j][4],L[i][5]-L[j][5])));const t=d-usa.filter(j=>L[j][6]===L[i][6]).length*45+Math.random()*(usa.length?130:900);if(t>nota){nota=t;m=i}}usa.push(m);vagas.delete(m)}
const mist=shuffle(usa);usa.splice(0,usa.length,...mist);
const certas=new Set(usa.slice(0,q));
const xs=usa.map(i=>({i,ok:certas.has(i),b:L[i]})).sort((a,b)=>a.b[3]-b.b[3]);
tela(`Level ${n}`,`<div class="a-mundo"><div class="a-cena"><img class="a-fundo" src="jg/uni3/${nome}.webp" alt="" draggable="false">${xs.map(o=>`<img class="a-uni ${o.ok?'':'outra'}" src="jg/uni5/${nome}${o.i}${o.b[7]}.webp" alt="" draggable="false" style="left:${o.b[0]/15.36}%;top:${o.b[1]/10.24}%;width:${(o.b[2]-o.b[0])/15.36}%">`).join('')}</div></div><button class="a-lado e" aria-label="Left">‹</button><button class="a-lado d" aria-label="Right">›</button>`,()=>mapa('acha'),`<button class="a-dica a-zoom" aria-label="Zoom">🔍</button>`+conta(q,'<img src="jg/uni5/rosto.webp" alt="">'));
const mundo=$('.a-mundo'),cena=$('.a-cena'),imgs=[...el.querySelectorAll('.a-uni')];
xs.forEach((o,k)=>o.e=imgs[k]);
const lados=()=>{if(id!==vivo||!cena.isConnected)return;const m=mundo.scrollWidth-mundo.clientWidth;$('.a-lado.e').classList.toggle('on',m>4&&mundo.scrollLeft>8);$('.a-lado.d').classList.toggle('on',m>4&&mundo.scrollLeft<m-8)};
let zoom=false;
const ajusta=()=>{const c=$('.a-mundo');if(!c)return;const W=c.clientWidth,H=c.clientHeight,deitado=innerWidth>innerHeight;
const w=(deitado?Math.min(W,H*1.5):Math.max(W,H*1.5))*(zoom?1.8:1),fx=(mundo.scrollLeft+W/2)/(cena.clientWidth||1),fy=(mundo.scrollTop+H/2)/(cena.clientHeight||1);
cena.style.width=Math.floor(w)+'px';mundo.scrollLeft=fx*cena.clientWidth-W/2;mundo.scrollTop=fy*cena.clientHeight-H/2;lados()};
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
const salta=o=>{const i=new Image(),W=cena.clientWidth,H=cena.clientHeight,h=mundo.clientHeight*.3;i.className='a-salta';i.src=`jg/uni4/p_${o.b[6]}.webp`;
i.decode().then(()=>{const w=h*i.naturalWidth/i.naturalHeight,x=Math.max(4,Math.min(W-w-4,o.b[4]/1536*W-w/2)),y=Math.max(H*.09,Math.min(H-h-4,o.b[5]/1024*H-h*.6));
i.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;cena.appendChild(i);
i.animate([{transform:'translateY(25%) scale(.25)',opacity:0},{transform:'translateY(-14%) scale(1.08)',opacity:1,offset:.16},{transform:'none',offset:.28},{transform:'translateY(-10%) rotate(-5deg)',offset:.42},{transform:'none',offset:.55},{transform:'translateY(-7%) rotate(5deg)',offset:.68},{transform:'none',opacity:1,offset:.82},{transform:'translateY(25%) scale(.25)',opacity:0}],{duration:1900,easing:'ease-out'}).onfinish=()=>i.remove()}).catch(()=>{})};
/* primeiro toque: só aproxima da região. Segundo toque: circula a Uni */
let alvo=null;
const aj=ajuda(id,()=>{const novo=!alvo||alvo.f;if(novo){alvo=rnd(xs.filter(o=>o.ok&&!o.f));if(!alvo)return 0}
const o=alvo;if(!zoom)aproxima(true);const fora=novo?.22:0,lado=()=>(Math.random()<.5?-1:1)*fora;
mundo.scrollTo({left:o.b[4]/1536*cena.clientWidth-mundo.clientWidth*(.5+lado()),top:o.b[5]/1024*cena.clientHeight-mundo.clientHeight*(.5+lado()),behavior:'smooth'});
if(novo)return .5;poe(o,'a-luz',3600);return 1});
junto(mundo,id,[`jg/uni3/${ORDEM[n%20]}.webp`,...CENAS[ORDEM[n%20]].map((_,i)=>`jg/uni5/${ORDEM[n%20]}${i}${n>=10&&_[7]?'p':''}.webp`)]);
cena.onclick=async e=>{if(fim)return;
const r=cena.getBoundingClientRect(),s=1536/r.width,x=(e.clientX-r.left)*s,y=(e.clientY-r.top)*s,tol=22*s;
/* o toque vale para a Uni mais perto do dedo */
const o=xs.filter(o=>!o.f&&x>o.b[0]-tol&&x<o.b[2]+tol&&y>o.b[1]-tol&&y<o.b[3]+tol).sort((a,b)=>Math.hypot(x-a.b[4],y-a.b[5])-Math.hypot(x-b.b[4],y-b.b[5]))[0];
if(!o){if((OUTROS[nome]||[]).some(b=>x>b[0]&&x<b[2]&&y>b[1]&&y<b[3])){U.say("That's not me! Look again!");return}
const m=marca(x/15.36,y/10.24,4,'a-toque');cena.appendChild(m);setTimeout(()=>m.remove(),500);return}
if(!o.ok){erros++;U.chime(false);o.e.classList.add('nao');setTimeout(()=>o.e.classList.remove('nao'),500);U.say("That's not me! Look again!");return}
o.f=true;k++;U.chime(true);poe(o,'a-achou');o.e.classList.add('viu');salta(o);el.querySelectorAll('.a-conta i')[k-1].classList.add('ok');aj.arma();
if(k<q){U.say(k===1?"One! You found me!":cap(N[k-1])+'!');return}
fim=true;await U.say(cap(N[k-1])+"! You found them all!");if(id!==vivo)return;venceu('acha',n,notaPorErros(Math.floor(erros+aj.usos()*2)))};
$('.a-fundo').onload=()=>{mundo.scrollLeft=(mundo.scrollWidth-mundo.clientWidth)/2;lados()};
U.say(((FALA_CENA[nome]||'')+" Can you find me?").trim());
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
const xs=usa.map(i=>({b:L[i]})),fundo=`<img src="jg/dif3/${nome}.webp" alt="" draggable="false">`;
tela(`Level ${n}`,`<div class="d-par"><div class="d-q">${fundo}</div><div class="d-q">${fundo}${xs.map(o=>`<img class="d-p" src="jg/dif3/${nome}_${o.b[0]}.webp" alt="" draggable="false" style="left:${o.b[1]/7.68}%;top:${o.b[2]/5.12}%;width:${o.b[3]/7.68}%">`).join('')}</div></div>`,()=>mapa('erros'),conta(q,'⭐'));
const qs=[...el.querySelectorAll('.d-q')],px=DIF_ORD[n%20];
junto($('.d-par'),id,[`jg/dif3/${px}.webp`,...DIFS[px].map(b=>`jg/dif3/${px}_${b[0]}.webp`)]);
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
o.f=true;k++;U.chime(true);poe(o,'a-achou');el.querySelectorAll('.a-conta i')[k-1].classList.add('ok');aj.arma();fala=Date.now();
if(k<q){U.say(k===1?"One! You found one!":cap(N[k-1])+'!');return}
fim=true;await U.say(cap(N[k-1])+"! You found them all!");if(id!==vivo)return;venceu('erros',n,notaPorErros(Math.floor(erros/3+aj.usos()*2)))});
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
