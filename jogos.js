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
logica:{nome:'Unicorn Logic',ic:'🧠',n:12,say:"One unicorn in each color!"},
quebra:{nome:'Puzzle',ic:'🧩',n:12,say:"Let's build the puzzle!"}
};
function tela(titulo,corpo,voltar,extra=''){
el.classList.add('on');
el.innerHTML=`<div class="j-top"><button class="j-back" aria-label="Back">←</button><b>${titulo}</b><span class="j-info">${extra}</span></div><div class="j-body">${corpo}</div>`;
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
U.addStar(novo?stars:1);U.bump({fun:15});
const prox=n<JOGOS[g].n;
const d=document.createElement('div');d.className='j-fim';
d.innerHTML=`<div class="j-card"><img src="uni/feliz.webp" alt=""><div class="j-stars">${'⭐'.repeat(stars)}</div><h3>${stars===3?'Amazing!':'Great job!'}</h3>${prox?'<button class="btn" id="j-next">Next level ▶</button>':''}<button class="btn alt" id="j-map">Levels</button></div>`;
el.appendChild(d);
U.say((stars===3?'Three stars! Amazing!':stars===2?'Two stars! Great job!':'One star! You did it!'));
if(prox)d.querySelector('#j-next').onclick=()=>fase(g,n+1);
d.querySelector('#j-map').onclick=()=>mapa(g);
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
m.forEach((l,y)=>[...l].forEach((c,x)=>{if(c==='P')uni={x,y,dx:0,dy:0,nx:0,ny:0}}));
const ini={x:uni.x,y:uni.y};
const tipos=shuffle(FRUTAS.slice(0,5)).slice(0,2+Math.min(2,Math.floor(n/3)));
m.forEach((l,y)=>[...l].forEach((c,x)=>{if(c==='.'&&(x+y*2)%(n<3?3:2)===0)comida.set(x+','+y,rnd(tipos))}));
const cantos=[[0,0],[W-1,0],[0,H-1],[W-1,H-1]];
for(let i=0;i<Math.min(1+Math.floor((n-1)/3),3);i++)nuvens.push({x:cantos[i][0],y:cantos[i][1],ix:cantos[i][0],iy:cantos[i][1],dx:0,dy:0});
tela(`Level ${n}`,`<div class="j-lab" style="--w:${W};--h:${H}"></div><div class="j-setas"><button data-d="0,-1">▲</button><button data-d="-1,0">◀</button><button data-d="0,1">▼</button><button data-d="1,0">▶</button></div>`,()=>mapa('comilao'),'❤️❤️❤️');
const lab=$('.j-lab');
const pos=(e,o)=>{e.style.left=o.x/W*100+'%';e.style.top=o.y/H*100+'%'};
const novo=(cls,txt,o)=>{const d=document.createElement('div');d.className=cls;d.textContent=txt;lab.appendChild(d);pos(d,o);return d};
m.forEach((l,y)=>[...l].forEach((c,x)=>{if(c==='#')novo('j-muro','',{x,y})}));
const fe=new Map();comida.forEach((f,k)=>{const [x,y]=k.split(',').map(Number);fe.set(k,novo('j-fruta',f[1],{x,y}))});
const eu=novo('j-uni','',uni);
nuvens.forEach(c=>c.e=novo('j-nuvem','🌧️',c));
const pode=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&m[y][x]!=='#';
const vira=(dx,dy)=>{uni.nx=dx;uni.ny=dy};
el.querySelectorAll('.j-setas button').forEach(b=>b.onpointerdown=e=>{e.preventDefault();vira(...b.dataset.d.split(',').map(Number))});
let p0=null;
lab.onpointerdown=e=>{p0=[e.clientX,e.clientY];lab.setPointerCapture(e.pointerId)};
lab.onpointermove=e=>{if(!p0)return;const dx=e.clientX-p0[0],dy=e.clientY-p0[1];if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;Math.abs(dx)>Math.abs(dy)?vira(Math.sign(dx),0):vira(0,Math.sign(dy));p0=[e.clientX,e.clientY]};
lab.onpointerup=()=>p0=null;
const tecla=e=>{const k={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(k){e.preventDefault();vira(...k)}};
addEventListener('keydown',tecla);limpar.push(()=>removeEventListener('keydown',tecla));
let comidas=0,pausa=0;
const bateu=()=>{if(fim||pausa>0)return;if(!nuvens.some(c=>c.x===uni.x&&c.y===uni.y))return;
vidas--;U.chime(false);$('.j-info').textContent='❤️'.repeat(vidas);
if(vidas<=0){fim=true;U.say("So close! Let's try again!").then(()=>{if(id===vivo)fase('comilao',n)});return}
U.say("Oops!");Object.assign(uni,ini,{dx:0,dy:0,nx:0,ny:0});nuvens.forEach(c=>{c.x=c.ix;c.y=c.iy;pos(c.e,c)});pos(eu,uni);pausa=4};
const t1=setInterval(()=>{if(fim)return;if(pausa>0)pausa--;
if(pode(uni.x+uni.nx,uni.y+uni.ny)){uni.dx=uni.nx;uni.dy=uni.ny}
if((uni.dx||uni.dy)&&pode(uni.x+uni.dx,uni.y+uni.dy)){uni.x+=uni.dx;uni.y+=uni.dy;pos(eu,uni);if(uni.dx)eu.classList.toggle('esq',uni.dx<0)}
const k=uni.x+','+uni.y;
if(comida.has(k)){const f=comida.get(k);comida.delete(k);fe.get(k).remove();U.chime(true);if(comidas++%3===0)U.say(cap(f[0])+'!');
if(!comida.size){fim=true;venceu('comilao',n,vidas);return}}
bateu()},250);
const t2=setInterval(()=>{if(fim||pausa>0)return;nuvens.forEach(c=>{
let op=[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>pode(c.x+a,c.y+b));
const sem=op.filter(([a,b])=>!(a===-c.dx&&b===-c.dy));if(sem.length)op=sem;
[c.dx,c.dy]=rnd(op);c.x+=c.dx;c.y+=c.dy;pos(c.e,c)});bateu()},Math.max(360,720-n*35));
limpar.push(()=>{clearInterval(t1);clearInterval(t2)});
U.say(n>1?"Watch out for the cloud!":"Eat all the fruit!");
}

/* ---------- lógica: um unicórnio por linha, coluna e cor, sem se encostar ---------- */
const TINTAS=['#ffd1e3','#cfe6ff','#fff0b3','#d5f5df','#e6d8ff','#ffdcc2'];
function solucoes(reg,N_,max=2){let q=0;const col=[],usa=new Set(),cor=new Set();
(function vai(y){if(q>=max)return;if(y===N_){q++;return}
for(let x=0;x<N_;x++){if(usa.has(x)||cor.has(reg[y][x])||(y&&Math.abs(col[y-1]-x)<2))continue;
col[y]=x;usa.add(x);cor.add(reg[y][x]);vai(y+1);usa.delete(x);cor.delete(reg[y][x])}})(0);return q}
function gerar(N_){
for(let t=0;t<4000;t++){
const sol=shuffle([...Array(N_).keys()]);if(sol.some((x,i)=>i&&Math.abs(x-sol[i-1])<2))continue;
const reg=Array.from({length:N_},()=>Array(N_).fill(-1));sol.forEach((x,y)=>reg[y][x]=y);
let falta=N_*N_-N_;
while(falta){const borda=[];
for(let y=0;y<N_;y++)for(let x=0;x<N_;x++)if(reg[y][x]<0)[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const r=reg[y+b]?.[x+a];if(r>=0)borda.push([x,y,r])});
const [x,y,r]=rnd(borda);reg[y][x]=r;falta--}
if(solucoes(reg,N_)===1)return reg;
}
return null;
}
function logica(n,id){
const T=n<=3?4:n<=7?5:6;
const reg=gerar(T)||gerar(4);const L=reg.length;
const v=Array.from({length:L},()=>Array(L).fill(0));let toques=0,fim=false;
tela(`Level ${n}`,`<p class="j-dica">🦄 in every color, row and column. No touching!</p><div class="j-grade" style="--w:${L};--h:${L}"></div>`,()=>mapa('logica'));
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
else if(u.length===L){fim=true;venceu('logica',n,toques<=L*3?3:toques<=L*5?2:1)}
else if(u.length)U.chime(true);
}
U.say("One unicorn in each color!");
}

