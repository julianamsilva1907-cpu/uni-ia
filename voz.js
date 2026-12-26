/* Voz gravada da Uni. Se alguma frase não tiver gravação, o app usa a voz do aparelho. */
(()=>{
const NUM='zero one two three four five six seven eight nine ten'.split(' ');
const chave=s=>(s.toLowerCase().replace(/’/g,"'").match(/[a-z0-9']+/g)||[]).map(t=>/^\d+$/.test(t)&&+t<=10?NUM[+t]:t).join(' ');
const semAcento=s=>s.trim().split(/\s+/)[0].normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const buffers={};let man=null,ctx=null,fontes=[],vez=0,vol=1,ganho=null;
const saida=()=>{if(!ganho){ganho=AC().createGain();ganho.connect(ctx.destination)}ganho.gain.value=vol;return ganho};
const carregando=fetch('voz/manifesto.json').then(r=>r.json()).then(m=>{man=m}).catch(()=>{});
const AC=()=>ctx||(ctx=new (window.AudioContext||window.webkitAudioContext)());
/* memória leve: o arquivo fica guardado compactado e só o pedaço da frase é aberto. Abrir tudo de uma vez passava de 500 MB e travava o tablet. */
const TX=[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320],TX2=[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160],HZ=[44100,48000,32000];
function quadros(u){
let p=0;if(u[0]===73&&u[1]===68&&u[2]===51)p=10+((u[6]&127)<<21|(u[7]&127)<<14|(u[8]&127)<<7|u[9]&127);
if(u[p]!==255||(u[p+1]&224)!==224)return null;
const v=u[p+1]>>3&3,um=v===3,tx=(um?TX:TX2)[u[p+2]>>4],sr=HZ[u[p+2]>>2&3]/(um?1:v===2?2:4),am=um?1152:576,tam=am/8*tx*1000/sr;
if(!tx||!sr||tam%1)return null;
const n=Math.floor((u.length-p)/tam);for(let i=1;i<=16;i++){const q=p+Math.floor(n*i/17)*tam;if(u[q]!==255||(u[q+1]&224)!==224)return null}
const info=String.fromCharCode(...u.subarray(p,p+64)).includes('Info');
return {p:info?p+tam:p,n:info?n-1:n,tam,seg:am/sr,atraso:info?1105/sr:0};
}
const abrir=nome=>buffers[nome]||(buffers[nome]=fetch(`voz/${nome}.mp3`).then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(b=>{const u=new Uint8Array(b);return{b,u,q:quadros(u)}}).catch(e=>{delete buffers[nome];throw e}));
const prontos=new Map();
/* devolve [som, início dentro dele] */
async function trecho(p){
const k=p[0]+'|'+p[1]+'|'+p[2];let v=prontos.get(k);
if(v){prontos.delete(k);prontos.set(k,v);return v}
v=(async()=>{const a=await abrir(p[0]),q=a.q;if(!q)return[await AC().decodeAudioData(a.b.slice(0)),p[1]];
const t=p[1]+q.atraso,i=Math.max(0,Math.floor(t/q.seg)-4),f=Math.min(q.n,Math.ceil((p[2]+q.atraso)/q.seg)+3);
const som=await AC().decodeAudioData(a.u.slice(q.p+i*q.tam,q.p+f*q.tam).buffer);return[som,Math.max(0,t-i*q.seg)]})();
prontos.set(k,v);v.catch(()=>prontos.delete(k));if(prontos.size>40)prontos.delete(prontos.keys().next().value);return v;
}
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
const bufs=await Promise.all(lista.map(trecho));
if(id!==vez)return;
let t=c.currentTime+.02;
const fins=lista.map((p,i)=>{const s=c.createBufferSource();s.buffer=bufs[i][0];s.playbackRate.value=velocidade;s.connect(saida());
const dur=p[2]-p[1];s.start(t,bufs[i][1],dur);t+=dur/velocidade+(p[3]??.12);fontes.push(s);
return new Promise(r=>s.onended=r)});
await fins[fins.length-1];
}
window.Voz={trecho,abrir,volume:v=>{vol=v;if(ganho)ganho.gain.value=v},partes,tocar,parar,pronto:carregando};
})();
