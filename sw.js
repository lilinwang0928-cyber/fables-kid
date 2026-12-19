/* 言所遇言 兒童版：先用手機裡存好的版本（開得快、離線可用），有新版時在背景更新 */
const P='yysy-kid-',C=P+'bbf016a63a';
const F=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(C).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})).then(m=>m||fetch(r)));});
