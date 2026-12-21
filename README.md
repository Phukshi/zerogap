# Bar-0갑 · ZERO GAP

칵테일 메뉴 & 레시피 웹사이트. GitHub Pages로 무료 호스팅되고, 로그인·좋아요·댓글·관리자 메뉴 편집은 Firebase(무료 Spark 요금제)로 동작합니다.

## 기능

- 메인: 칵테일 89종(메뉴.pptx에서 가져옴) 사진 카드, 이름/재료 검색, 베이스별 필터
- 상세: 왼쪽 사진 · 오른쪽 레시피(재료·용량, 만드는 법), 좋아요, 한 줄 후기(100자)
- 로그인: 이메일/비밀번호 회원가입, Google 로그인
- 관리자: 휴대폰 카메라로 사진 찍어 새 메뉴 추가, 레시피 편집(재료 자동완성, 용량 빠른 입력, 여러 줄 붙여넣기, 만드는 법 템플릿, 실시간 미리보기), 삭제

## 데모 모드와 실제 모드

`js/config.js`의 Firebase 설정이 비어 있으면 **데모 모드**로 동작합니다.
데모 모드에서는 계정·좋아요·댓글·추가한 메뉴가 **그 브라우저에만** 저장되므로, 다른 손님과 공유되지 않습니다.

- 데모 관리자 계정: `admin@zerogap.demo` / `zerogap1234`

## Firebase 연결하기 (약 10분)

1. <https://console.firebase.google.com> → **프로젝트 추가** (이름 예: `zerogap`, 애널리틱스는 꺼도 됨)
2. **빌드 > Authentication > 시작하기**
   - 로그인 방법: **이메일/비밀번호** 사용 설정, **Google** 사용 설정
   - **설정 > 승인된 도메인**에 `<GitHub아이디>.github.io` 추가
3. **빌드 > Firestore Database > 데이터베이스 만들기** (위치: `asia-northeast3 (서울)`, 프로덕션 모드)
   - **규칙** 탭에 이 저장소의 `firestore.rules` 내용을 붙여넣고, `your-admin@gmail.com`을 관리자 이메일로 바꾼 뒤 **게시**
4. **프로젝트 설정(톱니바퀴) > 내 앱 > 웹 앱 추가(</>)** → 나오는 `firebaseConfig` 값을 `js/config.js`의 `firebase`에 붙여넣기
5. `js/config.js`의 `adminEmails`에 관리자 이메일 입력 (규칙 파일과 동일하게)
6. 커밋·푸시하면 1~2분 뒤 사이트에 반영됩니다.
7. 관리자 이메일로 로그인(Google 권장) → **관리자 > 기본 메뉴 89종 불러오기**를 한 번 눌러주세요.

> 이메일/비밀번호로 가입한 관리자 계정은 **이메일 인증을 마쳐야** 관리자 권한이 생깁니다(가입 시 인증 메일 발송). Google 로그인은 바로 인정됩니다.
>
> `config.js`와 `firestore.rules`는 공개 저장소에 올라가므로 관리자 이메일이 공개됩니다. 개인 메일 대신 가게용 Google 계정을 쓰는 것을 권장합니다. (Firebase 웹 설정값 자체는 공개돼도 괜찮도록 설계되어 있고, 실제 보호는 보안 규칙이 담당합니다.)

## 사진 저장 방식

관리자가 올린 사진은 900×1200으로 자동 크롭·압축되어 Firestore 문서 안에 저장됩니다(Firebase Storage 유료 요금제 불필요). 기본 메뉴 89종 사진은 `images/menu/`에 있습니다.

## 파일 구조

```
index.html        페이지 뼈대
css/style.css     디자인
js/app.js         화면(메인, 상세, 로그인, 관리자 편집기)
js/store.js       데이터·로그인 (Firebase / 데모 모드)
js/config.js      Firebase 설정, 관리자 이메일
data/menu.json    기본 메뉴 데이터 (메뉴.pptx에서 추출)
firestore.rules   Firestore 보안 규칙
```
