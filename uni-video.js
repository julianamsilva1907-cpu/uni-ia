/* A Uni animada: troca o movimento conforme o que ela esta fazendo.
   O desenho antigo continua por baixo (invisivel) para receber o carinho,
   e volta a aparecer no camarim ou quando ela esta usando alguma peca. */
(()=>{
const pet=document.querySelector('#pet'),stage=document.querySelector('#stage');
if(!pet||!stage)return;
const ESTADOS=['parada','falando','feliz','comendo','mastigando','dormindo'];
const src=n=>`uni/${n}.webp`;
ESTADOS.forEach(n=>{const i=new Image();i.src=src(n)});
const img=document.createElement('img');img.id='univ';img.alt='';img.draggable=false;pet.after(img);
let atual='',segura=0,fim=0;
function estado(){
const c=pet.classList,agora=Date.now();
if(stage.classList.contains('night'))return 'dormindo';
if(c.contains('chew'))segura=agora+2600,fim=pet.dataset.food==='apple'?'comendo':'mastigando';
else if(c.contains('dance')||c.contains('jump'))segura=agora+2600,fim='feliz';
if(agora<segura)return fim;
if(c.contains('talk'))return 'falando';
return 'parada';
}
function atualizar(){
const S=window.U.S(),vestida=S.hat||S.glasses||S.top||S.extra;
stage.classList.toggle('vid',!vestida&&window.U.tab()!=='wear'&&!img.dataset.falhou);
const e=estado();
if(e!==atual){atual=e;img.src=src(e)}
}
img.onerror=()=>{img.dataset.falhou=1;stage.classList.remove('vid')};
new MutationObserver(atualizar).observe(pet,{attributes:true,attributeFilter:['class']});
new MutationObserver(atualizar).observe(stage,{attributes:true,attributeFilter:['class']});
setInterval(atualizar,400);
atualizar();
})();
