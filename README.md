# raetive-startup — 배달대행 프로그램·지사 창업 검색용 랜딩

- 주소: https://platform2416.github.io/raetive-startup/
- 용도: `배달대행`, `배달대행 프로그램`, `배달대행 지사 창업`, `배달대행 프로그램 교체` 검색 유입 전용 원페이지
- 공식 홈페이지(`https://platform2416.github.io/raetive-platform/`)와 별도 저장소·별도 페이지다. 공식 홈페이지는 건드리지 않는다.

## 구성

- `index.html` — 히어로 · 비교표 · 핵심 기능 3축 · FAQ · 무료 상담 신청 · 푸터 + SEO 메타/JSON-LD(Service, FAQPage)
- `assets/css/style.css` — 다크 네이비 + 골드 톤, 모바일 390 / PC 1440 대응
- `assets/js/config.js` — Supabase URL·publishable key (공식 홈페이지와 동일)
- `assets/js/app.js` — 상담 폼(Supabase `public.inquiries` INSERT) · FAQ 아코디언 · 개인정보 모달 · 터치 확대/검색 방지
- `assets/img/` — 공식 홈페이지 이미지 재활용(사진은 1200px JPG로 최적화)
- `robots.txt`, `sitemap.xml` — 구글 서치콘솔·네이버 서치어드바이저 제출용

## 문의 폼

- `POST {supabaseUrl}/rest/v1/inquiries`
- 본문: `{ name, phone, region, inquiry_type, message, source: "startup-landing" }`
- 공식 홈페이지 어드민 `문의 접수 내역`과 같은 테이블이며, 저장 시 기존 DB 트리거가 ntfy 푸시를 보낸다.
- 실제 DB에 테스트 행을 남기지 말 것. 검증은 네트워크 mock으로 한다.

## 수정할 때

- CSS·JS를 고치면 `index.html`의 `?v=` 값을 올린다.
- `index.html`의 FAQ 문구를 바꾸면 하단 `FAQPage` JSON-LD도 같은 문구로 맞춘다.
- 금지 문구: `서산`, 외부 AI/출처 표기, 문자 상담 버튼.
