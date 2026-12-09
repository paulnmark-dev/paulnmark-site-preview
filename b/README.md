# B안 "Joyful Learning" 테마 (손글씨 + 컬러 블록)

참고: Lykke Kaffegårdar (Stockholm) 커피 페이지의 분위기. 큰 컬러 블록, 점선 라벨 박스, 모노 글씨 라벨, 각진 모서리, 손으로 그린 듯한 레터링.
로고, 폰트 파일, 일러스트, 문구는 가져오지 않았고 폴앤마크용으로 새로 만든 시스템이다.

## 파일
- `theme-b.css` : 모든 규칙이 `.pnm-b` 아래에만 적용됨 (아임웹 코드 위젯 안에서도 다른 부분과 안 부딪힘). 기존 `assets/style.css` 다음에 불러온다.
- `b.js` : 큰 제목 글자마다 살짝 기울기/높낮이를 줘서 손글씨처럼 보이게 함. 원래 문장은 aria-label로 남김. 움직임 줄이기 설정을 존중.
- `ko/index.html`, `ko/programs.html`, `en/index.html` : 기존 페이지 내용 그대로, 디자인만 B안.

## 색
보라 #5b34d1 · 핑크 #ff6f9c · 노랑 #ffd43b · 파랑 #2f4fd8 / 진파랑 #1a2c8f · 초록 #1f9d57 · 주황 #ff7a2f · 폴앤마크 빨강 #c61b2b · 크림 #fff8ee · 잉크 #15131a

## 폰트 (모두 무료 오픈 라이선스)
- 영문 큰 제목: Permanent Marker (Google Fonts, Apache 2.0)
- 한글 큰 제목: Bagel Fat One (Google Fonts, OFL)
- 손글씨 메모: Nanum Pen Script (OFL)
- 라벨: Space Mono (OFL)
- 본문: Pretendard (OFL, jsDelivr CDN)

## 사이트 전체에 적용하는 법
1. 각 페이지 `<head>`에서 `assets/style.css` 다음 줄에 폰트 링크 2줄 + `theme-b.css` 링크를 추가.
2. `<body>`에 `class="pnm-b"` 추가 (또는 콘텐츠 전체를 `<div class="pnm-b">`로 감싸기).
3. `</header>` 바로 다음에 `.b-ticker` 블록(선택), `</body>` 앞에 `b.js` 스크립트 추가.
4. 아임웹: 헤더 코드에 폰트 링크 + theme-b.css 내용을 넣고, 각 코드 위젯의 맨 바깥 div에 `pnm-b` 클래스를 붙이면 됨.
되돌리기: `theme-b.css` 링크와 `pnm-b` 클래스만 빼면 원래 디자인(A안)으로 돌아간다.
