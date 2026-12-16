'use strict';

/* ============================================================
   서지원 포트폴리오 — vCard 템플릿 기반 스크립트
   ============================================================ */

const elementToggleFunc = function (elem) { elem.classList.toggle('active'); };

/* ------------------------------------------------------------
   1. 모바일 사이드바 (연락처 펼치기)
   ------------------------------------------------------------ */

const sidebar = document.querySelector('[data-sidebar]');
const sidebarBtn = document.querySelector('[data-sidebar-btn]');

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener('click', function () { elementToggleFunc(sidebar); });
}

/* ------------------------------------------------------------
   2. 페이지 탭 + 해시 라우팅  (#about / #resume / #portfolio / #contact)
   ------------------------------------------------------------ */

const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

const showPage = function (pageName, shouldScroll) {

  const target = document.querySelector(`article[data-page="${pageName}"]`);
  if (!target) return false;

  pages.forEach((page) => page.classList.toggle('active', page === target));

  navigationLinks.forEach((link) => {
    link.classList.toggle('active', link.dataset.page === pageName);
  });

  if (shouldScroll !== false) window.scrollTo({ top: 0, behavior: 'auto' });

  return true;

};

navigationLinks.forEach((link) => {
  link.addEventListener('click', function () {
    showPage(this.dataset.page);
    if (history.replaceState) history.replaceState(null, '', `#${this.dataset.page}`);
  });
});

/* "전체 보기" 같은 이동 버튼 */
document.querySelectorAll('[data-jump]').forEach((btn) => {
  btn.addEventListener('click', function (event) {
    event.preventDefault();
    const pageName = this.dataset.jump;
    if (showPage(pageName) && history.replaceState) history.replaceState(null, '', `#${pageName}`);
  });
});

/* 첫 진입 시 해시가 있으면 그 탭으로 */
(function initFromHash() {
  const hash = (location.hash || '').replace('#', '');
  if (hash && document.querySelector(`article[data-page="${hash}"]`)) {
    showPage(hash, false);
  }
})();

window.addEventListener('hashchange', function () {
  const hash = (location.hash || '').replace('#', '');
  if (hash) showPage(hash, false);
});

/* ------------------------------------------------------------
   3. 프로젝트 상세 데이터
   ------------------------------------------------------------ */

const IMG = './assets/images/';

