/* Music: clipes do YouTube escolhidos pelos pais, tocando dentro da Uni.
   O vídeo roda numa moldura que não abre links: a criança não sai do app nem chega na busca do YouTube. */
(()=>{
/* [id do vídeo, nome] - cada lista vai do mais ouvido para o menos ouvido */
const L={
disney:['👑','Disney',[['cSWSMf6F6VQ','Something That I Want'],['L0MK7qz13bU','Let It Go'],['oIfXG_kscH4','De nada'],['0Jj9WOKSf74','Só Vai'],['Bn1OgpWpeaA','Um Sonho Eu Tenho'],['v8O44HJG4XA','A Vida é Boa no Mar'],['LwX5_UpejvU','Quer Brincar na Neve?'],['DwuJeGYlYyw','Steal the Show'],['Xry6B0I3pT8','Zoo'],['DQQRjFzB8gY','Nobody Like U'],['RTWhvp_OD6s','Where You Are'],['3OM7oi79hd4','Hawaiian Roller Coaster Ride'],['s0p293H4Zg0','Voltar'],['TeQ_TTyLGMs','Do You Want to Build a Snowman?'],['r4KTqce-9Z0',"You're Welcome"],['kRXmAIHYQR4','When Will My Life Begin?'],['c6rP-YP4c5I','Try Everything'],['IyO-vdsgq1s','Fixer Upper']]],
filmes:['🎤','Movies',[['rZvw2CEH750','Break Free (Sing)'],['yebNIHKAC4A','Golden (KPop Demon Hunters)'],['AqzEHzZQ6-c','Could Have Been Me (Sing 2)'],['2fLvEeycMAE','Shake It Off (Sing)'],['vz6jyIW3AOU',"I'm Still Standing (Sing)"],['7Z6G9g5s3bA','Sky Full of Stars (Sing 2)'],['svV7JOCOh4c','Set It All Free (Sing)'],['ru0K8uYEZWw',"Can't Stop the Feeling (Trolls)"],['2vHB9MEp4nU','Y.M.C.A. (Minions)'],['tE-9qiT4_BY','Banana (Minions)'],['hNVoO6doPuk','Eu Quero Festa (Rio)']]],
pop:['💃','Pop',[['FiXCxfWWwPo','Dance Monkey'],['-RP19fnff_c','Single Ladies (Chipettes)'],['09R8_2nJtjg','Sugar'],['CevxZvSJLk8','Roar'],['MkElfR_NPBI','Black Magic'],['XorCG9p_nP4','Shake It Off (Disney style)'],['fcnDmrtj6Sk','Dai Dai'],['S3IQwuYX_ls','What Makes You Beautiful'],['ekr2nIex040','APT.'],['nfWlot6h_JM','Shake It Off'],['u2ah9tWTkmk','Ordinary'],['QGJuMBdaqIw','Firework'],['y7L9kfTzU2k','Like a Girl'],['okmfBtNEdPI','Confident (ballet)'],['zSR_dKGbtLQ','Barbie Girl'],['pRpeEdMmmQ0','Waka Waka'],['ZbZSe6N_BXs','Happy']]]
};
/* as que mais tocaram em casa abrem a lista */
const TOP=['FiXCxfWWwPo','-RP19fnff_c','09R8_2nJtjg','CevxZvSJLk8','MkElfR_NPBI','XorCG9p_nP4','rZvw2CEH750','cSWSMf6F6VQ','fcnDmrtj6Sk','L0MK7qz13bU','S3IQwuYX_ls','oIfXG_kscH4'];
const FIXOS=Object.values(L).flatMap(l=>l[2]);
const D=()=>{const s=U.S();s.clipes=s.clipes||{};const c=s.clipes;c.add=c.add||[];c.off=c.off||[];c.fav=c.fav||[];c.n=c.n||{};return c};
const todos=()=>[...D().add,...FIXOS];
const nome=id=>(todos().find(x=>x[0]===id)||[,''])[1];
const vale=ids=>{const c=D(),t=new Set(todos().map(x=>x[0]));return [...new Set(ids)].filter(i=>t.has(i)&&!c.off.includes(i))};
const lista=aba=>{const c=D();
if(aba==='top')return vale([...c.fav,...c.add.map(x=>x[0]),...TOP]);
return vale(L[aba][2].map(x=>x[0]))};
let el=null,aba='top',fila=[],cur='',yt=null,rel=null,erros=0,contou=false,vez=0;
const $=s=>el.querySelector(s);
const capa=id=>`https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
function caixa(){if(!el){el=document.createElement('div');el.id='clipes';document.body.appendChild(el)}return el}
function para(){vez++;clearInterval(rel);rel=null;if(yt){try{yt.destroy()}catch(e){}yt=null}cur=''}
function fechar(){para();if(el){el.className='';el.innerHTML=''}}
function menu(){
para();window.Voz&&Voz.parar();caixa().className='on';
const abas=[['top','⭐','Favorites'],...Object.entries(L).map(([k,v])=>[k,v[0],v[1]])],c=D();
el.innerHTML=`<div class="cl-topo"><button class="cl-volta" aria-label="Back">←</button>${abas.map(([k,e,n])=>`<button class="cl-aba${k===aba?' on':''}" data-aba="${k}"><em>${e}</em><b>${n}</b></button>`).join('')}</div>
<div class="cl-grade">${lista(aba).map(i=>`<button class="cl-capa" data-id="${i}"><img src="${capa(i)}" alt="" loading="lazy"><i></i>${c.fav.includes(i)?'<u>❤️</u>':''}</button>`).join('')||'<p class="cl-vazio">🎵</p>'}</div>`;
el.querySelectorAll('.cl-capa').forEach(b=>b.setAttribute('aria-label',nome(b.dataset.id)));
$('.cl-volta').onclick=()=>{fechar();U.go('play')};
el.querySelectorAll('[data-aba]').forEach(b=>b.onclick=()=>{aba=b.dataset.aba;menu()});
el.querySelectorAll('.cl-capa').forEach(b=>b.onclick=()=>{fila=lista(aba);abrir(b.dataset.id)});
}
/* o tocador oficial do YouTube só é carregado quando ela abre um clipe */
let api=null;
const carrega=()=>api||(api=new Promise((ok,nao)=>{
if(window.YT&&YT.Player)return ok();
window.onYouTubeIframeAPIReady=ok;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';
s.onerror=()=>{api=null;s.remove();nao()};document.head.appendChild(s);setTimeout(()=>{if(!(window.YT&&YT.Player)){api=null;nao()}},15000)}));
const semRede=()=>{const t=el&&$('.cl-tela');if(!t)return;clearInterval(rel);t.innerHTML='<div class="cl-aviso"><span>📶</span><b>No internet</b><button aria-label="Try again">🔄</button></div>';t.querySelector('button').onclick=()=>{const i=cur;para();abrir(i)}};
async function abrir(id){
para();window.Voz&&Voz.parar();try{speechSynthesis.cancel()}catch(e){}
const eu=vez;cur=id;contou=false;erros=0;el.className='on show';
el.innerHTML=`<div class="cl-tela"><span class="cl-espera">🎵</span></div>
<div class="cl-bts"><button class="cl-volta" aria-label="Back">←</button><button data-b="fav" aria-label="Favorite"></button><button data-b="ant" aria-label="Previous">⏮️</button><button data-b="play" class="grande" aria-label="Pause">⏸️</button><button data-b="prox" aria-label="Next">⏭️</button></div>
<div class="cl-mais"></div>`;
$('.cl-volta').onclick=menu;
$('[data-b=ant]').onclick=()=>anda(-1);$('[data-b=prox]').onclick=()=>anda(1);
$('[data-b=play]').onclick=()=>{if(!yt||!yt.getPlayerState)return;yt.getPlayerState()===1?yt.pauseVideo():yt.playVideo()};
$('[data-b=fav]').onclick=()=>{const f=D().fav,k=f.indexOf(cur);if(k<0)f.unshift(cur);else f.splice(k,1);U.save();botoes();if(k<0)U.chime(true)};
botoes();
if(!navigator.onLine)return semRede();
try{await carrega()}catch(e){if(eu===vez)semRede();return}
if(eu!==vez)return;
const f=document.createElement('iframe');
f.allow='autoplay; encrypted-media';f.referrerPolicy='strict-origin-when-cross-origin';f.title='Music';
f.setAttribute('sandbox','allow-scripts allow-same-origin allow-presentation');
f.src=`https://www.youtube-nocookie.com/embed/${id}?enablejsapi=1&autoplay=1&playsinline=1&rel=0&controls=0&fs=0&disablekb=1&iv_load_policy=3&origin=${encodeURIComponent(location.origin)}`;
$('.cl-tela').replaceChildren(f);
yt=new YT.Player(f,{events:{
onReady:e=>{if(eu!==vez)return;if(U.S().sound===false)e.target.mute();e.target.playVideo()},
onError:()=>{if(eu!==vez)return;if(++erros>=Math.min(5,fila.length))return navigator.onLine?menu():semRede();anda(1)},
onStateChange:e=>{if(eu!==vez)return;if(e.data===1)erros=0;if(e.data===0)return anda(1);botoes()}
}});
rel=setInterval(()=>{
if(!yt||!yt.getCurrentTime||!yt.getPlayerState)return;
const t=yt.getCurrentTime(),d=yt.getDuration(),v=yt.getVideoData&&yt.getVideoData();
/* se algum vídeo sugerido for tocado por engano, volta para o escolhido */
if(v&&v.video_id&&v.video_id!==cur&&yt.getPlayerState()===1&&t>.5){yt.loadVideoById(cur);return}
if(!contou&&t>20){contou=true;const c=D();c.n[cur]=(c.n[cur]||0)+1;U.conta('clipe');U.bump({fun:10})}
if(d>5&&d-t<.7&&yt.getPlayerState()===1)anda(1);
},300);
}
function anda(p){
if(!fila.length)return menu();
const k=fila.indexOf(cur);cur=fila[(k+p+fila.length)%fila.length];contou=false;botoes();
if(yt&&yt.loadVideoById)yt.loadVideoById(cur);
}
let mostrado='';
function botoes(){
if(!el||!$('.cl-bts'))return;
const poe=(b,e)=>{if(b.dataset.e!==e){b.dataset.e=e;b.textContent=e}};
poe($('[data-b=fav]'),D().fav.includes(cur)?'❤️':'🤍');
let st=-1;try{st=yt?yt.getPlayerState():-1}catch(e){}
poe($('[data-b=play]'),st===2?'▶️':'⏸️');
const m=$('.cl-mais');if(m.dataset.c===cur)return;m.dataset.c=cur;
const k=fila.indexOf(cur),prox=Array.from({length:Math.min(6,fila.length-1)},(_,i)=>fila[(k+1+i)%fila.length]);
m.innerHTML=prox.map(i=>`<button class="cl-capa" data-id="${i}"><img src="${capa(i)}" alt=""></button>`).join('');
m.querySelectorAll('button').forEach(b=>b.onclick=()=>{cur=b.dataset.id;contou=false;botoes();yt&&yt.loadVideoById&&yt.loadVideoById(cur)});
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&yt&&yt.pauseVideo)yt.pauseVideo()});

