// 데이터·로그인 계층. Firebase 설정이 있으면 Firebase, 없으면 브라우저 저장소(데모 모드)를 씁니다.
import { config } from "./config.js?v=13";

const FB_VER = "10.14.1";
const hasFirebase = !!(config.firebase && config.firebase.apiKey && config.firebase.projectId);
const adminSet = new Set((config.adminEmails || []).map((e) => e.trim().toLowerCase()));

async function loadSeed() {
  const res = await fetch("data/menu.json", { cache: "no-cache" });
  return res.json();
}
const byOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0);
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

// 주문 상태: new(접수됨) → making(만드는 중) → done(완료) / canceled(취소)

// ── 푸시 알림(앱이 꺼져 있어도 오는 알림) 지원 여부 ──
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
export function pushInfo(mode) {
  if (mode !== "firebase" || !config.vapidKey) return { ok: false, why: "off" };
  if (location.protocol !== "https:" && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return { ok: false, why: "off" };
  if (/KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\/|DaumApps|everytimeApp|; wv\)/i.test(navigator.userAgent)) return { ok: false, why: "inapp" }; // 카톡·네이버 앱 안 브라우저는 알림 불가
  if (isIOS() && !isStandalone()) return { ok: false, why: "install" }; // 아이폰은 홈 화면에 추가한 앱에서만
  if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) return { ok: false, why: "unsupported" };
  if (Notification.permission === "denied") return { ok: false, why: "denied" };
  let on = false; try { on = !!localStorage.getItem("zg_push") && Notification.permission === "granted"; } catch {}
  return { ok: true, on };
}

// TOP 10 '주문 많은 순': 최근 며칠 동안의 메뉴별 잔 수 (한국 날짜 기준)
export const TOP_DAYS = 30;
const dayKey = (ms) => "d" + new Date(ms + 9 * 3600 * 1000).toISOString().slice(0, 10).replace(/-/g, "");
function sumRecent(daily) {
  const from = dayKey(Date.now() - (TOP_DAYS - 1) * 86400 * 1000);
  const out = {};
  for (const [k, m] of Object.entries(daily || {})) {
    if (!/^d\d{8}$/.test(k) || k < from || !m) continue;
    for (const [id, n] of Object.entries(m)) out[id] = (out[id] || 0) + (Number(n) || 0);
  }
  for (const id of Object.keys(out)) if (out[id] <= 0) delete out[id];
  return out;
}

export const ORDER_STATUS = ["new", "making", "done", "canceled"];
// 주문 내용 정리 (화면에서 받은 값을 저장 형식으로)
const cleanOrder = (o, user) => ({
  uid: user.uid,
  name: String(user.name || "손님").slice(0, 40),
  cocktailId: String(o.cocktailId).slice(0, 60),
  cocktailName: String(o.cocktailName || "").slice(0, 60),
  qty: Math.max(1, Math.min(20, Math.round(Number(o.qty) || 1))),
  table: String(o.table || "").trim().slice(0, 10),
  memo: String(o.memo || "").replace(/\s+/g, " ").trim().slice(0, 60),
  status: "new",
});

// ───────────────────────── 데모 모드 ─────────────────────────
// 관리자 설정 기본값
// peek: 사진을 길게 누르면 레시피 미리보기 — all(모두) · members(로그인 회원) · admin(관리자만) · off(끄기)
// holdMs: 길게 누르는 시간(ms), adminTap: 관리자는 사진을 한 번 눌러도 레시피를 바로 봄
// lists: 베이스·기법·글라스 선택 목록 (null 이면 앱 기본 목록 사용)
export const DEFAULT_SETTINGS = { peek: "all", holdMs: 450, adminTap: true, lists: null };

