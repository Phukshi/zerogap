import { createStore, DEFAULT_SETTINGS, pushInfo, TOP_DAYS } from "./store.js?v=34";

// ───────────────────────── 상수 ─────────────────────────
const CATEGORIES = ["보드카", "진", "럼", "데킬라", "위스키", "와인·맥주", "리큐르·기타"];
const METHODS = ["빌드", "셰이크", "스터", "블렌드", "플로트", "샷"];
const GLASSES = ["하이볼", "락", "마티니", "쿠프", "콜린스", "머그", "샷", "와인", "기타"];
const AMOUNT_CHIPS = ["15 ml", "30 ml", "45 ml", "60 ml", "가득", "반개", "1 dash", "1 티스푼", "약간"];
const STEP_TEMPLATES = [
  "잔에 얼음을 가득 채운다",
  "셰이커에 얼음과 재료를 넣고 10초간 강하게 흔든다",
  "믹싱글라스에 얼음과 재료를 넣고 20초간 젓는다",
  "차갑게 칠링한 잔에 걸러 따른다",
  "탄산을 천천히 채우고 바스푼으로 가볍게 한 번 젓는다",
  "가니시를 올려 완성한다",
];

const ICON = {
  heart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
  heartSm: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
  search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  back: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  share: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/></svg>',
  camera: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
  image: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',
  up: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 15l-6-6-6 6"/></svg>',
  down: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>',
  x: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  logout: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>',
  qr: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3h-3zM20 14v.01M14 20v.01M17 20h4v-3"/></svg>',
  download: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
  google: '<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>',
};

const TAB = {
  receipt: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg>',
  bell: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>',
  menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14l-7 9z"/><path d="M12 12v8"/><path d="M8 21h8"/></svg>',
  admin: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  user: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
};

// ───────────────────────── 유틸 ─────────────────────────
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const initial = (n = "?") => esc((n.trim()[0] || "?").toUpperCase());
const app = $("#app");
let store;
let cache = null; // 칵테일 목록 캐시
let filter = { cat: "전체", q: "" };
let viewCleanup = null; // 화면을 떠날 때 실시간 구독 등을 정리

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2400);
}
function timeAgo(ms) {
  const s = (Date.now() - ms) / 1000;
  if (s < 60) return "방금";
  if (s < 3600) return `${Math.floor(s / 60)}분 전`;
  if (s < 86400) return `${Math.floor(s / 3600)}시간 전`;
  if (s < 86400 * 7) return `${Math.floor(s / 86400)}일 전`;
  return new Date(ms).toLocaleDateString("ko-KR");
}
async function getAll(force = false) {
  if (!cache || force) cache = await store.list();
  return cache;
}
const LIST_DEFAULTS = { category: CATEGORIES, method: METHODS, glass: GLASSES };
const LIST_LABEL = { category: "베이스", method: "기법", glass: "글라스" };
// 관리자가 정한 목록 + 이미 메뉴에 쓰인 값(목록에서 지웠어도 사라지지 않게)
function listOf(kind, menus = cache || []) {
  const base = settings?.lists?.[kind] || LIST_DEFAULTS[kind];
  const used = menus.map((c) => c[kind]).filter(Boolean);
  return [...new Set([...base, ...used])];
}
async function saveLists(kind, arr) {
  const st = await getSettings();
  const next = { ...st, lists: { ...LIST_DEFAULTS, ...(st.lists || {}), [kind]: arr } };
  await store.saveSettings(next);
  settings = next;
}
// 직접 입력 시트: 새 항목을 받아 공용 목록에 추가하고 그 값을 돌려줌
function askNewOption(kind) {
  return new Promise((resolve) => {
    let done = false;
    const el = openSheet(`
      <form class="sheet-body new-opt">
        <h3>새 ${LIST_LABEL[kind]} 추가</h3>
        <p class="muted small">추가하면 다른 메뉴에서도 바로 고를 수 있어요.</p>
        <input class="input" name="v" maxlength="20" placeholder="예: ${kind === "category" ? "소주" : kind === "method" ? "롤링" : "티키"}" autocomplete="off" required>
        <div class="peek-actions"><button type="button" class="btn" data-close>취소</button><button class="btn btn-primary">추가</button></div>
      </form>`);
    const f = $("form", el);
    setTimeout(() => f.v.focus(), 350);
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const v = f.v.value.replace(/\s+/g, " ").trim();
      if (!v) return;
      const cur = listOf(kind);
      try { if (!cur.includes(v)) { await saveLists(kind, [...(settings?.lists?.[kind] || LIST_DEFAULTS[kind]), v]); toast(`'${v}'을(를) 목록에 추가했어요`); } }
      catch (err) { toast(err.message); }
      done = true; resolve(v); closeSheet();
    });
    // 시트가 닫히면(취소) null
    const obs = new MutationObserver(() => { if (!el.isConnected) { obs.disconnect(); if (!done) resolve(null); } });
    obs.observe(document.body, { childList: true });
  });
}
const optionsHTML = (kind, cur, emptyLabel) =>
  `${emptyLabel ? `<option value="">${emptyLabel}</option>` : ""}${listOf(kind).map((v) => `<option ${v === cur ? "selected" : ""}>${esc(v)}</option>`).join("")}<option value="__new">＋ 직접 입력…</option>`;

// 사진 가운데 이름 (옵션)
const titleOverlay = (c) => c.showTitle && c.name ? `<div class="photo-title"><b>${esc(c.name)}</b>${c.nameEn ? `<span>${esc(c.nameEn)}</span>` : ""}</div>` : "";

// 메뉴 삭제 (관리자)
async function deleteMenu(c, after = "#/admin") {
  if (!confirm(`'${c.name}' 메뉴를 삭제할까요?\n좋아요와 후기도 함께 보이지 않게 되고, 되돌릴 수 없어요.`)) return false;
  try { await store.remove(c.id); cache = null; toast("삭제했어요"); location.hash = after; return true; }
  catch (e) { toast(e.message); return false; }
}

let settings = null; // 관리자 설정 캐시
async function getSettings(force = false) {
  if (!settings || force) settings = await store.getSettings().catch(() => ({ ...DEFAULT_SETTINGS }));
  return settings;
}
// 지금 사용자가 길게 눌러 레시피를 볼 수 있는지
function canPeek(st = settings || DEFAULT_SETTINGS) {
  const u = store.user;
  if (u?.isAdmin) return st.peek !== "off" || st.adminTap;
  return st.peek === "all" || (st.peek === "members" && !!u);
}
const adminTaps = (st = settings || DEFAULT_SETTINGS) => !!(store.user?.isAdmin && st.adminTap);

// ───────── 앱 설치(PWA) ─────────
let installEvt = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; document.body.classList.add("can-install"); });
window.addEventListener("appinstalled", () => { installEvt = null; toast("Bar-0갑 앱을 설치했어요 🍸"); document.body.classList.add("installed"); });
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const ua = navigator.userAgent;
const isIOS = /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
const inApp = /KAKAOTALK|NAVER|Instagram|FBAN|FBAV|Line\//i.test(ua);
async function installApp() {
  if (installEvt) {
    installEvt.prompt();
    const r = await installEvt.userChoice.catch(() => null);
    if (r?.outcome === "accepted") installEvt = null;
    return;
  }
  const steps = inApp
    ? [`오른쪽 위(또는 아래) <b>⋮ / ⋯</b> 메뉴를 눌러요`, `<b>다른 브라우저로 열기</b>를 골라 ${isIOS ? "Safari" : "Chrome"}에서 열어요`, `다시 <b>앱 설치</b> 버튼을 눌러요`]
    : isIOS
      ? [`Safari 아래쪽 <b>공유 버튼</b> <span class="ios-share">⬆︎</span>을 눌러요`, `목록을 내려 <b>홈 화면에 추가</b>를 눌러요`, `오른쪽 위 <b>추가</b>를 누르면 끝!`]
      : [`브라우저 오른쪽 위 <b>⋮</b> 메뉴를 눌러요`, `<b>앱 설치</b> 또는 <b>홈 화면에 추가</b>를 눌러요`, `<b>설치</b>를 누르면 끝!`];
  openSheet(`
    <div class="sheet-body install-guide">
      <img src="icons/icon-192.png" alt="" width="72" height="72">
      <h3>홈 화면에 Bar-0갑 추가</h3>
      <p class="muted small">${inApp ? "카카오톡 같은 앱 안의 브라우저에서는 설치가 안 돼요." : "앱처럼 전체 화면으로 바로 열려요."}</p>
      <ol>${steps.map((t) => `<li><span>${t}</span></li>`).join("")}</ol>
      <button class="btn btn-primary" data-close>알겠어요</button>
    </div>`);
}

// ───────── 아래에서 올라오는 시트(레시피 미리보기·설치 안내) ─────────
function openSheet(html, cls = "") {
  closeSheet(true);
  const el = document.createElement("div");
  el.className = `bsheet ${cls}`;
  el.innerHTML = `<div class="bsheet-bg" data-close></div><div class="bsheet-panel" role="dialog" aria-modal="true"><span class="grab" aria-hidden="true"></span>${html}</div>`;
  document.body.appendChild(el);
  document.body.classList.add("sheet-open");
  requestAnimationFrame(() => el.classList.add("on"));
  el.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeSheet(); });
  // 아래로 끌어내려 닫기
  const panel = $(".bsheet-panel", el);
  let y0 = null, dy = 0;
  panel.addEventListener("touchstart", (e) => { if (panel.scrollTop <= 0) { y0 = e.touches[0].clientY; dy = 0; } }, { passive: true });
  panel.addEventListener("touchmove", (e) => {
    if (y0 === null) return;
    dy = e.touches[0].clientY - y0;
    if (dy > 0) { panel.style.transform = `translateY(${dy}px)`; panel.style.transition = "none"; }
  }, { passive: true });
  panel.addEventListener("touchend", () => {
    panel.style.transition = ""; panel.style.transform = "";
    if (y0 !== null && dy > 90) closeSheet();
    y0 = null;
  });
  closeSheet.onKey = (e) => { if (e.key === "Escape") closeSheet(); };
  document.addEventListener("keydown", closeSheet.onKey);
  return el;
}
function closeSheet(now = false) {
  document.removeEventListener("keydown", closeSheet.onKey || (() => {}));
  $$(".bsheet").forEach((el) => {
    if (now) return el.remove();
    el.classList.remove("on");
    setTimeout(() => el.remove(), 320);
  });
  document.body.classList.remove("sheet-open");
}

function peekRecipe(c) {
  const u = store.user;
  openSheet(`
    <div class="sheet-body peek">
      <div class="peek-top">
        <div class="peek-img"><img src="${esc(c.image || "")}" alt="">${titleOverlay(c)}</div>
        <div class="recipe">${recipeHTML(c)}</div>
      </div>
      <div class="peek-actions">
        ${canOrder(u) ? `<button class="btn btn-primary" type="button" id="peekOrder">주문하기</button><a class="btn" href="#/c/${encodeURIComponent(c.id)}" data-close>자세히</a>` : `<a class="btn btn-primary" href="#/c/${encodeURIComponent(c.id)}" data-close>자세히 · 후기 보기</a>`}
        ${u?.isAdmin ? `<a class="btn" href="#/admin/edit/${encodeURIComponent(c.id)}" data-close>레시피 수정</a>` : ""}
      </div>
    </div>`, "peek-sheet");
  $("#peekOrder")?.addEventListener("click", () => orderSheet(c));
  navigator.vibrate?.(12);
}

// 사진 길게 누르기 감지 (손가락이 움직이면 스크롤로 보고 취소)
function onLongPress(root, selector, holdMs, fire) {
  let t = null, sx = 0, sy = 0, target = null;
  const cancel = () => { clearTimeout(t); t = null; target?.classList.remove("pressing"); };
  root.addEventListener("pointerdown", (e) => {
    const el = e.target.closest(selector);
    if (!el || e.button > 0 || e.target.closest("[data-like]")) return;
    target = el; sx = e.clientX; sy = e.clientY;
    el.classList.add("pressing");
    t = setTimeout(() => { t = null; el.classList.remove("pressing"); el.dataset.fired = "1"; fire(el); }, holdMs);
  });
  root.addEventListener("pointermove", (e) => { if (t && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) cancel(); });
  ["pointerup", "pointercancel"].forEach((ev) => root.addEventListener(ev, () => { if (t) cancel(); }));
  root.addEventListener("scroll", cancel, { passive: true });
  // 길게 누른 뒤 손을 뗄 때 생기는 클릭(페이지 이동)은 막기
  root.addEventListener("click", (e) => {
    const el = e.target.closest(selector);
    if (el?.dataset.fired) { e.preventDefault(); e.stopPropagation(); delete el.dataset.fired; }
  }, true);
  root.addEventListener("contextmenu", (e) => { if (e.target.closest(selector)) e.preventDefault(); });
}

function setView(html) {
  app.innerHTML = html;
  app.classList.remove("view-enter");
  void app.offsetWidth;
  app.classList.add("view-enter");
}

