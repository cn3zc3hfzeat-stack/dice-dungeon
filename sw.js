'use strict';
const BASE=new URL(self.registration.scope), CACHE='ddm-verified-v1:'+BASE.pathname, KEY=new URL('__ddm_verified_index__',BASE).href;
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==BASE.origin||r.mode!=='navigate'||!(u.pathname===BASE.pathname||u.pathname===new URL('index.html',BASE).pathname))return;
 event.respondWith((async()=>{try{const cached=await (await caches.open(CACHE)).match(KEY);if(cached)return cached;}catch{}try{return await fetch(r,{cache:'no-store'});}catch{return new Response('オフラインです。初回はオンラインでゲームを起動してください。',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}})());
});
