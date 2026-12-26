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
quebra:{nome:'Puzzle',ic:'🧩',n:24,say:"Let's build the puzzle!"}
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

const FASE={aventura:(n,id)=>[bolhas,pares,cesta][(n-1)%3](n,id),doces,comilao,logica,quebra};
window.Jogos={
lista:JOGOS,estrelas,
total:g=>Object.values(prog()[g]||{}).length,
abrir(g){mapa(g);U.say(JOGOS[g].say)},
fechar
};
})();
