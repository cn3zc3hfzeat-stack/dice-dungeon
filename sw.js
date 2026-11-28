'use strict';
const BASE=new URL(self.registration.scope), CACHE='ddm-verified-v1:'+BASE.pathname, KEY=new URL('__ddm_verified_index__',BASE).href;
const ART_CACHE='ddm-visual-01-flat:'+BASE.pathname, ART_PATHS=["visual01-button-campaign_frame.png", "visual01-button-compact_frame.png", "visual01-button-standard_frame.png", "visual01-icon-campaign.png", "visual01-icon-dice_catalog.png", "visual01-icon-dice_pool.png", "visual01-icon-free_battle.png", "visual01-icon-online_battle.png", "visual01-icon-rules.png", "visual01-icon-settings.png", "visual01-icon-shop.png", "visual01-menu.png", "visual01-title.png", "icon-180-v010.png", "icon-192-v010.png", "icon-512-v010.png"], ART_URLS=ART_PATHS.map(p=>new URL(p,BASE).href), ART_SET=new Set(ART_URLS);
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(ART_CACHE);await c.addAll(ART_URLS.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);
 if(r.method==='GET'&&ART_SET.has(u.href)){event.respondWith((async()=>{const c=await caches.open(ART_CACHE);const hit=await c.match(r);if(hit)return hit;const net=await fetch(r);if(net.ok)await c.put(r,net.clone());return net;})());return;}
 if(r.method!=='GET'||u.origin!==BASE.origin||r.mode!=='navigate'||!(u.pathname===BASE.pathname||u.pathname===new URL('index.html',BASE).pathname))return;
 event.respondWith((async()=>{try{const cached=await (await caches.open(CACHE)).match(KEY);if(cached)return cached;}catch{}try{return await fetch(r,{cache:'no-store'});}catch{return new Response('オフラインです。初回はオンラインでゲームを起動してください。',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}})());
});