// ───────────────────────── 네비게이션 ─────────────────────────
function renderNav() {
  const u = store.user;
  const route = location.hash || "#/";
  $("#navLinks").innerHTML = `
    <a href="#/" class="${route === "#/" || route.startsWith("#/c/") ? "on" : ""}">메뉴</a>
    ${u?.isAdmin ? `<a href="#/admin/orders" class="${route === "#/admin/orders" ? "on" : ""}">오늘 주문 <span class="nbadge" data-order-badge hidden></span></a>` : `<a href="#/orders" class="${route === "#/orders" ? "on" : ""}">내 주문 <span class="nbadge" data-order-badge hidden></span></a>`}
    ${u?.isAdmin ? `<a href="#/admin" class="${route.startsWith("#/admin") && route !== "#/admin/orders" ? "on" : ""}">관리자</a>` : ""}
    ${u
      ? `<button class="user-chip" id="userChip" title="${esc(u.email || "")}"><span class="avatar">${initial(u.name)}</span><span class="hide-sm">${esc(u.name)}</span>${u.isAdmin ? '<span class="badge-admin hide-sm">ADMIN</span>' : ""}</button>
         <button id="logoutBtn" aria-label="로그아웃" title="로그아웃">${ICON.logout}</button>`
      : `<button class="btn btn-primary btn-sm" id="loginBtn">로그인</button>`}
  `;
  $("#loginBtn")?.addEventListener("click", () => openAuth());
  setTimeout(updateOrderBadge);
  // 휴대폰 하단 탭바
  const tab = (href, on, icon, label, id = "") => `<a href="${href}" ${id ? `id="${id}"` : ""} class="${on ? "on" : ""}">${icon}<span>${label}</span></a>`;
  const badge = '<i class="tbadge" data-order-badge hidden></i>';
  const isMenu = route === "#/" || route.startsWith("#/c/");
  $("#tabbar").innerHTML = [
    tab("#/", isMenu, TAB.menu, "메뉴"),
    tab("#/", false, ICON.search, "검색", "tabSearch"),
    u?.isAdmin ? tab("#/admin/orders", route === "#/admin/orders", TAB.bell + badge, "주문") : tab("#/orders", route === "#/orders", TAB.receipt + badge, "내 주문"),
    u?.isAdmin ? tab("#/admin", route.startsWith("#/admin") && route !== "#/admin/orders", TAB.admin, "관리자") : "",
    u ? tab("#/", false, `<span class="avatar">${initial(u.name)}</span>`, "로그아웃", "tabLogout") : tab("#/login", false, TAB.user, "로그인", "tabLogin"),
  ].join("");
  $("#tabSearch").addEventListener("click", (e) => {
    e.preventDefault();
    const go = () => { const q = $("#q"); if (q) { q.scrollIntoView({ block: "center" }); q.focus({ preventScroll: true }); } };
    if ((location.hash || "#/") === "#/") go(); else { location.hash = "#/"; setTimeout(go, 400); }
  });
  $("#tabLogin")?.addEventListener("click", (e) => { e.preventDefault(); openAuth(); });
  $("#tabLogout")?.addEventListener("click", async (e) => {
    e.preventDefault();
    if (!confirm(`${u.name}님 (${u.email || ""})${u.isAdmin ? " · 관리자" : ""}\n로그아웃할까요?`)) return;
    setGuest(true); await store.signOut(); toast("로그아웃했어요");
  });
  $("#logoutBtn")?.addEventListener("click", async () => { setGuest(true); await store.signOut(); toast("로그아웃했어요"); });
}

// ───────────────────────── 로그인 첫 화면 ─────────────────────────
// 로그인 페이지(#/login)가 첫 화면. "로그인 없이 둘러보기"를 고르면 그 브라우저에서는 다음부터 바로 메뉴로 들어가요.
const GUEST_KEY = "zg_guest";
const NEXT_KEY = "zg_next";
const isGuest = () => { try { return localStorage.getItem(GUEST_KEY) === "1"; } catch { return false; } };
const setGuest = (on) => { try { on ? localStorage.setItem(GUEST_KEY, "1") : localStorage.removeItem(GUEST_KEY); } catch {} };
const takeNext = () => {
  let n = "#/";
  try { n = sessionStorage.getItem(NEXT_KEY) || "#/"; sessionStorage.removeItem(NEXT_KEY); } catch {}
  return n.startsWith("#/login") ? "#/" : n;
};

// 로그인이 필요한 동작(좋아요·댓글 등)에서 호출: 지금 화면을 기억해두고 로그인 페이지로 이동
function openAuth(mode = "login") {
  try { sessionStorage.setItem(NEXT_KEY, location.hash || "#/"); } catch {}
  location.hash = mode === "signup" ? "#/signup" : "#/login";
}

// 가입은 했지만 관리자 승인 전: 대기 화면만 (승인되면 자동으로 열림)
function viewPending() {
  document.body.classList.add("gate");
  const u = store.user;
  setView(`
    <section class="pending-wrap">
      <div class="gate-card pending-card">
        <div class="pending-icon">⏳</div>
        <h2>승인을 기다리고 있어요</h2>
        <p>Bar-0갑은 관리자가 승인한 회원만 이용할 수 있어요.<br>승인되면 이 화면이 자동으로 바뀌어요.</p>
        <div class="pending-me"><b>${esc(u.name || "")}</b><span>${esc(u.email || "")}</span></div>
        <button class="btn" id="pendingOut">다른 계정으로 로그인</button>
      </div>
    </section>`);
  $("#pendingOut").addEventListener("click", async () => { await store.signOut(); location.hash = "#/login"; });
  window.scrollTo({ top: 0 });
}

async function viewLogin(mode = "login") {
  if (store.user) { location.replace(takeNext()); return; }
  document.body.classList.add("gate");
  const all = await getAll().catch(() => []);
  const pics = ["m076", "m028", "m086", "m001", "m062"].map((id) => all.find((c) => c.id === id)).filter(Boolean);
  const isDemo = store.mode === "demo";
  const draw = () => {
    setView(`
      <section class="gate-wrap">
        ${isStandalone() ? "" : `<button type="button" class="install-pill" id="installBtn">${ICON.download} 앱 설치</button>`}
        <div class="gate-art" aria-hidden="true">
          <div class="gate-stack">${pics.map((c, i) => `<img src="${esc(c.image)}" alt="" style="--k:${i}">`).join("")}</div>
          <div class="gate-brand">
            <span class="gate-eyebrow">Cocktail Bar · Menu & Recipe</span>
            <div class="gate-logo" aria-label="Bar-0갑"><span class="zero-wrap"><span class="bar">Bar</span><span class="zero">0</span></span>갑</div>
            <p>한 잔.. 너와 나 사이, 거리 0.</p>
          </div>
        </div>

        <form class="auth gate-card" novalidate>
          <div class="auth-head">
            <h2>${mode === "login" ? "어서 오세요" : "Bar-0갑 회원가입"}<br><em>${mode === "login" ? "welcome to Bar-0갑" : "join zero gap"}</em></h2>
          </div>
          <div class="seg" role="tablist">
            <button type="button" class="${mode === "login" ? "on" : ""}" data-mode="login">로그인</button>
            <button type="button" class="${mode === "signup" ? "on" : ""}" data-mode="signup">회원가입</button>
          </div>
          ${mode === "signup" ? `<label class="field"><span>닉네임</span><input class="input" name="name" maxlength="20" required autocomplete="nickname" placeholder="댓글에 표시될 이름"></label>` : ""}
          <label class="field"><span>이메일</span><input class="input" name="email" type="email" required autocomplete="email" placeholder="you@example.com"></label>
          <label class="field"><span>비밀번호</span><input class="input" name="pw" type="password" required minlength="6" autocomplete="${mode === "login" ? "current-password" : "new-password"}" placeholder="6자 이상"></label>
          <p class="form-err" id="authErr"></p>
          <button class="btn btn-primary" type="submit">${mode === "login" ? "로그인" : "가입하고 시작하기"}</button>
          ${isDemo ? "" : `<button type="button" class="btn" id="googleBtn">${ICON.google} Google로 계속하기</button>`}
          <div class="or">또는</div>
          <a class="btn guest-btn" href="#/" id="guestBtn">로그인 없이 둘러보기 →</a>
          <p class="hint">${mode === "signup" ? "가입 후 관리자가 승인하면 이용할 수 있어요. " : ""}둘러보기로도 메뉴와 레시피를 모두 볼 수 있어요. 좋아요와 한 줄 후기는 로그인 후 남길 수 있어요.
          ${isDemo ? `<br><br>지금은 <b>데모 모드</b>예요. 데모 관리자: <code>admin@zerogap.demo</code> / <code>zerogap1234</code>` : ""}</p>
        </form>
      </section>`);
    $("#installBtn")?.addEventListener("click", installApp);
    $$("[data-mode]").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.mode; history.replaceState(null, "", mode === "signup" ? "#/signup" : "#/login"); draw(); }));
    $("#guestBtn").addEventListener("click", (e) => { e.preventDefault(); setGuest(true); location.hash = takeNext(); });
    const done = () => {
      toast(`${store.user?.name || ""}님, 환영해요!`);
      // 로그인 상태 변화로 이미 원래 화면으로 돌아갔으면 그대로 두기
      if (/^#\/(login|signup)/.test(location.hash)) location.replace(takeNext());
    };
    $("#googleBtn")?.addEventListener("click", async () => {
      try { await store.signInGoogle(); done(); } catch (e) { $("#authErr").textContent = e.message; }
    });
    $("form.gate-card").addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const f = new FormData(ev.target);
      const err = $("#authErr");
      const btn = $("button[type=submit]", ev.target);
      err.textContent = "";
      const email = (f.get("email") || "").trim();
      const pw = f.get("pw") || "";
      if (!email || !pw) return (err.textContent = "이메일과 비밀번호를 입력해주세요.");
      if (mode === "signup" && !(f.get("name") || "").trim()) return (err.textContent = "닉네임을 입력해주세요.");
      btn.disabled = true;
      try {
        if (mode === "login") await store.signIn(email, pw);
        else await store.signUp(f.get("name"), email, pw);
        done();
      } catch (e) { err.textContent = e.message; btn.disabled = false; }
    });
  };
  draw();
  window.scrollTo({ top: 0 });
}

// 앱을 켜거나 처음 들어올 때 인트로: "한 잔.." → "너와 나 사이, 거리 0" → "Bar 0 gap" → "Bar-0갑"
// (브라우저 탭·앱 실행마다 한 번. 로그인 여부와 상관없이 어느 화면으로 들어와도 재생)
function playIntro() {
  const KEY = "zg_intro";
  try { if (sessionStorage.getItem(KEY)) return; sessionStorage.setItem(KEY, "1"); } catch {}
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = document.createElement("div");
  el.className = "intro";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `
    <div class="intro-lines">
      <p class="i1">한 잔..</p>
      <p class="i2">너와 나 사이, <b>거리 0</b></p>
    </div>
    <div class="i3">
      <span class="i3-zero"><span class="i3-bar">Bar</span><span class="i3-0">0</span></span><span class="i3-g"><span class="g-en">gap</span><span class="g-ko">갑</span></span>
    </div>
    <span class="intro-skip">탭하면 건너뛰기</span>`;
  document.body.appendChild(el);
  document.body.classList.add("intro-on");
  const end = () => {
    if (!el.isConnected) return;
    el.classList.add("out");
    document.body.classList.remove("intro-on");
    setTimeout(() => el.remove(), 600);
  };
  el.addEventListener("click", end);
  setTimeout(end, 4700);
}

// ───────────────────────── 공용 렌더: 레시피 패널 ─────────────────────────
function recipeHTML(c) {
  const ings = (c.ingredients || []).filter((i) => i.name?.trim());
  const steps = (c.steps || []).filter((s) => s?.trim());
  return `
    <div class="recipe-head">
      <div class="tags">
        ${c.category ? `<span class="tag hot">${esc(c.category)}</span>` : ""}
        ${c.method ? `<span class="tag">${esc(c.method)}</span>` : ""}
        ${c.glass ? `<span class="tag">${esc(c.glass)} 글라스</span>` : ""}
      </div>
      <h1 class="recipe-name">${esc(c.name || "이름 없음")}</h1>
      ${c.nameEn ? `<div class="recipe-en">${esc(c.nameEn)}</div>` : ""}
      ${c.description ? `<p class="recipe-desc">${esc(c.description)}</p>` : ""}
    </div>
    <section class="panel">
      <h3>재료 · Ingredients <span>${ings.length}</span></h3>
      ${ings.length
        ? `<ul class="ing">${ings.map((i) => `<li><span class="nm">${esc(i.name)}</span><span class="dots"></span><span class="amt">${esc(i.amount || "")}</span></li>`).join("")}</ul>`
        : `<p class="no-steps">아직 등록된 재료가 없어요.</p>`}
    </section>
    ${steps.length
      ? `<section class="panel"><h3>만드는 법 · Method</h3><ol class="steps">${steps.map((s) => `<li><span>${esc(s)}</span></li>`).join("")}</ol></section>`
      : ""}
  `;
}

// ───────────────────────── 홈 ─────────────────────────
async function viewHome() {
  const [all, st, sold] = await Promise.all([getAll(), getSettings(), store.orderStats?.() || {}]);
  const peekOn = canPeek(st);
  const CATS = listOf("category", all);
  const counts = Object.fromEntries(CATS.map((c) => [c, all.filter((x) => x.category === c).length]));
  const totalLikes = all.reduce((a, c) => a + (c.likes?.length || 0), 0);
  const names = all.slice(0, 30).map((c) => c.nameEn || c.name);
  // TOP 10 두 가지: 주문 많은 순(기본) · 좋아요 많은 순
  //  모자란 자리는 기본 대표 메뉴 → 그래도 모자라면 메뉴 순서대로
  const FAV = ["m076", "m028", "m086"]; // 기록이 없을 때 1~3위 (에스프레소 마티니, 네그로니, 코스모폴리탄)
  const fill = (ranked) => {
    const top = [];
    for (const c of [...ranked, ...FAV.map((f) => all.find((x) => x.id === f)), ...all]) {
      if (top.length === 10) break;
      if (c && !top.includes(c)) top.push(c);
    }
    return top;
  };
  const byOrder = (a, b) => (a.order || 0) - (b.order || 0);
  const liked = all.filter((c) => c.likes?.length).sort((a, b) => b.likes.length - a.likes.length || byOrder(a, b));
  const ordered = all.filter((c) => sold[c.id] > 0).sort((a, b) => sold[b.id] - sold[a.id] || byOrder(a, b));
  const TOPS = {
    order: { list: fill(ordered), note: ordered.length ? `최근 ${TOP_DAYS}일 주문 많은 순` : "추천 메뉴 · 주문이 쌓이면 순위가 바뀌어요" },
    like: { list: fill(liked), note: liked.length ? "좋아요 많은 순" : "추천 메뉴 · 좋아요가 쌓이면 순위가 바뀌어요" },
  };
  const me = store.user?.uid;
  setView(`
    <section class="hero">
      <div class="hero-copy">
      <span class="hero-eyebrow">Cocktail Bar</span>
      <h1 class="hero-title" aria-label="Bar-0갑"><span class="zero-wrap"><span class="bar">Bar</span><span class="zero">0</span></span><span>갑</span><span class="en">zero gap</span></h1>
      <p class="hero-sub"><span class="hero-line">한잔.. 너와 나 사이 <b>거리 0(Zero)</b></span><span class="hero-line">오늘 기분에 맞는 한잔을 골라보세요!</span><span class="hero-hint">${adminTaps(st) ? "사진을 누르면 레시피가 바로 떠요" : peekOn ? "사진을 꾹 누르면 레시피가 바로 보여요" : "사진을 누르면 레시피가 열려요"}</span></p>
      <div class="hero-stats">
        <span class="stat"><b>${all.length}</b>가지 칵테일</span>
        <span class="stat"><b>${CATS.filter((c) => counts[c]).length}</b>가지 베이스</span>
        <span class="stat"><b>${totalLikes}</b>개의 좋아요</span>
      </div>
      </div>
      <div class="top10" id="top10" aria-label="인기 TOP 10"></div>
    </section>
    <div class="marquee" aria-hidden="true"><div class="marquee-track">${[...names, ...names].map((n) => `<span>${esc(n)}</span>`).join("")}</div></div>
    <div class="toolbar">
      <label class="search">${ICON.search}<input class="input" id="q" type="search" placeholder="이름·재료로 찾기 (예: 진토닉, 깔루아)" value="${esc(filter.q)}" aria-label="검색"></label>
      <div class="chips" id="chips">
        ${["전체", ...CATS.filter((c) => counts[c])].map((c) => `<button class="chip ${filter.cat === c ? "on" : ""}" data-cat="${esc(c)}">${esc(c)}<span class="n">${c === "전체" ? all.length : counts[c]}</span></button>`).join("")}
      </div>
    </div>
    <div class="grid" id="grid"></div>
  `);
  const drawGrid = () => {
    const q = filter.q.trim().toLowerCase();
    const list = all.filter((c) =>
      (filter.cat === "전체" || c.category === filter.cat) &&
      (!q || [c.name, c.nameEn, ...(c.ingredients || []).map((i) => i.name)].join(" ").toLowerCase().includes(q)));
    const me = store.user?.uid;
    $("#grid").innerHTML = list.length
      ? list.map((c, i) => `
        <a class="card${peekOn ? " peekable" : ""}" href="#/c/${encodeURIComponent(c.id)}" data-id="${esc(c.id)}" style="--i:${Math.min(i, 24)}" draggable="false">
          <img src="${esc(c.image || "")}" alt="${esc(c.name)}" loading="lazy" decoding="async" draggable="false">${titleOverlay(c)}
          <div class="card-body">
            <div class="card-text">
              <span class="card-cat">${esc(c.category || "")}</span>
              <span class="card-name">${esc(c.name)}</span>
              ${c.nameEn ? `<span class="card-en">${esc(c.nameEn)}</span>` : ""}
            </div>
            <span class="card-like ${me && c.likes?.includes(me) ? "on" : ""}" role="button" tabindex="0" data-like="${esc(c.id)}" aria-label="좋아요" aria-pressed="${!!(me && c.likes?.includes(me))}">${ICON.heartSm}<b>${c.likes?.length || 0}</b></span>
          </div>
        </a>`).join("")
      : `<div class="empty" style="grid-column:1/-1">찾는 칵테일이 없어요 🍸<br><span class="small">다른 이름이나 재료로 검색해보세요.</span></div>`;
  };
  drawGrid();
  const grid = $("#grid");
  const byId = (id) => all.find((x) => x.id === id);
  // 카드의 하트: 바로 좋아요 (비로그인은 로그인 화면으로)
  const likeFromCard = async (btn) => {
    if (!store.user) return openAuth();
    const c = byId(btn.dataset.like);
    try {
      c.likes = await store.toggleLike(c.id);
      const on = c.likes.includes(store.user.uid);
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-pressed", on);
      $("b", btn).textContent = c.likes.length;
      btn.classList.remove("pop"); void btn.offsetWidth; if (on) { btn.classList.add("pop"); navigator.vibrate?.(8); }
    } catch (e) { toast(e.message); }
  };
  grid.addEventListener("click", (e) => {
    const lk = e.target.closest("[data-like]");
    if (lk) { e.preventDefault(); e.stopPropagation(); return likeFromCard(lk); }
    const card = e.target.closest(".card");
    if (card && adminTaps(st)) { e.preventDefault(); peekRecipe(byId(card.dataset.id)); }
  });
  grid.addEventListener("keydown", (e) => { const lk = e.target.closest("[data-like]"); if (lk && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); likeFromCard(lk); } });
  if (peekOn) onLongPress(grid, ".card", st.holdMs || 450, (card) => peekRecipe(byId(card.dataset.id)));
  const drawTop10 = (tab) => {
    const { list, note } = TOPS[tab];
    $("#top10").innerHTML = `
      <div class="t10-head">
        <b>TOP <span>10</span></b>
        <div class="t10-tabs" role="tablist">
          <button type="button" role="tab" data-t10="order" aria-selected="${tab === "order"}" class="${tab === "order" ? "on" : ""}">주문 많은 순</button>
          <button type="button" role="tab" data-t10="like" aria-selected="${tab === "like"}" class="${tab === "like" ? "on" : ""}">좋아요 많은 순</button>
        </div>
      </div>
      <small class="t10-note">${note}</small>
      <div class="t10-track" id="t10">
        ${list.map((c, i) => `
          <a class="t10-card" href="#/c/${encodeURIComponent(c.id)}" data-id="${esc(c.id)}" draggable="false">
            <img src="${esc(c.image || "")}" alt="${esc(c.name)}" draggable="false" ${i > 2 ? 'loading="lazy"' : ""}>${titleOverlay(c)}
            <span class="t10-rank">${i + 1}</span>
            <span class="t10-info"><b>${esc(c.name)}</b>${tab === "order" && sold[c.id] > 0
              ? `<span class="t10-cnt">${sold[c.id]}잔</span>`
              : `<span class="t10-like ${me && c.likes?.includes(me) ? "on" : ""}">${ICON.heartSm}${c.likes?.length || 0}</span>`}</span>
          </a>`).join("")}
      </div>
      <div class="t10-dots" id="t10dots">${list.map((_, i) => `<button type="button" aria-label="${i + 1}위" data-i="${i}"></button>`).join("")}</div>`;
    setupTop10(byId, st, peekOn);
  };
  drawTop10("order");
  $("#top10").addEventListener("click", (e) => {
    const t = e.target.closest("[data-t10]");
    if (t && !t.classList.contains("on")) drawTop10(t.dataset.t10);
  });
  $("#q").addEventListener("input", (e) => { filter.q = e.target.value; drawGrid(); });
  $$("#chips .chip").forEach((b) => b.addEventListener("click", () => {
    filter.cat = b.dataset.cat;
    $$("#chips .chip").forEach((x) => x.classList.toggle("on", x === b));
    drawGrid();
  }));
}

// TOP 10 가로 슬라이드: 가운데 카드를 크게, 몇 초마다 다음 카드로 스르륵
function setupTop10(byId, st, peekOn) {
  const track = $("#t10"), dots = $$("#t10dots button");
  if (!track) return;
  const cards = $$(".t10-card", track);
  let cur = 0;
  const update = () => {
    const mid = track.scrollLeft + track.clientWidth / 2;
    const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : cards[0].offsetWidth; // 카드 사이 간격(겹친 만큼 짧음)
    let best = 0, bestD = Infinity;
    cards.forEach((c, i) => {
      const d = Math.max(-2.2, Math.min(2.2, (c.offsetLeft + c.offsetWidth / 2 - mid) / step)); // 가운데로부터 카드 몇 장 거리 (왼쪽 −, 오른쪽 +)
      c.style.setProperty("--d", d.toFixed(3));
      c.style.setProperty("--k", Math.abs(d).toFixed(3));
      c.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
      if (Math.abs(d) < bestD) { bestD = Math.abs(d); best = i; }
    });
    if (best !== cur || !dots[cur].classList.contains("on")) { cur = best; dots.forEach((b, i) => b.classList.toggle("on", i === cur)); }
  };
  let raf = 0;
  track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
  const goTo = (i) => { const c = cards[i]; track.scrollTo({ left: c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2, behavior: "smooth" }); };
  dots.forEach((b) => b.addEventListener("click", () => { goTo(+b.dataset.i); pause(); }));
  // 자동 넘김: 손대면 잠시 멈췄다가 다시
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer = null, idleT = null;
  const tick = () => { if (!track.isConnected) return stop(); if (document.hidden || document.body.classList.contains("sheet-open")) return; goTo((cur + 1) % cards.length); };
  const start = () => { if (reduce || timer) return; timer = setInterval(tick, 3200); };
  const stop = () => { clearInterval(timer); timer = null; };
  const pause = () => { stop(); clearTimeout(idleT); idleT = setTimeout(start, 6000); };
  ["pointerdown", "touchstart", "wheel"].forEach((ev) => track.addEventListener(ev, pause, { passive: true }));
  // 관리자 한 번 탭 → 레시피, 꾹 누르기 → 레시피
  track.addEventListener("click", (e) => {
    const card = e.target.closest(".t10-card");
    if (card && adminTaps(st)) { e.preventDefault(); peekRecipe(byId(card.dataset.id)); }
  });
  if (peekOn) onLongPress(track, ".t10-card", st.holdMs || 450, (card) => peekRecipe(byId(card.dataset.id)));
  requestAnimationFrame(() => { goTo(0); update(); start(); });
}

// ───────────────────────── 상세 ─────────────────────────
async function viewDetail(id) {
  const c = (await getAll()).find((x) => x.id === id) || (await store.get(id));
  if (!c) return setView(`<a class="back" href="#/">${ICON.back} 메뉴로</a><div class="empty">메뉴를 찾을 수 없어요.</div>`);
  const u = store.user;
  const liked = () => !!(u && c.likes?.includes(u.uid));
  setView(`
    <a class="back" href="#/">${ICON.back} 전체 메뉴</a>
    <article class="detail">
      <div class="photo"><img src="${esc(c.image || "")}" alt="${esc(c.name)}">${titleOverlay(c)}<div class="photo-glow"></div>
        <button class="like-fab ${liked() ? "on" : ""}" id="likeBtn" aria-pressed="${liked()}" aria-label="좋아요">${ICON.heart}<b id="likeN">${c.likes?.length || 0}</b></button>
      </div>
      <div class="recipe">
        ${recipeHTML(c)}
        ${canOrder(u) ? `<button class="btn btn-primary btn-order" id="orderBtn">주문하기</button>` : ""}
        <div class="actions">
          <button class="btn" id="shareBtn">${ICON.share} 공유</button>
          ${u?.isAdmin ? `<a class="btn btn-ghost" href="#/admin/edit/${encodeURIComponent(c.id)}">레시피 수정</a><button class="btn btn-ghost btn-del" id="delMenu">메뉴 삭제</button>` : ""}
        </div>
        <section class="panel" id="comments">
          <h3>한 줄 후기 · Comments <span id="cmN"></span></h3>
          ${u
            ? `<form class="cm-form" id="cmForm">
                 <div class="cm-row">
                   <textarea class="textarea" name="text" maxlength="100" rows="1" placeholder="이 칵테일 어땠나요? (100자 이내)" required></textarea>
                   <button class="btn btn-primary" type="submit">등록</button>
                 </div>
                 <div class="cm-count"><span id="cmLen">0</span>/100</div>
               </form>`
            : `<div class="login-nudge"><span>로그인하면 좋아요와 한 줄 후기를 남길 수 있어요.</span><button class="btn btn-sm btn-primary" id="nudgeLogin">로그인</button></div>`}
          <ul class="cm-list" id="cmList"><li class="muted small">불러오는 중…</li></ul>
        </section>
      </div>
    </article>
  `);
  window.scrollTo({ top: 0 });

  $("#nudgeLogin")?.addEventListener("click", () => openAuth());
  $("#delMenu")?.addEventListener("click", () => deleteMenu(c, "#/"));
  $("#orderBtn")?.addEventListener("click", () => orderSheet(c));
  $("#likeBtn").addEventListener("click", async (e) => {
    if (!store.user) return openAuth();
    const btn = e.currentTarget;
    try {
      c.likes = await store.toggleLike(c.id);
      btn.classList.toggle("on", liked());
      btn.setAttribute("aria-pressed", liked());
      btn.classList.remove("pop"); void btn.offsetWidth; if (liked()) { btn.classList.add("pop"); navigator.vibrate?.(8); }
      $("#likeN").textContent = c.likes.length;
    } catch (err) { toast(err.message); }
  });
  $("#shareBtn").addEventListener("click", async () => {
    const url = location.href;
    try {
      if (navigator.share) await navigator.share({ title: `${c.name} · Bar-0갑`, url });
      else { await navigator.clipboard.writeText(url); toast("링크를 복사했어요"); }
    } catch {}
  });

  const drawComments = async () => {
    let list = [];
    try { list = await store.comments(c.id); } catch (e) { toast(e.message); }
    const me = store.user;
    $("#cmN").textContent = list.length;
    $("#cmList").innerHTML = list.length
      ? list.map((m) => `
        <li class="cm">
          <span class="avatar">${initial(m.name)}</span>
          <div><div class="cm-meta"><b>${esc(m.name)}</b>${timeAgo(m.createdAt)}</div><p class="cm-text">${esc(m.text)}</p></div>
          ${me && (me.isAdmin || me.uid === m.uid) ? `<button class="icon-btn" data-del="${esc(m.id)}" aria-label="댓글 삭제">${ICON.x}</button>` : "<span></span>"}
        </li>`).join("")
      : `<li class="muted small" style="padding:8px 0">첫 번째 후기를 남겨주세요 ✨</li>`;
    $$("[data-del]", $("#cmList")).forEach((b) => b.addEventListener("click", async () => {
      if (!confirm("이 댓글을 삭제할까요?")) return;
      try { await store.removeComment(c.id, b.dataset.del); drawComments(); } catch (e) { toast(e.message); }
    }));
  };
  drawComments();

  const form = $("#cmForm");
  if (form) {
    const ta = $("textarea", form);
    ta.addEventListener("input", () => { $("#cmLen").textContent = ta.value.length; });
    ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const text = ta.value.replace(/\s+/g, " ").trim().slice(0, 100);
      if (!text) return;
      const btn = $("button", form);
      btn.disabled = true;
      try { await store.addComment(c.id, text); ta.value = ""; $("#cmLen").textContent = 0; await drawComments(); toast("후기를 남겼어요"); }
      catch (err) { toast(err.message); }
      finally { btn.disabled = false; }
    });
  }
}

// ───────────────────────── 관리자: 목록 ─────────────────────────
function adminGuard() {
  if (store.user?.isAdmin) return true;
  setView(`
    <div class="empty">
      <h2 style="margin:0 0 8px">관리자 전용 페이지예요</h2>
      <p class="muted">${store.user ? "이 계정에는 관리자 권한이 없어요." : "관리자 계정으로 로그인해주세요."}</p>
      ${store.user ? "" : `<button class="btn btn-primary" id="gLogin">로그인</button>`}
    </div>`);
  $("#gLogin")?.addEventListener("click", () => openAuth());
  return false;
}

// ── 관리자: 회원 목록 ──
async function viewMembers() {
  if (!adminGuard()) return;
  let sort = "seen", q = "", list = null;
  const when = (ms) => {
    if (!ms) return "-";
    const d = new Date(ms), now = new Date();
    const t = hhmm(ms);
    if (d.toDateString() === now.toDateString()) return `오늘 ${t}`;
    if (new Date(now - 86400000).toDateString() === d.toDateString()) return `어제 ${t}`;
    return `${d.getFullYear() !== now.getFullYear() ? d.getFullYear() + "." : ""}${d.getMonth() + 1}/${d.getDate()} ${t}`;
  };
  const PROV = { "google.com": "구글", password: "이메일", "apple.com": "애플" };
  setView(`
    <a class="back" href="#/admin">${ICON.back} 메뉴 관리</a>
    <div class="page-head">
      <h1>회원 목록<em>members</em></h1>
      <p class="muted small" style="margin:0;width:100%" id="mSum">불러오는 중…</p>
    </div>
    <div class="o-stats" id="mStats"></div>
    <div class="toolbar" style="position:static;background:none;padding:0;margin:0 0 10px">
      <label class="search">${ICON.search}<input class="input" id="mq" type="search" placeholder="이름·이메일 검색"></label>
    </div>
    <div class="o-period" id="mSort">
      ${[["seen", "최근 접속순"], ["new", "최근 가입순"], ["orders", "주문 많은 순"], ["name", "이름순"]].map(([k, l]) => `<button type="button" data-s="${k}" class="${k === sort ? "on" : ""}">${l}</button>`).join("")}
    </div>
    <div id="mList" class="mlist"></div>
    <p class="small muted" style="margin-top:14px">'최근 접속'은 앱을 열어 둔 상태로 마지막으로 활동한 시각(약 1시간 단위)이에요. 로그인 없이 둘러본 손님은 목록에 없어요.</p>`);
  const draw = () => {
    const box = $("#mList");
    if (!box || !list) return;
    const now = Date.now(), DAY = 86400000;
    const seen = (m) => (m.dev ? 0 : Math.max(m.lastSeen, m.lastSignIn)); // 개발자 접속 기록은 표시·집계·정렬에서 제외
    $("#mStats").innerHTML = [["전체 회원", list.length, "sum"], ["승인 대기", list.filter((m) => !m.approved).length, "new"], ["오늘 접속", list.filter((m) => seen(m) >= bizStart()).length, "making"], ["7일 내 접속", list.filter((m) => seen(m) >= now - 7 * DAY).length, "done"]]
      .map(([l, n, k]) => `<div class="o-stat st-${k}"><b>${n}</b><span>${l}</span></div>`).join("");
    const k = q.trim().toLowerCase();
    const rows = list.filter((m) => !k || (m.name + " " + m.email).toLowerCase().includes(k)).sort((a, b) =>
      // 승인 대기 회원은 항상 맨 위
      (a.approved - b.approved) ||
      (sort === "new" ? b.createdAt - a.createdAt : sort === "orders" ? b.cups - a.cups || seen(b) - seen(a) : sort === "name" ? (a.name || a.email).localeCompare(b.name || b.email, "ko") : seen(b) - seen(a)));
    $("#mSum").textContent = `${list.length}명 · ${k ? `검색 결과 ${rows.length}명` : "Firebase 로그인 기록 기준"}`;
    box.innerHTML = rows.length ? rows.map((m) => `
      <div class="mcard${m.disabled ? " off" : ""}${m.approved ? "" : " wait"}">
        <span class="m-av">${esc((m.name || m.email || "?").trim().charAt(0).toUpperCase())}</span>
        <div class="m-body">
          <div class="m-top"><b>${esc(m.name || "(이름 없음)")}</b>${m.dev ? `<span class="m-tag adm">개발자</span>` : m.admin ? `<span class="m-tag adm">관리자</span>` : ""}<span class="m-tag">${PROV[m.provider] || esc(m.provider)}</span>${m.disabled ? `<span class="m-tag">정지</span>` : ""}${m.approved ? "" : `<span class="m-tag wait">승인 대기</span>`}</div>
          <div class="m-mail">${esc(m.email)}</div>
          <dl class="m-meta">
            ${m.dev ? "" : `<div><dt>최근 접속</dt><dd>${when(seen(m))} <small>(${timeAgo(seen(m))})</small></dd></div>
            <div><dt>마지막 로그인</dt><dd>${when(m.lastSignIn)}</dd></div>`}
            <div><dt>가입</dt><dd>${when(m.createdAt)}</dd></div>
            <div><dt>주문</dt><dd>${m.orders ? `${m.orders}건 · ${m.cups}잔 <small>(최근 ${when(m.lastOrder)})</small>` : "없음"}</dd></div>
          </dl>
          ${m.admin ? "" : m.approved
            ? `<div class="m-btns"><button class="btn btn-sm btn-ghost" data-appr="0" data-uid="${esc(m.uid)}">승인 취소</button></div>`
            : `<div class="m-btns"><button class="btn btn-sm btn-primary" data-appr="1" data-uid="${esc(m.uid)}">승인</button></div>`}
        </div>
      </div>`).join("") : `<div class="empty">${k ? "검색 결과가 없어요." : "아직 가입한 회원이 없어요."}</div>`;
  };
  $("#mSort").addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (!b) return; sort = b.dataset.s; $$("#mSort button").forEach((x) => x.classList.toggle("on", x === b)); draw(); });
  $("#mq").addEventListener("input", (e) => { q = e.target.value; draw(); });
  $("#mList").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-appr]");
    if (!b) return;
    const m = list.find((x) => x.uid === b.dataset.uid);
    const on = b.dataset.appr === "1";
    if (!on && !confirm(`${m.name || m.email} 님의 승인을 취소할까요?\n다시 승인할 때까지 주문·좋아요·후기를 쓸 수 없어요.`)) return;
    b.disabled = true;
    try { await store.setMemberApproved(m.uid, on); m.approved = on; toast(on ? `${m.name || m.email} 님을 승인했어요` : "승인을 취소했어요"); draw(); }
    catch (err) { toast(err.message); b.disabled = false; }
  });
  try { list = await store.listMembers(); draw(); }
  catch (e) { const b = $("#mList"); if (b) { b.innerHTML = `<div class="empty">회원 목록을 불러오지 못했어요.<br><small class="muted">${esc(e.message)}</small></div>`; $("#mSum").textContent = ""; } }
}

async function viewAdmin() {
  if (!adminGuard()) return;
  const [all, st] = await Promise.all([getAll(true), getSettings(true)]);
  const opt = (name, val, label, cur) => `<button type="button" class="${String(cur) === String(val) ? "on" : ""}" data-set="${name}" data-val="${val}">${label}</button>`;
  setView(`
    <div class="page-head">
      <h1>메뉴 관리<em>admin</em></h1>
      <div class="actions">
        <a class="btn btn-primary" href="#/admin/new">${ICON.camera} 새 메뉴 추가</a>
        <a class="btn" href="qr.html">${ICON.qr} QR 출력</a>
        <a class="btn" href="#/admin/members">👥 회원 목록</a>
      </div>
    </div>
    ${all.length === 0 ? `
      <div class="empty" style="margin-bottom:18px">
        <p>아직 등록된 메뉴가 없어요.</p>
        <button class="btn btn-primary" id="seedBtn">기본 메뉴 89종 불러오기</button>
      </div>` : ""}
    <section class="ed-section settings" id="settings">
      <h3 class="set-title">메뉴 사진 동작 설정 <span class="muted small">손님 화면에 바로 적용돼요</span></h3>
      <div class="set-row">
        <div><b>사진 꾹 눌러 레시피 미리보기</b><p>누가 볼 수 있을지 정해요</p></div>
        <div class="seg seg-4">${opt("peek", "all", "모두", st.peek)}${opt("peek", "members", "회원만", st.peek)}${opt("peek", "admin", "관리자만", st.peek)}${opt("peek", "off", "끄기", st.peek)}</div>
      </div>
      <div class="set-row">
        <div><b>누르고 있는 시간</b><p>짧을수록 빨리 떠요</p></div>
        <div class="seg seg-3">${opt("holdMs", 300, "짧게", st.holdMs)}${opt("holdMs", 450, "보통", st.holdMs)}${opt("holdMs", 800, "길게", st.holdMs)}</div>
      </div>
      <div class="set-row">
        <div><b>관리자는 한 번 탭해도 레시피 바로 보기</b><p>관리자로 로그인했을 때만 적용</p></div>
        <div class="seg seg-2">${opt("adminTap", true, "켜기", st.adminTap)}${opt("adminTap", false, "끄기", st.adminTap)}</div>
      </div>
    </section>
    <section class="ed-section settings" id="lists">
      <h3 class="set-title">선택 목록 관리 <span class="muted small">메뉴 편집 화면의 드롭다운 항목</span></h3>
      <div id="listsBody"></div>
    </section>
    <div class="toolbar" style="position:static;background:none">
      <label class="search">${ICON.search}<input class="input" id="aq" type="search" placeholder="메뉴 검색"></label>
    </div>
    <div class="admin-list" id="alist"></div>
    <div style="margin-top:28px;display:flex;gap:10px;flex-wrap:wrap">
      ${all.length ? `<button class="btn btn-ghost btn-sm" id="resetBtn">기본 메뉴로 되돌리기</button>` : ""}
    </div>
  `);
  const draw = (q = "") => {
    q = q.trim().toLowerCase();
    const list = all.filter((c) => !q || `${c.name} ${c.nameEn}`.toLowerCase().includes(q));
    $("#alist").innerHTML = list.map((c) => `
      <div class="arow">
        <img src="${esc(c.image || "")}" alt="" loading="lazy">
        <div class="t"><b>${esc(c.name)}</b><span>${esc(c.category || "")} · 재료 ${c.ingredients?.length || 0} · 단계 ${(c.steps || []).filter(Boolean).length}</span></div>
        <span class="likes">♥ ${c.likes?.length || 0}</span>
        <div class="btns">
          <a class="btn btn-sm" href="#/admin/edit/${encodeURIComponent(c.id)}">수정</a>
          <button class="btn btn-sm btn-danger" data-del="${esc(c.id)}">삭제</button>
        </div>
      </div>`).join("") || `<div class="empty">검색 결과가 없어요.</div>`;
    $$("[data-del]", $("#alist")).forEach((b) => b.addEventListener("click", async () => {
      const c = all.find((x) => x.id === b.dataset.del);
      if (await deleteMenu(c, "#/admin")) { all.splice(all.indexOf(c), 1); draw($("#aq").value); }
    }));
  };
  draw();
  $("#aq").addEventListener("input", (e) => draw(e.target.value));
  const drawLists = () => {
    $("#listsBody").innerHTML = ["category", "method", "glass"].map((k) => {
      const mine = settings?.lists?.[k] || LIST_DEFAULTS[k];
      return `<div class="list-row"><b>${LIST_LABEL[k]}</b><div class="opt-chips">${mine.map((v, i) => `<span class="opt-chip">${esc(v)}<button type="button" data-lk="${k}" data-li="${i}" aria-label="${esc(v)} 빼기">${ICON.x}</button></span>`).join("")}<button type="button" class="opt-add" data-ladd="${k}">+ 추가</button></div></div>`;
    }).join("") + `<p class="small muted" style="margin:10px 0 0">목록에서 빼도 이미 그 값을 쓰는 메뉴는 그대로 유지돼요.</p>`;
  };
  drawLists();
  $("#lists").addEventListener("click", async (e) => {
    const add = e.target.closest("[data-ladd]");
    if (add) { if (await askNewOption(add.dataset.ladd)) drawLists(); return; }
    const del = e.target.closest("[data-lk]");
    if (!del) return;
    const k = del.dataset.lk;
    const mine = [...(settings?.lists?.[k] || LIST_DEFAULTS[k])];
    const v = mine[+del.dataset.li];
    if (!confirm(`${LIST_LABEL[k]} 목록에서 '${v}'을(를) 뺄까요?`)) return;
    mine.splice(+del.dataset.li, 1);
    try { await saveLists(k, mine); drawLists(); toast("목록에서 뺐어요"); } catch (err) { toast(err.message); }
  });
  $("#settings").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-set]");
    if (!b || b.classList.contains("on")) return;
    const k = b.dataset.set;
    const v = k === "holdMs" ? Number(b.dataset.val) : k === "adminTap" ? b.dataset.val === "true" : b.dataset.val;
    const next = { ...st, [k]: v };
    $$(`[data-set="${k}"]`).forEach((x) => x.classList.toggle("on", x === b));
    try { await store.saveSettings(next); Object.assign(st, next); settings = { ...next }; toast("설정을 저장했어요"); }
    catch (err) { toast(err.message); $$(`[data-set="${k}"]`).forEach((x) => x.classList.toggle("on", String(x.dataset.val) === String(st[k]))); }
  });
  const seed = async (msg) => {
    if (!confirm(msg)) return;
    try { await store.resetToSeed(); cache = null; toast("기본 메뉴를 불러왔어요"); viewAdmin(); } catch (e) { toast(e.message); }
  };
  $("#seedBtn")?.addEventListener("click", () => seed("PPT에서 가져온 기본 메뉴 89종을 등록할까요?"));
  $("#resetBtn")?.addEventListener("click", () => seed("기본 메뉴 89종을 처음 상태로 덮어쓸까요? (직접 추가한 메뉴는 유지되고, 기본 메뉴의 수정 내용과 좋아요는 초기화돼요)"));
}

// ───────────────────────── 관리자: 편집기 ─────────────────────────
async function processPhoto(file) {
  const bmp = await new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = () => rej(new Error("이미지를 읽을 수 없어요."));
    img.src = URL.createObjectURL(file);
  });
  const W = 900, H = 1200; // 3:4 세로 비율로 가운데 자르기
  const r = Math.max(W / bmp.naturalWidth, H / bmp.naturalHeight);
  const sw = W / r, sh = H / r;
  const sx = (bmp.naturalWidth - sw) / 2, sy = (bmp.naturalHeight - sh) / 2;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  cv.getContext("2d").drawImage(bmp, sx, sy, sw, sh, 0, 0, W, H);
  URL.revokeObjectURL(bmp.src);
  let q = 0.82, url = cv.toDataURL("image/jpeg", q);
  while (url.length > 650_000 && q > 0.4) { q -= 0.08; url = cv.toDataURL("image/jpeg", q); }
  return url;
}

function parseBulk(text) {
  return text.split(/\n|,|·/).map((l) => l.trim()).filter(Boolean).map((l) => {
    const m = l.match(/^(.+?)\s*[:\-–]?\s*((?:\d+(?:[.,]\d+)?|\d+\/\d+|[¼½¾])\s*(?:ml|mL|ML|oz|cl|dash|대시|티스푼|tsp|g|%|개|조각|방울|잔)?|가득|반개|한개|약간|조금|적당량|9부)$/i);
    return m ? { name: m[1].trim(), amount: m[2].replace(/(\d)\s*(ml|oz|cl|dash|g)/i, "$1 $2").replace(/mL|ML/, "ml").trim() } : { name: l, amount: "" };
  });
}

async function viewEditor(id) {
  if (!adminGuard()) return;
  const [all] = await Promise.all([getAll(), getSettings()]);
  const orig = id ? all.find((x) => x.id === id) || (await store.get(id)) : null;
  if (id && !orig) return setView(`<div class="empty">메뉴를 찾을 수 없어요.</div>`);
  const d = orig
    ? JSON.parse(JSON.stringify({ name: orig.name, nameEn: orig.nameEn || "", category: orig.category || listOf("category")[0], method: orig.method || "", glass: orig.glass || "", image: orig.image || "", showTitle: !!orig.showTitle, description: orig.description || "", ingredients: orig.ingredients?.length ? orig.ingredients : [{ name: "", amount: "" }], steps: orig.steps || [] }))
    : { name: "", nameEn: "", category: listOf("category")[0], method: "", glass: "", image: "", showTitle: true, description: "", ingredients: [{ name: "", amount: "" }, { name: "", amount: "" }], steps: [] };
  const ingNames = [...new Set(all.flatMap((c) => (c.ingredients || []).map((i) => i.name)).filter(Boolean))].sort((a, b) => a.localeCompare(b, "ko"));
  let dirty = false;

  setView(`
    <a class="back" href="#/admin">${ICON.back} 메뉴 관리</a>
    <div class="page-head"><h1>${orig ? "레시피 수정" : "새 메뉴 추가"}<em>${orig ? "edit" : "new"}</em></h1></div>
    <datalist id="ingList">${ingNames.map((n) => `<option value="${esc(n)}">`).join("")}</datalist>
    <div class="editor">
      <div class="ed-col">
        <section class="ed-section">
          <h3><span class="num">1</span>사진<span class="sub">세로 3:4로 자동 맞춤</span></h3>
          <div class="shot">
            <div class="shot-prev" id="shotPrev"></div>
            <div class="shot-btns">
              <label class="btn btn-primary">${ICON.camera} 사진 찍기<input type="file" accept="image/*" capture="environment" id="camIn"></label>
              <label class="btn">${ICON.image} 앨범에서 선택<input type="file" accept="image/*" id="fileIn"></label>
              <span class="small muted">휴대폰에서는 카메라가 바로 열려요.</span>
              <label class="switch"><input type="checkbox" id="showTitle" ${d.showTitle ? "checked" : ""}><span class="sw" aria-hidden="true"></span><span><b>사진 가운데 이름 표시</b><small>사진에 이미 이름이 적혀 있으면 꺼주세요</small></span></label>
            </div>
          </div>
        </section>

        <section class="ed-section">
          <h3><span class="num">2</span>기본 정보</h3>
          <div class="row2">
            <label class="field"><span>이름 (한글) *</span><input class="input" data-k="name" value="${esc(d.name)}" placeholder="예: 모스코 뮬" maxlength="40"></label>
            <label class="field"><span>영문 이름</span><input class="input" data-k="nameEn" value="${esc(d.nameEn)}" placeholder="Moscow Mule" maxlength="60"></label>
          </div>
          <div class="row2">
            <label class="field"><span>베이스</span><select class="select" data-k="category">${optionsHTML("category", d.category)}</select></label>
            <label class="field"><span>기법</span><select class="select" data-k="method">${optionsHTML("method", d.method, "선택 안 함")}</select></label>
          </div>
          <div class="row2">
            <label class="field"><span>글라스</span><select class="select" data-k="glass">${optionsHTML("glass", d.glass, "선택 안 함")}</select></label>
            <span></span>
          </div>
          <label class="field"><span>한 줄 소개</span><textarea class="textarea" data-k="description" maxlength="200" placeholder="예: 생강의 알싸함과 라임의 상큼함이 어우러진 클래식">${esc(d.description)}</textarea></label>
        </section>

        <section class="ed-section">
          <h3><span class="num">3</span>재료<span class="sub">오른쪽 레시피에 바로 반영돼요</span></h3>
          <div class="ing-ed" id="ingEd"></div>
          <div class="quick" id="amtChips" title="선택한 줄의 용량에 넣기">${AMOUNT_CHIPS.map((a) => `<button type="button" data-amt="${esc(a)}">${esc(a)}</button>`).join("")}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm" id="addIng">+ 재료 추가</button>
          </div>
          <details class="bulk">
            <summary>여러 줄 한 번에 붙여넣기</summary>
            <textarea class="textarea" id="bulkTa" placeholder="한 줄에 하나씩&#10;보드카 45ml&#10;라임 반개&#10;진저비어 가득"></textarea>
            <div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="btn btn-sm" id="bulkAdd">아래에 추가</button><button type="button" class="btn btn-sm btn-ghost" id="bulkReplace">전체 바꾸기</button></div>
          </details>
        </section>

        <section class="ed-section">
          <h3><span class="num">4</span>만드는 법<span class="sub">선택 사항</span></h3>
          <div class="ing-ed" id="stepEd"></div>
          <div class="quick" id="stepTpl">${STEP_TEMPLATES.map((t) => `<button type="button">+ ${esc(t)}</button>`).join("")}</div>
          <div><button type="button" class="btn btn-sm" id="addStep">+ 단계 추가</button></div>
        </section>
      </div>

      <aside class="ed-preview">
        <span class="label">미리보기 · 손님에게 보이는 화면</span>
        <div class="recipe" id="preview"></div>
      </aside>
    </div>
    <div class="save-bar">
      ${orig ? `<button class="btn btn-ghost btn-del" id="delMenu">삭제</button>` : ""}
      <a class="btn btn-ghost" href="#/admin">취소</a>
      <button class="btn btn-primary" id="saveBtn">${orig ? "변경사항 저장" : "메뉴 등록"}</button>
    </div>
  `);

  let focusRow = 0;
  const drawShot = () => { $("#shotPrev").innerHTML = d.image ? `<img src="${esc(d.image)}" alt="">${titleOverlay(d)}` : "사진을<br>추가해주세요"; };
  const preview = () => { $("#preview").innerHTML = recipeHTML(d); drawShot(); };
  const touch = () => { dirty = true; preview(); };

  const drawIngs = () => {
    $("#ingEd").innerHTML = d.ingredients.map((it, i) => `
      <div class="ing-row" data-i="${i}">
        <span class="grip">${i + 1}</span>
        <input class="input" data-f="name" list="ingList" value="${esc(it.name)}" placeholder="재료 (예: 보드카)">
        <input class="input" data-f="amount" value="${esc(it.amount)}" placeholder="용량 (예: 45 ml)">
        <div class="ops">
          <button type="button" class="icon-btn up" data-op="up" aria-label="위로" ${i === 0 ? "disabled" : ""}>${ICON.up}</button>
          <button type="button" class="icon-btn down" data-op="down" aria-label="아래로" ${i === d.ingredients.length - 1 ? "disabled" : ""}>${ICON.down}</button>
          <button type="button" class="icon-btn" data-op="del" aria-label="삭제">${ICON.x}</button>
        </div>
      </div>`).join("");
    $$(".ing-row", $("#ingEd")).forEach((row) => {
      const i = +row.dataset.i;
      $$("input", row).forEach((inp) => {
        inp.addEventListener("input", () => { d.ingredients[i][inp.dataset.f] = inp.value; touch(); });
        inp.addEventListener("focus", () => { focusRow = i; });
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter" && !e.isComposing) {
            e.preventDefault();
            if (inp.dataset.f === "name") $('[data-f="amount"]', row).focus();
            else { d.ingredients.splice(i + 1, 0, { name: "", amount: "" }); drawIngs(); touch(); $(`.ing-row[data-i="${i + 1}"] [data-f="name"]`).focus(); }
          }
        });
      });
      $$("[data-op]", row).forEach((b) => b.addEventListener("click", () => {
        const op = b.dataset.op;
        if (op === "del") d.ingredients.splice(i, 1);
        if (op === "up") [d.ingredients[i - 1], d.ingredients[i]] = [d.ingredients[i], d.ingredients[i - 1]];
        if (op === "down") [d.ingredients[i + 1], d.ingredients[i]] = [d.ingredients[i], d.ingredients[i + 1]];
        if (!d.ingredients.length) d.ingredients.push({ name: "", amount: "" });
        drawIngs(); touch();
      }));
    });
  };
  const drawSteps = () => {
    $("#stepEd").innerHTML = d.steps.length
      ? d.steps.map((s, i) => `
        <div class="step-row" data-i="${i}">
          <span class="n">${i + 1}</span>
          <textarea class="textarea" rows="1" placeholder="예: 셰이커에 얼음과 재료를 넣고 흔든다">${esc(s)}</textarea>
          <div class="ops" style="display:flex;gap:4px;margin-top:6px">
            <button type="button" class="icon-btn" data-op="up" aria-label="위로" ${i === 0 ? "disabled" : ""}>${ICON.up}</button>
            <button type="button" class="icon-btn" data-op="del" aria-label="삭제">${ICON.x}</button>
          </div>
        </div>`).join("")
      : `<p class="small muted" style="margin:0">아래 자주 쓰는 문장을 눌러 빠르게 추가할 수 있어요.</p>`;
    $$(".step-row", $("#stepEd")).forEach((row) => {
      const i = +row.dataset.i;
      $("textarea", row).addEventListener("input", (e) => { d.steps[i] = e.target.value; touch(); });
      $$("[data-op]", row).forEach((b) => b.addEventListener("click", () => {
        if (b.dataset.op === "del") d.steps.splice(i, 1);
        else [d.steps[i - 1], d.steps[i]] = [d.steps[i], d.steps[i - 1]];
        drawSteps(); touch();
      }));
    });
  };
  drawIngs(); drawSteps(); preview();

  $$("[data-k]").forEach((el) => el.addEventListener(el.tagName === "SELECT" ? "change" : "input", async () => {
    if (el.value === "__new") {
      const k = el.dataset.k;
      const v = await askNewOption(k);
      if (v) d[k] = v;
      el.innerHTML = optionsHTML(k, d[k], k === "category" ? "" : "선택 안 함");
      el.value = d[k] || "";
      touch();
      return;
    }
    d[el.dataset.k] = el.value; touch();
  }));
  $("#showTitle").addEventListener("change", (e) => { d.showTitle = e.target.checked; touch(); });
  $("#delMenu")?.addEventListener("click", async () => { const was = dirty; dirty = false; if (!(await deleteMenu(orig, "#/admin"))) dirty = was; });
  $("#addIng").addEventListener("click", () => {
    d.ingredients.push({ name: "", amount: "" }); drawIngs(); touch();
    $(`.ing-row[data-i="${d.ingredients.length - 1}"] [data-f="name"]`).focus();
  });
  $$("#amtChips [data-amt]").forEach((b) => b.addEventListener("mousedown", (e) => e.preventDefault()));
  $$("#amtChips [data-amt]").forEach((b) => b.addEventListener("click", () => {
    const i = Math.min(focusRow, d.ingredients.length - 1);
    d.ingredients[i].amount = b.dataset.amt; drawIngs(); touch();
    const next = d.ingredients[i + 1] ? i + 1 : i;
    $(`.ing-row[data-i="${next}"] [data-f="name"]`)?.focus();
  }));
  const bulk = (replace) => {
    const rows = parseBulk($("#bulkTa").value);
    if (!rows.length) return toast("붙여넣을 내용을 입력해주세요");
    const kept = replace ? [] : d.ingredients.filter((x) => x.name.trim() || x.amount.trim());
    d.ingredients = [...kept, ...rows];
    $("#bulkTa").value = ""; drawIngs(); touch(); toast(`재료 ${rows.length}개를 넣었어요`);
  };
  $("#bulkAdd").addEventListener("click", () => bulk(false));
  $("#bulkReplace").addEventListener("click", () => bulk(true));
  $("#addStep").addEventListener("click", () => { d.steps.push(""); drawSteps(); touch(); $$("#stepEd textarea").at(-1)?.focus(); });
  $$("#stepTpl button").forEach((b, i) => b.addEventListener("click", () => { d.steps.push(STEP_TEMPLATES[i]); drawSteps(); touch(); }));

  const onFile = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    $("#shotPrev").innerHTML = "처리 중…";
    try {
      d.image = await processPhoto(f);
      touch();
    } catch (err) { toast(err.message); drawShot(); }
    e.target.value = "";
  };
  $("#camIn").addEventListener("change", onFile);
  $("#fileIn").addEventListener("change", onFile);

  $("#saveBtn").addEventListener("click", async () => {
    const data = {
      ...d,
      name: d.name.trim(), nameEn: d.nameEn.trim(), description: d.description.trim(),
      ingredients: d.ingredients.map((x) => ({ name: x.name.trim(), amount: x.amount.trim() })).filter((x) => x.name),
      steps: d.steps.map((s) => s.trim()).filter(Boolean),
    };
    if (!data.name) return toast("칵테일 이름을 입력해주세요");
    if (!data.image) return toast("사진을 추가해주세요");
    if (!data.ingredients.length) return toast("재료를 하나 이상 입력해주세요");
    if (orig) data.id = orig.id;
    const btn = $("#saveBtn");
    btn.disabled = true;
    try {
      const newId = await store.save(data);
      cache = null; dirty = false;
      toast(orig ? "저장했어요" : "새 메뉴를 등록했어요 🍸");
      location.hash = `#/c/${encodeURIComponent(newId)}`;
    } catch (e) { toast(e.message); btn.disabled = false; }
  });

  window.onbeforeunload = () => (dirty ? true : undefined);
  viewEditor.isDirty = () => dirty;
}