const PROJECTS = {

  pen: {
    kicker: '2021.11 — 2023 · Product · Branding',
    title: 'La Monto 딥펜 (DEEP PEN)',
    desc: '캘리그라피와 잉크 드로잉을 위한 딥펜입니다. 펜촉을 뽑을 때 잉크가 손에 묻고 부속품을 따로 챙겨야 했던 사용 방식을 문제로 잡고, 호리병 형상을 모티브로 펜대 안에 닙 2개 이상을 보관하며 빠르게 교체할 수 있는 일체형 구조를 만들었습니다. 2021~2022년 제품 디자인을 거쳐 2023년 개인 브랜드 La Monto로 패키지·인쇄물·전시 그래픽까지 같은 언어로 마감하고 디자인코리아 2023에 부스를 냈습니다.',
    outcomes: ['디자인코리아 2023 부스 전시', 'D2B 디자인페어 입선', '닙 2개 내장 · 교체 구조', '제품·패키지·인쇄·전시까지 직접 마감'],
    meta: [
      ['역할', '제품 디자인 · 3D 모델링 · 패키지 · 인쇄물 · 전시 그래픽'],
      ['도구', 'Rhino 3D · KeyShot · Illustrator · InDesign'],
      ['기간', '2021.11 — 2022.03 제품 디자인 · 2023 디자인코리아 전시'],
      ['결과물', '제품, 패키지, 명함 · 포스터 · 리플릿, 부스 그래픽']
    ],
    images: [
      ['lamonto-hand.jpg', 'La Monto 딥펜을 손에 쥐고 잉크병 위에서 촬영한 제품 사진'],
      ['lamonto-structure.jpg', '딥펜 단면과 닙 보관 구조 설명 이미지'],
      ['lamonto-scene.jpg', '딥펜과 잉크병을 놓은 스타일링 사진'],
      ['lamonto-cover.jpg', 'La Monto 딥펜 박스 패키지 사진'],
      ['lamonto-brand.jpg', '명함 · 배지 · 리플릿 · 사인 목업을 한 장에 모은 라몬토 브랜드 적용 이미지']
    ],
    links: [
      { label: 'YouTube — 디자인코리아 2023 부스 전시', href: 'https://youtu.be/tA0w2bQwp4E' },
      { label: 'YouTube — 제품디자인 졸업전시 준비 과정', href: 'https://youtu.be/1Sim4q-hHkQ' },
      { label: 'Instagram @la_monto_studio', href: 'https://www.instagram.com/la_monto_studio/' }
    ]
  },

  brand: {
    kicker: '2023 · Brand · Graphic',
    title: 'La Monto 브랜드 애플리케이션',
    desc: '딥펜 패키지의 오렌지 한 색을 기준으로 명함, 리플릿, 배지, 전시 사인까지 인쇄물 전체를 하나의 규칙으로 묶었습니다. 종이와 인쇄 사양을 직접 정하고 인쇄소와 조율해 마감했습니다.',
    outcomes: ['명함 · 리플릿 · 배지 · 사인 8종', '인쇄 사양 직접 확인 후 마감', '디자인코리아 2023 부스 적용'],
    meta: [
      ['역할', '브랜드 그래픽 · 인쇄물 · 전시 사인'],
      ['도구', 'Illustrator · InDesign'],
      ['기간', '2023']
    ],
    images: [
      ['lamonto-brand.jpg', 'La Monto 명함, 배지, 리플릿, 사인 이미지'],
      ['vm-card-mockup.jpg', '오렌지 배경 위에 흩어 놓은 라몬토 명함 목업', '1600 / 1140'],
      ['vm-card-mark.jpg', '라몬토 명함 워드마크 면', '1040 / 638'],
      ['vm-card-info.jpg', '라몬토 명함 이름 · 연락처 면', '1040 / 639'],
      ['vm-badge.jpg', '목걸이 줄에 건 라몬토 배지와 사원증 목업'],
      ['vm-stationery.jpg', '레터헤드 · 봉투 · 엽서 · 머그로 구성한 라몬토 문구 세트'],
      ['lamonto-cover.jpg', 'La Monto 딥펜 패키지']
    ],
    links: [
      { label: 'Instagram @la_monto_studio', href: 'https://www.instagram.com/la_monto_studio/' },
      { label: 'Pinterest — 브랜딩 아카이브', href: 'https://kr.pinterest.com/heejeekee07/_created/' }
    ]
  },

  expo: {
    kicker: 'International Trade Show · Booth Design',
    title: 'Expo & Exhibition — International Trade Show',
    desc: '해외 놀이기구 전시회에 참가해 부스 제품을 설계·제작·설치했습니다. 공룡 테마 클라이밍 구조물과 파도형 클라이머, 두개골 조형물을 부스 동선에 맞춰 배치하고, 현수막 사인과 안내 패널까지 같은 그래픽 규칙으로 마감했습니다. 전시 후에는 현장 설치까지 이어서 확인했습니다. 부스에서 선보인 제품이 해외 바이어 제안으로 이어져 제품 수주와 매출로 연결됐습니다.',
    outcomes: ['부스 제품 설계 · 제작 · 설치', 'Booth Design 3컷', 'On-site Installation 1컷', '현수막 사인 · 안내 패널 그래픽'],
    meta: [
      ['역할', '부스 제품 설계 · 3D 모델링 · 그래픽 · 설치'],
      ['도구', 'Rhino 3D · KeyShot · Illustrator'],
      ['구분', 'Booth Design 3컷 · On-site Installation 1컷']
    ],
    images: [
      ['expo-booth-wide.jpg', '국제 놀이기구 전시회 부스 — 파도형 클라이머와 공룡 테마 구조물', '1056 / 563'],
      ['expo-dino-structure.jpg', '공룡 테마 플레이 구조물 — 클라이밍 패널과 안내 패널', '1044 / 700'],
      ['expo-dino-skull.jpg', '공룡 두개골 조형물과 볼 클라이밍 구조물', '601 / 677'],
      ['expo-install-drone.jpg', '현장 설치(항공 촬영) — 파란 클라이밍 타워와 나선 슬라이드', '1007 / 763']
    ]
  },

  rocket: {
    kicker: '2022 · Product · 3D Modeling',
    title: 'Launch Light — 로켓 테이블 스탠드',
    desc: '자기부상으로 떠 있는 로켓 형태의 테이블 조명입니다. 로켓의 노즐과 날개를 그대로 제품 구조로 옮겼고, 3단으로 각도를 바꿔 스탠드이자 오브제로 쓰이게 했습니다. Rhino로 관절·부양부 구조를 모델링하고 KeyShot으로 렌더링했습니다.',
    outcomes: ['3단 각도 가변 구조', '자기부상 부양 방식', '시연 영상 공개'],
    meta: [
      ['역할', '제품 디자인 · 3D 모델링 · 렌더링'],
      ['도구', 'Rhino 3D · KeyShot'],
      ['기간', '2022.05 — 2022.11'],
      ['결과물', '제품, 렌더링 이미지, 시연 영상']
    ],
    images: [
      ['rocket-main.jpg', '로켓 테이블 스탠드 측면 렌더링'],
      ['rocket-angles.jpg', '세 가지 각도로 조절한 스탠드 렌더링'],
      ['rocket-dark.jpg', '노즐과 관절부 클로즈업 렌더링'],
      ['rocket-use.jpg', '책상 위에서 사용하는 모습']
    ]
  },

  mario: {
    kicker: '2023 · Product · Package',
    title: 'Mario Flower Diffuser',
    desc: '게임 속 오브젝트를 실물 디퓨저로 옮긴 캐릭터 제품입니다. 물과 오일을 넣고 닫는 동작만 남겨, 캐릭터를 다루는 재미가 사용 방식이 되게 했습니다. 같은 구조를 컬러만 바꿔 3종 블리스터 패키지로 전개했습니다.',
    outcomes: ['3종 패키지 라인업', '게임 오브젝트 → 조립·사용 가능한 구조', '4주 스튜디오 프로젝트'],
    meta: [
      ['역할', '제품 디자인 · 패키지 디자인 · 렌더링'],
      ['도구', 'Rhino 3D · KeyShot · Illustrator'],
      ['기간', '2023.04'],
      ['결과물', '제품, 패키지 3종, 렌더링 이미지']
    ],
    images: [
      ['mario-sky.jpg', '손에 든 마리오 플라워 디퓨저'],
      ['mario-package.jpg', '레드·블루·옐로 3종 블리스터 패키지'],
      ['mario-solution.jpg', '물과 오일을 넣는 사용 방식 설명 이미지']
    ]
  },

  purify: {
    kicker: '2021 · Product · Team Project',
    title: 'Purify — 공기청정 · 가습 2in1',
    desc: '백록담을 모티프로 한 2in1 공기청정·가습기입니다. 4인 팀에서 제품 구조와 목업, 렌더링을 맡아 원형에서 완성형까지 끌고 갔습니다. 슬랫 간격과 흡입 구조를 직접 목업으로 확인하며 형태를 정리했습니다.',
    outcomes: ['권역별 인테리어 메이커스 금상', '정화·가습 2in1 구조', '4인 팀 · 기여도 80%'],
    meta: [
      ['역할', '제품 디자인 · 목업 제작 · 렌더링'],
      ['도구', 'Rhino 3D · KeyShot · 목업(성형·샌딩·도장)'],
      ['기간', '2021.06 — 2021.09']
    ],
    images: [
      ['purify-main.jpg', 'Purify 공기청정 가습기 제품 사진'],
      ['purify-room.jpg', '테이블 위에 놓인 Purify'],
      ['purify-detail.jpg', '슬랫 구조와 목업 제작 과정']
    ]
  },

  playground: {
    kicker: '2024 — 2026 · Playground · Structure Design',
    title: '놀이시설 신규 구조물 설계',
    desc: '놀이시설·조경 구조물을 설계·제조하는 회사에서 미국 바이어 7개사(GameTime · Playcraft Systems · Play & Park · Superior, Aneby, CREO, Design Park)와 신규 구조물 20건을 설계했습니다. 미국 파트너에 제안서를 올려 제품 수주를 성사시켰고, 그 수주가 매출로 이어졌습니다(제안 → 수주 → 매출). Unit Net Series는 시리즈 전체의 3D 모델링과 렌더링을 한 세트로 완수했습니다.  Rhino로 구조를 모델링하고 GstarCAD로 도면 60+, 설치 매뉴얼 80+, 렌더링 70+를 제작해 파트리스트·체크리스트와 함께 표준화했습니다. AS/NZS · EN · ASTM 안전규정에 맞춰 이격과 부품 구성을 조정했고, 수족관 실내·해변·공원처럼 설치 환경이 달라도 같은 파츠로 대응하도록 기준을 맞췄습니다.',
    outcomes: ['US proposal → product order secured → revenue impact', 'Unit Net Series — full-set 3D modeling & rendering', '미국 바이어 7개사 협업', '신규 구조물 20건', '도면 60+ · 매뉴얼 80+ · 렌더링 70+', 'AS/NZS · EN · ASTM 규정 대응'],
    meta: [
      ['역할', '신규 구조물 설계 · 3D 모델링 · 도면 · 매뉴얼 · 체크리스트'],
      ['도구', 'Rhino 3D · GstarCAD · KeyShot'],
      ['기간', '2024.01 — 2026.07'],
      ['산출물', 'Rhino 모델링, GstarCAD 도면, 파트리스트, 설치 매뉴얼, 체크리스트']
    ],
    images: [
      ['play-fish-render.jpg', '피시 클라이머 3D 렌더', '1423 / 1105'],
      ['play-fish-render2.jpg', '그린 크리처 클라이머 렌더', '1492 / 1054'],
      ['play-fish-install.jpg', '수족관 놀이공간 설치 (미국) — 아이들이 피시 클라이머를 타고 있는 모습', '1173 / 912'],
      ['play-spider-render.jpg', '스파이더 클라이머 렌더', '1492 / 1054'],
      ['play-spider-render2.jpg', '스파이더 클라이머 렌더 — 컬러 변주', '1600 / 1130'],
      ['play-spider-install.jpg', '스파이더 클라이머 설치 — 아이들이 오르내리는 현장', '1224 / 864'],
      ['play-spider-scene.jpg', '스파이더 클라이머 설치 환경 시뮬레이션', '1448 / 1086'],
      ['play-egg-render.jpg', '에그 스피너 렌더', '1600 / 1067'],
      ['play-egg-render2.jpg', '에그 스피너 렌더 — 두 기를 나란히 배치한 안', '1600 / 1067'],
      ['play-egg-install.jpg', '에그 스피너 2기 — 해변 놀이터 설치', '1264 / 843'],
      ['play-monkey-scene.jpg', '몬키 클라이머 설치 환경 시뮬레이션', '1440 / 720'],
      ['play-crab-install.jpg', '클라이머 + 튜브 슬라이드 — 공원 설치', '922 / 1152']
    ],
    links: [
      { label: 'GameTime (USA)', href: 'https://www.gametime.com/' }
    ]
  },

  climber: {
    kicker: '2024 — 2026 · Playground · Concept',
    title: 'Character Climber Series',
    desc: '파이프와 패널의 구조를 먼저 정하고 파도·물방울 형태를 만든 개인 콘셉트입니다. 아이들의 등반·이동·체류 동선을 나눠 놀이 행동이 자연스럽게 이어지도록 했고, 머리 끼임(Head Probe) 기준에 맞춰 개구부와 간격을 조정했습니다.',
    outcomes: ['개인 콘셉트 5종', 'Head Probe 안전 기준 반영', '형태 · 동선 계획'],
    meta: [
      ['역할', '콘셉트 디자인 · 3D 모델링 · 렌더링'],
      ['도구', 'Rhino 3D · KeyShot'],
      ['기간', '2024 — 2026']
    ],
    images: [
      ['play-wave.jpg', '파도 형태 웨이브 클라이머 렌더링'],
      ['play-waterdrop.jpg', '물방울 형태 클라이머 렌더링']
    ]
  },

  sketch: {
    kicker: '2021 — 2023 · Sketch',
    title: '스케치 · 드로잉',
    desc: '모델링 전에 손으로 먼저 그립니다. 제품, 운송수단, 가구, 인물과 동물을 마커 렌더링과 연필 소묘로 정리한 작업입니다. 형태를 빠르게 여러 개 비교할 때 지금도 이 방식으로 시작합니다.',
    outcomes: ['마커 렌더링', '연필 소묘', '제품 · 운송수단 · 가구 · 인물'],
    meta: [
      ['도구', '마커 · 색연필 · 연필'],
      ['기간', '2021 — 2023']
    ],
    images: [
      ['sketch-1.jpg', '마커 렌더링 스케치 모음'],
      ['sketch-2.jpg', '연필 소묘와 제품 스케치 모음']
    ]
  },

  /* ---------- Visual & Graphic Design ---------- */

  'vm-brand': {
    kicker: '2020 — · Brand Identity',
    title: 'La Monto 브랜드 아이덴티티 시스템',
    desc: '개인 브랜드 라몬토의 로고와 표기 규칙, 컬러·패턴, 인쇄물과 사인까지 한 벌로 정리한 아이덴티티입니다. 닙과 잉크의 흐름을 동그라미 안에 담은 심볼과 세로로 쌓은 워드마크를 기본형으로 두고, 조합형·모노타입·반전형을 용도에 따라 나눠 씁니다. 로고를 일정한 간격으로 반복 배치한 워터마크 패턴은 패키지와 봉투, 배경에 같은 밀도로 깔리도록 간격과 여백을 맞췄습니다. 같은 규칙을 명함과 사원증, 레터헤드·봉투로 이어지는 문구 세트에 그대로 적용해 한 벌의 인쇄물로 마감했습니다.',
    outcomes: ['심볼 · 워드마크 · 조합형 로고 세트', '컬러 · 패턴 · 서체 규칙을 담은 가이드 시트', '명함 · 배지 · 문구 세트까지 적용', '간판 · 패키지 목업까지 적용 확인'],
    meta: [
      ['역할', '브랜드 아이덴티티 · 로고 · 인쇄물'],
      ['도구', 'Illustrator · InDesign'],
      ['기간', '2020 —'],
      ['결과물', '로고 세트, 브랜드 가이드, 명함 · 사원증, 문구 세트, 워터마크 패턴, 사인 목업']
    ],
    images: [
      ['vm-brand-mockup.jpg', '레터헤드 · 명함 · 봉투 · 머그 · 연필을 함께 놓은 라몬토 브랜드 목업', '4 / 3'],
      ['vm-brand-cover.jpg', '세로로 쪼갠 La monto 워드마크와 큰 원형 로고를 넣은 브랜드 커버', '1400 / 1980'],
      ['vm-brandguide.jpg', '로고 조합과 컬러 · 패턴 규칙을 정리한 브랜드 가이드 시트'],
      ['vm-logo-mark.jpg', '라몬토 심볼 — 동그라미 안에 담은 닙과 잉크의 흐름'],
      ['vm-wordmark.jpg', '세로로 쌓은 라몬토 워드마크'],
      ['vm-pattern.jpg', '로고를 반복 배치한 워터마크 패턴'],
      ['vm-card-mockup.jpg', '오렌지 배경 위에 흩어 놓은 라몬토 명함 목업', '1600 / 1140'],
      ['vm-card-mark.jpg', '라몬토 명함 워드마크 면', '1040 / 638'],
      ['vm-card-info.jpg', '라몬토 명함 이름 · 연락처 면', '1040 / 639'],
      ['vm-badge.jpg', '목걸이 줄에 건 라몬토 배지와 사원증 목업'],
      ['vm-stationery.jpg', '레터헤드 · 봉투 · 엽서 · 머그로 구성한 라몬토 문구 세트'],
      ['vm-signage.jpg', '건물 외벽에 로고를 적용한 사인 목업']
    ],
    links: [
      { label: 'Pinterest — 라몬토 보드', href: 'https://kr.pinterest.com/heejeekee07/라몬토-lamonto/' },
      { label: 'Instagram @la_monto_studio', href: 'https://www.instagram.com/la_monto_studio/' }
    ]
  },

  'vm-print': {
    kicker: '2026 · Print · Editorial',
    title: '라몬토 플래너 · 캘린더',
    desc: '직접 쓰려고 만든 기록 템플릿을 인쇄물로 다듬은 작업입니다. 주제 → 자유 기록 → 다음 행동으로 이어지는 아이디어 노트, 연간 목표를 한 장에 펼치는 만다라트, 시간표·할 일·집중도·에너지·감정을 한 장에 담은 투데이 플래너를 같은 격자와 여백 규칙으로 묶었습니다. 달마다 다른 오브제 일러스트로 채운 2026 플레이 캘린더와 12개월을 색으로 구분한 연력 포스터까지, 인쇄해서 쓰거나 아이패드에 저장해 쓰도록 여백을 잡았습니다.',
    outcomes: ['기록 템플릿 3종 · 캘린더 2종', '인쇄용 · 화면용 판형 동시 대응', '캘린더용 오브제 일러스트 12점'],
    meta: [
      ['역할', '템플릿 설계 · 편집 · 일러스트'],
      ['도구', 'Illustrator · InDesign'],
      ['기간', '2026'],
      ['결과물', '아이디어 노트, 만다라트, 투데이 플래너, 플레이 캘린더, 연력 포스터']
    ],
    images: [
      ['vm-planner2026-blue.jpg', '2026 연간 플래너 — Blue', '700 / 1575'],
      ['vm-planner2026-pink.jpg', '2026 연간 플래너 — Pink', '700 / 1574'],
      ['vm-yearplanner.jpg', '12개월 흐름을 색으로 구분한 2026 연력 포스터'],
      ['vm-mandal2026.jpg', '2026 Mandal-Art 만다라트 목표 템플릿', '1400 / 1980'],
      ['vm-note-grid.jpg', '주황 그리드 노트 시트 — Topic · Date · Next action', '1400 / 1980'],
      ['vm-todayplanner-v1.jpg', '오늘 하루 계획표 — 시간표 · 물 · 집중 · 투두 · 수면 · 기분', '1400 / 1986']
    ],
    links: [
      { label: 'Pinterest — 라몬토 보드', href: 'https://kr.pinterest.com/heejeekee07/라몬토-lamonto/' }
    ]
  },

  'vm-goods': {
    kicker: 'Illustration & Goods',
    title: '라몬토 일러스트 · 굿즈 그래픽',
    desc: '라몬토의 말 캐릭터를 안경닦이와 클리닝 클로스, 티셔츠에 옮긴 그래픽 작업입니다. 별을 든 말을 한 획으로 이어 그려 붉은색 한 색으로 눌러 담고, 원단 위에서 형태가 흐트러지지 않도록 선 굵기와 여백을 다시 잡았습니다. 파란 원단에서는 붉은 말과 노란 별로, 검은 티셔츠에서는 주황으로 색을 바꿔 같은 원화가 다른 물건으로 보이게 했습니다.',
    outcomes: ['말 캐릭터 원화 1점 → 굿즈 3종', '원단 · 의류에 맞춘 색 변주', '안경닦이 · 클리닝 클로스 · 그래픽 티셔츠'],
    meta: [
      ['역할', '캐릭터 일러스트 · 굿즈 그래픽'],
      ['도구', 'Illustrator · Procreate'],
      ['결과물', '안경닦이, 클리닝 클로스, 그래픽 티셔츠']
    ],
    images: [
      ['vm-griptok-house.jpg', '집 그립톡 도안 — 빨간 지붕과 얼굴, 파란 굴뚝 연기', '709 / 827'],
      ['vm-acryltok-bear.jpg', '곰 아크릴톡 도안 — 아기 곰을 안고 있는 큰 곰', '694 / 700'],
      ['vm-lenscloth-knit.jpg', '니트 안경닦이 실물 목업 — 파란 천에 빨간 말과 Lamonto 자수', '1000 / 1500'],
      ['vm-goods-cloth.jpg', '파란 원단에 붉은 말과 노란 별을 인쇄한 클리닝 클로스'],
      ['vm-goods-tshirt.jpg', '검은 티셔츠에 주황 말 그래픽을 넣은 제품 사진'],
      ['vm-badge.jpg', '목걸이 줄에 건 라몬토 배지와 사원증 목업']
    ],
    links: [
      { label: 'Pinterest — 라몬토 보드', href: 'https://kr.pinterest.com/heejeekee07/라몬토-lamonto/' }
    ]
  },

  'vm-paper': {
    kicker: '2026 · Stationery & Paper',
    title: 'La monto — 2026 종이 문구 라인',
    desc: '개인 브랜드 라몬토로 기획하고 인쇄까지 마친 2026 종이 문구 라인입니다. 사진 위에 그림과 손글씨를 얹은 엽서 앞 · 뒷면, 양초가 격자로 반복되는 메모지와 접시 세트, 나무 그림 편지지, 오브제 일러스트로 채운 Play: 2026 Edition 연간 캘린더, 12개월을 색으로 구분한 연간 플래너까지 같은 여백과 색 규칙으로 묶었습니다. 종이와 인쇄 사양을 직접 정하고 인쇄소와 조율해 마감했습니다.',
    outcomes: ['엽서 · 메모지 · 편지지 · 접시 세트', 'Play: 2026 Edition 연간 캘린더', '2026 연간 플래너 블루 · 핑크', '2026 인쇄 완료'],
    meta: [
      ['역할', '개인 브랜드 기획 · 그래픽 · 인쇄'],
      ['도구', 'Illustrator · InDesign'],
      ['기간', '2026'],
      ['결과물', '엽서 3종, 메모지, 편지지 세트, 접시 세트, 연간 캘린더, 연간 플래너 2색']
    ],
    images: [
      ['vm-paper-mockup.jpg', '어두운 탁자 위에 놓인 라몬토 엽서 · 메모지 · 접시 실물 사진', '1365 / 2048'],
      ['vm-calendar-frame.jpg', '액자 목업 — 햇살이 드는 실내에 건 Play: 2026 Edition 연간 캘린더', '1600 / 1200'],
      ['vm-calendar-flat.jpg', 'Play: 2026 Edition 연간 캘린더 도안 전체', '1600 / 1996'],
      ['vm-paper-cow-front.jpg', '스위스 목초지 사진 위에 소 그림과 SMALL JOY, BIG MOMENTUM 문구를 얹은 엽서 앞면', '595 / 886'],
      ['vm-paper-cow-back.jpg', '노란 바탕에 소 그림과 손글씨 선을 그린 엽서 뒷면', '593 / 886'],
      ['vm-paper-candle-note.jpg', '파란 양초가 격자로 반복되는 메모지 — Make your days Small Festivals', '599 / 886'],
      ['vm-paper-candle-set.jpg', '양초 패턴 메모지와 별이 흩어진 접시 두 장', '1323 / 886'],
      ['vm-paper-picnic-card.jpg', '초원 사진 위에 One Life, let’s live like a picnic 손글씨를 얹은 엽서', '1194 / 1772'],
      ['vm-paper-letter-set.jpg', '사진 편지지와 나무 그림 편지지로 묶은 편지지 세트', '1400 / 938'],
      ['vm-postcard-swiss.jpg', '스위스 풍경 사진에 손글씨를 얹은 엽서', '564 / 837'],
      ['vm-stationery.jpg', '레터헤드 · 봉투 · 엽서 · 머그로 구성한 라몬토 문구 세트', '908 / 917'],
      ['vm-mandal2026.jpg', '2026 Mandal-Art 만다라트 목표 템플릿', '1400 / 1980'],
      ['vm-note-grid.jpg', '주황 그리드 노트 시트 — Topic · Date · Next action', '1400 / 1980'],
      ['vm-todayplanner-v1.jpg', '오늘 하루 계획표 — 시간표 · 물 · 집중 · 투두 · 수면 · 기분', '1400 / 1986'],
      ['vm-todayplanner-v2.jpg', '오늘 하루 계획표 두 번째 버전', '1400 / 1980']
    ],
    links: [
      { label: 'Instagram @la_monto_studio', href: 'https://www.instagram.com/la_monto_studio/' }
    ]
  },

  'vm-postcard': {
    kicker: 'Photo · Postcard',
    title: '스위스 사진 엽서 — One life, let’s live like a picnic',
    desc: '스위스에서 직접 찍은 풍경 사진 위에 손글씨를 얹어 만든 엽서입니다. 특별한 순간보다 지나치기 쉬운 장면을 소품처럼 남기자는 생각에서 시작했고, 사진의 초록을 그대로 살리려고 글씨는 흰색 한 색, 그림은 선 한 겹으로만 올렸습니다.',
    outcomes: ['직접 촬영한 사진 1점 + 손글씨', '엽서 판형 편집', '브랜드 메시지를 문장으로 앉힌 그래픽'],
    meta: [
      ['역할', '사진 · 캘리그라피 · 편집'],
      ['도구', '직접 촬영 · 손글씨 · Illustrator'],
      ['결과물', '엽서']
    ],
    images: [
      ['vm-postcard-swiss.jpg', '스위스 풍경 사진에 One life, let’s live like a picnic 손글씨를 얹은 엽서']
    ]
  },

  'vm-chika': {
    kicker: '2023.08 · Brand · Product · App',
    title: '치카푸카 ChikaPuka — 어린이 양치 루틴 서비스',
    desc: '아이가 스스로 양치 습관을 지키게 하는 제품 · 서비스입니다. 게임 요소를 붙여 앱과 웹, 3D프린터로 만든 하드웨어까지 팀이 함께 개발했고, 저는 앱 화면과 상세 페이지 디자인을 맡았습니다. 칫솔이 닦일 때 생기는 진동 값을 센서로 읽어 데이터로 쌓고, 그 기록으로 아이에게 보상을 주는 구조입니다. 브랜드는 비누 거품을 배경으로 한 ✳ 심볼과 굵은 슬랩 세리프 워드마크로 잡았습니다.',
    outcomes: ['브랜드 로고 · 제품 · 앱 화면', '센서로 읽은 진동 값 → 보상 구조', '화이트 · 블루 · 코랄 3색 라인업', '해커톤 팀 프로젝트'],
    meta: [
      ['역할', '앱 UI · 상세 페이지 · 제품 (팀 프로젝트)'],
      ['도구', '3D 모델링 · 렌더링 · 3D 프린팅 · 앱 · 웹'],
      ['기간', '2023.08'],
      ['결과물', '스마트 칫솔 3색, 앱 · 웹 화면, 브랜드 로고']
    ],
    images: [
      ['vm-chikapuka-brand.jpg', '비누 거품 위에 앉힌 치카푸카 로고'],
      ['vm-chikapuka-hand.jpg', '손에 쥔 치카푸카 스마트 칫솔'],
      ['vm-chikapuka-lineup.jpg', '화이트 · 블루 · 코랄 3색 스마트 칫솔 라인업']
    ],
    links: [
      { label: 'Instagram — 치카푸카 게시물', href: 'https://www.instagram.com/ssurgge/p/Cvrdc2Mxz93/' }
    ]
  },

  'vm-plends': {
    kicker: '2023 · Brand · App',
    title: 'Plends — 반려식물 돌봄 서비스',
    desc: '개발자 1명 · 기획자 2명과 함께 반려식물을 안심하고 맡기는 서비스를 기획해 앱으로 만들었고, 저는 디자인을 맡았습니다. 테라리움을 선으로만 그린 마크와 넉넉한 라운드 워드마크로 브랜드를 잡고, 식물 사진을 배경으로 쓰는 화면 규칙을 정리했습니다. 2023 콘텐츠 유니버스 코리아(KINTEX)에서 대상을 받고 중소벤처기업부 장관상을 수상했으며 이데일리 인터뷰가 실렸습니다.',
    outcomes: ['2023 콘텐츠 유니버스 코리아 대상', '중소벤처기업부 장관상', '이데일리 인터뷰', '4인 팀 · 디자인 담당'],
    meta: [
      ['역할', '브랜드 디자인 · 앱 화면 (팀 프로젝트)'],
      ['도구', 'Illustrator · 앱 프로토타이핑'],
      ['기간', '2023'],
      ['결과물', '브랜드 마크, 앱 화면, 발표 자료']
    ],
    images: [
      ['vm-plends-mark.jpg', '테라리움 라인 드로잉과 Plends 워드마크로 만든 브랜드 마크'],
      ['vm-plends-wordmark.jpg', '식물 사진 위에 올린 Plends 워드마크']
    ],
    links: [
      { label: 'Instagram — Plends 게시물', href: 'https://www.instagram.com/ssurgge/p/C5S_C9IRFaO/' },
      { label: '이데일리 기사', href: 'https://www.edaily.co.kr/news/read?newsId=01899126635805064&mediaCodeNo=257' }
    ]
  }

};

