/* Cuidados interativos da Uni: escovar os dentes, lavar as maos, banho, comida, pedidos e carinho.
   Usa a ponte window.U criada em index.html. */
(()=>{
const U=window.U, $=s=>document.querySelector(s), NS='http://www.w3.org/2000/svg';
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const el=(tag,attrs={},parent)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e};
const G=(parent,html='',attrs={})=>{const g=el('g',attrs,parent);g.innerHTML=html;return g};

/* ---------- desenhos ---------- */
const DEFS=`<defs>
<linearGradient id="c-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfeaff"/><stop offset="1" stop-color="#e9dcff"/></linearGradient>
<radialGradient id="c-skin" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#f7ecfb"/><stop offset="1" stop-color="#d9c2ec"/></radialGradient>
<linearGradient id="c-hoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0c4ff"/><stop offset="1" stop-color="#a678e0"/></linearGradient>
<linearGradient id="c-tooth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e3ecf7"/></linearGradient>
<linearGradient id="c-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bdf0ff" stop-opacity=".9"/><stop offset="1" stop-color="#5cc8f5" stop-opacity=".75"/></linearGradient>
<linearGradient id="c-tub" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cdbdf5"/></linearGradient>
</defs>`;
const TILES=()=>{let s='<rect x="-600" y="-400" width="2200" height="1500" fill="url(#c-wall)"/><g stroke="#fff" stroke-width="3" opacity=".55">';
for(let x=-600;x<1600;x+=100)s+=`<path d="M${x} -400V1100"/>`;for(let y=-400;y<1100;y+=100)s+=`<path d="M-600 ${y}H1600"/>`;return s+'</g>'};
const TOOL={
brush:`<g transform="rotate(-18)"><rect x="-6" y="14" width="250" height="44" rx="22" fill="#ff5fa2"/><rect x="60" y="25" width="120" height="12" rx="6" fill="#fff" opacity=".5"/><rect x="-78" y="12" width="110" height="34" rx="14" fill="#ff8fbf"/><g fill="#fff" stroke="#7fd6f0" stroke-width="3">${[0,1,2,3,4].map(i=>`<rect x="${-72+i*20}" y="-30" width="15" height="46" rx="7"/>`).join('')}</g></g>`,
paste:`<g transform="rotate(-25)"><path d="M-40 -34H120L140 0 120 34H-40Z" fill="#7657ff"/><rect x="-66" y="-16" width="30" height="32" rx="6" fill="#fff"/><rect x="120" y="-40" width="26" height="80" rx="6" fill="#5b3fd6"/><text x="38" y="12" text-anchor="middle" font-size="34" font-weight="800" fill="#fff" font-family="Outfit,sans-serif">Sparkle</text></g>`,
soap:`<rect x="-80" y="-50" width="160" height="100" rx="44" fill="#ff9fd0"/><rect x="-55" y="-34" width="90" height="30" rx="15" fill="#fff" opacity=".55"/><circle cx="70" cy="-55" r="22" fill="#fff" opacity=".85"/><circle cx="95" cy="-25" r="14" fill="#fff" opacity=".8"/>`,
shampoo:`<g transform="rotate(150)"><rect x="-52" y="-70" width="104" height="170" rx="34" fill="#35d0c0"/><rect x="-24" y="-112" width="48" height="46" rx="10" fill="#1f9f93"/><ellipse cx="0" cy="24" rx="36" ry="44" fill="#fff" opacity=".85"/><text x="0" y="36" text-anchor="middle" font-size="34">🫧</text></g>`,
sponge:`<rect x="-86" y="-56" width="172" height="112" rx="40" fill="#ffd45c"/><g fill="#f0ae2a" opacity=".7">${[[-48,-20,10],[-6,14,13],[40,-18,9],[48,24,11],[-46,28,7],[6,-28,8]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/>`).join('')}</g>`,
shower:`<rect x="30" y="-150" width="34" height="120" rx="16" fill="#b9b2d6" transform="rotate(35 47 -90)"/><path d="M-90 -20Q0 -90 90 -20Z" fill="#d9d4ee" stroke="#a9a0cc" stroke-width="6"/><g stroke="#5cc8f5" stroke-width="9" stroke-linecap="round" stroke-dasharray="18 22" class="drops">${[-66,-33,0,33,66].map(x=>`<path d="M${x} -8L${x*1.25} 120"/>`).join('')}</g>`,
towel:`<rect x="-100" y="-75" width="200" height="150" rx="30" fill="#8d6cff"/><path d="M-100 20H100M-100 46H100" stroke="#fff" stroke-width="10" opacity=".7"/>`
};
const SHOW_AT={brush:[0,-6],paste:[-60,30],soap:[0,0],shampoo:[0,80],sponge:[0,0],shower:[0,60],towel:[0,0]};
const germ=()=>`<circle r="30" fill="#8bc34a"/><circle cx="-24" cy="-18" r="10" fill="#8bc34a"/><circle cx="24" cy="-18" r="10" fill="#8bc34a"/><circle cx="0" cy="28" r="10" fill="#8bc34a"/><circle cx="-10" cy="-4" r="8" fill="#fff"/><circle cx="12" cy="-4" r="8" fill="#fff"/><circle cx="-9" cy="-3" r="4" fill="#1d2b12"/><circle cx="11" cy="-3" r="4" fill="#1d2b12"/><path d="M-10 14q10-8 20 0" stroke="#1d2b12" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const stain=()=>`<path d="M-30 -8Q-18 -34 8 -22Q38 -26 30 4Q34 30 2 24Q-30 32 -30 -8Z" fill="#e8b93e" opacity=".85"/>`;
const mud=()=>`<path d="M-46 -6Q-34 -46 6 -34Q54 -38 44 4Q56 42 8 38Q-40 50 -46 -6Z" fill="#8a5a3b"/><circle cx="-12" cy="-8" r="10" fill="#6f452c"/><circle cx="18" cy="12" r="7" fill="#6f452c"/><circle cx="52" cy="-30" r="9" fill="#8a5a3b"/>`;
const drop=()=>`<path d="M0 -26Q20 4 20 14a20 20 0 01-40 0Q-20 4 0 -26Z" fill="#5cc8f5" opacity=".9"/><circle cx="-7" cy="10" r="5" fill="#fff"/>`;

