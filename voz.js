/* Voz gravada da Uni. Se alguma frase não tiver gravação, o app usa a voz do aparelho. */
(()=>{
const NUM='zero one two three four five six seven eight nine ten'.split(' ');
const chave=s=>(s.toLowerCase().replace(/’/g,"'").match(/[a-z0-9']+/g)||[]).map(t=>/^\d+$/.test(t)&&+t<=10?NUM[+t]:t).join(' ');
const semAcento=s=>s.trim().split(/\s+/)[0].normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const buffers={};let man=null,ctx=null,fontes=[],vez=0,vol=1,ganho=null;
const saida=()=>{if(!ganho){ganho=AC().createGain();ganho.connect(ctx.destination)}ganho.gain.value=vol;return ganho};
const carregando=fetch('voz/manifesto.json').then(r=>r.json()).then(m=>{man=m}).catch(()=>{});
const AC=()=>ctx||(ctx=new (window.AudioContext||window.webkitAudioContext)());
const abrir=nome=>buffers[nome]||(buffers[nome]=fetch(`voz/${nome}.mp3`).then(r=>r.arrayBuffer()).then(a=>AC().decodeAudioData(a)).catch(e=>{delete buffers[nome];throw e}));
document.addEventListener('pointerdown',()=>{AC().resume();carregando.then(()=>man&&new Set(Object.values(man).map(v=>v[0])).forEach(n=>abrir(n).catch(()=>{})))},{once:true,capture:true});
function partes(texto,kid,lento){
if(!man)return null;
const nm=kid&&texto.includes(kid)&&man['@'+semAcento(kid)];
if(kid)texto=texto.split(kid).join('friend');
const fr=(texto.match(/[^.!?]+[.!?]*/g)||[]).map(chave).filter(f=>f&&f!=='zzz');
/* na hora de repetir usa a gravação devagar (chave com ~), se existir */
const pre=lento&&fr.every(f=>man['~'+f])?'~':'';
if(!fr.length||!fr.every(f=>man[pre+f]))return null;
/* "Hello, friend" vira "Hello," + o nome dela, na mesma voz */
return fr.flatMap(f=>nm&&f==='friend'?[nm]:nm&&f.endsWith(' friend')&&man[f.slice(0,-7)+' @']?[[...man[f.slice(0,-7)+' @'],.03],nm]:[man[pre+f]]);
}
function parar(){vez++;fontes.forEach(f=>{try{f.stop()}catch(e){}});fontes=[]}
async function tocar(lista,velocidade){
parar();const id=vez;const c=AC();await c.resume();
const bufs=await Promise.all(lista.map(p=>abrir(p[0])));
if(id!==vez)return;
let t=c.currentTime+.02;
const fins=lista.map((p,i)=>{const s=c.createBufferSource();s.buffer=bufs[i];s.playbackRate.value=velocidade;s.connect(saida());
const dur=p[2]-p[1];s.start(t,p[1],dur);t+=dur/velocidade+(p[3]??.12);fontes.push(s);
return new Promise(r=>s.onended=r)});
await fins[fins.length-1];
}
window.Voz={volume:v=>{vol=v;if(ganho)ganho.gain.value=v},partes,tocar,parar,pronto:carregando};
})();
