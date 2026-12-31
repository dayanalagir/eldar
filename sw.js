/* Страница всегда из сети (без сети из запаса). Файлы с ?v= и картинки из запаса: у нового выпуска новый ?v, старые копии удаляются. */
const CODE="el-code", PIC="el-pic";
self.addEventListener("install",()=>self.skipWaiting()); self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
const put=async(name,req,res)=>{ const c=await caches.open(name), u=new URL(req.url); if (u.searchParams.has("v")) for (const k of await c.keys()) { const o=new URL(k.url); if (o.pathname===u.pathname&&o.search!==u.search) await c.delete(k); } await c.put(req,res); };
self.addEventListener("fetch",e=>{ const r=e.request, u=new URL(r.url); if (r.method!=="GET"||u.origin!==location.origin||r.headers.has("range")||/teacher\.html/.test(u.pathname)) return;
  if (r.mode==="navigate") { e.respondWith(fetch(r).then(x=>{ if (x.ok) { const c=x.clone(); e.waitUntil(caches.open(CODE).then(k=>k.put("./",c))); } return x; }).catch(async()=>await caches.match("./")||Response.error())); return; }
  const code=u.searchParams.has("v"), pic=/\/(pano|pals)\//.test(u.pathname); if (!code&&!pic) return;
  e.respondWith((async()=>{ const h=await caches.match(r); if (h) return h; const x=await fetch(r); if (x.ok&&x.status===200) e.waitUntil(put(code?CODE:PIC,r,x.clone()).catch(()=>{})); return x; })()); });