/* ---------- Área dos pais: incluir pelo link e esconder ---------- */
const q=s=>document.querySelector(s);
q('#s-save').parentElement.insertAdjacentHTML('beforebegin',`<details id="s-clipes"><summary>🎬 Clipes de música</summary>
<label for="s-link">Colar um link do YouTube</label>
<div class="row"><input type="text" id="s-link" placeholder="https://youtu.be/..." style="flex:1;min-width:0"><button class="btn" id="s-link-ok" type="button" style="min-height:48px;padding:8px 16px;font-size:16px">Incluir</button></div>
<p class="small" id="s-link-msg">O clipe novo aparece em Favorites, no Music.</p>
<div id="s-clista"></div></details>`);
const msg=t=>q('#s-link-msg').textContent=t;
function pais(){
const c=D(),b=q('#s-clista');b.replaceChildren();
todos().forEach(([id,n])=>{
const r=document.createElement('div');r.className='row cl-linha';
const im=new Image();im.src=capa(id);im.loading='lazy';im.alt='';
const ck=document.createElement('input');ck.type='checkbox';ck.id='ck-'+id;ck.checked=!c.off.includes(id);
ck.onchange=()=>{const o=D().off,k=o.indexOf(id);if(ck.checked){if(k>=0)o.splice(k,1)}else if(k<0)o.push(id);U.save()};
const lb=document.createElement('label');lb.htmlFor=ck.id;lb.textContent=n;lb.style.cssText='margin:0;flex:1';
r.append(ck,im,lb);
if(c.add.some(x=>x[0]===id)){const x=document.createElement('button');x.type='button';x.className='btn alt';x.textContent='Tirar';x.style.cssText='min-height:40px;font-size:14px;padding:6px 12px';
x.onclick=()=>{const d=D();d.add=d.add.filter(a=>a[0]!==id);d.fav=d.fav.filter(a=>a!==id);d.off=d.off.filter(a=>a!==id);U.save();pais()};r.append(x)}
b.append(r)});
}
q('#s-clipes').addEventListener('toggle',e=>{if(e.target.open)pais()});
q('#s-link-ok').onclick=async()=>{
const v=q('#s-link').value.trim(),m=v.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})(?![\w-])/)||v.match(/^([\w-]{11})$/);
if(!m)return msg('Não reconheci esse link. Copie pelo botão Compartilhar do YouTube.');
const id=m[1];if(todos().some(x=>x[0]===id))return msg('Esse clipe já está na lista.');
msg('Conferindo...');
try{
const r=await fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+id));
if(r.status===401||r.status===403)return msg('Esse vídeo não pode tocar fora do YouTube. Tente outra versão da mesma música.');
if(!r.ok)return msg('Não encontrei esse vídeo. Confira o link.');
const j=await r.json();D().add.unshift([id,String(j.title||'Clipe').slice(0,80)]);U.save();q('#s-link').value='';msg('Incluído: '+j.title);pais();
}catch(e){msg('Sem internet agora. Tente de novo daqui a pouco.')}
};
window.Clipes={abrir:()=>{aba='top';menu();U.say("Let's sing!")},fechar,resumo:()=>Object.entries(D().n).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([i,n])=>[nome(i)||'Clipe',n])};
})();
