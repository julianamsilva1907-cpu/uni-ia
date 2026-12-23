/* Modo simples: sem animações, para aparelhos fracos. Liga com ?simples=1 e desliga com ?simples=0. */
(function(){
var v=/[?&]simples=(\d)/.exec(location.search),on=false;
try{if(v)localStorage.setItem('uniia-simples',v[1]);on=localStorage.getItem('uniia-simples')==='1'}catch(e){on=!!v&&v[1]==='1'}
window.SIMPLES=on;
if(!on)return;
document.documentElement.className+=' simples';
window.addEventListener('error',function(e){
var d=document.getElementById('erro-simples');
if(!d){d=document.createElement('div');d.id='erro-simples';d.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:999;background:#b00020;color:#fff;font:14px sans-serif;padding:6px';(document.body||document.documentElement).appendChild(d)}
d.textContent='Erro: '+(e.message||'arquivo não carregou')+' '+String(e.filename||'').split('/').pop()+':'+(e.lineno||'');
});
})();
