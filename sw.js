// Bar-0갑 서비스워커: 앱 설치(PWA)와 빠른 재방문용 캐시
const CACHE = "bar0gap-v4";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./data/menu.json"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // 글꼴·Firebase SDK(버전 고정 주소)는 캐시 우선
  if (url.hostname === "cdn.jsdelivr.net" || (url.hostname === "www.gstatic.com" && url.pathname.startsWith("/firebasejs/"))) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  if (url.origin !== location.origin) return; // Firebase 데이터 요청 등은 건드리지 않음
  // 우리 파일은 항상 최신 우선, 오프라인이면 캐시
  e.respondWith(fetch(req, { cache: "no-cache" }).then((res) => { // 항상 새 버전 확인(바뀐 게 없으면 304로 빠름)
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req).then((hit) => hit || caches.match("./index.html"))));
});

// 주문 알림을 누르면 앱(이미 열려 있으면 그 창)으로
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL(e.notification.data?.url || "./", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => {
    const c = cs.find((x) => x.url.startsWith(self.registration.scope));
    if (c) { c.navigate?.(url); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});

// 푸시 알림 (서버 functions/index.js 가 FCM으로 보냄) — 앱이 꺼져 있어도 옴
self.addEventListener("push", (e) => {
  let p = {};
  try { p = e.data?.json() || {}; } catch {}
  const d = p.data || p.notification || p;
  const title = d.title || "Bar-0갑";
  const ios = /iPhone|iPad|iPod/.test(self.navigator.userAgent);
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => {
    // 앱을 보고 있는 중이면(안드로이드·PC) 앱 안 배너/알림으로 충분 — 아이폰은 항상 표시해야 함
    if (!ios && cs.some((c) => c.visibilityState === "visible" && c.focused)) return;
    return self.registration.showNotification(title, {
      body: d.body || "",
      tag: d.tag || "zg",
      renotify: true,
      icon: "icons/icon-192.png",
      badge: "icons/icon-192.png",
      vibrate: [200, 100, 200, 100, 300],
      data: { url: d.url || "./" },
    });
  }));
});
