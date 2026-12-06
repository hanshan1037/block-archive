'use strict';

const release='15';
const shellCache='block-shell-'+release;
const portraitCache='block-portraits-'+release;
const scriptFiles=['motion','progression','foil','sound','skin','creators','bili-additions','creator-expansion','avatar-corrections','bili-season','bili-wave','game','archive','pwa'];
const assets=[
  '/style.css?v='+release,
  ...scriptFiles.map(file=>'/'+file+'.js?v='+release),
  '/manifest.webmanifest',
  '/terrain.webp',
  ...['build','redstone','survival','challenge','animation','arcade'].map(file=>'/card-art/'+file+'.webp'),
  ...['180','192','512','mask'].map(size=>'/icons/app-'+size+'.png'),
];
const allowedAssets=new Set(assets);
function gamePage(response){
  return response.ok&&response.headers.get('content-type')?.includes('text/html');
}

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(shellCache);
    await cache.addAll(assets);
    const page=await fetch('/',{cache:'reload'});
    if(gamePage(page)&& (await page.clone().text()).includes('data-block-release="'+release+'"')){
      await cache.put('/',page);
    }
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>(key.startsWith('block-shell-')&&key!==shellCache)||(key.startsWith('block-portraits-')&&key!==portraitCache)).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const {request}=event;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  if(request.mode==='navigate'&&url.pathname==='/'){
    event.respondWith((async()=>{
      const cache=await caches.open(shellCache);
      try{
        const response=await fetch(request,{cache:'no-store'});
        if(gamePage(response)&&(await response.clone().text()).includes('data-block-release="'+release+'"')){
          await cache.put('/',response.clone());
        }
        return response;
      }catch{
        return (await cache.match('/'))||Response.error();
      }
    })());
    return;
  }
  const name=url.pathname+url.search;
  if(allowedAssets.has(name)){
    event.respondWith((async()=> (await (await caches.open(shellCache)).match(request))||fetch(request))());
    return;
  }
  if(/^\/avatars\/[0-9]+\.webp$/.test(url.pathname)){
    event.respondWith((async()=>{
      const cache=await caches.open(portraitCache);
      const found=await cache.match(request);
      if(found)return found;
      const response=await fetch(request);
      if(response.ok&&response.headers.get('content-type')?.startsWith('image/')){
        await cache.put(request,response.clone());
        const keys=await cache.keys();
        await Promise.all(keys.slice(0,Math.max(0,keys.length-48)).map(key=>cache.delete(key)));
      }
      return response;
    })());
  }
});