// ───────────────────────── 주문 ─────────────────────────
// 손님: 메뉴에서 주문 → '내 주문'에서 상태 확인
// 관리자: 앱을 켜 둔 동안 새 주문이 오면 소리·진동·배너로 알림, '오늘 주문'에서 처리
const ORDER_LABEL = { new: "접수됨", making: "만드는 중", done: "완료", canceled: "취소됨" };
const BIZ_CUTOFF_HOUR = 6; // 영업일 기준: 오전 6시에 '오늘'이 바뀜 (새벽 주문도 전날 영업일로)
const canOrder = (u = store.user) => !u?.isAdmin; // 관리자가 아닌 모든 사람에게 버튼(비로그인은 누르면 로그인)
function bizStart(now = Date.now()) {
  const d = new Date(now);
  if (d.getHours() < BIZ_CUTOFF_HOUR) d.setDate(d.getDate() - 1);
  d.setHours(BIZ_CUTOFF_HOUR, 0, 0, 0);
  return d.getTime();
}
const hhmm = (ms) => new Date(ms).toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit", hour12: false });
const soundOn = () => { try { return localStorage.getItem("zg_sound") !== "0"; } catch { return true; } };

// 알림음: 휴대폰은 화면을 한 번 터치한 뒤에야 소리를 낼 수 있어서, 첫 터치 때 오디오를 깨워 둠
let audioCtx = null;
function unlockAudio() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch {}
}
addEventListener("pointerdown", unlockAudio, { passive: true });
function chime(times = 2) {
  if (!soundOn() || !audioCtx) return;
  const t0 = audioCtx.currentTime + 0.02;
  for (let r = 0; r < times; r++) {
    [[880, 0], [1318.5, 0.16]].forEach(([f, dt]) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      const s = t0 + r * 0.55 + dt;
      o.type = "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, s);
      g.gain.exponentialRampToValueAtTime(0.35, s + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, s + 0.38);
      o.connect(g).connect(audioCtx.destination); o.start(s); o.stop(s + 0.4);
    });
  }
}

