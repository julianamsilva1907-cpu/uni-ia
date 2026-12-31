/* Draw: as aulas de desenho. Cada passo tem a fala da Uni e os traços novos, na ordem em que a mão desenha. Papel de 400 x 400. */
(()=>{
const c=(x,y,r,a=-90)=>{const t=a*Math.PI/180,X=x+r*Math.cos(t),Y=y+r*Math.sin(t),X2=2*x-X,Y2=2*y-Y,f=n=>+n.toFixed(1);return `M${f(X)} ${f(Y)}A${r} ${r} 0 0 0 ${f(X2)} ${f(Y2)}A${r} ${r} 0 0 0 ${f(X)} ${f(Y)}`};
/* p = ponto cheio (olho, bolinha) */
const p=(x,y,r)=>({d:c(x,y,r),p:1});
const olhos=(x1,x2,y,r=7)=>[p(x1,y,r),p(x2,y,r)];
const sorriso=(x,y,w=11)=>`M${x-w} ${y}Q${x} ${y+w*1.25} ${x+w} ${y}`;
const gota=(x,y,s=1)=>`M${x} ${y}Q${x-11*s} ${y+17*s} ${x-9*s} ${y+22*s}A${9.6*s} ${9.6*s} 0 0 0 ${x+9*s} ${y+22*s}Q${x+11*s} ${y+17*s} ${x} ${y}`;
const gira=(x,y,a,q)=>{const t=a*Math.PI/180,C=Math.cos(t),S=Math.sin(t);return q.map(([u,v])=>`${(x+u*C-v*S).toFixed(1)} ${(y+u*S+v*C).toFixed(1)}`)};
const petala=(x,y,a)=>{const q=gira(x,y,a,[[-14,-32],[-44,-62],[-34,-104],[0,-104],[34,-104],[44,-62],[14,-32]]);return `M${q[0]}C${q[1]} ${q[2]} ${q[3]}C${q[4]} ${q[5]} ${q[6]}`};
const espiral=(x,y,r,v)=>{let d='';const N=v*36;for(let i=0;i<=N;i++){const t=i/N,a=(i/36)*2*Math.PI-Math.PI*1.5,R=6+(r-6)*Math.min(1,t*v/(v-1));d+=(i?'L':'M')+(x+R*Math.cos(a)).toFixed(1)+' '+(y+R*Math.sin(a)).toFixed(1)}return d};
const ret=(x,y,w,h,r=0)=>r?`M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}V${y+r}Q${x} ${y} ${x+r} ${y}`:`M${x} ${y}H${x+w}V${y+h}H${x}Z`;
const NIVEIS=[
{e:'〰️',n:'Lines and curves',fala:"Let's draw lines and curves!"},
{e:'⚪',n:'Circles',fala:"Let's draw with circles!"},
{e:'🔺',n:'Squares and triangles',fala:"Let's draw with squares and triangles!"}];
const AULAS=[
{id:'umbrella',n:1,nome:'umbrella',q:'an',p:[
['Draw a big half circle.',['M55 195A145 145 0 0 1 345 195']],
['Draw four bumps along the bottom.',['M55 195Q91 162 127.500 195Q164 162 200 195Q236 162 272.500 195Q309 162 345 195']],
['Draw curved lines from the top.',['M200 50Q135 95 127.500 195','M200 50V195','M200 50Q265 95 272.500 195']],
['Draw a long handle with a hook.',['M200 50V32','M200 195V322Q200 352 226 352Q252 352 252 324']],
['Draw raindrops all around.',[gota(48,232),gota(100,268,1.15),gota(150,322),gota(292,238,1.1),gota(342,282),gota(300,330,1.1),gota(58,332,1.1)]]]},
{id:'flower',n:1,nome:'flower',p:[
['Draw a small circle.',[c(200,140,31)]],
['Draw six petals around it.',[0,60,120,180,240,300].map(a=>petala(200,140,a))],
['Draw a long stem.',['M200 245Q188 305 202 372']],
['Draw two leaves.',['M196 332Q150 332 122 286Q178 278 196 332','M122 286Q160 300 196 332','M197 312Q240 316 276 268Q218 258 197 312','M276 268Q236 284 197 312']],
['Draw a happy face.',[...olhos(189,211,135,4.6),sorriso(200,146,8)]]]},
{id:'cloud',n:1,nome:'sun and cloud',q:'a',p:[
['Draw a fluffy cloud.',['M92 312A52 52 0 0 1 90 209A63 63 0 0 1 206 178A58 58 0 0 1 303 212A50 50 0 0 1 306 312Z']],
['Draw the sun behind the cloud.',['M218 166A73 73 0 1 1 322 213']],
['Draw lines for the sunshine.',['M209.3 106.7L191.6 97.3','M245.7 70.3L236.3 52.6','M296.2 60.5L298.3 40.6','M343.6 80.6L356.4 65.3','M371.6 123.7L390.8 118.2','M371.6 172.3L390.8 177.8']],
['Draw a happy face.',[...olhos(160,226,238,8),sorriso(193,247,14)]],
['Draw little pink cheeks.',['M128 260A11 7 0 0 0 150 260A11 7 0 0 0 128 260','M236 260A11 7 0 0 0 258 260A11 7 0 0 0 236 260']]]},
{id:'ladybug',n:2,nome:'ladybug',p:[
['Draw a circle for the head.',[c(104,226,54)]],
['Draw a big round back.',['M139 185C166 88 352 88 356 272H132']],
['Draw a curved line for the wings.',['M246 121Q212 184 226 272']],
['Draw big dots.',[p(196,166,14),p(182,226,15),p(280,160,16),p(268,226,15),p(322,206,14)]],
['Draw little legs.',['M178 272V292Q178 302 164 302','M244 272V292Q244 302 230 302','M310 272V292Q310 302 296 302']],
['Draw two antennas.',['M86 175Q80 142 56 134',p(52,133,6.5),'M118 174Q122 140 146 131',p(150,130,6.5)]],
['Draw a happy face.',[...olhos(82,122,222,8),sorriso(102,233,11)]]]},
{id:'snail',n:2,nome:'snail',p:[
['Draw a big spiral for the shell.',[espiral(238,184,94,4)]],
['Draw a long body.',['M310 245Q352 262 376 300H112Q58 300 58 232Q58 168 99 168Q140 168 138 208Q137 240 168 246']],
['Draw two long antennas.',['M84 171Q80 134 62 118',c(57,111,9),'M114 171Q120 134 138 118',c(143,111,9)]],
['Draw a happy face.',[...olhos(82,114,212,7.5),sorriso(98,222,10)]],
['Draw some grass.',['M18 336H382','M34 336Q32 322 22 314','M42 336Q42 318 46 306','M50 336Q54 324 64 318','M176 336Q174 324 166 318','M184 336Q184 320 188 312','M192 336Q196 326 204 322','M322 336Q320 324 312 318','M330 336Q330 318 334 308','M338 336Q342 324 352 318']]]},
{id:'chick',n:2,nome:'chick',p:[
['Draw a big circle.',[c(200,206,112)]],
['Draw three little feathers on top.',['M200 94Q172 78 172 48Q196 62 200 94','M200 94Q190 60 206 34Q220 62 200 94','M200 94Q206 66 234 56Q230 84 200 94']],
['Draw two little wings.',['M89 192Q50 212 56 256Q82 260 97 250','M311 192Q350 212 344 256Q318 260 303 250']],
['Draw two big eyes.',[p(158,190,12),p(242,190,12)]],
['Draw a little beak.',['M182 210Q200 194 218 210Q210 232 200 234Q190 232 182 210','M182 210Q200 218 218 210']],
['Draw two legs with little feet.',['M166 313V352','M166 352L146 366','M166 352V370','M166 352L186 366','M234 313V352','M234 352L214 366','M234 352V370','M234 352L254 366']]]},
{id:'house',n:3,nome:'house',p:[
['Draw a big square.',[ret(108,178,184,162)]],
['Draw a triangle for the roof.',['M78 178L200 72L322 178Z']],
['Draw a door with a round top.',['M176 340V268Q176 242 200 242Q224 242 224 268V340',p(214,298,3.6)]],
['Draw two square windows.',[ret(124,208,36,36),'M142 208V244','M124 226H160',ret(240,208,36,36),'M258 208V244','M240 226H276']],
['Draw a chimney with smoke.',['M248 114V74H282V143','M265 60Q248 48 262 36Q278 24 298 32Q322 10 340 34Q362 40 346 56Q326 66 308 54Q290 68 265 60']],
['Draw a garden.',['M20 340H380','M36 340Q22 318 42 308Q46 288 64 296Q86 292 86 312Q100 324 92 340','M310 340Q302 320 320 312Q326 292 346 300Q366 298 364 318Q378 326 370 340']]]},
{id:'boat',n:3,nome:'boat',p:[
['Draw the bottom of the boat.',['M62 252H338Q320 322 268 322H132Q80 322 62 252']],
['Draw a tall line in the middle.',['M200 252V52']],
['Draw a big triangle.',['M212 72Q290 140 314 230H212Z']],
['Draw a small triangle.',['M188 102Q130 160 104 230H188Z']],
['Draw a little flag.',['M200 52L240 38L200 24V52']],
['Draw three round windows.',[c(138,286,12),c(200,286,12),c(262,286,12)]],
['Draw waves in the water.',['M18 336Q36 318 54 336Q72 354 90 336Q108 318 126 336Q144 354 162 336Q180 318 198 336Q216 354 234 336Q252 318 270 336Q288 354 306 336Q324 318 342 336Q360 354 380 336','M70 370Q86 356 102 370Q118 384 134 370','M236 370Q252 356 268 370Q284 384 300 370']]]},
{id:'robot',n:3,nome:'robot',p:[
['Draw a big square for the head.',[ret(128,66,144,112,18)]],
['Draw another square for the body.',['M184 178V194','M216 178V194',ret(138,194,124,104,12)]],
['Draw two arms.',['M138 212Q98 214 92 254','M138 232Q114 236 110 256','M82 256H120','M84 256Q72 278 90 288','M118 256Q130 278 112 288','M262 212Q302 214 308 254','M262 232Q286 236 290 256','M280 256H318','M282 256Q270 278 288 288','M316 256Q328 278 310 288']],
['Draw two legs with big feet.',['M160 298V334','M182 298V334','M144 358V350Q144 334 162 334H190V358Z','M218 298V334','M240 298V334','M210 358V334H238Q256 334 256 350V358Z']],
['Draw an antenna and two ears.',['M200 66V42',c(200,32,10),'M128 104H114V138H128','M272 104H286V138H272']],
['Draw two round eyes and a smile.',[c(168,112,17),p(168,112,7),c(232,112,17),p(232,112,7),'M172 146Q200 168 228 146']],
['Draw a heart in the middle.',['M200 272C166 250 168 216 186 218Q196 219 200 232Q204 219 214 218C232 216 234 250 200 272']]]}
].map(a=>({q:a.q||'a',...a,p:a.p.map(([f,t])=>({f,t:t.map(x=>typeof x==='string'?{d:x}:x)}))}));
/* folha de linhas e formas: vem antes dos desenhos e muda a cada vez. y = altura da linha na folha; x = centro da forma, na parte de baixo */
const liga=l=>'M'+l.map(q=>q.join(' ')).join('L');
const LINHAS=[
["Let's draw a long line!",y=>`M25 ${y}H375`],
["Let's draw waves!",y=>`M25 ${y}Q54 ${y-44} 83 ${y}T141 ${y}T199 ${y}T257 ${y}T315 ${y}T373 ${y}`],
["Let's draw mountains!",y=>liga([0,1,2,3,4,5,6,7,8].map(i=>[25+i*43.75,i%2?y-24:y+20]))],
["Let's draw little hills!",y=>'M25 '+(y+18)+[0,1,2,3,4].map(i=>`A35 38 0 0 1 ${95+i*70} ${y+18}`).join('')],
["Let's draw a castle wall!",y=>`M25 ${y+18}`+[0,1,2,3].map(i=>`V${y-20}H${75+i*100}`+(i<3?`V${y+18}H${125+i*100}`:`V${y+18}`)).join('')],
["Let's draw loops!",y=>{let d='';for(let i=0;i<=160;i++){const a=i/160*8*Math.PI;d+=(i?'L':'M')+(48+i/160*304-26*Math.sin(a)).toFixed(1)+' '+(y+23*Math.cos(a)).toFixed(1)}return d}]];
const FORMAS=[
["Let's draw a circle!",x=>c(x,308,46)],
["Let's draw a square!",x=>ret(x-43,265,86,86)],
["Let's draw a triangle!",x=>`M${x} 260L${x+50} 350H${x-50}Z`],
["Let's draw a heart!",x=>`M${x} 352C${x-72} 306 ${x-52} 256 ${x-24} 262Q${x-6} 265 ${x} 284Q${x+6} 265 ${x+24} 262C${x+52} 256 ${x+72} 306 ${x} 352`],
["Let's draw a star!",x=>liga([...Array(10).keys()].map(i=>{const a=(i*36-90)*Math.PI/180,r=i%2?22:52;return [(x+r*Math.cos(a)).toFixed(1),(310+r*Math.sin(a)).toFixed(1)]}))+'Z'],
["Let's draw a spiral!",x=>{let d='';for(let i=0;i<=100;i++){const k=i/100,a=k*5.5*Math.PI;d+=(i?'L':'M')+(x+(3+47*k)*Math.cos(a)).toFixed(1)+' '+(308+(3+47*k)*Math.sin(a)).toFixed(1)}return d}],
["Let's draw a moon!",x=>`M${x+14} 262A47 47 0 1 0 ${x+44} 332A40 40 0 0 1 ${x+14} 262`],
["Let's draw a diamond!",x=>`M${x} 256L${x+42} 308L${x} 360L${x-42} 308Z`]];
const tres=l=>l.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(v=>v[1]);
const monta=(l,f)=>({id:'linhas',p:[...l.map(([fala,d],i)=>({f:fala,t:[{d:d([52,122,192][i])}]})),...f.map(([fala,d],i)=>({f:fala,t:[{d:d([75,200,325][i])}]}))]});
const TREINO=()=>monta(tres(LINHAS),tres(FORMAS)),EXEMPLO=monta([LINHAS[1],LINHAS[5],LINHAS[2]],[FORMAS[0],FORMAS[3],FORMAS[4]]);
window.DESENHAR={NIVEIS,AULAS,LINHAS,FORMAS,TREINO,EXEMPLO};
})();
