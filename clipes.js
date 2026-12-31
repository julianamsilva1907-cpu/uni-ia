/* Music: clipes do YouTube escolhidos pelos pais, tocando dentro da Uni.
   O vídeo roda numa moldura que não abre links: a criança não sai do app nem chega na busca do YouTube. */
(()=>{
/* [id do vídeo, nome] - cada lista vai do mais ouvido para o menos ouvido */
const L={
disney:['👑','Disney',[['cSWSMf6F6VQ','Something That I Want'],['L0MK7qz13bU','Let It Go'],['oIfXG_kscH4','De nada'],['0Jj9WOKSf74','Só Vai'],['Bn1OgpWpeaA','Um Sonho Eu Tenho'],['v8O44HJG4XA','A Vida é Boa no Mar'],['LwX5_UpejvU','Quer Brincar na Neve?'],['DwuJeGYlYyw','Steal the Show'],['Kw3935PH01E','Zoo (Shakira)'],['Xry6B0I3pT8','Zoo'],['DQQRjFzB8gY','Nobody Like U'],['RTWhvp_OD6s','Where You Are'],['3OM7oi79hd4','Hawaiian Roller Coaster Ride'],['s0p293H4Zg0','Voltar'],['TeQ_TTyLGMs','Do You Want to Build a Snowman?'],['r4KTqce-9Z0',"You're Welcome"],['kRXmAIHYQR4','When Will My Life Begin?'],['c6rP-YP4c5I','Try Everything'],['IyO-vdsgq1s','Fixer Upper'],["cPAbx5kgCJo", "How Far I'll Go"],["ILRs2r6lcHY", "I See the Light"],["ZrX1XKtShSI", "For the First Time in Forever"],["sRITrFmTT3s", "Vejo Enfim a Luz Brilhar"],["kQDw88hEr2c", "Love Is an Open Door"],["fDPtgieRK2M", "Sua Mãe Sabe Mais"],["bvWRMAU6V-c", "We Don't Talk About Bruno"],["zi5Z6rNU9Hw", "I've Got a Dream"],["gIOyB9ZXn8s", "Into the Unknown"],["nrZxwPwmgrw", "Show Yourself"],["3TkIR4U4seA", "Livre Estou"],["nVW9QOIeqQg", "Some Things Never Change"],["9tcaM06eGrY", "In Summer"],["0JTjU_Y8dno", "When We're Together"],["NbCNDSRdPtw", "We Know the Way"],["93lrosBEW-Q", "Shiny"],["4SUpJide3RI", "Beyond"],["GsdxoL89Qsc", "Can I Get a Chee Hoo?"],["KNg04Ew6Rh4", "What Could Be Better Than This?"],["mUVUmG9vOFw", "Saber Quem Sou"],["tQwVKr8rCYw", "Surface Pressure"],["bBeZSuHI4Qc", "What Else Can I Do?"],["Yp5nPGWWMh4", "The Family Madrigal"],["kf7Dss2gCe0", "Part of Your World"],["1QOOiOflJ1I", "Under the Sea"],["eitDnP0_83k", "A Whole New World"],["-8Q_OpCE-4k", "Touch the Sky"],["aCofb-qQxKc", "This Wish"],["ThMwHKfzz1I", "Almost There"],["yg8116aeD7E", "Un Poco Loco"],["kaOIxll4LCA", "Hakuna Matata"]]],
filmes:['🎤','Movies',[['rZvw2CEH750','Break Free (Sing)'],['yebNIHKAC4A','Golden (KPop Demon Hunters)'],['AqzEHzZQ6-c','Could Have Been Me (Sing 2)'],['2fLvEeycMAE','Shake It Off (Sing)'],['vz6jyIW3AOU',"I'm Still Standing (Sing)"],['7Z6G9g5s3bA','Sky Full of Stars (Sing 2)'],['svV7JOCOh4c','Set It All Free (Sing)'],['ru0K8uYEZWw',"Can't Stop the Feeling (Trolls)"],['2vHB9MEp4nU','Y.M.C.A. (Minions)'],['tE-9qiT4_BY','Banana (Minions)'],['hNVoO6doPuk','Eu Quero Festa (Rio)'],["983bBbJx0Mk", "Soda Pop (KPop Demon Hunters)"],["Qz7-Pa3QFQI", "What It Sounds Like (KPop Demon Hunters)"],["tzFadK-XJ8g", "How It's Done (KPop Demon Hunters)"],["IFuFm0m2wj0", "Get Back Up Again (Trolls)"],["Z5cYi1q24JU", "Hair Up (Trolls)"],["la0-5QFLr14", "True Colors (Trolls)"],["oFhACMgf6Qc", "Let's Go Crazy (Sing 2)"],["LoKe4zypU-o", "I Say a Little Prayer (Sing 2)"]]],
kids:['🕺','Kids',[["FiXCxfWWwPo", "Dance Monkey"],["y7L9kfTzU2k", "Like a Girl"],["yYPNrg-s-NI", "Old Town Road"],["btouk-6irm4", "Golden"],["8OXf3ufjOsM", "Havana"],["ohqYQG-TIas", "Uptown Funk"],["VT9r2W1urbU", "APT."],["HzcTN4YyHZs", "Can't Stop the Feeling"],["b-gvV1U_smM", "Levitating"],["Rsl3YzLSPp8", "Blinding Lights"],["gdCm1geGszM", "Dynamite"],["i9kZZJzSNeo", "Flowers"],["zuXcUXWVxt8", "Sunflower"],["kktER7kuvDc", "Roar"],["iiiuFwh_MDM", "Shake It Off"],["_DrpMHSRSZg", "Happier"],["mzfhWFhPofI", "Butter"],["DP3UkmBZnbg", "Shivers"],["BHXGZCz2JqA", "Anything You Can Do"],["dLQez3qFBHY", "Perfect for Me"]]],
pop:['💃','Pop',[['-RP19fnff_c','Single Ladies (Chipettes)'],['09R8_2nJtjg','Sugar'],['CevxZvSJLk8','Roar'],['QGJuMBdaqIw','Firework'],["0KSOMA3QBU0", "Dark Horse"],["k0BWlvnBmIE", "Wide Awake"],["uuwfgXD8qV8", "Part of Me"],["XjwZAa2EjKA", "Unconditionally"],['MkElfR_NPBI','Black Magic'],['XorCG9p_nP4','Shake It Off (Disney style)'],['fcnDmrtj6Sk','Dai Dai'],['S3IQwuYX_ls','What Makes You Beautiful'],['ekr2nIex040','APT.'],['nfWlot6h_JM','Shake It Off'],['u2ah9tWTkmk','Ordinary'],['okmfBtNEdPI','Confident (ballet)'],['zSR_dKGbtLQ','Barbie Girl'],['pRpeEdMmmQ0','Waka Waka'],['ZbZSe6N_BXs','Happy'],["Um7pMggPnug", "Chained to the Rhythm"],["aEb5gNsmGJ8", "Never Really Over"],["vZA5heWazIQ", "Smile"],["ojpTpT5i-PI", "Electric"],["pkCyfBibIbI", "Better When I'm Dancin'"],["VuNIsY6JdUw", "You Belong With Me"],["cOQDsmEqVt8", "Wings"],["fWNaR-rxAic", "Call Me Maybe"]]],
/* a playlist inteira na ordem dela; quem já estava em outra aba repete o mesmo vídeo */
hits:['🎧','Hits',[["0FPaoznHujA", "Let Me Love You"], ["yebNIHKAC4A", "Golden (KPop Demon Hunters)"], ["fcnDmrtj6Sk", "Dai Dai"], ["CevxZvSJLk8", "Roar"], ["krt0lNaoSlY", "Beauty and a Beat"], ["L_jWHffIx5E", "All Star"], ["VBmEJZofz2s", "Am I Wrong"], ["YaLDZC_Uzqg", "Stitches"], ["m-M1AtrxztU", "Rather Be"], ["ilLEuwH4hws", "Pompeii"], ["XRT4P591KaE", "As It Was"], ["fWNaR-rxAic", "Call Me Maybe"], ["JwcW1YwIuCQ", "Thunder"], ["qF0hvLZVi6I", "Sunday Best"], ["ekr2nIex040", "APT."], ["mNEUkkoUoIA", "I Ain't Worried"], ["S3IQwuYX_ls", "What Makes You Beautiful"], ["CHVhwcOg6y8", "One Time"], ["983bBbJx0Mk", "Soda Pop (KPop Demon Hunters)"], ["l8Dr7vzMSVE", "Takedown (KPop Demon Hunters)"], ["q2iVmns-v9k", "Counting Stars"], ["FB0h0BNTwd8", "Shut Up and Dance"], ["kffacxfA7G4", "Baby"], ["4fndeDfaWCg", "I Want It That Way"], ["gonVUU6VEd4", "There's Nothing Holdin' Me Back"], ["gdCm1geGszM", "Dynamite"], ["OQlByoPdG6c", "The Lion Sleeps Tonight"], ["kaOIxll4LCA", "Hakuna Matata"], ["ADf8x8Z50y0", "Walking in the Jungle"], ["wbNAiN8FTfc", "The Floor Is Lava"], ["zuXcUXWVxt8", "Sunflower"], ["FGeNqYtn4po", "Party in the U.S.A."], ["NKpX8xhvrc8", "I Gotta Feeling"], ["U6NSxMTR9PI", "Riptide"], ["Q2_O6EBMnCY", "Wannabe"], ["-moW2x0IO3o", "Lush Life"], ["f0pQ2jUZ_pY", "Whenever, Wherever"], ["ru0K8uYEZWw", "Can't Stop the Feeling (Trolls)"], ["tmrdNmWvmDo", "Shower"], ["Kr4EQDVETuA", "Billie Jean"], ["yKNxeF4KMsY", "Yellow"], ["W-TE_Ys4iwM", "Story of My Life"], ["7Z6G9g5s3bA", "Sky Full of Stars (Sing 2)"], ["3OM7oi79hd4", "Hawaiian Roller Coaster Ride"], ["Kw3935PH01E", "Zoo (Shakira)"], ["nfWlot6h_JM", "Shake It Off"], ["IPXIgEAGe4U", "High Hopes"], ["84Kpm5MljY0", "The Nights"], ["ISqzbbZVIiU", "ABC"]]]
};
/* as que mais tocaram em casa abrem a lista */
const TOP=['FiXCxfWWwPo','-RP19fnff_c','09R8_2nJtjg','CevxZvSJLk8','MkElfR_NPBI','XorCG9p_nP4','rZvw2CEH750','cSWSMf6F6VQ','fcnDmrtj6Sk','L0MK7qz13bU','S3IQwuYX_ls','oIfXG_kscH4'];
const PRE=['Kw3935PH01E'];
const FIXOS=[...new Map(Object.values(L).flatMap(l=>l[2]).map(x=>[x[0],x])).values()];
const D=()=>{const s=U.S();s.clipes=s.clipes||{};const c=s.clipes;c.add=c.add||[];c.off=c.off||[];c.fav=c.fav||[];c.n=c.n||{};
/* favoritas escolhidas pela mãe: ganham o coração uma única vez; se for tirado, não volta */
c.ja=c.ja||[];PRE.forEach(i=>{if(!c.ja.includes(i)){c.ja.push(i);if(!c.fav.includes(i))c.fav.unshift(i)}});return c};
const todos=()=>[...D().add,...FIXOS];
const nome=id=>(todos().find(x=>x[0]===id)||[,''])[1];
const vale=ids=>{const c=D(),t=new Set(todos().map(x=>x[0]));return [...new Set(ids)].filter(i=>t.has(i)&&!c.off.includes(i))};
const lista=aba=>{const c=D();
if(aba==='top')return vale([...c.fav,...c.add.map(x=>x[0]),...TOP]);
const l=L[aba][2].map(x=>x[0]);return vale([...c.fav.filter(i=>l.includes(i)),...l])};
/* a sequência começa no clipe tocado, segue a ordem da tela e traz um com coração a cada três */
const sequencia=ini=>{const l=lista(aba),f=D().fav,gira=x=>{const k=x.indexOf(ini);return k<0?x:[...x.slice(k+1),...x.slice(0,k)]};
const am=l.filter(i=>f.includes(i)),am2=gira(am),ou=gira(l.filter(i=>!f.includes(i))),s=[ini];
if(am.includes(ini))am2.push(ini);let a=0,o=0;
while(o<ou.length||a<am2.length){for(let k=0;k<2&&o<ou.length;k++)s.push(ou[o++]);if(am2.length)s.push(am2[a++%am2.length])}
while(s.length>1&&s[s.length-1]===ini)s.pop();return s};
let el=null,aba='top',fila=[],pos=0,cur='',yt=null,rel=null,erros=0,contou=false,vez=0;
/* o vídeo mora numa caixa própria, que nunca sai do lugar na página: assim ele passa de grande para janelinha sem parar */
let box=null,mini=false,sobre=false,calado=false,tocava=false,volAtual=-1;
const $=s=>el.querySelector(s);
const capa=id=>`https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
const JANELA='<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4" width="19" height="16" rx="3"/><rect x="11.5" y="11.5" width="7.5" height="6" rx="1.5" fill="#ff4f9a" stroke="#ff4f9a"/></svg>';
function caixa(){if(!el){el=document.createElement('div');el.id='clipes';document.body.appendChild(el)}return el}
function some(){if(el){el.className='';el.innerHTML=''}sobre=false}
function para(){vez++;clearInterval(rel);rel=null;if(yt){try{yt.destroy()}catch(e){}yt=null}cur='';mini=calado=false;volAtual=-1;if(box){box.className='';box.querySelector('.cl-vid').replaceChildren()}}
function fechar(){para();some()}
function menu(){
window.Voz&&Voz.parar();caixa().className='on';sobre=false;
const abas=[['top','⭐','Favorites'],...Object.entries(L).map(([k,v])=>[k,v[0],v[1]])],c=D();
el.innerHTML=`<div class="cl-topo"><button class="cl-volta" aria-label="Back">←</button>${abas.map(([k,e,n])=>`<button class="cl-aba${k===aba?' on':''}" data-aba="${k}"><em>${e}</em><b>${n}</b></button>`).join('')}</div>
<div class="cl-grade">${lista(aba).length?`<button class="cl-capa cl-todas" aria-label="Play all"><i></i><b>Play all</b></button>`:''}${lista(aba).map(i=>`<button class="cl-capa" data-id="${i}"><img src="${capa(i)}" alt="" loading="lazy"><i></i>${c.fav.includes(i)?'<u>❤️</u>':''}</button>`).join('')||'<p class="cl-vazio">🎵</p>'}</div>`;
el.querySelectorAll('.cl-capa[data-id]').forEach(b=>b.setAttribute('aria-label',nome(b.dataset.id)));
$('.cl-volta').onclick=()=>{some();U.go('play')};
el.querySelectorAll('[data-aba]').forEach(b=>b.onclick=()=>{aba=b.dataset.aba;menu()});
const toca=i=>{fila=sequencia(i);pos=0;abrir(i)};
el.querySelectorAll('.cl-capa[data-id]').forEach(b=>b.onclick=()=>toca(b.dataset.id));
if($('.cl-todas'))$('.cl-todas').onclick=()=>toca(lista(aba)[0]);
}
/* o tocador oficial do YouTube só é carregado quando ela abre um clipe */
let api=null;
const carrega=()=>api||(api=new Promise((ok,nao)=>{
if(window.YT&&YT.Player)return ok();
window.onYouTubeIframeAPIReady=ok;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';
s.onerror=()=>{api=null;s.remove();nao()};document.head.appendChild(s);setTimeout(()=>{if(!(window.YT&&YT.Player)){api=null;nao()}},15000)}));
const semRede=()=>{const i=cur,eraMini=mini;para();if(eraMini)return;const t=el&&$('.cl-tela');if(!t)return;t.innerHTML='<div class="cl-aviso"><span>📶</span><b>No internet</b><button aria-label="Try again">🔄</button></div>';t.querySelector('button').onclick=()=>abrir(i)};
const estado=()=>{try{return yt&&yt.getPlayerState?yt.getPlayerState():-1}catch(e){return -1}};
const alterna=()=>{if(!yt||!yt.getPlayerState)return;estado()===1?yt.pauseVideo():yt.playVideo()};

/* ---------- a caixa do vídeo: grande ou janelinha ---------- */
function montaBox(){
if(box)return;
box=document.createElement('div');box.id='cl-box';
box.innerHTML=`<div class="cl-vid"></div><div class="cl-pega" role="button" aria-label="Open the video"></div><div class="cl-mb"><button data-m="play" aria-label="Pause">⏸️</button><button data-m="prox" aria-label="Next">⏭️</button><button data-m="x" aria-label="Close">✕</button></div>`;
document.body.appendChild(box);
box.querySelector('[data-m=play]').onclick=alterna;
box.querySelector('[data-m=prox]').onclick=()=>anda(1);
box.querySelector('[data-m=x]').onclick=()=>{para();some()};
/* arrastar muda de lugar; um toque simples volta para a tela grande */
const pg=box.querySelector('.cl-pega');let d=null;
pg.onpointerdown=e=>{const r=box.getBoundingClientRect();d={x:e.clientX,y:e.clientY,l:r.left,t:r.top,foi:false};try{pg.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()};
pg.onpointermove=e=>{if(!d)return;const x=e.clientX-d.x,y=e.clientY-d.y;if(!d.foi&&Math.hypot(x,y)<10)return;d.foi=true;box.classList.add('leva');poe(d.l+x,d.t+y)};
pg.onpointerup=()=>{if(!d)return;const foi=d.foi;d=null;box.classList.remove('leva');if(!foi)return grande();
const c=D(),r=box.getBoundingClientRect();c.lugar=[r.left/Math.max(1,innerWidth-r.width),r.top/Math.max(1,innerHeight-r.height)];U.save()};
pg.onpointercancel=()=>{d=null;box.classList.remove('leva')};
}
function poe(l,t){box.style.left=Math.max(6,Math.min(innerWidth-box.offsetWidth-6,l))+'px';box.style.top=Math.max(6,Math.min(innerHeight-box.offsetHeight-6,t))+'px'}
function arruma(){
if(!box||!box.classList.contains('on'))return;
if(mini){box.style.width=box.style.height='';const p=D().lugar;
if(p)poe(p[0]*(innerWidth-box.offsetWidth),p[1]*(innerHeight-box.offsetHeight));
else{const n=document.querySelector('#nav'),r=n&&n.getBoundingClientRect(),chao=r&&r.height&&r.top>innerHeight/2?r.top:innerHeight;poe(10,chao-box.offsetHeight-8)}
return}
const t=el&&$('.cl-tela');if(!t)return;const r=t.getBoundingClientRect();
Object.assign(box.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
}
addEventListener('resize',()=>{arruma();setTimeout(arruma,300)});
function pequeno(){
if(!yt)return;const volta=sobre;mini=true;some();box.className='on janela';arruma();botoes();if(!volta)U.go('play');
}
function grande(){
if(!yt)return;mini=false;sobre=true;box.className='on';tela();
}
/* quem ouve ou fala mais alto que a música: nas histórias, na dança, no Move e no microfone ela espera quietinha */
const precisaSilencio=()=>!!document.querySelector('#aula.on,#pc.on,#desenhar.on,.au-prog,.pc-menu,#danca.on,#mover.on,#micarea .mic.on');
function convive(){
const q=mini&&precisaSilencio(),st=estado();
if(q!==calado){calado=q;box.classList.toggle('cala',q);if(q)tocava=st!==2;else if(tocava)yt.playVideo()}
if(calado&&(st===1||st===3))yt.pauseVideo();
const fala=document.querySelector('#pet').classList.contains('talk'),som=U.S().sound!==false,v=!som?0:Math.round((mini?(fala?12:55):100)*Math.min(1,window.UVol?UVol():1));
if(v!==volAtual&&yt.setVolume){volAtual=v;if(v){yt.unMute();yt.setVolume(v)}else yt.mute()}
}
/* a tela grande: vídeo, botões e a fila em miniaturas */
function tela(){
caixa().className='on show'+(sobre?' sobre':'');
el.innerHTML=`<div class="cl-tela"><span class="cl-espera">🎵</span></div>
<div class="cl-lado"><div class="cl-bts"><button class="cl-volta" aria-label="Back">←</button><button data-b="fav" aria-label="Favorite"></button><button data-b="play" class="grande" aria-label="Pause">⏸️</button><button data-b="mini" aria-label="Small window">${JANELA}</button></div>
<div class="cl-mais"></div></div>`;
$('.cl-volta').onclick=()=>{if(sobre&&yt)return pequeno();para();menu()};
$('[data-b=mini]').onclick=pequeno;
$('[data-b=play]').onclick=alterna;
$('[data-b=fav]').onclick=()=>{const f=D().fav,k=f.indexOf(cur);if(k<0)f.unshift(cur);else f.splice(k,1);U.save();fila=sequencia(cur);pos=0;desenhaFila();botoes();if(k<0)U.chime(true)};
desenhaFila();botoes();arruma();
}
async function abrir(id){
para();window.Voz&&Voz.parar();try{speechSynthesis.cancel()}catch(e){}
const eu=vez;cur=id;contou=false;erros=0;tela();
if(!navigator.onLine)return semRede();
try{await carrega()}catch(e){if(eu===vez)semRede();return}
if(eu!==vez)return;
montaBox();
const f=document.createElement('iframe');
f.allow='autoplay; encrypted-media';f.referrerPolicy='strict-origin-when-cross-origin';f.title='Music';
f.setAttribute('sandbox','allow-scripts allow-same-origin allow-presentation');
f.src=`https://www.youtube-nocookie.com/embed/${id}?enablejsapi=1&autoplay=1&playsinline=1&rel=0&controls=0&fs=0&disablekb=1&iv_load_policy=3&origin=${encodeURIComponent(location.origin)}`;
box.querySelector('.cl-vid').replaceChildren(f);box.className='on';arruma();
yt=new YT.Player(f,{events:{
onReady:e=>{if(eu!==vez)return;convive();e.target.playVideo()},
onError:()=>{if(eu!==vez)return;if(++erros>=Math.min(5,fila.length)){if(!navigator.onLine)return semRede();const m=mini;para();if(!m)menu();return}anda(1)},
onStateChange:e=>{if(eu!==vez)return;if(e.data===1)erros=0;if(e.data===0)return anda(1);botoes()}
}});
rel=setInterval(()=>{
if(!yt||!yt.getCurrentTime||!yt.getPlayerState)return;
convive();
const t=yt.getCurrentTime(),d=yt.getDuration(),v=yt.getVideoData&&yt.getVideoData();
/* se algum vídeo sugerido for tocado por engano, volta para o escolhido */
if(v&&v.video_id&&v.video_id!==cur&&yt.getPlayerState()===1&&t>.5){yt.loadVideoById(cur);return}
if(!contou&&t>20){contou=true;const c=D();c.n[cur]=(c.n[cur]||0)+1;U.conta('clipe');U.bump({fun:10})}
if(d>5&&d-t<.7&&yt.getPlayerState()===1)anda(1);
},300);
}
function vai(p){pos=p;cur=fila[pos];contou=false;botoes();if(yt&&yt.loadVideoById)yt.loadVideoById(cur)}
function anda(p){if(!fila.length)return;vai((pos+p+fila.length)%fila.length)}
/* a fila inteira, como no YouTube: a que toca fica marcada, as próximas abaixo e as que já tocaram acima */
function desenhaFila(){
const m=$('.cl-mais'),f=D().fav;
m.innerHTML=fila.map((id,i)=>`<button class="cl-capa" data-p="${i}"><img src="${capa(id)}" alt="" loading="lazy">${f.includes(id)?'<u>❤️</u>':''}</button>`).join('');
m.querySelectorAll('button').forEach(b=>{b.setAttribute('aria-label',nome(fila[+b.dataset.p]));b.onclick=()=>{if(+b.dataset.p!==pos)vai(+b.dataset.p)}});
m.dataset.pos='';
}
function botoes(){
const poeE=(b,e)=>{if(b&&b.dataset.e!==e){b.dataset.e=e;b.textContent=e}};
const st=estado(),ic=st===2?'▶️':'⏸️';
if(box)poeE(box.querySelector('[data-m=play]'),ic);
if(!el||!$('.cl-bts'))return;
poeE($('[data-b=fav]'),D().fav.includes(cur)?'❤️':'🤍');
poeE($('[data-b=play]'),ic);
const m=$('.cl-mais');if(m.dataset.pos===String(pos))return;m.dataset.pos=pos;
m.querySelectorAll('.agora').forEach(b=>b.classList.remove('agora'));
const a=m.children[pos];if(a){a.classList.add('agora');m.scrollTop=a.offsetTop-6}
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
window.Clipes={abrir:()=>{aba='top';menu();U.say("Let's sing!")},fechar,ouvindo:()=>!!yt||!!(el&&el.classList.contains('on')),resumo:()=>Object.entries(D().n).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([i,n])=>[nome(i)||'Clipe',n])};
})();