/* ---------- motor da brincadeira ---------- */
let cur=null;
const box=document.createElement('div');box.id='care';
box.innerHTML=`<svg id="care-svg" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice"></svg>
<div class="care-top"><button id="care-x" aria-label="Voltar">✕</button><div class="care-steps" id="care-steps"></div><button id="care-say" aria-label="Ouvir de novo">🔊</button></div>
<div class="care-cap" id="care-cap"></div><div class="care-bar"><i id="care-bar"></i></div>`;
document.body.appendChild(box);
const svg=$('#care-svg');
/* a brincadeira inteira cabe entre os botoes de cima e a legenda de baixo, em qualquer tela */
function fitView(){
const W=innerWidth,H=innerHeight,top=H<520?64:88,bot=H<520?80:118;
const [x0,w0]=W/H<1.2?[110,830]:[0,1000];
const s=Math.min(W/w0,(H-top-bot)/700),vw=W/s,vh=H/s,extra=(H-top-bot)/s-700;
svg.setAttribute('viewBox',`${x0+w0/2-vw/2} ${-top/s-extra/2} ${vw} ${vh}`);
svg.setAttribute('preserveAspectRatio','xMidYMid meet');
}
addEventListener('resize',fitView);fitView();
let line='';
function tell(t){line=t;$('#care-cap').textContent=t;return U.say(t)}
$('#care-say').onclick=()=>U.say(line);
function close(){if(!cur)return;cur.dead=true;clearInterval(cur.idle);cur=null;box.classList.remove('open');svg.innerHTML='';try{speechSynthesis.cancel()}catch(e){}U.go('daily')}
$('#care-x').onclick=close;