// 실시간 주문 상태 (로그인 계정에 따라 하나만 구독)
const orders = { mine: [], today: [], ready: false, since: 0, unsub: null, seen: null, status: new Map(), subs: new Set() };
const notifyOrderViews = () => { orders.subs.forEach((f) => f()); updateOrderBadge(); };
function stopOrderWatch() { orders.unsub?.(); orders.unsub = null; orders.mine = []; orders.today = []; orders.ready = false; orders.seen = null; orders.status.clear(); updateOrderBadge(); }
function startOrderWatch() {
  stopOrderWatch();
  const u = store.user;
  if (!u) return;
  const onErr = (e) => { console.warn("주문 구독 오류", e); orders.error = e.message; notifyOrderViews(); };
  if (u.isAdmin) {
    orders.since = bizStart();
    orders.unsub = store.watchOrdersSince(orders.since, (list) => {
      orders.error = null;
      const fresh = orders.seen ? list.filter((o) => !orders.seen.has(o.id) && o.status === "new") : [];
      orders.seen = new Set(list.map((o) => o.id));
      orders.today = list; orders.ready = true;
      notifyOrderViews();
      if (fresh.length) alertNewOrders(fresh);
    }, onErr);
  } else {
    orders.unsub = store.watchMyOrders((list) => {
      orders.error = null;
      // 내 주문 상태가 바뀌면 알려줌 (앱을 켜 둔 동안)
      if (orders.ready) list.forEach((o) => {
        const prev = orders.status.get(o.id);
        if (prev && prev !== o.status) {
          if (o.status === "making") toast(`${o.cocktailName} 만드는 중이에요`);
          if (o.status === "done") { toast(`${o.cocktailName} 준비됐어요! 🍸`); navigator.vibrate?.([80, 60, 80]); chime(1); }
          if (o.status === "canceled" && prev !== "canceled") toast(`${o.cocktailName} 주문이 취소됐어요`);
        }
      });
      list.forEach((o) => orders.status.set(o.id, o.status));
      orders.mine = list; orders.ready = true;
      notifyOrderViews();
    }, onErr);
  }
}
// 영업일이 바뀌면(오전 6시) 관리자 '오늘 주문'을 새로 구독
setInterval(() => { if (store?.user?.isAdmin && orders.unsub && bizStart() !== orders.since) startOrderWatch(); }, 60 * 1000);

