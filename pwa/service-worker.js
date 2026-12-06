const CACHE_NAME = "mera-transporter-pwa-shell-v16";
const SHELL = ["./index.html","./customer.html","./driver.html","./admin.html","./manifest.webmanifest","./customer.webmanifest","./driver.webmanifest","./icons/mt-icon.svg"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)));
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil((async()=>{
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("mera-transporter-pwa-shell-") && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  // Only cache this PWA shell. Existing customer/driver/admin pages and Firebase
  // requests always go to the network; no booking or account data is cached here.
  if (url.origin !== self.location.origin || !url.pathname.includes("/pwa/")) return;
  event.respondWith((async()=>{
    const isFreshAsset = /\.(html|jpg|jpeg|png|webp|svg)$/i.test(url.pathname);
    if (isFreshAsset) {
      try { return await fetch(new Request(request, {cache:"no-store"})); }
      catch { const cached = await caches.match(request); if (cached) return cached; }
    } else {
      const cached = await caches.match(request);
      if (cached) return cached;
      try { return await fetch(request); } catch {}
    }
    return new Response("Internet connection nahi hai. Kripya online aakar dobara koshish karein.", {status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
  })());
});