function demoStore() {
  const K = { cocktails: "zg_cocktails", users: "zg_users", session: "zg_session", comments: "zg_comments", settings: "zg_settings", orders: "zg_orders" };
  // 주문 변경 알림 (같은 탭 + 다른 탭)
  const orderSubs = new Set();
  const fireOrders = () => orderSubs.forEach((f) => f());
  addEventListener("storage", (e) => { if (e.key === K.orders) fireOrders(); });
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const write = (k, v) => {
    try { localStorage.setItem(k, JSON.stringify(v)); }
    catch { throw new Error("브라우저 저장 공간이 가득 찼어요. 사진 수를 줄이거나 Firebase를 연결해주세요."); }
  };
  async function hash(s) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("zerogap:" + s));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  let listeners = [];
  let user = null;
  const emit = () => listeners.forEach((f) => f(user));
  const publicUser = (u) => u && { uid: u.uid, name: u.name, email: u.email, isAdmin: !!u.isAdmin, approved: !!u.isAdmin || !!u.approved };

  return {
    mode: "demo",
    async enablePush() { throw new Error("데모 모드에서는 푸시 알림을 쓸 수 없어요."); },
    async disablePush() {},
    async testPush() { return { tokens: 0 }; },
    async setMemberApproved(id, on) {
      if (!user?.isAdmin) throw new Error("관리자만 승인할 수 있어요.");
      const all = read(K.users, []); const u = all.find((x) => x.uid === id);
      if (u) { u.approved = !!on; write(K.users, all); }
    },
    async listMembers() {
      if (!user?.isAdmin) throw new Error("관리자만 볼 수 있어요.");
      const agg = {};
      for (const o of read(K.orders, [])) {
        if (o.status === "canceled") continue;
        const a = (agg[o.uid] ||= { orders: 0, cups: 0, lastOrder: 0 });
        a.orders++; a.cups += o.qty; a.lastOrder = Math.max(a.lastOrder, o.createdAt);
      }
      return read(K.users, []).map((u) => ({ uid: u.uid, email: u.email, name: u.name, provider: "password", admin: !!u.isAdmin, disabled: false, approved: !!u.isAdmin || !!u.approved, requested: true,
        createdAt: u.createdAt || 0, lastSignIn: u.lastLoginAt || 0, lastSeen: u.lastLoginAt || 0, orders: 0, cups: 0, lastOrder: 0, ...(agg[u.uid] || {}) }));
    },
    async orderStats() {
      const daily = {};
      for (const o of read(K.orders, [])) {
        if (o.status === "canceled") continue;
        const k = dayKey(o.createdAt || Date.now());
        (daily[k] ||= {})[o.cocktailId] = (daily[k][o.cocktailId] || 0) + o.qty;
      }
      return sumRecent(daily);
    },
    async refreshPush() {},
    async init() {
      if (!read(K.cocktails, null)) write(K.cocktails, await loadSeed());
      const users = read(K.users, []);
      if (!users.some((u) => u.isAdmin)) {
        users.push({ uid: "admin", name: "관리자", email: "admin@zerogap.demo", pw: await hash("zerogap1234"), isAdmin: true });
        write(K.users, users);
      }
      const s = read(K.session, null);
      user = publicUser(read(K.users, []).find((u) => u.uid === s));
    },
    onAuth(f) { listeners.push(f); f(user); },
    get user() { return user; },
    async signIn(email, pw) {
      const u = read(K.users, []).find((x) => x.email.toLowerCase() === email.trim().toLowerCase());
      if (!u || u.pw !== (await hash(pw))) throw new Error("이메일 또는 비밀번호가 맞지 않아요.");
      const all = read(K.users, []); const me = all.find((x) => x.uid === u.uid); me.lastLoginAt = Date.now(); write(K.users, all);
      write(K.session, u.uid); user = publicUser(u); emit();
    },
    async signUp(name, email, pw) {
      const users = read(K.users, []);
      if (users.some((x) => x.email.toLowerCase() === email.trim().toLowerCase())) throw new Error("이미 가입된 이메일이에요.");
      if (pw.length < 6) throw new Error("비밀번호는 6자 이상이어야 해요.");
      const u = { uid: uid(), name: name.trim(), email: email.trim(), pw: await hash(pw), isAdmin: false, approved: false, createdAt: Date.now(), lastLoginAt: Date.now() };
      users.push(u); write(K.users, users); write(K.session, u.uid); user = publicUser(u); emit();
    },
    async signInGoogle() { throw new Error("Google 로그인은 Firebase 연결 후 사용할 수 있어요."); },
    async signOut() { localStorage.removeItem(K.session); user = null; emit(); },

    async list() { return read(K.cocktails, []).sort(byOrder); },
    async get(id) { return read(K.cocktails, []).find((c) => c.id === id) || null; },
    async save(data) {
      const all = read(K.cocktails, []);
      if (!user?.isAdmin) throw new Error("관리자만 저장할 수 있어요.");
      if (data.id) {
        const i = all.findIndex((c) => c.id === data.id);
        all[i] = { ...all[i], ...data, updatedAt: Date.now() };
      } else {
        data = { ...data, id: "c" + uid(), likes: [], order: Math.max(0, ...all.map((c) => c.order || 0)) + 1, createdAt: Date.now() };
        all.push(data);
      }
      write(K.cocktails, all);
      return data.id;
    },
    async remove(id) {
      if (!user?.isAdmin) throw new Error("관리자만 삭제할 수 있어요.");
      write(K.cocktails, read(K.cocktails, []).filter((c) => c.id !== id));
    },
    async resetToSeed() {
      const seed = await loadSeed();
      const ids = new Set(seed.map((c) => c.id));
      write(K.cocktails, [...seed, ...read(K.cocktails, []).filter((c) => !ids.has(c.id))]);
    },
    async getSettings() { return { ...DEFAULT_SETTINGS, ...read(K.settings, {}) }; },
    async saveSettings(v) {
      if (!user?.isAdmin) throw new Error("관리자만 바꿀 수 있어요.");
      write(K.settings, { ...DEFAULT_SETTINGS, ...v });
    },
    async toggleLike(id) {
      if (!user) throw new Error("로그인이 필요해요.");
      const all = read(K.cocktails, []);
      const c = all.find((x) => x.id === id);
      c.likes = c.likes || [];
      const on = !c.likes.includes(user.uid);
      c.likes = on ? [...c.likes, user.uid] : c.likes.filter((u) => u !== user.uid);
      write(K.cocktails, all);
      return c.likes;
    },
    async comments(id) {
      return (read(K.comments, {})[id] || []).sort((a, b) => b.createdAt - a.createdAt);
    },
    async addComment(id, text) {
      if (!user) throw new Error("로그인이 필요해요.");
      const all = read(K.comments, {});
      (all[id] = all[id] || []).push({ id: uid(), uid: user.uid, name: user.name, text, createdAt: Date.now() });
      write(K.comments, all);
    },
    async removeComment(id, cid) {
      const all = read(K.comments, {});
      all[id] = (all[id] || []).filter((c) => !(c.id === cid && (user?.isAdmin || c.uid === user?.uid)));
      write(K.comments, all);
    },

    // ── 주문 ──
    async placeOrder(o) {
      if (!user) throw new Error("로그인이 필요해요.");
      const all = read(K.orders, []);
      const now = Date.now();
      const doc = { id: "o" + uid(), ...cleanOrder(o, user), createdAt: now, updatedAt: now };
      all.push(doc); write(K.orders, all); fireOrders();
      return doc.id;
    },
    watchMyOrders(cb) {
      const run = () => cb(read(K.orders, []).filter((x) => x.uid === user?.uid).sort((a, b) => b.createdAt - a.createdAt));
      orderSubs.add(run); run();
      return () => orderSubs.delete(run);
    },
    watchOrdersRange(from, to, cb) {
      const run = () => cb(read(K.orders, []).filter((x) => x.createdAt >= from && (!to || x.createdAt < to)).sort((a, b) => b.createdAt - a.createdAt));
      orderSubs.add(run); run();
      return () => orderSubs.delete(run);
    },
    watchOrdersSince(since, cb) {
      const run = () => cb(read(K.orders, []).filter((x) => x.createdAt >= since).sort((a, b) => b.createdAt - a.createdAt));
      orderSubs.add(run); run();
      return () => orderSubs.delete(run);
    },
    async setOrderStatus(id, status) {
      const all = read(K.orders, []);
      const o = all.find((x) => x.id === id);
      if (!o) throw new Error("주문을 찾을 수 없어요.");
      const mine = o.uid === user?.uid && o.status === "new" && status === "canceled";
      if (!user?.isAdmin && !mine) throw new Error("권한이 없어요.");
      o.status = status; o.updatedAt = Date.now();
      write(K.orders, all); fireOrders();
    },
  };
}