function open(game){
box.classList.add('open');fitView();
svg.innerHTML=DEFS+TILES();
const c=cur={dead:false,i:0,targets:[],tool:null,down:false,last:null,dist:0,talk:0,touch:Date.now(),steps:null};
c.scene=el('g',{},svg);c.fx=el('g',{},svg);c.items=el('g',{},svg);c.top=el('g',{},svg);
c.foam=el('g',{'pointer-events':'none'},svg);c.shelf=el('g',{},svg);c.slots={};c.toolG=el('g',{'pointer-events':'none'},svg);c.hand=el('g',{'pointer-events':'none',class:'care-hand'},svg);
c.nome=game.name;c.steps=game(c);
c.idle=setInterval(()=>{if(cur!==c||Date.now()-c.touch<6000)return;c.touch=Date.now();if(!c.busy)tell(line)},1000);
step(c);
}
function dots(c){$('#care-steps').innerHTML=c.steps.map((s,i)=>`<span class="${i<c.i?'ok':i===c.i?'now':''}">${s.icon}</span>`).join('')}
const MINI={brush:'translate(-30 4) scale(.34)',paste:'translate(-14 6) scale(.4)',soap:'translate(-4 4) scale(.56)',shampoo:'translate(0 6) scale(.42)',sponge:'scale(.55)',shower:'translate(-4 6) scale(.4)',towel:'scale(.46)'};
const ROTULO={brush:'brush',paste:'toothpaste',soap:'soap',shampoo:'shampoo',sponge:'sponge',shower:'shower',towel:'towel'};
function prateleira(c,nomes){
c.slots={};const passo=nomes.length>3?155:175,y0=nomes.length>3?125:200;
nomes.forEach((n,i)=>{const x=858,y=y0+i*passo;
const g=G(c.shelf,`<circle r="66" class="care-disc"/><g class="care-ico"><g transform="${MINI[n]}">${TOOL[n]}</g></g><text y="92" text-anchor="middle" class="care-nome">${ROTULO[n]}</text>`,{transform:`translate(${x} ${y})`,class:'care-slot'});
c.slots[n]={g,x,y};});
}
function setTool(c,name){
c.tool=name;c.down=false;c.toolG.innerHTML='';c.hand.innerHTML='';
for(const n in c.slots){c.slots[n].g.classList.toggle('vez',n===name);c.slots[n].g.classList.remove('fora')}
const s=name&&c.slots[name];
if(s)c.hand.innerHTML=`<g transform="translate(${s.x-110} ${s.y+60})"><text font-size="86" class="care-point">👉</text></g>`;
}
function solta(c){if(!c)return;c.down=false;c.toolG.innerHTML='';if(c.tool&&c.slots[c.tool])c.slots[c.tool].g.classList.remove('fora')}
function place(c){c.toolG.setAttribute('transform',`translate(${c.pos[0]} ${c.pos[1]})`)}
function addTarget(c,html,x,y,o={}){
const g=G(o.layer||c.items,`<g class="care-pop">${html}</g>`,{transform:`translate(${x} ${y}) scale(${o.s||1})`});
const t={g,x,y,hp:1,r:o.r||70,s:o.s||1};c.targets.push(t);return t;
}
function step(c){
if(c.dead)return;
if(c.i>=c.steps.length)return;
const s=c.steps[c.i];c.targets=[];c.busy=false;c.total=0;dots(c);$('#care-bar').style.width=c.i/c.steps.length*100+'%';
s.start&&s.start(c);
c.total=c.targets.length;
c.busy=true;tell(s.say);setTimeout(()=>{if(!c.dead&&c.steps[c.i]===s)c.busy=false},900);
}
async function next(c){
if(c.busy||c.dead)return;c.busy=true;setTool(c,null);U.chime(true);
const s=c.steps[c.i];s.end&&s.end(c);
c.i++;dots(c);$('#care-bar').style.width=c.i/c.steps.length*100+'%';
if(c.i<c.steps.length){await tell(rnd(['Good job!','Great!','Yay!','Well done!']));if(!c.dead)step(c)}
}
function foamAt(c,x,y,n=3){
for(let i=0;i<n;i++){
const b=el('circle',{cx:x+(Math.random()-.5)*110,cy:y+(Math.random()-.5)*80,r:12+Math.random()*26,fill:'#fff',opacity:.88,stroke:'#cfe9ff','stroke-width':3,class:'care-bub'},c.foam);
if(c.foam.childNodes.length>110)c.foam.firstChild.remove();
}
}
function sparkle(c,x,y){
const t=el('text',{x,y,'font-size':60,'text-anchor':'middle',class:'care-spark'},c.top);t.textContent=rnd(['✨','⭐','💖']);setTimeout(()=>t.remove(),900);
}
function toSvg(e){const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return[p.x,p.y]}
function work(c,x,y,d){
const s=c.steps[c.i];if(!s||c.busy)return;
if(s.foam){c.dist+=d;if(c.dist>26){c.dist=0;foamAt(c,x,y,2)}}
if(s.rinse){[...c.foam.children].forEach(b=>{if(Math.hypot(b.cx.baseVal.value-x,b.cy.baseVal.value-(y+(s.free?0:40)))<130&&Math.random()<.25)b.remove()})}
let hit=false;
for(const t of c.targets){
if(t.hp<=0)continue;
if(Math.hypot(t.x-x,t.y-y)<t.r+(s.reach||55)){
hit=true;t.hp-=(d+2)/(s.effort||420);
t.g.style.opacity=Math.max(0,.25+t.hp*.75);
if(t.hp<=0){t.g.remove();sparkle(c,t.x,t.y);U.chime(true)}
}
}
if(hit&&Date.now()-c.talk>3800&&s.cheer){c.talk=Date.now();tell(rnd(s.cheer))}
if(c.total){
const left=c.targets.filter(t=>t.hp>0),done=c.total-left.length+left.reduce((a,t)=>a+1-Math.max(0,t.hp),0);
$('#care-bar').style.width=(c.i+done/c.total)/c.steps.length*100+'%';
if(!left.length&&(!s.rinse||c.foam.childNodes.length<8)){if(s.rinse)c.foam.innerHTML='';next(c)}
}else if(s.rinse&&c.foam.childNodes.length<8){c.foam.innerHTML='';next(c)}
}
svg.addEventListener('pointerdown',e=>{
const c=cur;if(!c)return;e.preventDefault();c.touch=Date.now();
const s=c.steps[c.i];if(!s||c.busy)return;
const[x,y]=toSvg(e);
if(s.tap){if(Math.hypot(x-s.tap[0],y-s.tap[1])<130)next(c);return}
if(!s.free){const slot=c.slots[c.tool];
if(!slot||Math.hypot(x-slot.x,y-slot.y)>105){U.chime(false);return}
slot.g.classList.add('fora');c.toolG.innerHTML=`<g class="care-tool">${TOOL[c.tool]}</g>`;c.hand.innerHTML=''}
c.down=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}
c.pos=[x,y];c.last=[x,y];place(c);
});
svg.addEventListener('pointermove',e=>{
const c=cur;if(!c||!c.down)return;e.preventDefault();c.touch=Date.now();
const[x,y]=toSvg(e),d=Math.min(90,Math.hypot(x-c.last[0],y-c.last[1]));
c.last=[x,y];c.pos=[x,y];place(c);work(c,x,y,d);
});
['pointerup','pointercancel'].forEach(n=>svg.addEventListener(n,()=>solta(cur)));
/* a agua do chuveiro enxagua mesmo com o dedo parado */
setInterval(()=>{const c=cur;if(!c||!c.down||c.busy)return;const s=c.steps[c.i];if(s&&s.rinse&&!s.free)work(c,c.pos[0],c.pos[1],14)},90);

