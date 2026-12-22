// Bar-0갑 푸시 알림 서버 (Firebase Cloud Functions)
//  - 새 주문이 들어오면 → 관리자 기기들에 "새 주문" 푸시
//  - 관리자가 상태를 바꾸면 → 주문한 손님 기기에 "만드는 중 / 준비됐어요 / 취소" 푸시
//  - 손님이 직접 취소하면 → 관리자 기기에 "주문 취소" 푸시
// 기기 토큰은 앱이 Firestore pushTokens/{token} 에 저장해요.
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const { getMessaging } = require("firebase-admin/messaging");
const { getAuth } = require("firebase-admin/auth");
const { setGlobalOptions } = require("firebase-functions/v2");
const { onDocumentCreated, onDocumentUpdatedWithAuthContext } = require("firebase-functions/v2/firestore");
const logger = require("firebase-functions/logger");
const { onCall, HttpsError } = require("firebase-functions/v2/https");

// Firestore 데이터베이스와 같은 지역이어야 해요
const REGION = "asia-northeast3";
// js/config.js 의 adminEmails, firestore.rules 와 같게 맞춰주세요
const ADMIN_EMAILS = ["xtiansae@gmail.com", "ygap08@gmail.com"];

initializeApp();
setGlobalOptions({ region: REGION, maxInstances: 2, memory: "256MiB" });
const db = getFirestore();

const tableText = (o) => (o.table ? ` · ${o.table}번 테이블` : "");

// 관리자 기기: admin 표시가 있고, 지금도 관리자 목록에 있는 계정의 기기만
async function adminTokens() {
  const snap = await db.collection("pushTokens").where("admin", "==", true).get();
  logger.info("admin token docs", { n: snap.size });
  const ok = new Map();
  const out = [];
  for (const d of snap.docs) {
    const uid = d.get("uid");
    if (!ok.has(uid)) {
      try {
        const u = await getAuth().getUser(uid);
        ok.set(uid, !!u.email && u.emailVerified && ADMIN_EMAILS.includes(u.email.toLowerCase()));
      } catch { ok.set(uid, false); }
    }
    if (ok.get(uid)) out.push(d.id);
  }
  return out;
}

async function userTokens(uid) {
  const snap = await db.collection("pushTokens").where("uid", "==", uid).get();
  return snap.docs.map((d) => d.id);
}

async function send(tokens, data) {
  logger.info("push", { kind: data.kind, tokens: tokens.length, title: data.title });
  if (!tokens.length) return;
  const res = await getMessaging().sendEachForMulticast({
    tokens,
    data, // 알림 표시는 앱의 서비스워커(sw.js)가 직접 함
    webpush: { headers: { Urgency: "high", TTL: "1800" } },
  });
  logger.info("push result", { ok: res.successCount, fail: res.failureCount, errors: res.responses.filter((r) => r.error).map((r) => r.error.code + " " + r.error.message) });
  // 앱을 지웠거나 알림을 끈 기기는 정리
  const dead = [];
  res.responses.forEach((r, i) => {
    const code = r.error?.code || "";
    if (code === "messaging/registration-token-not-registered" || code === "messaging/invalid-registration-token" || code === "messaging/invalid-argument") dead.push(tokens[i]);
  });
  await Promise.all(dead.map((t) => db.collection("pushTokens").doc(t).delete().catch(() => {})));
}

// ── 메뉴판 'TOP 10 주문 많은 순'용 집계: stats/orders 문서에 날짜별·메뉴별 잔 수 ──
// { d20261221: { m028: 3, m076: 1 }, ... }  (한국 날짜 기준, 40일 지난 날은 지움)
const KEEP_DAYS = 40;
const dayKey = (ms) => "d" + new Date(ms + 9 * 3600 * 1000).toISOString().slice(0, 10).replace(/-/g, "");
const statsRef = () => db.collection("stats").doc("orders");
async function tally(o, sign) {
  if (!o?.cocktailId || !o.qty) return;
  const ms = o.createdAt?.toMillis?.() || Date.now();
  await statsRef().set({ [dayKey(ms)]: { [o.cocktailId]: FieldValue.increment(sign * o.qty) } }, { merge: true });
}
async function pruneStats() {
  const snap = await statsRef().get();
  const oldest = dayKey(Date.now() - KEEP_DAYS * 86400 * 1000);
  const del = Object.keys(snap.data() || {}).filter((k) => /^d\d{8}$/.test(k) && k < oldest);
  if (del.length) await statsRef().update(Object.fromEntries(del.map((k) => [k, FieldValue.delete()])));
}

exports.notifyNewOrder = onDocumentCreated("orders/{oid}", async (event) => {
  const o = event.data?.data();
  if (!o) return;
  try { await tally(o, 1); await pruneStats(); } catch (e) { logger.error("집계 실패", e); }
  await send(await adminTokens(), {
    title: "🍸 새 주문",
    body: `${o.cocktailName} ${o.qty}잔${tableText(o)} · ${o.name || "손님"}`,
    url: "#/admin/orders",
    tag: `order-${event.params.oid}`,
    kind: "admin",
  });
});

