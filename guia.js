/* Limite de tempo (opcional) e ajuda da primeira vez (ligada por padrão). Os dois são controlados na Área dos pais. */
(()=>{
const q=s=>document.querySelector(s);
const U=()=>window.U, S=()=>window.U.S();
const limiteMin=()=>Math.max(5,Math.min(180,+S().limMin||30));
const hoje=()=>new Date().toDateString();
function uso(){const s=S();if(!s.uso||s.uso.d!==hoje())s.uso={d:hoje(),sec:0,extra:0,aviso:0,livre:0};return s.uso}
const escondido=()=>getComputedStyle(q('#splash')).display!=='none'||!!q('.modal.open');
const ocupado=()=>!!q('#aula.on,#danca.on,#clipes.on,#jogo.on,#pc.on,#desenhar.on');

/* ---------- campos na Área dos pais ---------- */
const salvar=q('#s-save');
salvar.parentElement.insertAdjacentHTML('beforebegin',`
<div class="row"><input type="checkbox" id="s-limon"><label for="s-limon" style="margin:0">Limitar o tempo de uso por dia</label></div>
<div id="s-limbox"><label for="s-limmin">Minutos por dia (de 5 a 180)</label><input type="text" id="s-limmin" inputmode="numeric" maxlength="3"><p class="small" id="s-usado"></p></div>
<div class="row"><input type="checkbox" id="s-guia"><label for="s-guia" style="margin:0">Ajuda da primeira vez (um dedinho mostra onde tocar)</label></div>
<button class="btn alt" id="s-guia-de-novo" type="button" style="min-height:44px;font-size:16px">Mostrar a ajuda de novo</button>`);
const caixaLim=()=>q('#s-limbox').style.display=q('#s-limon').checked?'':'none';
q('#s-limon').onchange=caixaLim;
q('#s-guia-de-novo').onclick=e=>{S().guiaVisto={};q('#s-guia').checked=true;S().guiaOff=false;U().save();e.target.textContent='Pronto, a ajuda vai aparecer de novo'};
let aberto=false;
new MutationObserver(()=>{
const on=q('#settings').classList.contains('open');if(on===aberto)return;aberto=on;if(!on)return;
q('#s-limon').checked=!!S().limOn;q('#s-limmin').value=limiteMin();q('#s-guia').checked=!S().guiaOff;caixaLim();
q('#s-guia-de-novo').textContent='Mostrar a ajuda de novo';
q('#s-usado').textContent=`Hoje ela já usou ${Math.floor(uso().sec/60)} min.`;
}).observe(q('#settings'),{attributes:true,attributeFilter:['class']});
salvar.addEventListener('click',()=>{
const s=S(),min=parseInt(q('#s-limmin').value)||30,mudou=!!s.limOn!==q('#s-limon').checked||min!==s.limMin;
s.limOn=q('#s-limon').checked;s.limMin=Math.max(5,Math.min(180,min));s.guiaOff=!q('#s-guia').checked;
if(mudou){const u=uso();u.extra=0;u.aviso=0;u.livre=0}
U().save();tiraDedo();setTimeout(conferir,100);
});

/* ---------- limite de tempo ---------- */
const sono=document.createElement('div');sono.id='limite';
sono.innerHTML=`<img src="uni/dormindo.webp" alt="Uni dormindo"><h2></h2><p></p>
<button class="lm-pais" type="button">Pais: segure 3 segundos</button>
<div class="lm-op"><button type="button" data-l="mais">Mais 10 minutos</button><button type="button" data-l="livre">Liberar por hoje</button></div>`;
document.body.appendChild(sono);
let segura=null;
const pais=sono.querySelector('.lm-pais');
pais.onpointerdown=()=>{segura=setTimeout(()=>sono.classList.add('pais'),3000)};
['pointerup','pointerleave','pointercancel'].forEach(e=>pais.addEventListener(e,()=>clearTimeout(segura)));
pais.oncontextmenu=e=>e.preventDefault();
sono.querySelector('.lm-op').onclick=e=>{
const b=e.target.closest('[data-l]');if(!b)return;const u=uso();
if(b.dataset.l==='livre')u.livre=1;else{u.extra=u.sec+600-limiteMin()*60;u.aviso=0}
U().save();conferir();
};
function dormir(){
if(sono.classList.contains('on'))return;window.Clipes&&Clipes.fechar();
window.Aprender&&Aprender.fechar();window.Danca&&Danca.fechar();window.Desenhar&&Desenhar.fechar();window.Care&&Care.close&&Care.close();
q('#jogo')&&q('#jogo').classList.remove('on');q('#menu').classList.remove('open');tiraDedo();
const h=new Date().getHours(),noite=h>=19||h<6;
sono.querySelector('h2').textContent=noite?'Good night!':'Time to rest!';sono.querySelector('p').textContent=noite?'See you tomorrow!':'See you later!';
sono.classList.remove('pais');sono.classList.add('on');
U().say(noite?"I'm so sleepy. Good night! See you tomorrow!":"I'm tired. I need to rest. See you later!");
}
function conferir(){
const u=uso();
if(!S().limOn||u.livre){sono.classList.remove('on');return}
const falta=limiteMin()*60+u.extra-u.sec;
if(falta>0){
sono.classList.remove('on');
if(falta<=120&&!u.aviso&&!ocupado()&&!escondido()){u.aviso=1;U().save();U().say("I'm getting sleepy. Two more minutes!")}
return;
}
if(getComputedStyle(q('#splash')).display!=='none'||q('#settings').classList.contains('open'))return;
/* deixa terminar a história, a dança ou o jogo, por no máximo 3 minutos */
if((ocupado()||window.Clipes&&Clipes.ouvindo())&&falta>-180)return;
dormir();
}
setInterval(()=>{
if(!document.hidden&&!escondido()&&!sono.classList.contains('on')&&!(window.Desenhar&&Desenhar.noPapel())){uso().sec+=5;U().save()}
conferir();
},5000);
q('#start').addEventListener('click',()=>setTimeout(conferir,300));

/* ---------- ajuda da primeira vez ---------- */
const DICAS={
learn:['#panel .au-hero',"Tap the big picture to start a story!"],
talk:['#panel .choice',"Tap an answer to talk with me!"],
eat:['#panel .item',"Tap a food to feed me!"],
wear:['#panel .item',"Tap the clothes to dress me up!"],
paint:['#panel .tb.on',"Choose a tool and paint!"],
daily:['#panel .item',"Pick something to do together!"],
play:['#panel .item',"Choose a game!"],
draw:['#panel .au-hero',"Tap a drawing to start!"],
write:['#panel .c-magica',"Press any key!"],
barras:['#bars',"These show what I need. Tap one to help me!"],
menu:['#nav .nb[data-tab="eat"]',"These buttons take you to new places!"]
};
const dedo=document.createElement('div');dedo.id='dedo';dedo.innerHTML='<i></i><span>👆</span>';
document.body.appendChild(dedo);
let atual=null,alvo=null,desde=0,pausa=0;
function tiraDedo(){dedo.classList.remove('on');atual=alvo=null}
function poe(){
const r=alvo.getBoundingClientRect();
const x=r.left+r.width/2,y=r.top+r.height*.6;
dedo.style.left=Math.min(innerWidth-40,x)+'px';dedo.style.top=Math.min(innerHeight-40,y)+'px';
dedo.classList.toggle('cima',y>innerHeight-130);
}
document.addEventListener('pointerdown',()=>{if(atual){tiraDedo()}pausa=Date.now()+2500;desde=0},true);
setInterval(()=>{
if(atual){if(!alvo.isConnected||ocupado()||escondido()||sono.classList.contains('on'))tiraDedo();else poe();return}
const s=S();
if(s.guiaOff||escondido()||ocupado()||sono.classList.contains('on')||Date.now()<pausa){desde=0;return}
if(q('#pet').classList.contains('talk')||q('#stage').classList.contains('night')){desde=0;return}
const visto=s.guiaVisto=s.guiaVisto||{},tab=U().tab();
let chave=!visto[tab]&&DICAS[tab]?tab:null;
if(!chave&&visto[tab])chave=!visto.menu?'menu':!visto.barras?'barras':null;
if(!chave){desde=0;return}
const el=q(DICAS[chave][0]);if(!el||!el.offsetParent){desde=0;return}
if(!desde){desde=Date.now();return}
if(Date.now()-desde<1500)return;
atual=chave;alvo=el;visto[chave]=1;U().save();desde=0;
poe();dedo.classList.add('on');U().say(DICAS[chave][1]);
setTimeout(()=>{if(atual===chave){tiraDedo();pausa=Date.now()+2500}},9000);
},500);
})();