async function finish(c,msg,stats){
if(c.dead)return;c.busy=true;setTool(c,null);dots(c);$('#care-bar').style.width='100%';U.conta('care');
for(let i=0;i<14;i++)setTimeout(()=>{if(!c.dead)sparkle(c,150+Math.random()*700,150+Math.random()*450)},i*110);
if(stats.clean){const S=U.S();if(ORDEM[vezLimpa()]===c.nome)S.cl=vezLimpa()+1;stats={...stats,clean:100}}
U.bump(stats);U.addStar(2);
await tell(msg);
setTimeout(()=>{if(cur===c)close()},1800);
}

/* ---------- escovar os dentes ---------- */
function teeth(c){
G(c.scene,`<ellipse cx="500" cy="380" rx="470" ry="340" fill="url(#c-skin)"/>
<ellipse cx="300" cy="90" rx="62" ry="70" fill="#14323a"/><circle cx="320" cy="66" r="22" fill="#fff"/><ellipse cx="700" cy="90" rx="62" ry="70" fill="#14323a"/><circle cx="720" cy="66" r="22" fill="#fff"/>
<ellipse cx="455" cy="185" rx="13" ry="16" fill="#c79bd0"/><ellipse cx="545" cy="185" rx="13" ry="16" fill="#c79bd0"/>
<path d="M150 260Q500 215 850 260Q850 620 500 650Q150 620 150 260Z" fill="#7c1f52" stroke="#e58fbd" stroke-width="22" stroke-linejoin="round"/>
<ellipse cx="500" cy="575" rx="190" ry="60" fill="#ff7ba8"/>`);
const xs=[232,321,410,499,588,677];
const tooth=(x,y,up)=>`<rect x="${x}" y="${y}" width="84" height="${up?118:108}" rx="30" fill="url(#c-tooth)" stroke="#cfd9ea" stroke-width="4"/>`;
G(c.scene,xs.map(x=>tooth(x,262,true)).join('')+xs.map(x=>tooth(x,468,false)).join(''));
prateleira(c,['paste','brush']);
const dirt=y=>{[0,1,2,3,4,5].forEach(i=>addTarget(c,i%2?germ():stain(),xs[i]+42,y+(i%2?-8:14),{r:36}))};
return[
{icon:'🧴',say:'First, put toothpaste on the brush. Drag the toothpaste!',reach:40,effort:60,
 start:c=>{G(c.items,`<g transform="translate(500 400)">${TOOL.brush}</g>`);addTarget(c,'<circle r="46" fill="#fff" opacity=".65" stroke="#7657ff" stroke-width="8" stroke-dasharray="14 12"/>',448,372,{r:60});setTool(c,'paste')},
 end:c=>{c.items.innerHTML=''}},
{icon:'⬆️',say:'Brush the top teeth! Up and down, up and down!',cheer:['Brush, brush, brush!','Up and down!','Bye-bye, germs!'],foam:true,effort:380,
 start:c=>{dirt(300);setTool(c,'brush')}},
{icon:'⬇️',say:'Now the bottom teeth! Brush, brush!',cheer:['Brush, brush, brush!','Round and round!','Almost there!'],foam:true,effort:380,
 start:c=>{dirt(520);setTool(c,'brush')}},
{icon:'🥤',say:'Rinse! Tap the cup of water.',tap:[870,590],
 start:c=>{const g=G(c.items,`<g class="care-pulse"><path d="M805 520h130l-18 150h-94z" fill="#7657ff"/><path d="M815 540h110l-12 110h-86z" fill="url(#c-water)"/></g>`)},
 end:c=>{c.items.innerHTML='';c.foam.innerHTML='';for(let i=0;i<8;i++)sparkle(c,250+Math.random()*500,300+Math.random()*230);finish(c,'Wow! Look at my shiny teeth! Thank you!',{clean:30})}}
];
}

