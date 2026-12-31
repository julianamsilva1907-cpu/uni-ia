const C='uniia-v57';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','pintura.css','index.html','manifest.webmanifest','icone-uni-192.png','icone-uni-512.png','simples.js','instalar.js','leve.css','celular.css','cozinha.css','cuidados.css','jogos.css','aprender.css','danca.css','guia.css','voz.js','cuidados.js','jogos.js','historias.js','aprender.js','danca.js','clipes.js','clipes.css','mover.js','mover.css','desenhar-aulas.js','desenhar.js','desenhar.css','teclado.js','teste.js','teclado.css','uni/estudo.jpg','voz/letras.mp3','voz/nomes.mp3','desenhos.js','uni-video.js','guia.js','celular.js','voz/manifesto.json','uni/parada.png'].map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
if(/(ytimg|youtube|youtube-nocookie)\.com$/.test(new URL(e.request.url).hostname))return;
const u=new URL(e.request.url),midia=/\.(webp|png|jpg|mp3)$/.test(u.pathname)||u.hostname==='cdn.jsdelivr.net';
const rede=()=>fetch(e.request,midia?{}:{cache:'no-cache'}).then(r=>{if(r.status===200||r.type==='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r});
e.respondWith(midia?caches.match(e.request).then(r=>r||rede()):rede().catch(()=>caches.match(e.request)))});
