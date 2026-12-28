/* Write: o computador da Uni. Teclas mágicas, achar a letra, copiar palavras e a página livre.
   Funciona com o teclado do tablet e também com o teclado desenhado na tela. */
(()=>{
const U=window.U;
const LET={A:['🍎','Apple'],B:['⚽','Ball'],C:['🐱','Cat'],D:['🐶','Dog'],E:['🐘','Elephant'],F:['🐟','Fish'],G:['🍇','Grapes'],H:['💖','Heart'],I:['🍦','Ice cream'],J:['🧃','Juice'],K:['🪁','Kite'],L:['🦁','Lion'],M:['🐵','Monkey'],N:['👃','Nose'],O:['🍊','Orange'],P:['🍕','Pizza'],Q:['👸','Queen'],R:['🌈','Rainbow'],S:['⭐','Star'],T:['🐯','Tiger'],U:['🦄','Unicorn'],V:['🎻','Violin'],W:['🍉','Watermelon'],X:['🦊','Fox'],Y:['🪀','Yo-yo'],Z:['🦓','Zebra']};
const AZ=Object.keys(LET),NUM=['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine'];
const CORES=['#e5484d','#f97316','#e0a100','#2fa35a','#2b7de9','#7657ff','#e64fa0','#2b2150','#e5484d'];
const ARCO=['#e5484d','#f97316','#f2b600','#2fa35a','#2b7de9','#7657ff','#e64fa0'],GRAD='linear-gradient(90deg,'+ARCO.join(',')+')',RB=8;
const FACEIS=[['🐱','CAT'],['🐶','DOG'],['🐷','PIG'],['🐮','COW'],['🎩','HAT'],['☀️','SUN'],['🛏️','BED'],['🚗','CAR']];
const QUATRO=[['🐟','FISH'],['🦆','DUCK'],['🐸','FROG'],['⭐','STAR'],['🌙','MOON'],['🎂','CAKE'],['📖','BOOK'],['⚽','BALL']];
const CINCO=[['🍎','APPLE'],['🐴','HORSE'],['🍕','PIZZA'],['💖','HEART'],['🐯','TIGER'],['🍞','BREAD'],['🏠','HOUSE'],['🐭','MOUSE']];
/* níveis de achar a letra */
const ACHA=[
{e:'🍎',l:'ABCDEFG',m:'ver'},{e:'🦁',l:'HIJKLM',m:'ver'},{e:'🍊',l:'NOPQRST',m:'ver'},{e:'🦓',l:'UVWXYZ',m:'ver'},
{e:'👂',l:'ABCDEFGHIJKLMNOPQRSTUVWXYZ',m:'ouvir'},{e:'🖼️',l:'ABCDEFGHJKLMNOPQRSTUVWYZ',m:'inicial'},
{e:'🔡',l:'ABDEFGHJLMNQRT',m:'minuscula'},{e:'❓',l:'DEFGHIJKLMNOPQRSTUVWXYZ',m:'seguinte'},
{e:'🧵',l:'CIKOPSUVWXYZ',m:'minuscula'},{e:'🎧',l:'ABCDEFGHJKLMNOPQRSTUVWYZ',m:'som'},{e:'🙈',l:'ABCDEFGHJKLMNOPRSTUVWXYZ',m:'memoria'},
{e:'🚂',l:'GTNDKR',m:'final'},{e:'🧩',l:'AOIUE',m:'meio'},{e:'⬅️',l:'ABCDEFGHIJKLMNOPQRSTUVW',m:'antes'},
{e:'👯',l:'ABCDEFGHJKLMNOPRSTUVWXYZ',m:'dupla'},{e:'🎲',l:'DEFGHJKLMNOPQRSTUVW',m:'mista'}];
/* palavras das fases "última letra" e "letra do meio": [desenho, palavra] */
const FINAL={G:[['🐶','DOG'],['🐷','PIG'],['🐸','FROG']],T:[['🐱','CAT'],['🎩','HAT'],['🦇','BAT']],N:[['☀️','SUN'],['🦁','LION']],D:[['🛏️','BED'],['🍞','BREAD']],K:[['🦆','DUCK'],['📖','BOOK']],R:[['🚗','CAR'],['⭐','STAR'],['🐯','TIGER']]};
const MEIO={A:[['🐱','CAT'],['🎩','HAT'],['🐀','RAT']],O:[['🐶','DOG'],['🪵','LOG']],I:[['🐷','PIG']],U:[['☀️','SUN']],E:[['🛏️','BED']]};
/* níveis de copiar */
const COPIA=[
{e:'🐱',p:FACEIS,abre:'Copy the word!'},
{e:'💜',nome:1,abre:'Write your name!'},
{e:'🐟',p:QUATRO,abre:'Copy the word!'},
{e:'🐴',p:CINCO,abre:'Copy the word!'},
{e:'🙈',p:[...FACEIS,...QUATRO],m:'memoria',abre:'Remember the word!'},
{e:'👂',p:[...FACEIS,...QUATRO],m:'ditado',abre:'Listen and write!'},
{e:'✌️',p:[['🔴🎩','RED HAT'],['🐕','BIG DOG'],['🔵🚗','BLUE CAR'],['🌸🐷','PINK PIG'],['🟢🐸','GREEN FROG'],['😢🐱','SAD CAT']],abre:'Now, two words!'},
{e:'💌',p:[['💖','I LOVE YOU'],['👋🦄','HELLO UNI'],['👀🐱','I SEE A CAT'],['😋🍕','I LIKE PIZZA'],['🌙👩','GOOD NIGHT MOM'],['🐕','MY DOG IS BIG']],abre:'Now, a big sentence!',frase:1},
{e:'🦇',p:[['🐱','CAT'],['🎩','HAT'],['🦇','BAT'],['🐀','RAT'],['🐶','DOG'],['🐸','FROG'],['🪵','LOG']],m:'primeira',ordem:1,abre:'What is the first letter?'},
{e:'🧩',p:[...QUATRO,...CINCO],m:'falta',abre:'Find the missing letters!'},
{e:'🔢',p:[['1️⃣⭐','ONE'],['2️⃣⭐⭐','TWO'],['3️⃣⭐⭐⭐','THREE'],['4️⃣⭐⭐⭐⭐','FOUR'],['5️⃣','FIVE'],['6️⃣','SIX'],['7️⃣','SEVEN'],['8️⃣','EIGHT'],['9️⃣','NINE'],['🔟','TEN']],abre:'Write the number!'},
{e:'🎨',p:[['🔴','RED'],['🔵','BLUE'],['🟢','GREEN'],['🟡','YELLOW'],['🟣','PURPLE'],['🟠','ORANGE'],['🟤','BROWN'],['⚫','BLACK'],['⚪','WHITE']],abre:'Write the color!'},
{e:'🏰',p:[['🌸','FLOWER'],['🍌','BANANA'],['🐵','MONKEY'],['🐰','RABBIT'],['🏰','CASTLE'],['🍪','COOKIE'],['🦄','UNICORN'],['🌈','RAINBOW'],['🦋','BUTTERFLY']],abre:'Now, a big word!'},
{e:'🎧',p:CINCO,m:'ditado',abre:'Listen and write!'},
{e:'📖',p:[['🐱','I HAVE A CAT'],['🐱👑','MY CAT HAS A CROWN'],['🐱🐟','MY CAT LIKES FISH'],['🐱💤','MY CAT IS SLEEPY'],['🌙🐱','GOOD NIGHT CAT']],ordem:1,frase:1,abre:"Let's write a story!"},
{e:'🎲',surpresa:1,abre:'Surprise words!'},
{e:'🍓',p:[['🍚','RICE'],['🥛','MILK'],['🥚','EGG'],['🍲','SOUP'],['🧃','JUICE'],['🧀','CHEESE'],['🍪','COOKIE']],abre:"Let's write food words!"},
{e:'👨‍👩‍👧',p:[['👩','MOM'],['👨','DAD'],['👶','BABY'],['👧','SISTER'],['👦','BROTHER'],['👵','GRANDMA'],['👴','GRANDPA']],abre:"Let's write family words!"},
{e:'🖐️',p:[['🖐️','HAND'],['🦶','FOOT'],['👃','NOSE'],['👄','MOUTH'],['💇‍♀️','HAIR']],abre:"Let's write body words!"},
{e:'👗',p:[['👗','DRESS'],['👟','SHOES'],['🩰👗','SKIRT'],['🧦','SOCKS'],['🎩','HAT'],['🌙👚','PAJAMAS']],abre:"Let's write clothes words!"},
{e:'👂',p:[['🔴','RED'],['🔵','BLUE'],['🟢','GREEN'],['1️⃣','ONE'],['2️⃣','TWO'],['6️⃣','SIX'],['🔟','TEN'],['🟤','BROWN']],m:'ditado',abre:'Listen and write!'},
{e:'🍎',p:[['🔴🍎','RED APPLE'],['🔵🐟','BLUE FISH'],['🌸👗','PINK DRESS'],['🦁','BIG LION'],['😊🐶','HAPPY DOG'],['🟡🦆','YELLOW DUCK']],par:1,abre:'Now, two words!'},
{e:'💬',p:[['😊','I AM HAPPY'],['💖👩','I LOVE MY MOM'],['💃','I LIKE TO DANCE'],['☀️🥵','THE SUN IS HOT'],['🛏️🌸','MY BED IS PINK']],frase:1,abre:'Now, a big sentence!'},
{e:'👸',p:[['👸🐶','THE PRINCESS HAS A DOG'],['🐶😄','THE DOG IS FUNNY'],['👸🎲🐶','THEY PLAY A GAME'],['🎂','THEY EAT CAKE'],['🌟','THE END']],ordem:1,frase:1,abre:"Let's write a story!"}];
/* níveis de brincar com palavras: 4 rodadas curtas com as imagens, as frases e as palavras do Learn.
   m: corre (a Uni corre a cada letra), abre (cada letra descobre um pedaço da imagem), escolhe (tocar na palavra certa), troca (muda uma letra), frase (completar a palavra que falta na frase) */
const JOGO=[
{e:'🏁',m:'corre',p:[['🐱','CAT','cat'],['🐶','DOG','dog'],['🐷','PIG','pig'],['🐮','COW','cow']]},
{e:'🖼️',m:'abre',p:[['🐸','FROG','frog'],['🦆','DUCK','duck'],['🎩','HAT','hat'],['🚙','CAR','car']]},
{e:'👆',m:'escolhe',p:[['🐱','CAT','cat','DOG','CAKE'],['🎂','CAKE','fcake','HAT','MILK'],['🐶','DOG','dog','CAR','FISH'],['🐸','FROG','frog','BED','PIZZA']]},
{e:'🔄',m:'troca',p:[['🎩','HAT','🐱','CAT'],['🦇','BAT','🎩','HAT'],['🐀','RAT','🦇','BAT'],['🐱','CAT','🐀','RAT']]},
{e:'💬',m:'frase',p:[['🎩','HAT','hat','The dog has a red hat.','🐶 dog|🔴 red'],['🚙','CAR','car','The bear has a blue car.','🐻 bear|🔵 blue'],['📖','BOOK','bear','The bear is reading a book.','🐻 bear|👀 reading'],['🪁','KITE','monkey','The monkey is playing with a kite.','🐵 monkey|🤸 playing']]},
{e:'🖐️',m:'corre',p:[['👃','NOSE','bodyface'],['🖐️','HAND','bodyarms'],['🦵','LEG','bodyleg'],['💪','ARM','bodyup']]},
{e:'🍕',m:'abre',p:[['🍕','PIZZA','pizza'],['🎂','CAKE','fcake'],['🥛','MILK','cow'],['🍎','APPLE','fapple']]},
{e:'👗',m:'escolhe',p:[['👗','DRESS','wdress','SHOES','HAT'],['👓','GLASSES','wglasses','BED','SOCKS'],['🧥','JACKET','wjacket','DRESS','BALL'],['👒','HAT','ubeach','PANTS','EGG']]},
{e:'🍎',m:'frase',p:[['🔴','RED','fapple','The apple is red.','🍎 apple'],['🎂','CAKE','fcake','The cake is sweet.','👉 the|❓'],['🥛','MILK','cow','The milk is white.','⚪ white'],['🍕','PIZZA','pizza','The pizza is hot.','🔥 hot']]},
{e:'🔁',m:'troca',p:[['🪵','LOG','🐶','DOG'],['🐘','BIG','🐷','PIG'],['🏃','RUN','☀️','SUN'],['🔴','RED','🛏️','BED']]},
{e:'🏃',m:'corre',p:[['🦘','JUMP','cjump'],['👏','CLAP','cclap'],['💃','DANCE','cdance'],['😴','SLEEP','csleep']]},
{e:'🎈',m:'abre',p:[['⛵','BOAT','boat'],['🎈','BALLOON','balloon'],['🌸','FLOWER','flower'],['🐵','MONKEY','monkey']]},
{e:'😋',m:'escolhe',p:[['😴','SLEEP','csleep','SAD','RUN'],['😢','SAD','bearsad','TIRED','HUNGRY'],['😴','TIRED','cattired','HUNGRY','SAD'],['😋','HUNGRY','rabbithungry','TIRED','SAD']]},
{e:'💪',m:'frase',p:[['🦘','JUMP','cjump','I can jump!','💪 I can'],['💃','DANCE','cdance','I can dance!','💪 I can'],['👏','CLAP','cclap','I can clap!','💪 I can'],['😴','SLEEP','csleep','I can sleep.','💪 I can']]},
{e:'🏠',m:'troca',p:[['🏖️','SAND','🖐️','HAND'],['🏠','HOUSE','🐭','MOUSE'],['6️⃣','SIX','🪑','SIT'],['😢','SAD','👨','DAD']]},
{e:'🏖️',m:'corre',p:[['☀️','SUN','dogsun'],['🌙','MOON','starhappy'],['⭐','STAR','starsad'],['🌈','RAINBOW','usky']]},
{e:'🐰',m:'abre',p:[['🐰','RABBIT','rabbit'],['🐘','ELEPHANT','elephant'],['🍌','BANANA','banana'],['🥕','CARROT','rabbithungry']]},
{e:'🔢',m:'escolhe',p:[['🦆🦆🦆','THREE','ducks3','ONE','TWO'],['🐤🐤','TWO','birds2','FOUR','THREE'],['🐰🐰🐰🐰','FOUR','rabbits4','TWO','ONE'],['🐶','ONE','dogtable','THREE','FOUR']]},
{e:'👒',m:'frase',p:[['👒','HAT','ubeach','I wear a hat.','👉 I wear'],['👗','DRESS','uparty','I wear a dress.','👉 I wear'],['👖','PANTS','wglasses','I wear pants.','👉 I wear'],['🧥','JACKET','wjacket','I wear a jacket.','👉 I wear']]},
{e:'🎉',m:'mista',p:[['🎂','CAKE','birthday','BED','FISH'],['🐶','DOG','ldog'],['🏠','HOUSE','🐭','MOUSE'],['🦋','BUTTERFLY','ugarden']],ms:['escolhe','corre','troca','abre']}];
/* nas frases ela escreve só a palavra principal; o resto já vem pronto */
const CHAVE={"I LOVE YOU":"LOVE","HELLO UNI":"UNI","I SEE A CAT":"CAT","I LIKE PIZZA":"PIZZA","GOOD NIGHT MOM":"MOM","MY DOG IS BIG":"DOG","I HAVE A CAT":"CAT","MY CAT HAS A CROWN":"CROWN","MY CAT LIKES FISH":"FISH","MY CAT IS SLEEPY":"CAT","GOOD NIGHT CAT":"NIGHT","I AM HAPPY":"HAPPY","I LOVE MY MOM":"MOM","I LIKE TO DANCE":"DANCE","THE SUN IS HOT":"SUN","MY BED IS PINK":"PINK","THE PRINCESS HAS A DOG":"DOG","THE DOG IS FUNNY":"FUNNY","THEY PLAY A GAME":"PLAY","THEY EAT CAKE":"CAKE","THE END":"END"};
const LISTA={ach:ACHA,cop:COPIA,jog:JOGO},TITULO={ach:['🔎','Find the letter!'],cop:['✍️','Copy the word!'],jog:['🎮',"Let's play!"]};
const soltas=()=>mistura([...new Map(COPIA.filter(n=>n.p&&!n.frase&&!n.ordem).flatMap(n=>n.p).map(x=>[x[1],x])).values()]);
/* presentes do Write: cada um libera peças de verdade no Dress up */
const PRES=['h15 c1','p1 w1','s7 h16','c2 p2','w2 s8','h17 c3','t7 p3','q8 w3','s13 h18','t13 s9','q14 c4','s19 p4','t12 q13 s18','t17 s24','q19 n5','t19 q17','v17 w6','q18 s23'].map(x=>x.split(' '));
/* até a v29 os presentes eram estes; o que ela já abriu continua dela para sempre */
const ANTES=['h15 c1','p1 w1','s7 h16','c2 p2','w2 s8','h17 c3','p3 w3','s9 h18','c4 p4','w4 s10','h19 c5','p5 w5','s11'].map(x=>x.split(' '));
const FALA={'HELLO UNI':'Hello, Uni!','GOOD NIGHT MOM':'Good night, Mom!','GOOD NIGHT CAT':'Good night, cat!'};

const st=()=>{const s=U.S();s.pc=s.pc||{let:{},ach:{},cop:{}};s.pc.jog=s.pc.jog||{};if(!s.pc.tem)s.pc.tem=ANTES.slice(0,s.pc.pecas||0).flat();return s.pc};
const dorme=ms=>new Promise(r=>setTimeout(r,ms));
function mistura(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const base=c=>c.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
const cap=s=>s[0].toUpperCase()+s.slice(1).toLowerCase();
const UNI=n=>`uni/${n}-${window.PARADA?'s':'l'}.webp`;
let el=null,vivo=0,ouve=null,fisico=false,aviso=0;
const $=s=>el.querySelector(s),$$=s=>[...el.querySelectorAll(s)];

function abre(cls){
if(!el){el=document.createElement('div');el.id='pc';document.body.appendChild(el)}
vivo++;ouve=null;clearTimeout(aviso);el.className='on '+cls+(fisico?' fisico':'');return vivo;
}
function fechar(){vivo++;ouve=null;clearTimeout(aviso);if(el){salvar();el.className='';el.innerHTML=''}window.Voz&&Voz.parar();try{speechSynthesis.cancel()}catch(e){}}
function sair(){fechar();U.go('write')}
const topo=(meio='')=>`<div class="pc-top"><button class="pc-b pc-volta" aria-label="Back">←</button><div class="pc-meio">${meio}</div><button class="pc-b pc-tec" aria-label="Keyboard">⌨️</button><button class="pc-b pc-ouvir" aria-label="Listen again">🔊</button></div>`;
function ligaTopo(volta){
$('.pc-volta').onclick=volta||sair;
$('.pc-tec').onclick=()=>{fisico=!fisico;el.classList.toggle('fisico',fisico)};
}
function uni(n,ms){const u=$('.pc-uni');if(!u)return;u.src=UNI(n);clearTimeout(u._t);if(ms)u._t=setTimeout(()=>{if(u.isConnected)u.src=UNI('parada')},ms)}
const pula=(e,k)=>e&&e.animate&&e.animate(k==='nao'?[{transform:'translateX(-9px)'},{transform:'translateX(9px)'},{transform:'translateX(-5px)'},{transform:'none'}]:[{transform:'scale(.4)'},{transform:'scale(1.18)'},{transform:'none'}],{duration:k==='nao'?260:340});
function festa(lista){
for(let i=0;i<6;i++){const s=document.createElement('span');s.className='pc-voa';s.textContent=lista[i%lista.length];s.style.left=12+i*14+'%';el.appendChild(s);
s.animate&&s.animate([{transform:'translateY(0) scale(.5)',opacity:1},{transform:`translateY(-${45+Math.random()*30}vh) rotate(${(Math.random()-.5)*70}deg) scale(1.2)`,opacity:0}],{duration:1100+Math.random()*500,easing:'ease-out',fill:'forwards'});
setTimeout(()=>s.remove(),1700)}
}

/* ---------- teclas ---------- */
/* o teclado na tela tem a mesma ordem do teclado de verdade: serve de mapa e de reserva */
const FILAS=['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];
let maiuscula=true;
function teclas(livre){
const t=c=>`<button data-k="${c}">${livre&&!maiuscula?c.toLowerCase():c}</button>`;
return `<div class="pc-teclas ${livre?'livre':''}">${livre?`<div>${[...'1234567890'].map(t).join('')}</div>`:''}
<div>${[...FILAS[0]].map(t).join('')}</div><div>${[...FILAS[1]].map(t).join('')}${livre?t('Ç'):''}</div>
<div>${livre?`<button data-k="Shift" class="larga">⇧</button>`:''}${[...FILAS[2]].map(t).join('')}${livre?'<button data-k="´">´</button><button data-k="~">~</button><button data-k="Backspace" class="larga">⌫</button>':''}</div>
<div>${livre?t(',')+t('.')+t('!')+t('?'):''}<button data-k=" " class="espaco" aria-label="Space"></button>${livre?'<button data-k="Enter" class="larga">⏎</button>':''}</div></div>`;
}
function ligaTeclas(){
const q=$('.pc-teclas');if(!q)return;
q.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-k]');if(!b)return;e.preventDefault();
let k=b.dataset.k;if(k==='Shift'){maiuscula=!maiuscula;q.outerHTML=teclas(true);ligaTeclas();return}
if(q.classList.contains('livre')&&!maiuscula&&k.length===1)k=k.toLowerCase();
pula(b);if(k==='´'||k==='~'){acento=k==='~'?'\u0303':'\u0301';return}tecla(k)});
}
function mostra(k){
const q=$('.pc-teclas');if(!q)return;q.querySelectorAll('.aqui').forEach(b=>b.classList.remove('aqui'));el.classList.remove('mapa');
if(!k)return;const b=q.querySelector(`[data-k="${k}"]`);if(b){b.classList.add('aqui');el.classList.add('mapa')}
}
let acento='';
function morto(e){
const s=e.shiftKey;
return {BracketLeft:s?'\u0300':'\u0301',Quote:s?'\u0302':'\u0303',Backquote:s?'\u0303':'\u0300',Digit6:s?'\u0302':'\u0308'}[e.code]||'\u0301';
}
function tecla(k,rep){
if(acento&&k.length===1){if(k===' ')k={'\u0301':'´','\u0303':'~','\u0302':'^','\u0300':'`','\u0308':'¨'}[acento];else{const j=(k+acento).normalize('NFC');if(j.length===1)k=j}acento=''}
if(ouve)ouve(k,rep);
}
document.addEventListener('keydown',e=>{
if(!el||!el.classList.contains('on')||e.ctrlKey||e.altKey&&!e.getModifierState('AltGraph')||e.metaKey)return;
if(document.querySelector('#limite.on,.modal.open'))return;
let k=e.key;
if(!k||k==='Unidentified'||k==='Process'){const m=/^Key([A-Z])$/.exec(e.code||''),n=/^(?:Digit|Numpad)(\d)$/.exec(e.code||'');k=m?(e.shiftKey||e.getModifierState('CapsLock')?m[1]:m[1].toLowerCase()):n?n[1]:e.code==='Space'?' ':e.code||''}
if(k==='Dead'){e.preventDefault();acento=morto(e);return}
const util=[...k].length===1||['Backspace','Enter','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Tab','Delete'].includes(k);
if(!util)return;
e.preventDefault();e.stopPropagation();
if(!fisico){fisico=true;el.classList.add('fisico')}
tecla(k,e.repeat);
},true);

/* ---------- entrada: as quatro atividades ---------- */
function inicio(panel){
const s=st(),nl=Object.keys(s.let).length,soma=o=>Object.values(o).reduce((a,b)=>a+b,0);
const T=[['magica','✨','Magic keys',`${nl}/26`],['acha','🔎','Find the letter',`${soma(s.ach)}/${ACHA.length*3} ⭐`],['copia','✍️','Copy the word',`${soma(s.cop)}/${COPIA.length*3} ⭐`],['jogo','🎮','Word play',`${soma(s.jog)}/${JOGO.length*3} ⭐`],['pagina','📝','My page',`${paginas().length} 📄`]];
panel.innerHTML=`<div class="pc-menu">${T.map(([k,e,n,x])=>`<button class="pc-card c-${k}" data-pc="${k}"><em>${e}</em><b>${n}</b><small>${x}</small></button>`).join('')}</div>`;
if(ganhos(s)>abertos(s)){panel.insertAdjacentHTML('afterbegin','<button class="au-presente" aria-label="Open your present"><em>🎁</em><b>You got a present!</b><em>👆</em></button>');panel.querySelector('.au-presente').onclick=()=>abrePresente(()=>inicio(panel))}
faixa(panel,s);
panel.querySelectorAll('[data-pc]').forEach(b=>b.onclick=()=>({magica,acha:()=>mapa('ach'),copia:()=>mapa('cop'),jogo:()=>mapa('jog'),pagina})[b.dataset.pc]());
U.say('This is my computer! What do you want to write?');
}

/* 1 presente a cada 3 fases: a caixa abre e as peças vão para o Dress up */
const abertos=s=>s.pecas||0;
const fases=s=>['ach','cop','jog'].reduce((n,k)=>n+Object.keys(s[k]).length,0);
const ganhos=s=>Math.min(PRES.length,Math.floor(fases(s)/3));
function abrePresente(saiu){
const s=st(),P=PRES[abertos(s)];if(!P||ganhos(s)<=abertos(s))return;
Aprender.caixa(P,()=>{s.pecas=abertos(s)+1;U.save();U.addStar(2)},{saiu,vestir(){fechar()}});
}
function faixa(panel,s){
const g=abertos(s),n=ganhos(s),feitas=fases(s);
let q=panel.querySelector('.pc-presentes');if(!q){q=document.createElement('div');q.className='pc-presentes';q.setAttribute('aria-label','Gifts');panel.appendChild(q)}
q.innerHTML=PRES.map((P,i)=>i<g?`<button class="on" data-g="${i}" aria-label="${P.map(Camarim.nome).join(', ')}">${Camarim.mini(P[0])}</button>`:i<n?`<button class="abre" data-g="${i}" aria-label="Open the present">🎁</button>`:`<span>${i===n?`<i>${'●'.repeat(feitas%3)}${'○'.repeat(3-feitas%3)}</i>`:''}🎁</span>`).join('');
/* presente aberto: um toque veste as peças */
q.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const i=+b.dataset.g;
if(i<abertos(st())){Camarim.vestir(PRES[i]);U.go('wear');return}
abrePresente(()=>faixa(panel,st()))});
}
/* ---------- 1. teclas mágicas ---------- */
function magica(){
const id=abre('magica'),s=st();
el.innerHTML=topo(`<span class="pc-conta">🔤 <b>${Object.keys(s.let).length}</b>/26</span>`)+
`<div class="pc-palco"><img class="pc-uni" src="${UNI('parada')}" alt=""><div class="pc-show"><div class="pc-convite"><em>⌨️</em><em>👆</em></div></div></div>
<div class="pc-abc">${AZ.map((c,i)=>`<button data-k="${c}" class="${s.let[c]?'ok':''}" style="--c:${CORES[i%7]}">${c}</button>`).join('')}</div>`;
ligaTopo();$('.pc-tec').remove();$$('.pc-abc button').forEach(b=>b.onclick=()=>tecla(b.dataset.k));
let ultima='Press any key!',trava=0;
$('.pc-ouvir').onclick=()=>U.say(ultima);
const show=(h,fala)=>{const q=$('.pc-show');q.innerHTML=h;pula(q.firstElementChild);ultima=fala;uni('falando',2200);return U.say(fala)};
ouve=async(k,rep)=>{
if(rep||id!==vivo)return;const c=base(k),i=AZ.indexOf(c);
if(i>=0){
const [e,p]=LET[c],nova=!s.let[c],pos=p.toUpperCase().indexOf(c);
s.let[c]=(s.let[c]||0)+1;const b=$(`.pc-abc [data-k="${c}"]`);b.classList.add('ok');pula(b);
$('.pc-conta b').textContent=Object.keys(s.let).length;U.save();
const f=show(`<div class="pc-letra" style="--c:${CORES[i%7]}"><b>${c}</b><em>${e}</em><span>${[...p.toUpperCase()].map((x,j)=>j===pos?`<i>${x}</i>`:x).join('')}</span></div>`,`${c}! ${p}!`);
if(nova){festa([e]);U.conta('escrita');U.bump({study:4});
if(Object.keys(s.let).length===26&&!s.abc){s.abc=1;U.save();await f;if(id!==vivo)return;U.addStar(5);uni('feliz',4000);festa(['🏆','⭐','💖']);U.say('You found all the letters! You are amazing!')}}
return}
if(/^\d$/.test(k)){const n=+k;show(`<div class="pc-letra" style="--c:${CORES[n%7]}"><b>${n}</b><span class="pc-qtd">${'<em>⭐</em>'.repeat(n)}</span></div>`,NUM[n]+'!');return}
if(Date.now()<trava)return;trava=Date.now()+900;
if(k===' '){uni('feliz',2200);const u=$('.pc-uni');u.animate&&u.animate([{transform:'none'},{transform:'translateY(-22%)'},{transform:'none'},{transform:'translateY(-14%)'},{transform:'none'}],{duration:900});U.say('Jump!');return}
if(k==='Enter'){festa(['🎉','⭐','💖','🌈']);uni('feliz',2200);U.say('Hooray!');return}
festa(['✨','🫧','🦋']);U.say('Wow!');
};
U.say('Magic keys! Press any key!');
}