/* ---------- lavar as maos ---------- */
function hands(c){
G(c.scene,`<rect x="-600" y="560" width="2200" height="600" fill="#cdbdf5"/><ellipse cx="500" cy="590" rx="420" ry="110" fill="url(#c-tub)"/><ellipse cx="500" cy="580" rx="350" ry="70" fill="#dff4ff"/>
<path d="M470 0V120Q470 160 510 160H540V200H580V140Q580 90 520 90H515V0Z" fill="#b9b2d6"/>`);
const water=G(c.scene,`<path d="M545 200h30v390h-30z" fill="url(#c-water)" class="care-stream"/>`,{opacity:0});
const hoof=(x,r)=>`<g transform="translate(${x} 420) rotate(${r})"><rect x="-90" y="-60" width="180" height="380" rx="90" fill="url(#c-skin)"/><path d="M-90 -10Q-90 -130 0 -130Q90 -130 90 -10Q90 30 0 30Q-90 30 -90 -10Z" fill="url(#c-hoof)"/></g>`;
G(c.scene,hoof(350,20)+hoof(660,-20));
const P=[[330,330],[300,450],[390,400],[680,330],[700,450],[610,400]];
prateleira(c,['soap','towel']);
const torneira=(say,icon,liga,antes,depois)=>({icon,say,tap:[540,140],
 start:c=>{G(c.items,`<circle class="care-pulse" cx="540" cy="140" r="70" fill="none" stroke="#ff5fa2" stroke-width="12"/><g transform="translate(350 170)"><text font-size="100" class="care-point">👉</text></g>`);antes&&antes(c)},
 end:c=>{c.items.innerHTML='';water.setAttribute('opacity',liga?1:0);depois&&depois(c)}});
return[
torneira('Turn on the water. Tap the tap!','🚰',1,c=>P.forEach(p=>G(c.fx,mud(),{transform:`translate(${p[0]} ${p[1]})`,class:'care-mud'})),c=>P.forEach(p=>G(c.foam,drop(),{transform:`translate(${p[0]+30} ${p[1]-20}) scale(.8)`}))),
torneira('Now turn off the water. Save water!','🛑',0),
{icon:'🧼',say:'Take the soap. Rub, rub, rub!',cheer:['Rub, rub, rub!','Bubbles!','So many bubbles!'],foam:true,effort:420,
 start:c=>{c.fx.innerHTML='';c.foam.innerHTML='';P.forEach(p=>addTarget(c,mud(),p[0],p[1],{r:55}));setTool(c,'soap')}},
torneira('Turn on the water again. Tap the tap!','🚰',1),
{icon:'👐',say:'Rub your hands in the water. Bye-bye, bubbles!',cheer:['Splash, splash!','Bye-bye, bubbles!'],rinse:true,free:true,
 start:c=>{if(c.foam.childNodes.length<30)P.forEach(p=>foamAt(c,p[0],p[1],6));c.hand.innerHTML='<g transform="translate(470 470)"><text font-size="90" class="care-point">👆</text></g>'},
 end:c=>{c.hand.innerHTML=''}},
torneira('Turn off the water. Tap the tap!','🛑',0),
{icon:'🧻',say:'Take the towel. Dry your hands.',effort:220,
 start:c=>{P.forEach(p=>addTarget(c,drop(),p[0],p[1],{r:45}));setTool(c,'towel')},
 end:c=>finish(c,'Clean hands! You did it!',{clean:25})}
];
}