/* ------------------------------------------------------------
   4. 프로젝트 필터
   ------------------------------------------------------------ */

const filterItems = document.querySelectorAll('[data-filter-item]');
const filterBtn = document.querySelectorAll('[data-filter-btn]');
const select = document.querySelector('[data-select]');
const selectItems = document.querySelectorAll('[data-select-item]');
const selectValue = document.querySelector('[data-selecct-value]');
const FILTER_LABEL = {
  all: '전체 보기',
  product: 'Product',
  living: 'Living & Goods',
  '3d': '3D Modeling',
  playground: 'Playground',
  sketch: 'Sketch'
};

const filterFunc = function (selectedValue) {

  filterItems.forEach((item) => {
    const categories = (item.dataset.category || '').split(' ');
    const isVisible = selectedValue === 'all' || categories.includes(selectedValue);
    item.classList.toggle('active', isVisible);
  });

};

let lastClickedBtn = filterBtn[0];

filterBtn.forEach((btn) => {
  btn.addEventListener('click', function () {
    const value = this.dataset.filter;
    filterFunc(value);
    if (selectValue) selectValue.textContent = FILTER_LABEL[value] || this.textContent;
    if (lastClickedBtn) lastClickedBtn.classList.remove('active');
    this.classList.add('active');
    lastClickedBtn = this;
  });
});

