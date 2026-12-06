// Stackle's service worker. It deliberately caches nothing, so every visit gets the latest
// deployed version; it only replaces the browser's error page when there is no connection.
const OFFLINE='<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Stackle</title>'+
  '<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;background:#1F2A44;color:#fff;font-family:system-ui,sans-serif;padding:24px">'+
  '<div><h1 style="font-size:22px">You’re offline</h1><p>Stackle needs internet to load your plan.</p>'+
  '<button onclick="location.reload()" style="border:0;border-radius:10px;padding:12px 22px;font-size:15px;font-weight:700;background:#FF6B5B;color:#fff">Try again</button></div>';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request).catch(()=>new Response(OFFLINE,{headers:{'Content-Type':'text/html;charset=utf-8'}})));
});