/* ---------- banho ---------- */
function bath(c){
const pet=el('image',{href:'uni/parada.png',x:300,y:55,width:400,height:591});
G(c.scene,'<rect x="-600" y="610" width="2200" height="600" fill="#cdbdf5"/>');
c.scene.appendChild(pet);
G(c.fx,`<path d="M170 455H830Q830 660 640 675H360Q170 660 170 455Z" fill="url(#c-tub)"/><rect x="140" y="430" width="720" height="50" rx="25" fill="#fff"/>
<g fill="#fff" opacity=".9">${[210,265,330,700,760,800].map((x,i)=>`<circle cx="${x}" cy="${428-i%3*8}" r="${26+i%3*8}"/>`).join('')}</g>
<g transform="translate(215 410)"><ellipse rx="50" ry="34" fill="#ffd45c"/><circle cx="24" cy="-36" r="28" fill="#ffd45c"/><circle cx="34" cy="-42" r="5" fill="#222"/><path d="M48 -34l26 6-24 10z" fill="#ff8a3d"/></g>`,{'pointer-events':'none'});
const HAIR=[[400,160],[500,135],[600,160],[365,285],[640,285]], MUD=[[405,265],[600,195],[445,390],[555,400],[645,370]];
MUD.forEach(p=>G(c.scene,mud(),{transform:`translate(${p[0]} ${p[1]}) scale(.6)`,class:'care-mud0'}));
prateleira(c,['shower','shampoo','sponge','towel']);
return[
{icon:'💦',say:'First, take the shower. Make me wet!',cheer:['Splash, splash!','The water is warm!'],effort:120,
 start:c=>{[...HAIR,[440,400],[560,400]].forEach(p=>addTarget(c,'<circle r="30" fill="#bdf0ff" opacity=".55" stroke="#5cc8f5" stroke-width="6" stroke-dasharray="10 10"/>',p[0],p[1],{r:50}));setTool(c,'shower')}},
{icon:'🧴',say:'Shampoo time! Wash my hair.',cheer:['Scrub, scrub!','It tickles!','So many bubbles!'],foam:true,effort:200,
 start:c=>{HAIR.forEach(p=>addTarget(c,'<circle r="34" fill="#fff" opacity=".45" stroke="#35d0c0" stroke-width="7" stroke-dasharray="10 10"/>',p[0],p[1],{r:55}));setTool(c,'shampoo')}},
{icon:'🧽',say:'Take the sponge. Clean the mud!',cheer:['Scrub my tummy!','Bye-bye, mud!','Hee hee!'],foam:true,effort:380,
 start:c=>{c.scene.querySelectorAll('.care-mud0').forEach(x=>x.remove());MUD.forEach(p=>addTarget(c,mud(),p[0],p[1],{r:55,s:.6}));setTool(c,'sponge')}},
{icon:'🚿',say:'Take the shower again. Rinse all the bubbles.',cheer:['Splash, splash!','The water is warm!'],rinse:true,
 start:c=>{if(c.foam.childNodes.length<40)HAIR.forEach(p=>foamAt(c,p[0],p[1],8));setTool(c,'shower')}},
{icon:'🧺',say:'I am wet! Take the towel and dry me.',effort:220,
 start:c=>{[...HAIR,[500,300],[420,330]].forEach(p=>addTarget(c,drop(),p[0],p[1],{r:45}));setTool(c,'towel')},
 end:c=>finish(c,'I am so clean and fluffy! I love you!',{clean:50,fun:10})}
];
}