/* ---------- mapa de níveis ---------- */
function mapa(tipo){
abre('niveis');const s=st()[tipo],N=LISTA[tipo],[ico,tit]=TITULO[tipo],prox=N.findIndex((_,i)=>!s[i]);
el.innerHTML=topo(`<b>${ico} ${tipo==='jog'?'Word play':tit.slice(0,-1)}</b>`)+
`<div class="pc-mapa">${N.map((n,i)=>{const ab=!i||s[i-1];return `<button class="${s[i]?'ok':''} ${i===prox?'vez':''}" data-n="${i}" ${ab?'':'disabled'} aria-label="Level ${i+1}"><em>${ab?n.e:'🔒'}</em><b>${i+1}</b><small>${'⭐'.repeat(s[i]||0)}</small></button>`}).join('')}</div>`;
ligaTopo();$('.pc-tec').remove();$('.pc-ouvir').onclick=()=>U.say(tit);
$$('[data-n]').forEach(b=>b.onclick=()=>({ach:acha,cop:copia,jog:brinca})[tipo](+b.dataset.n));
U.say(tit);
}
function fim(tipo,i,erros){
const s=st()[tipo],N=LISTA[tipo],e=erros<=1?3:erros<=5?2:1,antes=s[i]||0;
s[i]=Math.max(antes,e);U.save();U.addStar(antes?1:3);U.bump({study:35,fun:8});U.conta('escrita');
const id=abre('fim');
const P=st(),dar=ganhos(P)>abertos(P);
el.innerHTML=topo()+`<div class="pc-fim"><img class="pc-uni" src="${UNI('feliz')}" alt=""><div><div class="pc-est">${'⭐'.repeat(e)}</div>${dar?'<button class="pc-pres" aria-label="Present">🎁</button>':''}<div class="pc-bts"><button class="pc-g" data-f="m" aria-label="Levels">🗺️</button><button class="pc-g" data-f="r" aria-label="Again">🔁</button>${i+1<N.length?'<button class="pc-g vai" data-f="p" aria-label="Next">▶️</button>':''}</div></div></div>`;
ligaTopo(()=>mapa(tipo));$('.pc-tec').remove();$('.pc-ouvir').remove();
const joga={ach:acha,cop:copia,jog:brinca}[tipo];
$$('[data-f]').forEach(b=>b.onclick=()=>b.dataset.f==='m'?mapa(tipo):joga(b.dataset.f==='r'?i:i+1));
festa(['⭐','🎉','💖']);const fala=U.say('You did it! You are amazing!');
if(dar){const bt=$('.pc-pres');let aberto=0;
const abrir=()=>{if(aberto||id!==vivo)return;aberto=1;window.Voz&&Voz.parar();abrePresente(()=>{if(abertos(st())<ganhos(st()))aberto=0;else bt.remove()})};
bt.onclick=abrir;Promise.resolve(fala).then(()=>{if(id===vivo&&!aberto)U.say('A present for you! Tap the present!')})}
return id;
}
const bolinhas=(n,k)=>Array.from({length:n},(_,i)=>`<i class="${i<k?'ok':i===k?'on':''}"></i>`).join('');