/* ---------- quebra-cabeça ---------- */
const QUADROS=['jg/q0.jpg','jg/q1.jpg','jg/q2.jpg','jg/q3.jpg','jg/q4.jpg','jg/q5.jpg'];
function quebra(n,id){
const src=QUADROS[(n-1)%6],L=n<=4?2:n<=9?3:4,C=n<=4?3:n<=9?4:4;
let postas=0;
tela(`Level ${n}`,`<div class="j-quebra"><div class="j-quadro" style="--w:${C};--h:${L}"><img src="${src}" alt=""></div><div class="j-pecas" style="--w:${C};--h:${L}"></div></div>`,()=>mapa('quebra'));
const q=$('.j-quadro'),pc=$('.j-pecas');
const vagas=[];
for(let y=0;y<L;y++)for(let x=0;x<C;x++){const d=document.createElement('div');d.className='j-vaga';q.appendChild(d);vagas.push(d)}
shuffle(vagas.map((_,i)=>i)).forEach(i=>{const x=i%C,y=Math.floor(i/C);const b=document.createElement('button');b.className='j-peca';
b.style.cssText=`background-image:url(${src});background-size:${C*100}% ${L*100}%;background-position:${x/(C-1)*100}% ${y/(L-1)*100}%`;pc.appendChild(b);
arrastar(b,(px,py,toque)=>{if(toque)return false;const r=vagas[i].getBoundingClientRect();
if(px<r.left-20||px>r.right+20||py<r.top-20||py>r.bottom+20){U.chime(false);return false}
vagas[i].style.cssText=b.style.cssText;vagas[i].classList.add('ok');b.remove();postas++;U.chime(true);
if(postas===vagas.length){q.classList.add('pronto');setTimeout(()=>{if(id===vivo)venceu('quebra',n,3)},900)}else if(postas%3===1)U.say("It fits!");
return true})});
U.say("Let's build the puzzle!");
}

const FASE={aventura:(n,id)=>[bolhas,pares,cesta][(n-1)%3](n,id),doces,comilao,logica,quebra};
window.Jogos={
lista:JOGOS,estrelas,
total:g=>Object.values(prog()[g]||{}).length,
abrir(g){mapa(g);U.say(JOGOS[g].say)},
fechar
};
})();