function updateOrderBadge() {
  const n = store?.user?.isAdmin ? orders.today.filter((o) => o.status === "new").length : orders.mine.filter((o) => o.status === "new" || o.status === "making").length;
  $$("[data-order-badge]").forEach((b) => { b.textContent = n; b.hidden = !n; });
  if (store?.user?.isAdmin) document.title = (n ? `(${n}) ` : "") + "Bar-0갑 · ZERO GAP";
}

function alertNewOrders(list) {
  const o = list[0];
  const more = list.length > 1 ? ` 외 ${list.length - 1}건` : "";
  const text = `${o.cocktailName} ${o.qty}잔${o.table ? ` · ${o.table}번 테이블` : ""}${more}`;
  chime(2);
  navigator.vibrate?.([200, 100, 200, 100, 300]);
  let bar = $("#orderAlert");
  if (!bar) {
    bar = document.createElement("a");
    bar.id = "orderAlert"; bar.className = "order-alert"; bar.href = "#/admin/orders";
    document.body.appendChild(bar);
    bar.addEventListener("click", () => bar.classList.remove("show"));
  }
  bar.innerHTML = `<span class="oa-dot"></span><span><b>새 주문</b>${esc(text)}</span><span class="oa-go">보기</span>`;
  bar.classList.remove("show"); void bar.offsetWidth; bar.classList.add("show");
  clearTimeout(alertNewOrders._t);
  alertNewOrders._t = setTimeout(() => bar.classList.remove("show"), 9000);
  // 다른 앱을 보고 있을 때(앱은 켜져 있음): 휴대폰 알림으로도 띄움
  if (document.hidden && "Notification" in window && Notification.permission === "granted" && !pushInfo(store.mode).on) {
    navigator.serviceWorker?.ready.then((r) => r.showNotification("Bar-0갑 새 주문", { body: text, tag: "order", renotify: true, icon: "icons/icon-192.png", badge: "icons/icon-192.png", data: { url: "#/admin/orders" } })).catch(() => {});
  }
}