if (select) {
  select.addEventListener('click', function () { elementToggleFunc(this); });
}

selectItems.forEach((item) => {
  item.addEventListener('click', function () {
    const value = this.dataset.filter;
    filterFunc(value);
    if (selectValue) selectValue.textContent = this.textContent;
    filterBtn.forEach((btn) => btn.classList.toggle('active', btn.dataset.filter === value));
    lastClickedBtn = document.querySelector(`[data-filter-btn][data-filter="${value}"]`) || lastClickedBtn;
    if (select) select.classList.remove('active');
  });
});

/* ------------------------------------------------------------
   5. 프로젝트 상세 모달
   ------------------------------------------------------------ */

const modalContainer = document.querySelector('[data-modal-container]');
const overlay = document.querySelector('[data-overlay]');
const modalCloseBtn = document.querySelector('[data-modal-close-btn]');
const modalMedia = document.querySelector('[data-modal-media]');
const modalKicker = document.querySelector('[data-modal-kicker]');
const modalTitle = document.querySelector('[data-modal-title]');
const modalDesc = document.querySelector('[data-modal-desc]');
const modalOutcomes = document.querySelector('[data-modal-outcomes]');
const modalMeta = document.querySelector('[data-modal-meta]');
const modalLinks = document.querySelector('[data-modal-links]');