/* ---------- 2. achar a letra ---------- */
async function acha(nv){
const N=ACHA[nv],lista=mistura(N.l).slice(0,N.m==='mista'?8:N.m==='memoria'||N.m==='dupla'?5:6),id=abre('acha');let erros=0;
el.innerHTML=topo(`<div class="pc-bol"></div>`)+`<div class="pc-palco"><img class="pc-uni" src="${UNI('parada')}" alt=""><div class="pc-show"></div></div>${teclas()}`;
ligaTopo(()=>mapa('ach'));ligaTeclas();
for(let r=0;r<lista.length;r++){
const m=N.m==='mista'?['ver','ouvir','inicial','minuscula','seguinte','som','antes','ouvir'][r]:N.m;
/* nas fases de memória e de duas letras, ela escreve mais de uma, na ordem */
const outra=mistura(AZ.filter(x=>x!==lista[r]&&!'IQ'.includes(x))),seq=m==='memoria'?[lista[r],outra[0],outra[1]]:m==='dupla'?[lista[r],outra[0]]:[lista[r]];let pos=0,c=seq[0];
const pal=m==='final'?mistura(FINAL[c])[0]:m==='meio'?mistura(MEIO[c])[0]:null;
const i=AZ.indexOf(c),e=pal?pal[0]:LET[c][0],p=pal?cap(pal[1]):LET[c][1],cor=CORES[i%7];
$('.pc-bol').innerHTML=bolinhas(lista.length,r);mostra('');uni('falando',2600);
const quadro={ver:`<b>${c}</b><em>${e}</em>`,ouvir:`<b class="q">?</b><em>👂</em>`,inicial:`<b class="q">?</b><em>${e}</em>`,minuscula:`<b>${c.toLowerCase()}</b><em>👉</em><b class="q">?</b>`,seguinte:`${[AZ[i-3],AZ[i-2],AZ[i-1]].map(x=>`<b class="peq">${x}</b>`).join('')}<b class="q peq">?</b>`,
som:`<b class="q">?</b><em>🎧</em>`,antes:`<b class="q peq">?</b>${[AZ[i+1],AZ[i+2],AZ[i+3]].map(x=>`<b class="peq">${x}</b>`).join('')}`,
final:pal&&`<em>${e}</em>${[...pal[1]].map((x,j)=>`<b class="${j===pal[1].length-1?'q ':''}peq">${j===pal[1].length-1?'?':x}</b>`).join('')}`,
meio:pal&&`<em>${e}</em>${[...pal[1]].map((x,j)=>`<b class="${j===1?'q ':''}peq">${j===1?'?':x}</b>`).join('')}`,
memoria:seq.map(x=>`<b class="peq sq">${x}</b>`).join(''),dupla:seq.map(()=>`<b class="peq sq q">?</b>`).join('')+'<em>👂</em>'}[m];
$('.pc-show').innerHTML=`<div class="pc-alvo" style="--c:${cor}">${quadro}</div>`;pula($('.pc-alvo'));
const q={ver:`Find this letter! ${c}!`,ouvir:`Listen! Find the letter! ${c}!`,inicial:`What is the first letter? ${p}!`,minuscula:`Find this letter! ${c}!`,seguinte:`What comes next? ${AZ[i-3]}! ${AZ[i-2]}! ${AZ[i-1]}!`,
som:`Listen! What is the first letter? ${p}!`,antes:`What comes before? ${AZ[i+1]}! ${AZ[i+2]}! ${AZ[i+3]}!`,final:`What is the last letter? ${p}!`,meio:`Find the missing letter! ${p}!`,memoria:`Remember the letters! ${seq.join('! ')}!`,dupla:`Listen! ${seq.join('! ')}!`}[m];
$('.pc-ouvir').onclick=()=>U.say(q);
let meus=0;
const certa=new Promise(ok=>{
ouve=(k,rep)=>{
if(rep||id!==vivo)return;const t=base(k);if(t.length!==1||!/[A-Z0-9]/.test(t))return;
if(t===c){
if(seq.length>1){const d=$$('.pc-alvo .sq')[pos];d.textContent=c;d.classList.remove('q');d.classList.add('foi');pula(d);mostra('')}
if(++pos<seq.length){c=seq[pos];meus=0;U.say(t+'!');return}
ouve=null;clearTimeout(aviso);ok();return}
erros++;meus++;U.chime(false);pula($('.pc-alvo'),'nao');
/* errou: vê a letra; errou de novo: o teclado da tela acende o lugar da tecla */
if(meus===1){const d=seq.length>1?$$('.pc-alvo .sq')[pos]:$('.pc-alvo .q'),so={seguinte:'What comes next?',antes:'What comes before?',final:'What is the last letter?',meio:'Find the missing letter!'}[m];if(d&&!so){d.textContent=c;d.classList.remove('q')}U.say('Good try! '+(so||c+'!'))}
else{mostra(c);U.say(`Look at the keyboard! ${c}!`)}
}});
clearTimeout(aviso);aviso=setTimeout(()=>{if(id===vivo&&ouve){mostra(c);U.say(`Look at the keyboard! ${c}!`)}},20000);
const falou=U.say(q);
if(m==='memoria')falou.then(async()=>{await dorme(900);if(id===vivo&&pos<seq.length)$$('.pc-alvo .sq').forEach((x,k)=>{if(k>=pos){x.textContent='?';x.classList.add('q')}})});
await certa;if(id!==vivo)return;
mostra('');const d=$('.pc-alvo .q');if(d){d.textContent=c;d.classList.remove('q')}
$('.pc-alvo').classList.add('certo');pula($('.pc-alvo'));U.chime(true);festa([seq.length>1?'⭐':e]);uni('feliz',2000);
await U.say(seq.length>1?`${c}! Great job!`:`${c}! ${p}!`);if(id!==vivo)return;await dorme(350);if(id!==vivo)return;
}
fim('ach',nv,erros);
}

