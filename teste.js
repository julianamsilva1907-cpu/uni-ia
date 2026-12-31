/* Versão de teste (?teste=1): abre todas as fases, histórias, letras e roupas. Fica guardada à parte e não mexe no progresso de verdade. */
(()=>{
if(!window.TESTE)return;
const S=U.S();
S.au=S.au||{};Aprender.cenas.forEach(c=>S.au[c.id]=S.au[c.id]||1);
S.pres=S.pres||{};Aprender.niveis.forEach((_,i)=>S.pres[i+1]=1);
S.jg=S.jg||{};S.jg.cen2=1;Object.entries(Jogos.lista).forEach(([g,v])=>{S.jg[g]=S.jg[g]||{};for(let i=1;i<=v.n;i++)S.jg[g][i]=S.jg[g][i]||1});
const p=S.pc=S.pc||{};p.tem=p.tem||[];p.let=p.let||{};for(const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ')p.let[c]=p.let[c]||1;p.abc=1;
for(const k of ['ach','cop','jog']){p[k]=p[k]||{};Teclado.niveis[k].forEach((_,i)=>p[k][i]=p[k][i]||1)}
p.pecas=Teclado.presentes.length;S.mixEm=999;window.Desenhar&&Desenhar.abreTudo();U.save();
const e=document.createElement('div');e.textContent='TESTE';e.style.cssText='position:fixed;left:0;bottom:0;z-index:9999;background:#ffe066;color:#2b2150;font:800 12px/1 sans-serif;padding:4px 12px 5px;border-radius:0 10px 0 0;pointer-events:none';document.body.appendChild(e);
})();