const closeModal = function () {
  if (!modalContainer) return;
  modalContainer.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
};

const openProject = function (key, focusImage) {

  const project = PROJECTS[key];
  if (!project || !modalContainer) return;

  modalMedia.innerHTML = project.images.map(function (image) {
    const ratio = image[2] ? ` style="--ar: ${image[2]};"` : '';
    return `<figure${ratio}><img src="${IMG}${image[0]}" alt="${image[1]}" loading="lazy"></figure>`;
  }).join('');

  modalKicker.textContent = project.kicker;
  modalTitle.textContent = project.title;
  modalDesc.textContent = project.desc;

  modalOutcomes.innerHTML = project.outcomes.map(function (text) {
    return `<li>${text}</li>`;
  }).join('');

  modalMeta.innerHTML = project.meta.map(function (row) {
    return `<div><dt>${row[0]}</dt><dd>${row[1]}</dd></div>`;
  }).join('');

  const links = project.links || (project.link ? [project.link] : []);

  if (modalLinks) {
    modalLinks.innerHTML = links.map(function (item) {
      return `<li><a class="project-link" href="${item.href}" target="_blank" rel="noopener">${item.label}</a></li>`;
    }).join('');
    modalLinks.hidden = links.length === 0;
  }

  modalContainer.classList.add('active');
  if (overlay) overlay.classList.add('active');
  document.body.style.overflow = 'hidden';

  /* 실제 스크롤은 .project-modal 안에서 일어난다 */
  const modalScroller = modalContainer.querySelector('.project-modal') || modalContainer;
  modalScroller.scrollTop = 0;

  /* 갤러리 썸네일에서 열었으면 그 이미지 위치로 바로 이동 */
  if (focusImage) {
    const figures = modalMedia.querySelectorAll('figure');
    let target = null;

    figures.forEach(function (figure) {
      const img = figure.querySelector('img');
      if (!target && img && (img.getAttribute('src') || '').endsWith(focusImage)) target = figure;
    });

    if (target) modalScroller.scrollTop = Math.max(target.offsetTop - 12, 0);
  }

};