const CUSTOMER_MSG = {
  making: (o) => ({ title: "만드는 중이에요", body: `${o.cocktailName} ${o.qty}잔을 만들고 있어요.` }),
  done: (o) => ({ title: "준비됐어요! 🍸", body: `${o.cocktailName} ${o.qty}잔이 준비됐어요.` }),
  canceled: (o) => ({ title: "주문이 취소됐어요", body: `${o.cocktailName} ${o.qty}잔 주문이 취소됐어요.` }),
};

exports.notifyOrderStatus = onDocumentUpdatedWithAuthContext("orders/{oid}", async (event) => {
  const before = event.data?.before.data();
  const after = event.data?.after.data();
  if (!before || !after || before.status === after.status) return;
  const oid = event.params.oid;
  // 취소되면 집계에서 빼고, 취소를 되돌리면 다시 더함
  try {
    if (after.status === "canceled") await tally(after, -1);
    else if (before.status === "canceled") await tally(after, 1);
  } catch (e) { logger.error("집계 실패", e); }
  const byCustomer = event.authType === "app_user" && event.authId === after.uid;

  if (byCustomer && after.status === "canceled") {
    // 손님이 직접 취소 → 관리자에게
    await send(await adminTokens(), {
      title: "주문 취소",
      body: `${after.cocktailName} ${after.qty}잔${tableText(after)} · ${after.name || "손님"}님이 취소했어요`,
      url: "#/admin/orders",
      tag: `order-${oid}`,
      kind: "admin",
    });
    return;
  }
  const msg = CUSTOMER_MSG[after.status];
  if (!msg || byCustomer) return;
  await send(await userTokens(after.uid), { ...msg(after), url: "#/orders", tag: `my-${oid}`, kind: "customer" });
});

// 앱의 '시험' 버튼: 8초 뒤 내 기기들로 테스트 푸시 (그 사이 앱을 닫아 보면 됨)
exports.testPush = onCall(async (req) => {
  if (!req.auth) throw new HttpsError("unauthenticated", "로그인이 필요해요.");
  await new Promise((r) => setTimeout(r, 8000));
  const tokens = await userTokens(req.auth.uid);
  await send(tokens, { title: "🔔 테스트 알림", body: "이 알림이 보이면 푸시가 잘 오는 거예요!", url: "#/", tag: "test", kind: "test" });
  return { tokens: tokens.length };
});

// 관리자 화면 '회원 목록' — 가입·로그인 시각 + 주문 수 (관리자만)
exports.listMembers = onCall(async (req) => {
  const t = req.auth?.token;
  if (!t || !t.email_verified || !ADMIN_EMAILS.includes(String(t.email || "").toLowerCase())) {
    throw new HttpsError("permission-denied", "관리자만 볼 수 있어요.");
  }
  const users = [];
  let page;
  do { const r = await getAuth().listUsers(1000, page); users.push(...r.users); page = r.pageToken; } while (page);
  const agg = {};
  const snap = await db.collection("orders").select("uid", "qty", "status", "createdAt").get();
  snap.forEach((d) => {
    const o = d.data();
    if (!o.uid || o.status === "canceled") return;
    const a = (agg[o.uid] ||= { orders: 0, cups: 0, lastOrder: 0 });
    a.orders += 1; a.cups += o.qty || 0;
    const ms = o.createdAt?.toMillis?.() || 0;
    if (ms > a.lastOrder) a.lastOrder = ms;
  });
  const ms = (s) => (s ? Date.parse(s) || 0 : 0);
  const appr = {};
  (await db.collection("members").get()).forEach((d) => { appr[d.id] = { approved: d.get("approved") === true, requested: true }; });
  const members = users.map((u) => {
    const email = (u.email || "").toLowerCase();
    return {
      uid: u.uid, email: u.email || "", name: u.displayName || "",
      provider: u.providerData[0]?.providerId || "password",
      admin: ADMIN_EMAILS.includes(email), dev: email === ADMIN_EMAILS[0], disabled: !!u.disabled,
      createdAt: ms(u.metadata.creationTime), lastSignIn: ms(u.metadata.lastSignInTime), lastSeen: ms(u.metadata.lastRefreshTime),
      orders: 0, cups: 0, lastOrder: 0, ...(agg[u.uid] || {}),
      approved: ADMIN_EMAILS.includes(email) || !!appr[u.uid]?.approved, requested: !!appr[u.uid]?.requested,
    };
  });
  // 개발자 계정은 개발자 본인이 볼 때만 목록에 포함
  const isDev = String(t.email).toLowerCase() === ADMIN_EMAILS[0];
  const visible = isDev ? members : members.filter((m) => !m.dev);
  logger.info("listMembers", { by: t.email, count: visible.length });
  return { members: visible };
});

// 새 회원이 승인을 기다리면 관리자에게 푸시
exports.notifyNewMember = onDocumentCreated("members/{uid}", async (event) => {
  const m = event.data?.data();
  if (!m || m.approved) return;
  let name = m.name || "", email = m.email || "";
  try {
    await new Promise((r) => setTimeout(r, 3000)); // 회원가입 직후 닉네임이 저장될 때까지 잠깐 대기
    const u = await getAuth().getUser(event.params.uid);
    name = u.displayName || name; email = u.email || email;
  } catch {}
  await send(await adminTokens(), {
    title: "🙋 가입 승인 요청",
    body: `${name || "새 회원"}${email ? ` (${email})` : ""} 님이 승인을 기다려요`,
    url: "#/admin/members",
    tag: `member-${event.params.uid}`,
    kind: "member",
  });
});
