# raetive-startup — 래티브 창업·교체센터 (배달대행 지사 창업·프로그램 이전 원페이지)

- 주소: https://platform2416.github.io/raetive-startup/
- 용도: `배달대행 프로그램 교체`, `배달대행 지사 창업`, `배달대행 정산` 검색 유입 전용 원페이지
- 공식 홈페이지(`https://platform2416.github.io/raetive-platform/`)와 완전히 다른 별도 저장소·별도 컨셉(화이트 + 코발트 블루 B2B SaaS 톤)이다. 공식 홈페이지는 건드리지 않는다.

## 구성

- `index.html` — 히어로 · 고민 3카드 · 3단계 이전 로드맵 · 한눈 비교 · FAQ · 도입 상담 신청 · 푸터 + SEO 메타/JSON-LD(Service, FAQPage)
- `assets/css/style.css` — 화이트(#FFFFFF) + 연쿨그레이(#F4F6FA) + 딥코발트(#1D4ED8), 모바일 390 / PC 1440 대응
- `assets/js/config.js` — Supabase URL·publishable key (공식 홈페이지와 동일)
- `assets/js/app.js` — 상담 폼(Supabase `public.inquiries` INSERT) · FAQ 아코디언 · 개인정보 처리방침 모달 · 터치 확대/검색 방지
- `assets/img/` — `images` 명령으로 새로 만든 사진 3장(`hero-office.jpg`, `step-switch.jpg`, `store-counter.jpg`, 1200×675 JPG) + `favicon.png`
- `robots.txt`, `sitemap.xml` — 구글 서치콘솔·네이버 서치어드바이저 제출용

## 문의 폼

- `POST {supabaseUrl}/rest/v1/inquiries`
- 본문: `{ name, phone, region, inquiry_type, message, source: "startup-landing" }`
- 공식 홈페이지 어드민 `문의 접수 내역`과 같은 테이블이며, 저장 시 기존 DB 트리거가 ntfy 푸시를 보낸다.
- 실제 DB에 테스트 행을 남기지 말 것. 검증은 네트워크 mock으로 한다.

## 수정할 때

- CSS·JS를 고치면 `index.html`의 `?v=` 값을 올린다.
- `index.html`의 FAQ 문구를 바꾸면 JSON-LD `FAQPage`도 같은 문구로 맞춘다.
- 공식 홈페이지(`raetive-platform`)와 문구·색감·이미지가 겹치지 않게 새 문구로 쓴다.
- 금지 문구: `서산`, 외부 AI/출처 표기, 문자 상담 버튼.
