const CACHE="customer-app-shell-v1";
self.addEventListener("install",event=>{self.skipWaiting();});
self.addEventListener("activate",event=>{event.waitUntil(self.clients.claim());});
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET") return;
 event.respondWith(fetch(event.request).catch(()=>new Response("Internet connection nahi hai. Kripya online aakar dobara koshish karein.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}})));
});