document.querySelectorAll('[data-project]').forEach((btn) => {
  btn.addEventListener('click', function () { openProject(this.dataset.project, this.dataset.image); });
});

if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
if (overlay) overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') closeModal();
});

/* ------------------------------------------------------------
   6. 문의 폼 → 메일 작성(mailto)
   ------------------------------------------------------------ */

const form = document.querySelector('[data-form]');
const formInputs = document.querySelectorAll('[data-form-input]');
const formBtn = document.querySelector('[data-form-btn]');

formInputs.forEach((input) => {
  input.addEventListener('input', function () {
    if (form.checkValidity()) {
      formBtn.removeAttribute('disabled');
    } else {
      formBtn.setAttribute('disabled', '');
    }
  });
});

if (form) {
  form.addEventListener('submit', function (event) {

    event.preventDefault();

    const name = form.elements.name ? form.elements.name.value.trim() : '';
    const email = form.elements.email ? form.elements.email.value.trim() : '';
    const body = form.elements.body ? form.elements.body.value.trim() : '';

    const subject = `[포트폴리오 문의] ${name || '이름 없음'}`;
    const content = `${body}\n\n---\n보낸 사람: ${name}\n회신 이메일: ${email}`;

    window.location.href = 'mailto:heejeekee@naver.com'
      + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(content);
  });
}