// ───────────────────────── Firebase 모드 ─────────────────────────
async function firebaseStore() {
  const base = `https://www.gstatic.com/firebasejs/${FB_VER}`;
  const [{ initializeApp }, A, F] = await Promise.all([
    import(`${base}/firebase-app.js`),
    import(`${base}/firebase-auth.js`),
    import(`${base}/firebase-firestore.js`),
  ]);
  const app = initializeApp(config.firebase);
  const auth = A.getAuth(app);
  const db = F.getFirestore(app);
  const col = F.collection(db, "cocktails");
  let user = null;
  let listeners = [];
  let ready;
  const firstAuth = new Promise((r) => (ready = r));

  const toUser = (u) => u && {
    uid: u.uid,
    name: u.displayName || (u.email || "").split("@")[0],
    email: u.email,
    isAdmin: !!u.email && u.emailVerified && adminSet.has(u.email.toLowerCase()),
    approved: !!u.email && u.emailVerified && adminSet.has(u.email.toLowerCase()),
    emailVerified: u.emailVerified,
  };
  // 가입 승인: 관리자가 아니면 members/{uid} 문서를 '승인 대기'로 만들고, 승인 여부를 실시간으로 지켜봄
  let memberUnsub = null;
  const emitAuth = () => listeners.forEach((f) => f(user));
  A.onAuthStateChanged(auth, async (u) => {
    memberUnsub?.(); memberUnsub = null;
    user = toUser(u);
    if (!user || user.isAdmin) { emitAuth(); ready(); return; }
    const uid = user.uid, ref = F.doc(db, "members", uid);
    try {
      const s = await F.getDoc(ref);
      if (!s.exists()) await F.setDoc(ref, { name: (user.name || "").slice(0, 60), email: (user.email || "").slice(0, 120), approved: false, createdAt: F.serverTimestamp() });
    } catch (e) { console.warn("회원 등록 실패", e); }
    if (user?.uid !== uid) return;
    let first = true;
    const done = (ok) => {
      if (!user || user.uid !== uid) return;
      if (!first && user.approved === ok) return;
      user.approved = ok; emitAuth();
      if (first) { first = false; ready(); }
    };
    memberUnsub = F.onSnapshot(ref, (s) => done(s.exists() && s.data().approved === true), (e) => { console.warn("승인 상태 확인 실패", e); done(false); });
  });

  const errMsg = (e) => {
    const m = {
      "auth/invalid-credential": "이메일 또는 비밀번호가 맞지 않아요.",
      "auth/wrong-password": "이메일 또는 비밀번호가 맞지 않아요.",
      "auth/user-not-found": "가입되지 않은 이메일이에요.",
      "auth/email-already-in-use": "이미 가입된 이메일이에요.",
      "auth/weak-password": "비밀번호는 6자 이상이어야 해요.",
      "auth/invalid-email": "이메일 형식을 확인해주세요.",
      "auth/popup-closed-by-user": "로그인 창이 닫혔어요.",
      "auth/unauthorized-domain": "Firebase 콘솔에서 이 도메인을 승인된 도메인에 추가해주세요.",
      "permission-denied": "권한이 없어요.",
    };
    return new Error(m[e.code] || e.message);
  };
  const orderOf = (d) => {
    const v = d.data({ serverTimestamps: "estimate" });
    return { id: d.id, ...v, createdAt: v.createdAt?.toMillis?.() || Date.now(), updatedAt: v.updatedAt?.toMillis?.() || Date.now() };
  };
  const wrap = (fn) => async (...a) => { try { return await fn(...a); } catch (e) { throw errMsg(e); } };

  // 푸시: 이 기기의 FCM 토큰을 받아 pushTokens/{token} 에 저장(서버가 이 목록으로 보냄)
  let M = null, messaging = null;
  const msg = async () => {
    if (!messaging) {
      M = await import(`${base}/firebase-messaging.js`);
      if (!(await M.isSupported())) throw new Error("이 브라우저는 푸시 알림을 지원하지 않아요.");
      messaging = M.getMessaging(app);
    }
    return M;
  };
  // 단계마다 시간 제한: 멈추면 어느 단계인지 알려줌
  const step = (name, p, ms) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error(`알림 등록이 멈췄어요 (${name} 단계). 앱을 완전히 닫았다가 다시 열고 시도해주세요.`)), ms))]);
  const activeSW = async () => {
    let reg = await navigator.serviceWorker.getRegistration();
    if (!reg) reg = await navigator.serviceWorker.register("sw.js");
    if (reg.active) return reg;
    const sw = reg.installing || reg.waiting;
    if (sw) await new Promise((ok, bad) => sw.addEventListener("statechange", () => { if (sw.state === "activated") ok(); if (sw.state === "redundant") bad(new Error("서비스워커 설치 실패")); }));
    return reg;
  };
  const pushSave = async (onStep = () => {}) => {
    onStep("2/5 준비"); const m = await step("준비", msg(), 10000);
    onStep("3/5 서비스워커"); const reg = await step("서비스워커", activeSW(), 10000);
    onStep("4/5 기기 등록"); const token = await step("토큰", m.getToken(messaging, { vapidKey: config.vapidKey, serviceWorkerRegistration: reg }), 15000);
    if (!token) throw new Error("알림 등록에 실패했어요. 잠시 후 다시 시도해주세요.");
    const old = localStorage.getItem("zg_push");
    if (old && old !== token) await F.deleteDoc(F.doc(db, "pushTokens", old)).catch(() => {});
    onStep("5/5 저장"); await step("저장", F.setDoc(F.doc(db, "pushTokens", token), { uid: user.uid, admin: !!user.isAdmin, ua: navigator.userAgent.slice(0, 200), updatedAt: F.serverTimestamp() }), 10000);
    localStorage.setItem("zg_push", token);
  };
  const pushOff = async () => {
    const token = localStorage.getItem("zg_push");
    localStorage.removeItem("zg_push");
    if (!token) return;
    await F.deleteDoc(F.doc(db, "pushTokens", token)).catch(() => {});
    try { const m = await msg(); await m.deleteToken(messaging); } catch {}
  };


  return {
    mode: "firebase",
    async init() { await firstAuth; },
    onAuth(f) { listeners.push(f); f(user); },
    get user() { return user; },
    signIn: wrap(async (email, pw) => { await A.signInWithEmailAndPassword(auth, email.trim(), pw); }),
    signUp: wrap(async (name, email, pw) => {
      const cred = await A.createUserWithEmailAndPassword(auth, email.trim(), pw);
      await A.updateProfile(cred.user, { displayName: name.trim() });
      try { await A.sendEmailVerification(cred.user); } catch {}
      if (user?.uid === cred.user.uid) { user.name = name.trim(); emitAuth(); } else { user = toUser(cred.user); emitAuth(); }
    }),
    signInGoogle: wrap(async () => {
      const p = new A.GoogleAuthProvider();
      p.setCustomParameters({ prompt: "select_account" }); // 휴대폰에 로그인된 계정으로 자동 진입하지 않고 매번 계정 선택
      await A.signInWithPopup(auth, p);
    }),
    signOut: wrap(async () => { await pushOff().catch(() => {}); await A.signOut(auth); }),

    list: wrap(async () => {
      const snap = await F.getDocs(col);
      return snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(byOrder);
    }),
    get: wrap(async (id) => {
      const d = await F.getDoc(F.doc(col, id));
      return d.exists() ? { id: d.id, ...d.data() } : null;
    }),
    save: wrap(async (data) => {
      const { id, ...rest } = data;
      if (id) {
        await F.updateDoc(F.doc(col, id), { ...rest, updatedAt: F.serverTimestamp() });
        return id;
      }
      const snap = await F.getDocs(col);
      const order = Math.max(0, ...snap.docs.map((d) => d.data().order || 0)) + 1;
      const ref = await F.addDoc(col, { ...rest, likes: [], order, createdAt: F.serverTimestamp() });
      return ref.id;
    }),
    remove: wrap(async (id) => { await F.deleteDoc(F.doc(col, id)); }),
    resetToSeed: wrap(async () => {
      const seed = await loadSeed();
      for (let i = 0; i < seed.length; i += 400) {
        const batch = F.writeBatch(db);
        seed.slice(i, i + 400).forEach(({ id, ...c }) => batch.set(F.doc(col, id), { ...c, likes: [] }));
        await batch.commit();
      }
    }),
    getSettings: wrap(async () => {
      const d = await F.getDoc(F.doc(db, "settings", "app"));
      return { ...DEFAULT_SETTINGS, ...(d.exists() ? d.data() : {}) };
    }),
    saveSettings: wrap(async (v) => {
      const clean = Object.fromEntries(Object.keys(DEFAULT_SETTINGS).map((k) => [k, v[k] ?? DEFAULT_SETTINGS[k]]));
      await F.setDoc(F.doc(db, "settings", "app"), clean);
    }),
    toggleLike: wrap(async (id) => {
      if (!user) throw new Error("로그인이 필요해요.");
      const ref = F.doc(col, id);
      const cur = (await F.getDoc(ref)).data().likes || [];
      const on = !cur.includes(user.uid);
      await F.updateDoc(ref, { likes: on ? F.arrayUnion(user.uid) : F.arrayRemove(user.uid) });
      return on ? [...cur, user.uid] : cur.filter((u) => u !== user.uid);
    }),
    comments: wrap(async (id) => {
      const q = F.query(F.collection(db, "cocktails", id, "comments"), F.orderBy("createdAt", "desc"), F.limit(100));
      const snap = await F.getDocs(q);
      return snap.docs.map((d) => {
        const v = d.data();
        return { id: d.id, ...v, createdAt: v.createdAt?.toMillis?.() || Date.now() };
      });
    }),
    addComment: wrap(async (id, text) => {
      if (!user) throw new Error("로그인이 필요해요.");
      await F.addDoc(F.collection(db, "cocktails", id, "comments"), {
        uid: user.uid, name: (user.name || "손님").slice(0, 40), text, createdAt: F.serverTimestamp(),
      });
    }),
    removeComment: wrap(async (id, cid) => { await F.deleteDoc(F.doc(db, "cocktails", id, "comments", cid)); }),


    // ── 푸시 알림 ──
    enablePush: wrap(async (onStep = () => {}) => {
      if (!user) throw new Error("로그인이 필요해요.");
      // 권한 요청은 버튼을 누른 바로 그 순간에 해야 함(아이폰)
      const noPopup = isIOS()
        ? "알림 허용 창이 뜨지 않았어요. 아이폰 설정 → 알림 → Bar-0갑 에서 알림을 켠 뒤 다시 눌러주세요."
        : "알림 허용 창이 뜨지 않았어요. 주소창 왼쪽 아이콘(🔔 또는 자물쇠) → 권한 → 알림 '허용'으로 바꾸거나, 휴대폰 설정 → 앱 → Chrome(또는 Bar-0갑) → 알림을 켠 뒤 다시 눌러주세요.";
      onStep("1/5 권한 확인");
      const perm = Notification.permission === "granted" ? "granted"
        : await Promise.race([Notification.requestPermission(), new Promise((r) => setTimeout(() => r("stuck"), 15000))]);
      if (perm === "denied") throw new Error(isIOS() ? "알림이 차단돼 있어요. 아이폰 설정 → 알림 → Bar-0갑 에서 허용해주세요." : "알림이 차단돼 있어요. 주소창 왼쪽 자물쇠 → 권한 → 알림 '허용', 또는 휴대폰 설정 → 앱 → Chrome(또는 Bar-0갑) → 알림을 켜주세요.");
      if (perm !== "granted") throw new Error(noPopup);
      await pushSave(onStep);
    }),
    disablePush: wrap(async () => { await pushOff(); }),
    orderStats: async () => {
      try { const d = await F.getDoc(F.doc(db, "stats", "orders")); return sumRecent(d.exists() ? d.data() : {}); }
      catch (e) { console.warn("주문 집계를 못 읽었어요", e); return {}; }
    },
    setMemberApproved: wrap(async (id, on) => {
      await F.setDoc(F.doc(db, "members", id), { approved: !!on, approvedAt: F.serverTimestamp() }, { merge: true });
    }),
    listMembers: wrap(async () => {
      const Fn = await import(`${base}/firebase-functions.js`);
      const r = await Fn.httpsCallable(Fn.getFunctions(app, "asia-northeast3"), "listMembers", { timeout: 30000 })();
      return r.data.members;
    }),
    testPush: wrap(async () => {
      const Fn = await import(`${base}/firebase-functions.js`);
      const r = await Fn.httpsCallable(Fn.getFunctions(app, "asia-northeast3"), "testPush", { timeout: 30000 })();
      return r.data;
    }),
    refreshPush: async () => {
      try { if (user && localStorage.getItem("zg_push") && Notification.permission === "granted") await pushSave(); } catch (e) { console.warn("푸시 갱신 실패", e); }
    },

    // ── 주문 ── (실시간: 새 주문·상태 변경이 바로 화면에 반영)
    placeOrder: wrap(async (o) => {
      if (!user) throw new Error("로그인이 필요해요.");
      const ref = await F.addDoc(F.collection(db, "orders"), { ...cleanOrder(o, user), createdAt: F.serverTimestamp(), updatedAt: F.serverTimestamp() });
      return ref.id;
    }),
    watchMyOrders(cb, onErr) {
      if (!user) { cb([]); return () => {}; }
      const q = F.query(F.collection(db, "orders"), F.where("uid", "==", user.uid), F.limit(100));
      return F.onSnapshot(q, (snap) => cb(snap.docs.map(orderOf).sort((a, b) => b.createdAt - a.createdAt)), (e) => onErr?.(errMsg(e)));
    },
    // 관리자 기간 조회 (to 가 없으면 지금까지)
    watchOrdersRange(from, to, cb, onErr) {
      const w = [F.where("createdAt", ">=", F.Timestamp.fromMillis(from))];
      if (to) w.push(F.where("createdAt", "<", F.Timestamp.fromMillis(to)));
      const q = F.query(F.collection(db, "orders"), ...w, F.orderBy("createdAt", "desc"), F.limit(1500));
      return F.onSnapshot(q, (snap) => cb(snap.docs.map(orderOf)), (e) => onErr?.(errMsg(e)));
    },
    watchOrdersSince(since, cb, onErr) {
      const q = F.query(F.collection(db, "orders"), F.where("createdAt", ">=", F.Timestamp.fromMillis(since)), F.orderBy("createdAt", "desc"), F.limit(300));
      return F.onSnapshot(q, (snap) => cb(snap.docs.map(orderOf)), (e) => onErr?.(errMsg(e)));
    },
    setOrderStatus: wrap(async (id, status) => {
      await F.updateDoc(F.doc(db, "orders", id), { status, updatedAt: F.serverTimestamp() });
    }),
  };
}

export async function createStore() {
  // 내 컴퓨터(localhost)에서 ?demo 를 붙이면 Firebase 대신 데모 저장소로 테스트
  const forceDemo = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).has("demo");
  if (hasFirebase && !forceDemo) {
    try { return await firebaseStore(); }
    catch (e) {
      console.error("Firebase 초기화 실패", e);
      // 실제 사이트에서는 데모 모드(데모 관리자 계정이 있음)로 넘어가지 않음
      if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) throw new Error("서버에 연결하지 못했어요. 인터넷 연결을 확인하고 다시 열어주세요.");
    }
  }
  return demoStore();
}
