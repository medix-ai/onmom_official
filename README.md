# 포맘 (ForMom) — 소개 웹사이트

집으로 가져가는 산후조리원 · 서비스 소개 랜딩 (모바일 우선 · PC/태블릿 반응형)

- 실제 서비스: **https://onmomcare.app** (설치 없이 바로 쓰는 모바일 웹앱)
- 소개 사이트: **https://onmoom.com**

## 구성

| 파일 | 설명 |
|---|---|
| `index.html` | 서비스 소개 (문제 → 해결 → 핵심 기능 → 검증 → 안전 설계 → 연혁 → 의료 자문) |
| `business.html` | 사업 소개 · 비즈니스 모델 (B2B 기관 구독 → B2G) |
| `styles.css` | 브랜드 토큰 · 반응형 (모바일 → `≥768px` 태블릿 → `≥1024px` 데스크톱) |
| `main.js` | 스크롤 리빌 · 고정 CTA (의존성 없음) |
| `assets/` | 포맘 로고 · 파비콘 · OG 공유 이미지(1200×630) |
| `screens/app-*.jpg` | onmomcare.app 실제 화면 캡처 (780×1688, 2x) |
| `robots.txt` · `sitemap.xml` · `favicon.ico` | 검색엔진·브라우저용 |

빌드 과정 없음 — `index.html`을 브라우저로 바로 열면 됩니다.

## 브랜드

| 항목 | 값 |
|---|---|
| 서비스명 | 포맘 ForMom (2026.12 온맘에서 변경) |
| 코랄 | `#EE7F7A` |
| 브라운 | `#8C6E5E` |
| 로고 원본 | `로고/` 폴더 (svg · png, 가로형 · 아이콘 · 화이트) |

## 로컬 미리보기

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## 배포

`main` 브랜치에 push하면 GitHub Actions(`.github/workflows/deploy.yml`)가
GitHub Pages로 자동 배포합니다. 커스텀 도메인은 저장소 Settings → Pages에서 설정합니다.

## 화면 캡처 갱신

`screens/app-*.jpg`는 onmomcare.app의 실제 화면입니다.
390×844 뷰포트로 캡처해 780×1688(2x) JPEG로 교체하세요.

## TODO

- **서비스(onmomcare.app)가 아직 ‘온맘’ 브랜드입니다.** 앱을 포맘으로 교체한 뒤
  `screens/app-home.jpg`·`app-chat.jpg`를 다시 캡처해야 소개 사이트와 브랜드가 맞습니다.
- 기관·파트너 문의가 개인 Gmail로 갑니다. 팀 공용 주소로 교체 권장.
- 개인정보 처리방침 링크 (현재 onmomcare.app 내 문서 사용).
- 의료 자문 기관명은 협의 단계라 ‘수도권 K 의료원 · K 대학교병원’으로 익명 표기 중.
