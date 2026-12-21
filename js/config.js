// ─────────────────────────────────────────────────────────────
// Bar-0갑 (ZERO GAP) 설정 파일
//
// 1) firebase: Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹) 의 설정값을 붙여넣으세요.
//    비워두면 "데모 모드"로 동작합니다 (데이터가 이 브라우저에만 저장됨).
// 2) adminEmails: 관리자로 쓸 이메일 주소. firestore.rules 의 목록과 똑같이 맞춰주세요.
// ─────────────────────────────────────────────────────────────
export const config = {
  firebase: {
    apiKey: "AIzaSyCf54KpIEA3WRVzAGU3uH9qcEwTSDo1sA0",
    authDomain: "bar-0gap.firebaseapp.com",
    projectId: "bar-0gap",
    storageBucket: "bar-0gap.firebasestorage.app",
    messagingSenderId: "990856424677",
    appId: "1:990856424677:web:48eddbbe5fa31e7824780c",
  },
  // 3) vapidKey: Firebase 콘솔 > 프로젝트 설정 > 클라우드 메시징 > 웹 푸시 인증서 의 '키 쌍'(공개 키).
  //    비워두면 푸시 알림 버튼이 보이지 않아요 (앱 켜 둔 동안 알림은 그대로 동작).
  vapidKey: "BKFxH3mQyUpRJBhG_FIWW8DcscaLGaQNCbk-E7p3SX_CFRnJTWejkqBKUEan0vOVr_EI4cwoAW7VlBGCn4B-pU4",
  adminEmails: [
    "xtiansae@gmail.com",
    "ygap08@gmail.com",
  ],
};
