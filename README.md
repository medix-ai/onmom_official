# 온맘 (Onmom) — 소개 웹사이트

집으로 가져가는 산후조리원 · 서비스 소개 랜딩 (모바일 우선 · PC/태블릿 반응형)

실제 서비스: **https://onmomcare.app** (설치 없이 바로 쓰는 모바일 웹앱)
소개 사이트: **https://onmoom.com**

## 구성

| 파일 | 설명 |
|---|---|
| `index.html` | 서비스 소개 (문제 → 해결 → 핵심 기능 → 안전 설계 → 검증 → 의료 협력) |
| `business.html` | 사업 소개 · 비즈니스 모델 (B2B 조리원 구독 → B2G) |
| `styles.css` | 디자인 토큰 · 반응형 (모바일 → `≥768px` 태블릿 → `≥1024px` 데스크톱) |
| `main.js` | 스크롤 리빌 · 고정 CTA (의존성 없음) |
| `screens/web-*.jpg` | onmomcare.app 실제 화면 캡처 (780×1688, 2x) |
| `logos/*.png` | 연계 병원 로고 (각 병원 공식 사이트에서 수집, 투명 PNG) |
| `onmom_logo.png` | 로고 |

빌드 과정 없음 — `index.html`을 브라우저로 바로 열면 됩니다.

## 로컬 미리보기

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## 배포

`main` 브랜치에 push하면 GitHub Actions(`.github/workflows/deploy.yml`)가
GitHub Pages로 자동 배포합니다. 커스텀 도메인은 저장소 Settings → Pages에서 설정합니다.

## 화면 캡처 갱신

`screens/web-*.jpg`는 onmomcare.app의 실제 화면입니다.
서비스 UI가 바뀌면 390×844 뷰포트로 다시 캡처해 780×1688(2x) JPEG로 교체하세요.

## TODO

- 병원 로고 사용에 대한 각 병원의 서면 동의 확보 (현재 공식 사이트의 공개 로고 사용).
- 개인정보 처리방침 링크 (현재 onmomcare.app 내 문서 사용).
- 구형 iOS 앱 캡처(`screens/*.png`)와 `demo.mp4`, `온맘_비디오.mov`는 현재 미사용.
