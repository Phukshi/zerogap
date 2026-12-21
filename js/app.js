import { createStore, DEFAULT_SETTINGS } from "./store.js?v=11";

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
        <a class="btn btn-primary" href="#/c/${encodeURIComponent(c.id)}" data-close>자세히 · 후기 보기</a>
        ${u?.isAdmin ? `<a class="btn" href="#/admin/edit/${encodeURIComponent(c.id)}" data-close>레시피 수정</a>` : ""}
      </div>
    </div>`, "peek-sheet");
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
    ${u?.isAdmin ? `<a href="#/admin" class="${route.startsWith("#/admin") ? "on" : ""}">관리자</a>` : ""}
    ${u
      ? `<button class="user-chip" id="userChip" title="${esc(u.email || "")}"><span class="avatar">${initial(u.name)}</span><span class="hide-sm">${esc(u.name)}</span>${u.isAdmin ? '<span class="badge-admin hide-sm">ADMIN</span>' : ""}</button>
         <button id="logoutBtn" aria-label="로그아웃" title="로그아웃">${ICON.logout}</button>`
      : `<button class="btn btn-primary btn-sm" id="loginBtn">로그인</button>`}
  `;
  $("#loginBtn")?.addEventListener("click", () => openAuth());
  // 휴대폰 하단 탭바
  const tab = (href, on, icon, label, id = "") => `<a href="${href}" ${id ? `id="${id}"` : ""} class="${on ? "on" : ""}">${icon}<span>${label}</span></a>`;
  const isMenu = route === "#/" || route.startsWith("#/c/");
  $("#tabbar").innerHTML = [
    tab("#/", isMenu, TAB.menu, "메뉴"),
    tab("#/", false, ICON.search, "검색", "tabSearch"),
    u?.isAdmin ? tab("#/admin", route.startsWith("#/admin"), TAB.admin, "관리자") : "",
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
          <p class="hint">둘러보기로도 메뉴와 레시피를 모두 볼 수 있어요. 좋아요와 한 줄 후기는 로그인 후 남길 수 있어요.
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
  const [all, st] = await Promise.all([getAll(), getSettings()]);
  const peekOn = canPeek(st);
  const CATS = listOf("category", all);
  const counts = Object.fromEntries(CATS.map((c) => [c, all.filter((x) => x.category === c).length]));
  const totalLikes = all.reduce((a, c) => a + (c.likes?.length || 0), 0);
  const names = all.slice(0, 30).map((c) => c.nameEn || c.name);
  // TOP 10: 좋아요 많은 순 → 모자란 자리는 기본 대표 메뉴 → 그래도 모자라면 메뉴 순서대로
  const liked = all.filter((c) => c.likes?.length).sort((a, b) => b.likes.length - a.likes.length || (a.order || 0) - (b.order || 0));
  const FAV = ["m076", "m028", "m086"]; // 좋아요가 없을 때 1~3위 (에스프레소 마티니, 네그로니, 코스모폴리탄)
  const top = [];
  for (const c of [...liked, ...FAV.map((f) => all.find((x) => x.id === f)), ...all]) {
    if (top.length === 10) break;
    if (c && !top.includes(c)) top.push(c);
  }
  const me = store.user?.uid;
  setView(`
    <section class="hero">
      <div class="hero-copy">
      <span class="hero-eyebrow">Cocktail Menu · ${new Date().getFullYear()}</span>
      <h1 class="hero-title" aria-label="Bar-0갑"><span class="zero-wrap"><span class="bar">Bar</span><span class="zero">0</span></span><span>갑</span><span class="en">zero gap</span></h1>
      <p class="hero-sub"><span class="hero-line">한잔.. 너와 나 사이 <b>거리 0(Zero)</b></span><span class="hero-line">오늘 기분에 맞는 한잔을 골라보세요!</span><span class="hero-hint">${adminTaps(st) ? "사진을 누르면 레시피가 바로 떠요" : peekOn ? "사진을 꾹 누르면 레시피가 바로 보여요" : "사진을 누르면 레시피가 열려요"}</span></p>
      <div class="hero-stats">
        <span class="stat"><b>${all.length}</b>가지 칵테일</span>
        <span class="stat"><b>${CATS.filter((c) => counts[c]).length}</b>가지 베이스</span>
        <span class="stat"><b>${totalLikes}</b>개의 좋아요</span>
      </div>
      </div>
      <div class="top10" aria-label="인기 TOP 10">
        <div class="t10-head"><b>TOP <span>10</span></b><small>${liked.length ? "좋아요 많은 순" : "추천 메뉴 · 좋아요가 쌓이면 순위가 바뀌어요"}</small></div>
        <div class="t10-track" id="t10">
          ${top.map((c, i) => `
            <a class="t10-card" href="#/c/${encodeURIComponent(c.id)}" data-id="${esc(c.id)}" draggable="false">
              <img src="${esc(c.image || "")}" alt="${esc(c.name)}" draggable="false" ${i > 2 ? 'loading="lazy"' : ""}>${titleOverlay(c)}
              <span class="t10-rank">${i + 1}</span>
              <span class="t10-info"><b>${esc(c.name)}</b><span class="t10-like ${me && c.likes?.includes(me) ? "on" : ""}">${ICON.heartSm}${c.likes?.length || 0}</span></span>
            </a>`).join("")}
        </div>
        <div class="t10-dots" id="t10dots">${top.map((_, i) => `<button type="button" aria-label="${i + 1}위" data-i="${i}"></button>`).join("")}</div>
      </div>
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
  setupTop10(byId, st, peekOn);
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
  lastHash = location.hash;
  const h = decodeURIComponent((location.hash || "#/").slice(1));
  // 첫 방문(로그인도, 둘러보기 선택도 안 한 상태)이면 메인 대신 로그인 화면을 먼저 보여줌
  if ((h === "/" || h === "") && !store.user && !isGuest()) { history.replaceState(null, "", "#/login"); return route(); }
  document.body.classList.remove("gate");
  document.body.classList.toggle("editing", h.startsWith("/admin/"));
  renderNav();
  try {
    let m;
    if (h === "/login" || h === "/signup") await viewLogin(h === "/signup" ? "signup" : "login");
    else if ((m = h.match(/^\/c\/(.+)$/))) await viewDetail(m[1]);
    else if (h === "/admin") await viewAdmin();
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
    if (first) { first = false; return; }
    route(); // 로그인 상태가 바뀌면 현재 화면을 다시 그림
  });
  window.addEventListener("hashchange", route);
  route();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