/* ------------------------------------------------------------
   7. 원본 포트폴리오 페이지 라이트박스
   ------------------------------------------------------------ */

const pageLightbox = document.querySelector('[data-page-lightbox]');
const pageImage = document.querySelector('[data-page-image]');
const pageCaption = document.querySelector('[data-page-caption]');
const PAGE_TOTAL = document.querySelectorAll('[data-archive]').length;
let pageIndex = 1;

const openPage = function (page) {
  if (!pageLightbox || !pageImage) return;

  const total = PAGE_TOTAL || 29;
  pageIndex = Math.min(Math.max(parseInt(page, 10) || 1, 1), total);

  const file = String(pageIndex).padStart(2, '0');
  pageImage.src = `./assets/images/pages/page-${file}.jpg`;

  const source = document.querySelector(`[data-archive="${pageIndex}"] img`);
  pageImage.alt = source ? source.alt : `원본 포트폴리오 ${pageIndex}쪽`;

  if (pageCaption) pageCaption.textContent = `${pageIndex} / ${total}`;

  pageLightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
};

const closePage = function () {
  if (!pageLightbox) return;
  pageLightbox.classList.remove('active');
  document.body.style.overflow = '';
};

document.querySelectorAll('[data-archive]').forEach(function (btn) {
  btn.addEventListener('click', function () { openPage(this.dataset.archive); });
});

const pageCloseBtn = document.querySelector('[data-page-close]');
const pageOverlay = document.querySelector('[data-page-overlay]');
const pagePrevBtn = document.querySelector('[data-page-prev]');
const pageNextBtn = document.querySelector('[data-page-next]');

if (pageCloseBtn) pageCloseBtn.addEventListener('click', closePage);
if (pageOverlay) pageOverlay.addEventListener('click', closePage);
if (pagePrevBtn) pagePrevBtn.addEventListener('click', function () { openPage(pageIndex - 1); });
if (pageNextBtn) pageNextBtn.addEventListener('click', function () { openPage(pageIndex + 1); });

document.addEventListener('keydown', function (event) {
  if (!pageLightbox || !pageLightbox.classList.contains('active')) return;
  if (event.key === 'Escape') closePage();
  if (event.key === 'ArrowLeft') openPage(pageIndex - 1);
  if (event.key === 'ArrowRight') openPage(pageIndex + 1);
});
