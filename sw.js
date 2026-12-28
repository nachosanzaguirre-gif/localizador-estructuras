"use strict";
// Permite abrir la aplicación sin conexión. La página se pide siempre a la red y solo se usa
// la copia guardada si no hay conexión o tarda demasiado, para no quedarse en una versión antigua.
// Cambia el número si modificas algún archivo de RECURSOS.
const PREFIJO="localizador-estructuras-", CACHE=PREFIJO+"1";
const PAGINA=new URL("Localizador_Estructuras_Movil_2027.html",self.registration.scope).href;
const RECURSOS=["manifest.webmanifest","icons/icono.svg","icons/icono-180.png","icons/icono-192.png","icons/icono-512.png","icons/icono-maskable-512.png",
  "vendor/leaflet/leaflet.js","vendor/leaflet/leaflet.css","vendor/leaflet/images/marker-icon.png","vendor/leaflet/images/marker-icon-2x.png",
  "vendor/leaflet/images/marker-shadow.png","vendor/leaflet/images/layers.png","vendor/leaflet/images/layers-2x.png"].map(u=>new URL(u,self.registration.scope).href);
const ESPERA=3000;

self.addEventListener("install",e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll([PAGINA,...RECURSOS].map(u=>new Request(u,{cache:"reload"})))));
});
// El dominio de GitHub Pages se comparte con otras aplicaciones: solo se borran las copias de esta.
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith(PREFIJO)&&k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));

async function pagina(e){
  const cache=await caches.open(CACHE),guardada=await cache.match(PAGINA);
  if(!guardada)return fetch(e.request);
  const anterior=guardada.clone().text();
  const red=(async()=>{
    const r=await fetch(PAGINA,{cache:"no-cache"});
    if(!r.ok)throw new Error("Respuesta "+r.status);
    const cambia=await r.clone().text()!==await anterior;
    if(cambia)await cache.put(PAGINA,r.clone());
    return {r,cambia};
  })();
  const rapida=await Promise.race([red.catch(()=>null),new Promise(ok=>setTimeout(ok,ESPERA,null))]);
  if(rapida)return rapida.r;
  e.waitUntil(red.then(async({cambia})=>{
    if(cambia)for(const c of await self.clients.matchAll({type:"window",includeUncontrolled:true}))c.postMessage("version-nueva");
  }).catch(()=>{}));
  return guardada;
}
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);u.search="";u.hash="";
  if(e.request.mode==="navigate"&&u.href===PAGINA)e.respondWith(pagina(e));
  else if(RECURSOS.includes(u.href))e.respondWith(caches.open(CACHE).then(c=>c.match(u.href)).then(r=>r||fetch(e.request)));
});