/* ---------- 3. copiar a palavra ---------- */
function meuNome(){const n=(U.S().kid||'').trim().split(/\s+/)[0]||'';return n&&n!=='friend'&&/^[\p{L}]{2,14}$/u.test(n)?n.toUpperCase():''}
async function copia(nv){
const N=COPIA[nv],id=abre('copia');let erros=0;
const nome=N.nome&&meuNome();
const lista=N.nome?[...(nome?[['💜',nome,1]]:[]),['🦄','UNI'],['👩','MOM'],['👨','DAD']]:N.surpresa?soltas().slice(0,6):N.ordem?N.p:mistura(N.p).slice(0,N.frase||N.par||nv===6?4:5);
el.innerHTML=topo(`<div class="pc-bol"></div>`)+`<div class="pc-palco"><img class="pc-uni" src="${UNI('parada')}" alt=""><div class="pc-show"></div></div>${teclas()}`;
ligaTopo(()=>mapa('cop'));ligaTeclas();
const abertura=N.nome&&!nome?'Copy the word!':N.abre;
for(let r=0;r<lista.length;r++){
const [e,w,eNome]=lista[r],L=[...w],modo=N.surpresa?['','memoria','ditado','falta'][r%4]:N.m;
$('.pc-bol').innerHTML=bolinhas(lista.length,r);mostra('');
const falada=eNome?'':FALA[w]||cap(w).replace(/\bi\b/g,'I')+'!';
const grupos=w.split(' ');let n=0;
const linha=(cls,vazia)=>`<div class="${cls}">${grupos.map((g,gi)=>`<span class="pc-g1">${[...g].map(c=>`<i data-p="${n++}">${vazia?'':c}</i>`).join('')}</span>${gi<grupos.length-1?`<i class="esp" data-p="${n++}"></i>`:''}`).join('')}</div>`;
const modelo=linha('pc-modelo');n=0;
$('.pc-show').innerHTML=`<div class="pc-copia ${w.length>9?'longa':''}"><div class="pc-fig">${[...new Intl.Segmenter('en',{granularity:'grapheme'}).segment(e)].map(x=>`<em>${x.segment}</em>`).join('')}</div>${modelo}${linha('pc-caixas',true)}${modo?'<button class="pc-olho" aria-label="Help">💡</button>':''}</div>`;
const M=$$('.pc-modelo [data-p]'),K=$$('.pc-caixas [data-p]'),Q=$('.pc-copia');
pula($('.pc-fig'));
let p=0,meus=0,ult='';
/* letras que já vêm prontas: ela só completa as que faltam */
const chave=N.frase&&CHAVE[w]?w.lastIndexOf(CHAVE[w]):-1;
const falta=chave>=0?[...CHAVE[w]].map((_,i)=>chave+i):modo==='primeira'?[0]:modo==='falta'?mistura(L.map((_,i)=>i)).slice(0,Math.ceil(L.length/2)):null,dada=i=>falta&&i<L.length&&!falta.includes(i);
K.forEach((x,i)=>{if(dada(i)){x.textContent=L[i];x.classList.add('dada')}else if(chave>=0)x.dataset.l=L[i]});
if(chave>=0)Q.classList.add('chave');
const anda=()=>{while(dada(p))p++};anda();
const marca=()=>{K.forEach((x,i)=>x.classList.toggle('vez',i===p));M.forEach((x,i)=>x.classList.toggle('vez',i===p))};marca();
const pergunta=(r?'':abertura+' ')+(eNome?(r?'Write your name!':''):falada);
$('.pc-ouvir').onclick=()=>U.say(eNome?'Write your name!':falada);
const ajuda=()=>{K[p].textContent=L[p];K[p].classList.add('dica');mostra(L[p]);if(/[A-Z]/.test(L[p]))U.say(L[p]+'!')};
const olho=$('.pc-olho');
if(modo==='ditado'||modo==='falta'||modo==='primeira')Q.classList.add('oculta');
if(olho)olho.onclick=()=>{if(p<L.length)ajuda()};
uni('falando',2600);
const completa=new Promise(ok=>{
ouve=(k,rep)=>{
if(rep||id!==vivo||p>=L.length||[...k].length!==1)return;
const alvo=L[p];
if(alvo===' '?k===' ':base(k)===base(alvo)){
const x=K[p];x.textContent=alvo;x.classList.remove('dica');x.classList.add('ok');x.style.setProperty('--c',CORES[p%7]);pula(x);p++;anda();meus=0;mostra('');marca();
if(p===L.length){ouve=null;ult=/[A-Z]/.test(base(alvo))?base(alvo):'';U.chime(true);ok()}
else if(L[p]===' '&&nv===6&&r===0){mostra(' ');U.say('Press the long key!')}
else if(/[A-Z]/.test(base(alvo)))U.say(base(alvo)+'!');
return}
if(k===' '&&alvo!==' ')return;
erros++;meus++;U.chime(false);pula(K[p],'nao');
if(meus>1){mostra(alvo===' '?' ':base(alvo));U.say(alvo===' '?'Press the long key!':`Look at the keyboard! ${base(alvo)}!`)}
}});
if(modo==='memoria'){(async()=>{await U.say(pergunta);await dorme(900);if(id===vivo&&Q.isConnected&&p===0){Q.classList.add('oculta');U.say('Now you write it!')}else if(Q.isConnected)Q.classList.add('oculta')})()}
else U.say(pergunta.trim());
await completa;if(id!==vivo)return;
if(ult){await U.say(ult+'!');if(id!==vivo)return}
Q.classList.remove('oculta');Q.classList.add('certo');await dorme(250);if(id!==vivo)return;
pula($('.pc-fig'));festa([...new Intl.Segmenter('en',{granularity:'grapheme'}).segment(e)].map(x=>x.segment));uni('feliz',2400);U.conta('escrita');U.bump({study:6});
await U.say(eNome?`You wrote your name! ${U.S().kid}!`:`${falada} ${N.frase?'You wrote a sentence!':r%2?'Great job!':'You wrote it!'}`);if(id!==vivo)return;await dorme(400);if(id!==vivo)return;
}
fim('cop',nv,erros);
}

