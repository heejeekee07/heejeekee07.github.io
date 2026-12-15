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
      ['lamonto-cover.jpg', 'La Monto 딥펜 박스 패키지 사진']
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
      ['lamonto-cover.jpg', 'La Monto 딥펜 패키지']
    ],
    links: [
      { label: 'Instagram @la_monto_studio', href: 'https://www.instagram.com/la_monto_studio/' },
      { label: 'Pinterest — 브랜딩 아카이브', href: 'https://kr.pinterest.com/heejeekee07/_created/' }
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
    desc: '놀이시설·조경 구조물을 설계·제조하는 회사에서 GameTime · Playcraft Systems · Play & Park · Superior(미국), Aneby(스웨덴), CREO(네덜란드), Design Park(한국)까지 7개사와 일하며 신규 구조물을 설계했습니다. 바이어 요구와 안전규정에 맞춰 Rhino로 구조를 모델링하고 GstarCAD로 도면을 작성했으며, 부품 구성을 표준화한 파트리스트 시스템을 세워 설계 변경에 빠르게 대응했습니다.',
    outcomes: ['해외·국내 바이어 7개사 협업', '신규 구조물 20건', '설계 도면 100건', '파트리스트 시스템 구축'],
    meta: [
      ['역할', '신규 구조물 설계 · 3D 모델링 · 도면'],
      ['도구', 'Rhino 3D · GstarCAD · KeyShot'],
      ['기간', '2024.01 — 2026.07'],
      ['기여도', '70% · 바이어 7개사']
    ],
    images: [
      ['play-insitu.jpg', '물방울 형태 클라이머가 설치된 놀이터'],
      ['play-tube.jpg', '튜브 슬라이드가 결합된 놀이 구조물'],
      ['play-monkey.jpg', '원숭이 캐릭터 클라이머가 설치된 놀이터'],
      ['play-crab.jpg', '게 형태 클라이머가 설치된 놀이터']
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

const openProject = function (key) {

  const project = PROJECTS[key];
  if (!project || !modalContainer) return;

  modalMedia.innerHTML = project.images.map(function (image) {
    return `<figure><img src="${IMG}${image[0]}" alt="${image[1]}" loading="lazy"></figure>`;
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
  modalContainer.scrollTop = 0;

};

document.querySelectorAll('[data-project]').forEach((btn) => {
  btn.addEventListener('click', function () { openProject(this.dataset.project); });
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
