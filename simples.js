/* Modos de desempenho: ?simples=1 leve (Uni animada, sem enfeites), ?simples=2 tudo parado, ?simples=0 completo.
   Sem escolha, aparelhos Android com até 4 GB entram no leve. */
(function(){
var v=/[?&]simples=(\d)/.exec(location.search),m=null;
try{if(v)localStorage.setItem('uniia-simples',v[1]);m=localStorage.getItem('uniia-simples')}catch(e){m=v&&v[1]}
if(m==null)m=/Android/i.test(navigator.userAgent)&&(navigator.deviceMemory||8)<=4?'1':'0';
window.PARADA=m==='2';
if(m==='0')return;
document.documentElement.className+=window.PARADA?' simples parada':' simples';
window.addEventListener('error',function(e){
var d=document.getElementById('erro-simples');
if(!d){d=document.createElement('div');d.id='erro-simples';d.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:999;background:#b00020;color:#fff;font:14px sans-serif;padding:6px';(document.body||document.documentElement).appendChild(d)}
d.textContent='Erro: '+(e.message||'arquivo não carregou')+' '+String(e.filename||'').split('/').pop()+':'+(e.lineno||'');
});
})();