/* ---------- 3b. brincar com as palavras do Learn ---------- */
const ABRE={corre:'Run with me!',abre:'Copy the word!',escolhe:'Choose the right one!',troca:'Find the missing letter!',frase:'Listen!'};
async function brinca(nv){
const N=JOGO[nv],id=abre('copia brinca');let erros=0;
el.innerHTML=topo(`<div class="pc-bol"></div>`)+`<div class="pc-palco"><div class="pc-show"></div></div>${teclas()}`;
ligaTopo(()=>mapa('jog'));ligaTeclas();
const lista=N.m==='mista'?N.p.map((p,i)=>[p,N.ms[i]]):(N.m==='troca'?N.p:mistura(N.p)).map(p=>[p,N.m]);
const seg=e=>[...new Intl.Segmenter('en',{granularity:'grapheme'}).segment(e)].map(x=>x.segment);
for(let r=0;r<lista.length;r++){
const [p,m]=lista[r],[e,w,im]=p,L=[...w],fala=cap(w)+'!';
$('.pc-bol').innerHTML=bolinhas(lista.length,r);mostra('');el.classList.toggle('semtec',m==='escolhe');
const foto=n=>`<div class="pj-foto"><img src="aula/${n}.jpg" alt="">${m==='abre'?`<div class="pj-tampa">${L.map((_,i)=>`<i style="--c:${ARCO[i%7]}">?</i>`).join('')}</div>`:''}</div>`;
const falta=m==='troca'?[L.findIndex((c,i)=>c!==p[3][i])]:m==='frase'?mistura(L.map((_,i)=>i)).slice(0,Math.ceil(L.length/2)):L.map((_,i)=>i);
const caixas=`<div class="pc-copia ${w.length>6?'longa':''}">${m==='corre'||m==='abre'?`<div class="pc-modelo">${L.map(c=>`<i>${c}</i>`).join('')}</div>`:''}<div class="pc-caixas">${L.map((c,i)=>`<i class="${falta.includes(i)?'':'dada'}">${falta.includes(i)?'':c}</i>`).join('')}</div></div>`;
const chips=(p[4]||'').split('|').map(x=>{const i=x.indexOf(' ');return i<0?'':`<span><em>${x.slice(0,i)}</em>${x.slice(i+1)}</span>`}).join('');
$('.pc-show').innerHTML=`<div class="pj ${m}">${m==='corre'?`<div class="pj-pista"><img class="pj-uni" src="${UNI('feliz')}" alt="">${foto(im)}</div>${caixas}`
:m==='troca'?`<div class="pj-troca"><em>${p[2]}</em><b>➜</b><em>${e}</em></div>${caixas}`
:m==='escolhe'?`${foto(im)}<div class="pj-ops">${mistura([w,p[3],p[4]]).map(x=>`<button data-w="${x}">${x}</button>`).join('')}</div>`
:`${foto(im)}<div class="pj-lado">${m==='frase'?`<div class="pj-chips">${chips}<span class="q"><em>${e}</em></span></div>`:''}${caixas}</div>`}${m==='troca'||m==='frase'?'<button class="pc-olho" aria-label="Help">💡</button>':''}</div>`;
pula($('.pj'));
const dizer={corre:fala,abre:'Copy the word!',escolhe:'Choose the right one!',troca:m==='troca'&&`${cap(p[3])}! ${fala}`,frase:p[3]}[m];
$('.pc-ouvir').onclick=()=>U.say(dizer);
let meus=0;
if(m==='escolhe'){
await Promise.race([new Promise(ok=>$$('.pj-ops button').forEach(b=>b.onclick=()=>{
if(id!==vivo)return;
if(b.dataset.w===w){$$('.pj-ops button').forEach(x=>x.disabled=true);b.classList.add('ok');U.chime(true);ok();return}
erros++;b.classList.add('nao');b.disabled=true;U.chime(false);U.say(`${cap(b.dataset.w)}! Good try!`)})),(U.say(dizer),new Promise(()=>{}))]);
}else{
const K=$$('.pc-caixas i'),M=$$('.pc-modelo i'),Q=$('.pc-copia'),u=$('.pj-uni');let k=0;
const vez=()=>{K.forEach((x,i)=>x.classList.toggle('vez',i===falta[k]));M.forEach((x,i)=>x.classList.toggle('vez',i===falta[k]))};falta.sort((a,b)=>a-b);vez();
const olho=$('.pc-olho');if(olho)olho.onclick=()=>{if(k<falta.length){const c=L[falta[k]];K[falta[k]].textContent=c;K[falta[k]].classList.add('dica');mostra(c);U.say(c+'!')}};
const feito=new Promise(ok=>{ouve=(t,rep)=>{
if(rep||id!==vivo||[...t].length!==1||t===' ')return;const i=falta[k],c=L[i];
if(base(t)===c){
const x=K[i];x.textContent=c;x.classList.remove('dica');x.classList.add('ok');x.style.setProperty('--c',CORES[i%7]);pula(x);k++;meus=0;mostra('');vez();
if(u){u.style.left=k/falta.length*62+'%';pula(u.parentNode.lastElementChild)}
const tp=$$('.pj-tampa i')[i];if(tp)tp.classList.add('foi');
if(k===falta.length){ouve=null;U.chime(true);ok()}else U.say(c+'!');return}
erros++;meus++;U.chime(false);pula(K[i],'nao');if(meus>1){mostra(c);U.say(`Look at the keyboard! ${c}!`)}
}});
U.say((r&&m!=='abre'?'':ABRE[m]+' ')+(m==='abre'?'':dizer));
await feito;if(id!==vivo)return;Q.classList.add('certo');
}
if(id!==vivo)return;await dorme(m==='abre'?650:350);if(id!==vivo)return;
festa(seg(e));U.conta('escrita');U.bump({study:6});
await U.say(m==='frase'?`${p[3]} Great job!`:`${fala} ${r%2?'Great job!':'You did it!'}`);if(id!==vivo)return;await dorme(350);if(id!==vivo)return;
}
fim('jog',nv,erros);
}