// 푸시 알림 켜기 카드 (관리자: 새 주문 / 손님: 내 주문 진행 상황)
function pushCard(admin) {
  const p = pushInfo(store.mode);
  if (!p.ok && p.why === "off") return "";
  const what = admin ? "새 주문이 오면" : "음료가 준비되면";
  let body, btn = "";
  if (p.ok && p.on) { body = `<b>푸시 알림 켜짐</b><span>앱을 닫아도 ${what} 이 기기로 알려드려요.</span>`; btn = `<button class="btn btn-sm btn-primary" data-push="test">시험</button><button class="btn btn-sm" data-push="off">끄기</button>`; }
  else if (p.ok && /SamsungBrowser/i.test(navigator.userAgent)) {
    // 삼성 인터넷은 알림 허용 창이 뜨지 않는 경우가 많아 크롬으로 안내
    body = `<b>삼성 인터넷에서는 알림이 잘 안 켜져요</b><span>크롬에서 열어 켜주세요. (크롬 ⋮ → '홈 화면에 추가'로 앱 설치도 가능)</span>`;
    btn = `<a class="btn btn-sm btn-primary" href="intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end">크롬으로 열기</a><button class="btn btn-sm" data-push="on">켜기</button>`;
  }
  else if (p.ok) { body = `<b>앱을 닫아도 알림 받기</b><span>${what} 휴대폰 알림으로 알려드려요.</span>`; btn = `<button class="btn btn-sm btn-primary" data-push="on">켜기</button>`; }
  else if (p.why === "install") body = `<b>아이폰은 홈 화면에 추가해야 알림이 와요</b><span>Safari 공유 버튼 → '홈 화면에 추가' 후, 홈 화면의 Bar-0갑 앱에서 켜주세요.</span>`;
  else if (p.why === "inapp") {
    body = `<b>카카오톡·네이버 앱 안에서는 알림을 켤 수 없어요</b><span>오른쪽 위 ⋮ 메뉴 → '다른 브라우저로 열기'(크롬·사파리)로 연 뒤 켜주세요.</span>`;
    if (/KAKAOTALK/i.test(navigator.userAgent)) btn = `<a class="btn btn-sm btn-primary" href="kakaotalk://web/openExternal?url=${encodeURIComponent(location.href)}">브라우저로 열기</a>`;
  }
  else if (p.why === "denied") body = `<b>알림이 차단돼 있어요</b><span>주소창 왼쪽 자물쇠 → 권한 → 알림 '허용', 또는 휴대폰 설정 → 알림에서 Bar-0갑(또는 Chrome)을 허용한 뒤 새로고침해주세요.</span>`;
  else body = `<b>이 브라우저는 푸시 알림을 지원하지 않아요</b><span>크롬이나 홈 화면에 추가한 앱에서 열어주세요.</span>`;
  return `<div class="push-card ${p.ok && p.on ? "on" : ""}" id="pushCard"><span class="pc-ic">🔔</span><div class="pc-txt">${body}</div>${btn}</div>`;
}
function bindPushCard(admin) {
  const box = $("#pushCard");
  box?.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-push]");
    if (!b) return;
    if (b.dataset.push === "test") {
      b.disabled = true;
      toast("8초 뒤에 테스트 알림을 보내요. 지금 홈 화면으로 나가 보세요!");
      try { const r = await store.testPush(); if (!r.tokens) toast("이 계정에 등록된 기기가 없어요. 끄기 → 켜기를 다시 해주세요."); }
      catch (err) { toast(err.message); }
      b.disabled = false;
      return;
    }
    b.disabled = true; b.textContent = "잠시만요…";
    try {
      if (b.dataset.push === "on") { await store.enablePush((t) => { b.textContent = t; }); toast("푸시 알림을 켰어요"); }
      else { await store.disablePush(); toast("푸시 알림을 껐어요"); }
    } catch (err) { toast(err.message); }
    box.outerHTML = pushCard(admin);
    bindPushCard(admin);
  });
}

