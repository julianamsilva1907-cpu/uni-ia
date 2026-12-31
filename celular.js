/* Ajustes para celular: a Uni sempre abaixo do balão, e o botão "voltar" do aparelho fecha jogos, música, história e banho. */
(()=>{
const q=s=>document.querySelector(s);
const bolha=q('#bubble'),palco=q('#stage');
const medir=()=>{if(bolha.offsetHeight)palco.style.setProperty('--bh',bolha.offsetHeight+'px');
/* o cenário termina onde a Uni pisa */
if(palco.offsetHeight)document.body.style.setProperty('--chao',Math.round(palco.getBoundingClientRect().bottom)+'px')};
if(window.ResizeObserver){const ro=new ResizeObserver(medir);ro.observe(bolha);ro.observe(palco)}
medir();
window.addEventListener('resize',()=>{if(!q('.ps'))document.body.classList.remove('papelzao')});

const TELAS=[['#clipes.on','.cl-volta'],['#jogo.on','.j-back'],['#aula.on','.au-volta'],['#danca.on','.dc-volta'],['#pc.on','.pc-volta'],['#desenhar.on','.ds-volta'],['#care.open','#care-x']];
const aberta=()=>TELAS.find(t=>q(t[0]))||(q('.ps.grande')?['.ps.grande','.ps-x']:null)||(q('.modal.open')?['.modal.open','#m-close,#gal-close,#pick-close,#d-close']:null);
let guardado=false;
const guardar=()=>{if(!guardado&&aberta()){history.pushState({uni:1},'');guardado=true}};
document.addEventListener('click',()=>setTimeout(guardar,80),true);
window.addEventListener('popstate',()=>{
guardado=false;const t=aberta();if(!t)return;
const b=q(t[0]).querySelector(t[1]);if(b)b.click();else q(t[0]).classList.remove('open');
setTimeout(guardar,80);
});
})();