/* ---------- 4. minha página: escrever o que quiser ---------- */
const CH=window.TESTE?'uniia-teste-escritos':'uniia-escritos',MAX=320,MAXP=12;
const FONTES=["'Outfit',sans-serif","'Patrick Hand',cursive","'Baloo 2',sans-serif","'Pacifico',cursive"];
const TAM=[24,34,46,62,84],MARCA=['','#ffe66d','#a8f0c0','#ffc2dd','#bfe0ff'];
const PAPEL=['#ffffff','#fff6dc','#ffe9f3','#e6f3ff','#e9fbe9','#2b2150'];
const FIG=['💖','⭐','🦄','🌈','🌸','🦋','🐱','🐶','🍓','🎂','🎈','😀','☀️','🌙','👑','🎁'];
const NOVO=()=>({f:0,t:2,c:7,b:0,u:0,m:0});
function paginas(){try{return JSON.parse(localStorage.getItem(CH))||[]}catch(e){return []}}
let doc=null,sujo=0;
function salvar(){
if(!doc)return;clearTimeout(sujo);sujo=0;
const l=paginas().filter(p=>p.id!==doc.id);if(doc.x.length)l.unshift({id:doc.id,papel:doc.papel,lida:doc.lida,x:doc.x});
try{localStorage.setItem(CH,JSON.stringify(l.slice(0,MAXP)))}catch(e){}
}
const css=s=>`font-family:${FONTES[s.f]};font-size:${TAM[s.t]}px;color:${CORES[s.c]||CORES[0]};${s.b?'font-weight:800;':''}${s.u?'text-decoration:underline;':''}${s.m?`background:${MARCA[s.m]};`:''}`;
const esc=c=>({'<':'&lt;','&':'&amp;','>':'&gt;'})[c]||c;
/* cada item é [letra, índice do estilo]; letras seguidas com o mesmo estilo viram um pedaço só */
function desenha(d,cursor=-1,sel=null){
let h='',i=0;const X=d.x,dentro=k=>sel&&k>=sel[0]&&k<sel[1];
const cur='<span class="cur"></span>';
while(i<X.length){
if(i===cursor&&!sel)h+=cur;
const [c,s]=X[i];
if(c==='\n'){h+=`<br data-i="${i}">`;i++;continue}
let j=i,t='';const k0=JSON.stringify(s),sp=c===' ';
if(s.c===RB&&!/\s/.test(c)){h+=`<span data-i="${i}" class="${dentro(i)?'sel':''}" style="${css(s)}color:${ARCO[i%7]};">${esc(c)}</span>`;i++;continue}
while(j<X.length&&X[j][0]!=='\n'&&(X[j][0]===' ')===sp&&JSON.stringify(X[j][1])===k0&&dentro(j)===dentro(i)&&(j===i||j!==cursor||sel)){t+=esc(X[j][0]);j++}
h+=`<span data-i="${i}" class="${dentro(i)?'sel':''}" style="${css(s)}">${t}</span>`;i=j;
}
if(cursor>=X.length&&!sel)h+=cur;
return h;
}
function fontes(){if(document.getElementById('pc-fontes'))return;const l=document.createElement('link');l.id='pc-fontes';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;800&family=Pacifico&family=Patrick+Hand&display=swap';document.head.appendChild(l)}
function pagina(qual){
fontes();doc=null;const id=abre('pagina');
const velha=qual&&qual.id?paginas().find(p=>p.id===qual.id):qual==='nova'?null:paginas()[0];
doc=velha?{...velha}:{id:Date.now(),papel:0,x:[]};
let estilo=doc.x.length?{...NOVO(),...doc.x[doc.x.length-1][1]}:NOVO(),cur=doc.x.length,sel=null,hist=[],ideia=null,aberta='';
const B=[['menos','<b style="font-size:17px">A</b>','Smaller'],['mais','<b style="font-size:32px">A</b>','Bigger'],['letra','<b class="aa">Aa</b>','Letters'],['cor','🎨','Color'],['marca','🖍️','Marker'],['b','<b style="font-weight:900;font-size:26px">B</b>','Bold'],['u','<u style="font-size:25px;font-weight:700">U</u>','Underline'],['fig','😀','Stickers'],['papel','📄','Paper'],['ideia','💡','Idea'],['desfaz','↩️','Undo'],['le','🔊','Read'],['pasta','📚','My pages'],['tec','⌨️','Keyboard']];
el.innerHTML=`<div class="pc-ferr"><button class="pc-b pc-volta" aria-label="Back">←</button>${B.map(([k,h,n])=>`<button class="pc-f" data-f="${k}" aria-label="${n}">${h}</button>`).join('')}</div><div class="pc-tira"></div>
<div class="pc-folha"><div class="pc-texto"></div><button class="pc-ideia" aria-label="Idea"></button></div>${teclas(true)}`;
$('.pc-volta').onclick=()=>{salvar();doc=null;sair()};ligaTeclas();
const folha=$('.pc-folha'),texto=$('.pc-texto');
function pinta(){
if(!doc)return;texto.innerHTML=desenha(doc,cur,sel);
folha.style.background=PAPEL[doc.papel];folha.classList.toggle('noite',doc.papel===5);
const vazio=!doc.x.length;texto.classList.toggle('vazio',vazio);
const s=sel?doc.x[sel[0]][1]:estilo;
$('[data-f=b]').classList.toggle('on',!!s.b);$('[data-f=u]').classList.toggle('on',!!s.u);$('[data-f=marca]').classList.toggle('on',!!s.m);
{const bc=$('[data-f=cor]');if(s.c===RB){bc.style.boxShadow='';bc.style.backgroundImage=GRAD;bc.style.backgroundSize='100% 8px';bc.style.backgroundPosition='bottom';bc.style.backgroundRepeat='no-repeat'}else{bc.style.backgroundImage='';bc.style.boxShadow=`inset 0 -7px 0 ${CORES[s.c]}`}}$('.aa').style.fontFamily=FONTES[s.f];
const c=texto.querySelector('.cur')||texto.querySelector('.sel');
if(c){const a=c.offsetTop,b=a+c.offsetHeight;if(b>folha.scrollTop+folha.clientHeight-12)folha.scrollTop=b-folha.clientHeight+24;else if(a<folha.scrollTop)folha.scrollTop=Math.max(0,a-12)}
if(!sujo)sujo=setTimeout(()=>{sujo=0;salvar()},900);
}
const guarda=()=>{hist.push([doc.x.map(a=>a),cur,doc.papel]);if(hist.length>60)hist.shift()};
/* o estilo vale para a palavra tocada, ou para o que ela escrever a partir de agora */
function muda(o){
if(sel){guarda();for(let i=sel[0];i<sel[1];i++)doc.x[i]=[doc.x[i][0],{...doc.x[i][1],...o}]}
estilo={...(sel?doc.x[sel[0]][1]:estilo),...o};pinta();
}
const agora=()=>sel?doc.x[sel[0]][1]:estilo;
function poe(c){
if(doc.x.length>=MAX){U.chime(false);return}
guarda();sel=null;doc.x.splice(cur,0,[c,{...estilo}]);cur++;pinta();
}
ouve=(k,rep)=>{
if(id!==vivo||!doc)return;tira('');
if(k==='Backspace'||k==='Delete'){
if(sel){guarda();doc.x.splice(sel[0],sel[1]-sel[0]);cur=sel[0];sel=null}
else{const a=k==='Delete'?cur:cur-1;if(a<0||a>=doc.x.length)return;guarda();doc.x.splice(a,1);cur=a}
pinta();return}
if(k==='ArrowLeft'||k==='ArrowRight'){cur=Math.max(0,Math.min(doc.x.length,(sel?sel[k==='ArrowLeft'?0:1]:cur+(k==='ArrowLeft'?-1:1))));sel=null;pinta();return}
if(k==='ArrowUp'){cur=0;sel=null;pinta();return}
if(k==='ArrowDown'){cur=doc.x.length;sel=null;pinta();return}
if(k==='Tab')return;
if(rep)return;
poe(k==='Enter'?'\n':k);
if(ideia&&base(doc.x.slice(Math.max(0,cur-ideia[1].length),cur).map(a=>a[0]).join(''))===ideia[1]){const w=ideia;ideia=null;$('.pc-ideia').classList.remove('on');U.addStar(1);U.conta('escrita');U.bump({study:6});festa([w[0]]);U.say(cap(w[1])+'! You wrote it!')}
};
/* onde o dedo toca, o cursor vai: entre as letras, em qualquer linha. Dois toques rápidos escolhem a palavra para mudar cor e tamanho. */
function acharPos(x,y){
const X=doc.x,P=[];
texto.querySelectorAll('[data-i]').forEach(s=>{
let k=+s.dataset.i;
if(s.tagName==='BR'){const r=s.getBoundingClientRect();P.push({x:r.left,t:r.top,b:r.bottom||r.top+20,i:k});return}
const tn=s.firstChild;if(!tn||tn.nodeType!==3)return;
const rg=document.createRange();let o=0,u=null;
while(o<tn.length&&k<X.length){const L=X[k][0].length;rg.setStart(tn,o);rg.setEnd(tn,Math.min(tn.length,o+L));const r=rg.getClientRects()[0];
if(r){P.push({x:r.left,t:r.top,b:r.bottom,i:k});u=r}o+=L;k++}
if(u)P.push({x:u.right,t:u.top,b:u.bottom,i:k})
});
if(!P.length)return X.length;
const dist=q=>y<q.t?q.t-y:y>q.b?y-q.b:0;
const dm=Math.min(...P.map(dist));
const linha=P.filter(q=>dist(q)<=dm+3&&Math.abs((q.t+q.b)/2-(P.find(z=>dist(z)===dm).t+P.find(z=>dist(z)===dm).b)/2)<10);
let best=linha[0];for(const q of linha)if(Math.abs(q.x-x)<Math.abs(best.x-x))best=q;
return best.i;
}
let toqueT=0,toqueI=-9;
texto.parentNode.addEventListener('click',e=>{
if(e.target.closest('.pc-ideia'))return;tira('');
if(!doc.x.length){sel=null;cur=0;pinta();return}
const i=Math.max(0,Math.min(doc.x.length,acharPos(e.clientX,e.clientY)));
const t=Date.now(),duplo=t-toqueT<500&&Math.abs(i-toqueI)<=2;toqueT=t;toqueI=i;
const f=k=>doc.x[k]&&!/\s/.test(doc.x[k][0]);
if(duplo){
let a=f(i)?i:f(i-1)?i-1:-1;
if(a>=0){let b=a;while(f(a-1))a--;while(f(b))b++;if(sel&&sel[0]===a&&sel[1]===b){sel=null;cur=b}else{sel=[a,b];cur=b}pinta();return}
}
const mudou=sel||i!==cur;sel=null;cur=i;
if(mudou&&doc.x.length){const k=Math.max(0,Math.min(doc.x.length-1,i-1));if(doc.x[k][0]!=='\n')estilo={...NOVO(),...doc.x[k][1]}}
pinta();
});
function tira(k,h,fn){
const t=$('.pc-tira');if(!k||aberta===k){aberta='';t.className='pc-tira';t.innerHTML='';return}
aberta=k;t.className='pc-tira on';t.innerHTML=h;t.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>fn(b.dataset.v,b));
}
const F={
menos(){muda({t:Math.max(0,agora().t-1)});U.say('Smaller!')},
mais(){muda({t:Math.min(TAM.length-1,agora().t+1)});U.say('Bigger!')},
b(){muda({b:agora().b?0:1});U.say('Bold!')},
u(){muda({u:agora().u?0:1});U.say('Underline!')},
letra(){tira('letra',FONTES.map((f,i)=>`<button data-v="${i}" class="${agora().f===i?'on':''}" style="font-family:${f}">Aa</button>`).join(''),v=>{muda({f:+v});tira('')});U.say('Choose the letters!')},
cor(){tira('cor',CORES.map((c,i)=>`<button data-v="${i}" class="cor ${agora().c===i?'on':''}" style="background:${i===RB?GRAD:c}" aria-label="${i===RB?'rainbow':'color'}"></button>`).join(''),v=>{muda({c:+v});tira('')});U.say('Choose a color!')},
marca(){tira('marca',MARCA.map((c,i)=>`<button data-v="${i}" class="cor ${agora().m===i?'on':''}" style="background:${c||'#fff'}" aria-label="marker">${i?'':'🚫'}</button>`).join(''),v=>{muda({m:+v});tira('')});U.say('Marker!')},
fig(){tira('fig',FIG.map((c,i)=>`<button data-v="${i}"><em>${c}</em></button>`).join(''),v=>{poe(FIG[+v]);U.chime(true)})},
papel(){tira('papel',PAPEL.map((c,i)=>`<button data-v="${i}" class="cor ${doc.papel===i?'on':''}" style="background:${c}" aria-label="paper"></button>`).join(''),v=>{guarda();doc.papel=+v;if(+v===5&&estilo.c===7)estilo.c=2;pinta();tira('')})},
ideia(){const L=[...FACEIS,...QUATRO,...CINCO];ideia=L[Math.floor(Math.random()*L.length)];const b=$('.pc-ideia');b.innerHTML=`<em>${ideia[0]}</em><b>${ideia[1]}</b>`;b.classList.add('on');b.onclick=()=>ideia&&U.say(cap(ideia[1])+'!');pula(b);U.say('Write this word! '+cap(ideia[1])+'!')},
desfaz(){const h=hist.pop();if(!h){U.chime(false);return}[doc.x,cur,doc.papel]=h;sel=null;pinta()},
le(){tira('le','<button data-v="en" class="fala">🇺🇸</button><button data-v="pt" class="fala">🇧🇷</button>',v=>{tira('');ler(v)})},
pasta(){salvar();doc=null;pasta()},
tec(){fisico=!fisico;el.classList.toggle('fisico',fisico);pinta()}
};
function ler(v){
const parte=sel?doc.x.slice(...sel):doc.x;
const t=parte.map(a=>a[0]).join('').replace(/\p{Extended_Pictographic}\uFE0F?/gu,' ').replace(/\n/g,'. ').replace(/\s+/g,' ').trim();
if(!/[\p{L}\d]/u.test(t)){U.say('Write what you want!');return}
if(!sel&&!doc.lida&&t.length>=3){doc.lida=1;U.addStar(2);U.bump({study:35,fun:8});U.conta('escrita')}
/* com o nome dela no texto, lê com a voz do aparelho: a voz gravada trocaria o nome por "friend" */
if(v==='en'){const n=meuNome();U.say(t.toLowerCase().replace(/\bi\b/g,'I'),{kid:!!n&&t.toUpperCase().includes(n)});return}
window.Voz&&Voz.parar();if(!('speechSynthesis' in window)||!U.S().sound)return;
speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.toLowerCase());u.lang='pt-BR';const vz=speechSynthesis.getVoices().find(x=>/^pt[-_]BR/i.test(x.lang));if(vz)u.voice=vz;u.rate=.85;u.pitch=1.3;u.volume=Math.min(1,window.UVol?UVol():1);speechSynthesis.speak(u);
}
$$('[data-f]').forEach(b=>b.onclick=()=>{const k=b.dataset.f;if(aberta&&aberta!==k)tira('');F[k]()});
pinta();
U.say(doc.x.length?'My page!':'This is your page! Write what you want!');
}
function pasta(){
const id=abre('pasta'),l=paginas();
el.innerHTML=topo('<b>📚 My pages</b>')+`<div class="pc-estante">${l.length<MAXP?'<button class="pc-pag nova" data-p="nova" aria-label="New page"><b>+</b></button>':''}${l.map(p=>`<div class="pc-pag" style="background:${PAPEL[p.papel]}"><button data-p="${p.id}" aria-label="Open page"><div>${desenha(p)}</div></button><button class="pc-lixo" data-x="${p.id}" aria-label="Delete">🗑️</button></div>`).join('')}</div>`;
ligaTopo();$('.pc-tec').remove();$('.pc-ouvir').remove();
$$('[data-p]').forEach(b=>b.onclick=()=>pagina(b.dataset.p==='nova'?'nova':{id:+b.dataset.p}));
/* apagar pede dois toques: o primeiro só pergunta */
$$('[data-x]').forEach(b=>b.onclick=()=>{
if(!b.classList.contains('certeza')){b.classList.add('certeza');b.textContent='🗑️❓';setTimeout(()=>{if(b.isConnected){b.classList.remove('certeza');b.textContent='🗑️'}},3000);return}
localStorage.setItem(CH,JSON.stringify(paginas().filter(p=>p.id!==+b.dataset.x)));pasta()});
}
addEventListener('pagehide',salvar);
document.addEventListener('visibilitychange',()=>{if(document.hidden)salvar()});

window.Teclado={ja:id=>st().tem.includes(id),liberada:id=>{const i=PRES.findIndex(P=>P.includes(id));return i<0||i<abertos(st())},presentes:PRES,niveis:LISTA,inicio,fechar,resumo(){const s=st();return{letras:Object.keys(s.let).length,ach:Object.keys(s.ach).length,cop:Object.keys(s.cop).length,jog:Object.keys(s.jog).length,nJog:JOGO.length,nAch:ACHA.length,nCop:COPIA.length,pag:paginas().length}},
frases:()=>[...AZ.map(c=>`${c}! ${LET[c][1]}!`),...NUM.map(n=>n+'!'),...COPIA.flatMap(n=>[n.abre,...(n.p||[]).map(x=>FALA[x[1]]||cap(x[1]).replace(/\bi\b/g,'I')+'!')]),...Object.values(ABRE),...JOGO.flatMap(n=>n.p.flatMap((p,i)=>{const m=n.ms?n.ms[i]:n.m;return [cap(p[1])+'!',...(m==='frase'?[p[3]]:m==='troca'?[cap(p[3])+'!']:m==='escolhe'?[cap(p[3])+'!',cap(p[4])+'!']:[])]}))]};
})();