// 주문 시트
function orderSheet(c) {
  if (!store.user) return openAuth(); // 로그인 후 지금 화면으로 돌아옴
  let table = ""; try { table = localStorage.getItem("zg_table") || ""; } catch {}
  const el = openSheet(`
    <form class="sheet-body order-form" id="orderForm">
      <div class="of-head">
        <div class="of-img"><img src="${esc(c.image || "")}" alt=""></div>
        <div><span class="eyebrow">${esc(c.category || "")}</span><h3>${esc(c.name)}</h3>${c.nameEn ? `<p class="muted">${esc(c.nameEn)}</p>` : ""}</div>
      </div>
      <div class="of-row">
        <b>수량</b>
        <div class="stepper"><button type="button" data-q="-1" aria-label="한 잔 빼기">−</button><output id="ofQty">1</output><button type="button" data-q="1" aria-label="한 잔 더">＋</button></div>
      </div>
      <label class="field"><span>테이블 번호 <small class="muted">(선택)</small></span><input class="input" name="table" inputmode="numeric" maxlength="10" placeholder="예: 3" value="${esc(table)}"></label>
      <label class="field"><span>요청사항 <small class="muted">(선택)</small></span><input class="input" name="memo" maxlength="60" placeholder="예: 얼음 적게, 덜 달게"></label>
      <div class="peek-actions"><button class="btn btn-ghost" type="button" data-close>닫기</button><button class="btn btn-primary" type="submit" id="ofGo">주문하기</button></div>
    </form>`, "order-sheet");
  let qty = 1;
  $("#orderForm", el).addEventListener("click", (e) => {
    const b = e.target.closest("[data-q]");
    if (!b) return;
    qty = Math.max(1, Math.min(20, qty + Number(b.dataset.q)));
    $("#ofQty", el).textContent = qty;
  });
  $("#orderForm", el).addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.currentTarget, btn = $("#ofGo", el);
    btn.disabled = true; btn.textContent = "주문 중…";
    const t = f.table.value.trim();
    try { localStorage.setItem("zg_table", t); } catch {}
    try {
      await store.placeOrder({ cocktailId: c.id, cocktailName: c.name, qty, table: t, memo: f.memo.value });
      closeSheet();
      navigator.vibrate?.(20);
      toast(`${c.name} ${qty}잔 주문했어요`);
      if ((location.hash || "#/") !== "#/orders") setTimeout(() => { location.hash = "#/orders"; }, 450);
    } catch (err) { toast(err.message); btn.disabled = false; btn.textContent = "주문하기"; }
  });
}

const orderPill = (s) => `<span class="o-pill st-${s}">${ORDER_LABEL[s] || s}</span>`;

// 손님: 내 주문
async function viewMyOrders() {
  const u = store.user;
  if (u?.isAdmin) { location.replace("#/admin/orders"); return; }
  if (!u) {
    setView(`<div class="empty"><h2 style="margin:0 0 8px">내 주문</h2><p class="muted">로그인하면 메뉴를 주문하고 주문 내역을 볼 수 있어요.</p><button class="btn btn-primary" id="oLogin">로그인</button></div>`);
    $("#oLogin").addEventListener("click", () => openAuth());
    return;
  }
  await getAll();
  let myPer = "today"; // 기본: 오늘 주문만
  setView(`
    <div class="page-head"><h1>내 주문<em>orders</em></h1></div>
    ${pushCard(false)}
    <div class="o-period" id="myPer">
      ${[["today", "오늘"], ["7d", "7일"], ["30d", "30일"], ["all", "전체"]].map(([k, l]) => `<button type="button" data-per="${k}" class="${k === "today" ? "on" : ""}">${l}</button>`).join("")}
    </div>
    <div id="myOrders"><div class="empty" style="border:0">불러오는 중…</div></div>`);
  const draw = () => {
    const box = $("#myOrders");
    if (!box) return;
    if (orders.error) { box.innerHTML = `<div class="empty">주문 내역을 불러오지 못했어요.<br><small class="muted">${esc(orders.error)}</small></div>`; return; }
    if (!orders.ready) return;
    const list = orders.mine;
    if (!list.length) { box.innerHTML = `<div class="empty"><p>아직 주문한 메뉴가 없어요.</p><a class="btn btn-primary" href="#/">메뉴 보러 가기</a></div>`; return; }
    const since = { today: bizStart(), "7d": bizStart() - 6 * 86400000, "30d": bizStart() - 29 * 86400000 }[myPer] ?? 0;
    const live = list.filter((o) => o.status === "new" || o.status === "making");
    const past = list.filter((o) => !live.includes(o) && o.createdAt >= since);
    if (!live.length && !past.length) {
      const label = { today: "오늘", "7d": "최근 7일 동안", "30d": "최근 30일 동안" }[myPer];
      box.innerHTML = `<div class="empty"><p>${label} 주문한 메뉴가 없어요.</p><button class="btn" data-per-all>전체 주문 보기</button></div>`;
      return;
    }
    const card = (o) => {
      const c = (cache || []).find((x) => x.id === o.cocktailId);
      return `
      <div class="ocard st-${o.status}">
        ${c?.image ? `<img class="o-img" src="${esc(c.image)}" alt="" loading="lazy">` : `<span class="o-img"></span>`}
        <div class="o-body">
          <div class="o-top"><b>${esc(o.cocktailName)} <span class="o-qty">×${o.qty}</span></b>${orderPill(o.status)}</div>
          <div class="o-meta">${new Date(o.createdAt).toLocaleDateString("ko-KR", { month: "numeric", day: "numeric" })} ${hhmm(o.createdAt)}${o.table ? ` · ${esc(o.table)}번 테이블` : ""}</div>
          ${o.memo ? `<div class="o-memo">${esc(o.memo)}</div>` : ""}
          <div class="o-btns">
            ${o.status === "new" ? `<button class="btn btn-sm btn-danger" data-cancel="${esc(o.id)}">주문 취소</button>` : ""}
            ${c && !live.includes(o) ? `<button class="btn btn-sm" data-again="${esc(c.id)}">다시 주문</button>` : ""}
          </div>
        </div>
      </div>`;
    };
    box.innerHTML = `
      ${live.length ? `<h3 class="o-sec">진행 중 <span>${live.length}</span></h3><div class="olist">${live.map(card).join("")}</div>
        <p class="small muted" style="margin:8px 2px 0">'접수됨'일 때만 취소할 수 있어요. 만들기 시작하면 바로 알려드려요.</p>` : ""}
      ${past.length ? `<h3 class="o-sec">${myPer === "today" ? "오늘 지난 주문" : "지난 주문"} <span>${past.length}</span></h3><div class="olist">${past.map(card).join("")}</div>` : ""}`;
  };
  draw();
  orders.subs.add(draw);
  viewCleanup = () => orders.subs.delete(draw);
  bindPushCard(false);
  const setPer = (k) => { myPer = k; $$("#myPer button").forEach((x) => x.classList.toggle("on", x.dataset.per === k)); draw(); };
  $("#myPer").addEventListener("click", (e) => { const b = e.target.closest("[data-per]"); if (b) setPer(b.dataset.per); });
  $("#myOrders").addEventListener("click", (e) => { if (e.target.closest("[data-per-all]")) setPer("all"); });
  $("#myOrders").addEventListener("click", async (e) => {
    const cx = e.target.closest("[data-cancel]");
    if (cx) {
      const o = orders.mine.find((x) => x.id === cx.dataset.cancel);
      if (!o || !confirm(`${o.cocktailName} ${o.qty}잔 주문을 취소할까요?`)) return;
      try { await store.setOrderStatus(o.id, "canceled"); toast("주문을 취소했어요"); } catch (err) { toast(err.message); }
      return;
    }
    const ag = e.target.closest("[data-again]");
    if (ag) { const c = cache.find((x) => x.id === ag.dataset.again); if (c) orderSheet(c); }
  });
}

// 관리자: 오늘 주문 현황
let wakeLock = null;
async function setWake(on) {
  try {
    if (on) { wakeLock = await navigator.wakeLock.request("screen"); wakeLock.addEventListener("release", () => { wakeLock = null; $("#wakeBtn")?.classList.remove("on"); }); }
    else { await wakeLock?.release(); wakeLock = null; }
  } catch { toast("이 기기에서는 화면 켜두기를 쓸 수 없어요"); }
  $("#wakeBtn")?.classList.toggle("on", !!wakeLock);
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && setWake.want && !wakeLock) setWake(true); });