window.Care={teeth:()=>open(teeth),hands:()=>open(hands),bath:()=>open(bath),close};

/* ---------- a Uni pede o que precisa ---------- */
const want=document.createElement('button');want.id='want';want.hidden=true;$('#stage').appendChild(want);
/* o que ela pede: só coisas saudáveis, e a bebida é sempre água */
const FOODS=[['water','💧','some'],['apple','🍎','an'],['banana','🍌','a'],['carrot','🥕','a'],['strawberry','🍓','a'],['grapes','🍇','some'],['watermelon','🍉','some'],['broccoli','🥦','some'],['egg','🥚','an'],['salad','🥗','some'],['soup','🍲','some'],['rice and beans','🍛','some']];
let ultimo_='';
let need=null,asked=Date.now();
/* com música tocando ela não pede nada */
const musica=()=>!!(window.Clipes&&Clipes.ouvindo());
const ocupado=()=>!!cur||musica()||!!document.querySelector('#aula.on,#danca.on,#jogo.on,#pc.on,#desenhar.on,#limite.on')||['learn','paint'].includes(U.tab());
window.Care.ocupado=ocupado;
/* a limpeza se reveza: o banho é só um a cada cinco pedidos */
const ORDEM=['hands','teeth','hands','teeth','bath'],vezLimpa=()=>(U.S().cl||0)%5;
const HIGIENE={hands:{ic:'🧼',say:'My hands are dirty! Can you wash them, please?',go:()=>{U.go('daily');open(hands)}},
teeth:{ic:'🪥',say:'My teeth are dirty! Can you brush them, please?',go:()=>{U.go('daily');open(teeth)}},
bath:{ic:'🛁',say:"I'm dirty! Can you give me a bath?",go:()=>{U.go('daily');open(bath)}}};
let sossego=0;   /* depois de atendida, ela fica um tempo sem pedir nada */
function pedido(k){
if(k==='hunger'){let f;do f=Math.random()<.2?FOODS[0]:rnd(FOODS);while(f[0]===ultimo_);ultimo_=f[0];
return{k,food:f[0],ic:f[0]==='rice and beans'?'<img class="comida" src="comida/rice-beans.webp" alt="">':f[1],say:`I'm ${f[0]==='water'?'thirsty':'hungry'}! I want ${f[2]} ${f[0]}, please!`,go:()=>{U.quero(f[0]);U.go('eat')}}}
if(k==='clean')return{k,...HIGIENE[ORDEM[vezLimpa()]]};
if(k==='energy'){const h=new Date().getHours();return h>=19||h<6?{k,ic:'🌙',say:"I'm so sleepy. Put me to bed, please.",go:()=>U.sleep('night')}:{k,ic:'😌',say:"I'm tired. I want to rest a little.",go:()=>U.sleep('rest')}}
if(k==='love')return{k,ic:'💖',say:"I need a hug! Touch me, please.",go:()=>{pet.classList.add('near');setTimeout(()=>pet.classList.remove('near'),6000)}};
if(k==='study'){const l=U.hoje();if((l.story||0)>(l.escrita?9:0))return{k,ic:'⌨️',say:"Let's write together!",go:()=>U.go('write')};return{k,ic:'📚',say:"Let's learn together!",go:()=>U.go('learn')}}
return{k,ic:'🎈',say:"I'm bored. Let's play!",go:()=>U.go('play')};
}
window.Care.cuidar=async k=>{if($('#stage').classList.contains('night'))return U.go('daily');const n=pedido(k);if(k==='hunger'||k==='study'||k==='fun'){n.go();return}if(k==='love'){U.go('talk');await U.say(n.say);n.go();return}await U.say(n.say);n.go()};
function check(){
if(musica())asked=Date.now();
const S=U.S(),night=$('#stage').classList.contains('night');
const list=['hunger','clean','energy','fun','love','study'].map(k=>[k,S[k]]).filter(x=>x[1]<40).sort((a,b)=>a[1]-b[1]);
const k=night||!list.length?null:list[0][0];
$('#pet').classList.toggle('dirty',S.clean<45&&ORDEM[vezLimpa()]==='bath');
if(need&&S[need.k]>=40){need=null;sossego=Date.now()+240000}
if(!k||ocupado()||!need&&Date.now()<sossego){if(!k)need=null;want.hidden=true;return}
if(!need||need.k!==k){need=pedido(k);want.innerHTML=`<span>${need.ic}</span>`}
want.hidden=false;
if(Date.now()-asked>180000&&$('#splash').style.display==='none'&&!$('#micarea')){asked=Date.now();U.say(need.say)}
}
want.onclick=async()=>{if(!need)return;const n=need;await U.say(n.say);n.go()};
setInterval(check,3000);

