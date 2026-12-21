// ─────────────────────────────────────────────────────────────
// Bar-0갑 (ZERO GAP) 설정 파일
//
// 1) firebase: Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹) 의 설정값을 붙여넣으세요.
//    비워두면 "데모 모드"로 동작합니다 (데이터가 이 브라우저에만 저장됨).
// 2) adminEmails: 관리자로 쓸 이메일 주소. firestore.rules 의 목록과 똑같이 맞춰주세요.
// ─────────────────────────────────────────────────────────────
export const config = {
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: "",
  },
  adminEmails: [
    // "your-admin@gmail.com",
  ],
};