async function viewAdminOrders() {
  if (!adminGuard()) return;
  await getAll();
  let tab = "live";
  // 조회 기간: 오늘(기본·실시간 알림) · 어제 · 7일 · 30일 · 직접 선택 — 하루는 오전 6시 기준
  const DAY = 86400 * 1000;
  const ymd = (ms) => { const d = new Date(ms); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const bizOf = (str) => { const [y, m, d] = str.split("-").map(Number); return new Date(y, m - 1, d, BIZ_CUTOFF_HOUR).getTime(); };
  const fmt = (ms) => new Date(ms).toLocaleDateString("ko-KR", { month: "long", day: "numeric", weekday: "short" });
  let per = "today", rows = null, rowsErr = "", unsubR = null, custom = { from: ymd(bizStart() - 6 * DAY), to: ymd(bizStart()) };
  const rangeOf = () => {
    const t = bizStart();
    if (per === "yesterday") return [t - DAY, t];
    if (per === "7d") return [t - 6 * DAY, null];
    if (per === "30d") return [t - 29 * DAY, null];
    if (per === "custom") { const a = bizOf(custom.from), b = bizOf(custom.to) + DAY; return a <= b ? [a, b] : [b - DAY, a + DAY]; }
    return [t, null];
  };
  const rangeText = () => {
    const [a, b] = rangeOf();
    if (per === "today" || per === "yesterday") return `${fmt(a)} 영업일 · 오전 ${BIZ_CUTOFF_HOUR}시 기준`;
    return `${fmt(a)} ~ ${fmt(b ? b - DAY : bizStart())} · 오전 ${BIZ_CUTOFF_HOUR}시 기준`;
  };
  const current = () => (per === "today" ? orders.today : rows || []);
  const notifSupported = "Notification" in window && "serviceWorker" in navigator && location.protocol === "https:";
  setView(`
    <div class="page-head">
      <h1 id="oTitle">오늘 주문<em>orders</em></h1>
      <p class="muted small" style="margin:0;width:100%" id="oRange"></p>
    </div>
    <div class="o-period" id="oPer">
      ${[["today", "오늘"], ["yesterday", "어제"], ["7d", "7일"], ["30d", "30일"], ["custom", "기간 선택"]].map(([k, l]) => `<button type="button" data-per="${k}" class="${k === "today" ? "on" : ""}">${l}</button>`).join("")}
    </div>
    <form class="o-custom" id="oCustom" hidden>
      <input class="input" type="date" name="from" value="${custom.from}" max="${ymd(bizStart())}" aria-label="시작일"><span>~</span>
      <input class="input" type="date" name="to" value="${custom.to}" max="${ymd(bizStart())}" aria-label="종료일">
      <button class="btn btn-sm btn-primary" type="submit">조회</button>
    </form>
    <div class="o-stats" id="oStats"></div>
    <div class="o-tools">
      <button class="o-tool ${soundOn() ? "on" : ""}" id="soundBtn"><span class="dot"></span>알림 소리</button>
      <button class="o-tool ${wakeLock ? "on" : ""}" id="wakeBtn" ${"wakeLock" in navigator ? "" : "hidden"}><span class="dot"></span>화면 켜두기</button>
      ${notifSupported && !pushInfo(store.mode).ok ? `<button class="o-tool ${Notification.permission === "granted" ? "on" : ""}" id="notiBtn"><span class="dot"></span>다른 앱 볼 때도 알림</button>` : ""}
      <button class="o-tool" id="testBtn">소리 시험</button>
    </div>
    <p class="small muted o-hint">앱이 켜져 있는 동안 새 주문이 오면 소리·진동·배너로 알려요.${pushInfo(store.mode).ok ? " 푸시 알림을 켜 두면 앱을 닫거나 화면이 꺼져도 알림이 와요." : " 휴대폰 화면이 꺼지면 알림이 오지 않으니 '화면 켜두기'를 켜 두세요."}</p>
    ${pushCard(true)}
    <div class="seg seg-3 o-tabs" id="oTabs">
      <button type="button" class="on" data-t="live">진행 중</button><button type="button" data-t="done">완료·취소</button><button type="button" data-t="all">전체</button>
    </div>
    <div id="oList" class="olist"></div>
    <section class="ed-section" id="oTop" style="margin-top:22px"></section>`);
  const draw = () => {
    const box = $("#oList");
    if (!box) return;
    $("#oRange").textContent = rangeText();
    const err = per === "today" ? orders.error : rowsErr;
    if (err) { box.innerHTML = `<div class="empty">주문을 불러오지 못했어요.<br><small class="muted">${esc(err)}</small></div>`; return; }
    if (per === "today" ? !orders.ready : !rows) { box.innerHTML = `<div class="empty" style="border:0">불러오는 중…</div>`; return; }
    const all = current();
    const cnt = (s) => all.filter((o) => o.status === s).length;
    const cups = all.filter((o) => o.status !== "canceled").reduce((a, o) => a + o.qty, 0);
    $("#oStats").innerHTML = [["대기", cnt("new"), "new"], ["만드는 중", cnt("making"), "making"], ["완료", cnt("done"), "done"], [per === "today" ? "오늘 총 잔" : "총 잔", cups, "sum"]]
      .map(([l, n, k]) => `<div class="o-stat st-${k}"><b>${n}</b><span>${l}</span></div>`).join("");
    const list = all.filter((o) => tab === "all" || (tab === "live" ? o.status === "new" || o.status === "making" : o.status === "done" || o.status === "canceled"))
      // 진행 중은 오래된 주문부터 (먼저 들어온 것부터 만들기)
      .sort((a, b) => tab === "live" ? a.createdAt - b.createdAt : b.createdAt - a.createdAt);
    box.innerHTML = list.length ? list.map((o) => {
      const c = (cache || []).find((x) => x.id === o.cocktailId);
      return `
      <div class="ocard admin st-${o.status}">
        ${c?.image ? `<img class="o-img" src="${esc(c.image)}" alt="" loading="lazy">` : `<span class="o-img"></span>`}
        <div class="o-body">
          <div class="o-top"><b>${esc(o.cocktailName)} <span class="o-qty">×${o.qty}</span></b>${orderPill(o.status)}</div>
          <div class="o-meta">${o.table ? `<b class="o-table">${esc(o.table)}번</b> · ` : ""}${esc(o.name)} · ${per === "today" ? `${hhmm(o.createdAt)} (${timeAgo(o.createdAt)})` : `${new Date(o.createdAt).getMonth() + 1}/${new Date(o.createdAt).getDate()} ${hhmm(o.createdAt)}`}</div>
          ${o.memo ? `<div class="o-memo">${esc(o.memo)}</div>` : ""}
          <div class="o-btns">
            ${o.status === "new" ? `<button class="btn btn-sm btn-primary" data-st="making" data-id="${esc(o.id)}">만들기 시작</button>` : ""}
            ${o.status === "making" ? `<button class="btn btn-sm btn-primary" data-st="done" data-id="${esc(o.id)}">완료</button>` : ""}
            ${o.status === "new" || o.status === "making" ? `<button class="btn btn-sm btn-danger" data-st="canceled" data-id="${esc(o.id)}">취소</button>` : ""}
            ${o.status === "done" || o.status === "canceled" ? `<button class="btn btn-sm btn-ghost" data-st="${o.status === "done" ? "making" : "new"}" data-id="${esc(o.id)}">되돌리기</button>` : ""}
            ${c ? `<button class="btn btn-sm btn-ghost" data-recipe="${esc(c.id)}">레시피</button>` : ""}
          </div>
        </div>
      </div>`;
    }).join("") : `<div class="empty">${tab === "live" ? (per === "today" ? "지금 처리할 주문이 없어요." : "이 기간에 진행 중인 주문이 없어요.") : "이 기간에 주문이 없어요."}</div>`;
    // 많이 나간 메뉴
    const tally = {};
    all.filter((o) => o.status !== "canceled").forEach((o) => { tally[o.cocktailName] = (tally[o.cocktailName] || 0) + o.qty; });
    const top = Object.entries(tally).sort((a, b) => b[1] - a[1]).slice(0, 5);
    $("#oTop").innerHTML = top.length ? `<h3 class="set-title">${per === "today" ? "오늘" : "이 기간"} 많이 나간 메뉴</h3><ol class="o-top5">${top.map(([n, q]) => `<li><span>${esc(n)}</span><b>${q}잔</b></li>`).join("")}</ol>` : "";
    $("#oTop").hidden = !top.length;
  };
  draw();
  orders.subs.add(draw);
  viewCleanup = () => { orders.subs.delete(draw); unsubR?.(); };
  const load = () => {
    unsubR?.(); unsubR = null; rows = null; rowsErr = "";
    $("#oTitle").firstChild.textContent = { today: "오늘 주문", yesterday: "어제 주문" }[per] || "주문 내역";
    $("#oCustom").hidden = per !== "custom";
    if (per !== "today") { const [a, b] = rangeOf(); unsubR = store.watchOrdersRange(a, b, (l) => { rows = l; draw(); }, (e) => { rowsErr = e.message; draw(); }); }
    draw();
  };
  $("#oPer").addEventListener("click", (e) => {
    const b = e.target.closest("[data-per]");
    if (!b || b.classList.contains("on")) return;
    per = b.dataset.per;
    $$("#oPer button").forEach((x) => x.classList.toggle("on", x === b));
    // 지난 기간은 '전체'부터, 오늘은 '진행 중'부터
    tab = per === "today" ? "live" : "all";
    $$("#oTabs button").forEach((x) => x.classList.toggle("on", x.dataset.t === tab));
    load();
  });
  $("#oCustom").addEventListener("submit", (e) => {
    e.preventDefault();
    custom = { from: e.currentTarget.from.value || custom.from, to: e.currentTarget.to.value || custom.to };
    load();
  });
  load();
  // 1분마다 '몇 분 전' 갱신
  const tick = setInterval(() => { if (!$("#oList")) return clearInterval(tick); draw(); }, 60 * 1000);
  $("#oTabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-t]");
    if (!b) return;
    tab = b.dataset.t;
    $$("#oTabs button").forEach((x) => x.classList.toggle("on", x === b));
    draw();
  });
  $("#oList").addEventListener("click", async (e) => {
    const r = e.target.closest("[data-recipe]");
    if (r) { const c = cache.find((x) => x.id === r.dataset.recipe); if (c) peekRecipe(c); return; }
    const b = e.target.closest("[data-st]");
    if (!b) return;
    const o = current().find((x) => x.id === b.dataset.id);
    if (b.dataset.st === "canceled" && !confirm(`${o.cocktailName} ${o.qty}잔 주문을 취소할까요?`)) return;
    b.disabled = true;
    try { await store.setOrderStatus(b.dataset.id, b.dataset.st); navigator.vibrate?.(10); }
    catch (err) { toast(err.message); b.disabled = false; }
  });
  $("#soundBtn").addEventListener("click", (e) => {
    const on = !soundOn();
    try { localStorage.setItem("zg_sound", on ? "1" : "0"); } catch {}
    e.currentTarget.classList.toggle("on", on);
    if (on) { unlockAudio(); chime(1); }
  });
  bindPushCard(true);
  $("#testBtn").addEventListener("click", () => { unlockAudio(); setTimeout(() => chime(2), 60); navigator.vibrate?.([200, 100, 200]); });
  $("#wakeBtn")?.addEventListener("click", () => { setWake.want = !wakeLock; setWake(!wakeLock); });
  $("#notiBtn")?.addEventListener("click", async (e) => {
    if (Notification.permission === "granted") return toast("이미 켜져 있어요");
    if (Notification.permission === "denied") return toast("휴대폰 설정에서 이 앱의 알림을 허용해주세요");
    const p = await Notification.requestPermission();
    e.currentTarget.classList.toggle("on", p === "granted");
    toast(p === "granted" ? "알림을 켰어요" : "알림이 허용되지 않았어요");
  });
}

// ───────────────────────── 라우터 ─────────────────────────
let lastHash = location.hash;
async function route() {
  if (viewEditor.isDirty?.() && !confirm("저장하지 않은 변경사항이 있어요. 나갈까요?")) {
    history.replaceState(null, "", lastHash);
    return;
  }
  viewEditor.isDirty = null;
  window.onbeforeunload = null;
  closeSheet(true);
  viewCleanup?.(); viewCleanup = null;
  lastHash = location.hash;
  const h = decodeURIComponent((location.hash || "#/").slice(1));
  // 첫 방문(로그인도, 둘러보기 선택도 안 한 상태)이면 메인 대신 로그인 화면을 먼저 보여줌
  if ((h === "/" || h === "") && !store.user && !isGuest()) { history.replaceState(null, "", "#/login"); return route(); }
  document.body.classList.remove("gate");
  if (store.user && !store.user.isAdmin && !store.user.approved) { renderNav(); return viewPending(); }
  document.body.classList.toggle("editing", h.startsWith("/admin/") && h !== "/admin/orders" && h !== "/admin/members");
  renderNav();
  try {
    let m;
    if (h === "/login" || h === "/signup") await viewLogin(h === "/signup" ? "signup" : "login");
    else if ((m = h.match(/^\/c\/(.+)$/))) await viewDetail(m[1]);
    else if (h === "/admin") await viewAdmin();
    else if (h === "/admin/orders") await viewAdminOrders();
    else if (h === "/admin/members") await viewMembers();
    else if (h === "/orders") await viewMyOrders();
    else if (h === "/admin/new") await viewEditor(null);
    else if ((m = h.match(/^\/admin\/edit\/(.+)$/))) await viewEditor(m[1]);
    else { await viewHome(); }
    if (!h.startsWith("/c/")) window.scrollTo({ top: 0 });
  } catch (e) {
    console.error(e);
    setView(`<div class="empty">문제가 생겼어요: ${esc(e.message)}</div>`);
  }
}

(async function boot() {
  playIntro(); // 데이터를 불러오는 동안 인트로가 먼저 화면을 덮음
  setView(`<div class="empty" style="border:0">Bar-0갑 여는 중…</div>`);
  try { store = await createStore(); await store.init(); }
  catch (e) {
    setView(`<div class="empty">${esc(e.message)}<br><br><button class="btn btn-primary" onclick="location.reload()">다시 열기</button></div>`);
    return;
  }
  if (store.mode === "demo") {
    const b = $("#demoBanner");
    b.hidden = false;
    b.innerHTML = "데모 모드 · 좋아요·댓글이 이 기기에만 저장돼요";
  }
  let first = true;
  store.onAuth(() => {
    startOrderWatch(); // 주문 실시간 구독 (관리자: 오늘 주문 · 손님: 내 주문)
    store.refreshPush?.(); // 푸시 켠 기기면 토큰 갱신
    if (first) { first = false; return; }
    route(); // 로그인 상태가 바뀌면 현재 화면을 다시 그림
  });
  window.addEventListener("hashchange", route);
  route();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