window.Care.fed=food=>{
if(need&&need.k==='hunger'&&need.food===food){U.addStar(2);U.bump({fun:10});need=null;sossego=Date.now()+240000;want.hidden=true;return "Thank you! That's exactly what I wanted!"}
return '';
};

/* arrastar a comida ate a boca */
let drag=null;
document.addEventListener('pointerdown',e=>{
const b=e.target.closest('[data-a=food]');if(!b||b.disabled)return;
drag={b,x:e.clientX,y:e.clientY,ghost:null};
});
document.addEventListener('pointermove',e=>{
if(!drag)return;
if(!drag.ghost){
if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<14)return;
drag.ghost=document.createElement('div');drag.ghost.className='fly';drag.ghost.innerHTML=drag.b.querySelector('.em').innerHTML;document.body.appendChild(drag.ghost);
$('#pet').classList.add('hungry');
}
drag.ghost.style.transform=`translate(${e.clientX-32}px,${e.clientY-32}px) scale(1.4)`;
});
const drop_=e=>{
if(!drag)return;const d=drag;drag=null;$('#pet').classList.remove('hungry');
if(!d.ghost)return;
const r=$('#pet').getBoundingClientRect();d.ghost.remove();
if(e.type==='pointerup'&&e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom)d.b.click();
};
document.addEventListener('pointerup',drop_);document.addEventListener('pointercancel',drop_);
document.querySelector('#panel').style.setProperty('touch-action','pan-y');

/* carinho: passar o dedo faz coracoes, tocar faz a Uni chegar perto */
const pet=$('#pet');let pd=null,rub=0,lastLove=0,ultimo=0;
pet.addEventListener('pointerdown',e=>{pd=[e.clientX,e.clientY,Date.now()];rub=0});
pet.addEventListener('pointermove',e=>{
if(!pd)return;rub+=Math.hypot(e.movementX,e.movementY);
if(rub>60&&Date.now()-ultimo>220){rub=0;ultimo=Date.now();heart(e.clientX,e.clientY);if(Date.now()-lastLove>4000){lastLove=Date.now();U.anim('wiggle',900);U.say(rnd(['Hee hee! That tickles!','I love your hugs!','That feels so nice!']));U.bump({love:20,fun:4})}}
});
addEventListener('pointerup',e=>{
if(!pd)return;const tap=Math.hypot(e.clientX-pd[0],e.clientY-pd[1])<12&&Date.now()-pd[2]<400;pd=null;
if(tap&&!$('#stage').classList.contains('night')){const near=pet.classList.toggle('near');if(near){U.bump({love:8});U.say(rnd(['Here I am!','Hello, my friend!','Look at me!']));setTimeout(()=>pet.classList.remove('near'),4000)}}
});
function heart(x,y){if(document.querySelectorAll('.star').length>=6)return;const s=document.createElement('div');s.className='star';s.textContent='💖';s.style.left=x-16+'px';s.style.top=y-16+'px';document.body.appendChild(s);s.animate([{opacity:1},{transform:'translateY(-110px) scale(1.5)',opacity:0}],{duration:900});setTimeout(()=>s.remove(),950)}
})();
