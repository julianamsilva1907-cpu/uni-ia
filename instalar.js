/* Botão "Instalar no aparelho": usa o convite do navegador ou explica o caminho pelo menu. */
(()=>{
if(matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches||navigator.standalone)return;
const caixa=document.querySelector('#splash .box');if(!caixa)return;
const b=document.createElement('button');b.type='button';b.className='inst';b.textContent='Instalar no aparelho';
const p=document.createElement('p');p.hidden=true;
caixa.append(b,p);
let convite=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();convite=e});
addEventListener('appinstalled',()=>{b.remove();p.remove()});
b.onclick=async()=>{
if(convite){const c=convite;convite=null;c.prompt();return}
p.hidden=false;p.textContent='No Chrome, toque nos três pontinhos (no alto, à direita) e escolha "Instalar app" ou "Adicionar à tela inicial".';
};
})();
