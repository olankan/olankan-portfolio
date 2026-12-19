(function () {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const root = document.getElementById('projectRoot');
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const index = Math.max(0, projects.findIndex((project) => project.id === id));
  const project = projects[index] || projects[0];
  const nextProject = projects[index + 1];

  if (!project) {
    window.location.replace('index.html');
    return;
  }

  document.title = project.name + ' — Olankan Odeyemi';

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function overviewBody(text) {
    return String(text)
      .trim()
      .split(/(?<=\.)\s+/)
      .filter(Boolean)
      .map(escapeHtml)
      .join('<br/><br/>');
  }

  function cvList(items) {
    return (
      '<ul class="cv-list">' +
        (items || []).map((item) => '<li class="text-projectpage-body info">' + escapeHtml(item) + '</li>').join('') +
      '</ul>'
    );
  }

  function cvStack(technology) {
    return (
      '<p class="text-projectpage-body info">' +
        escapeHtml(String(technology || '').split(',').map((part) => part.trim()).filter(Boolean).join('  ·  ')) +
      '</p>'
    );
  }

  const meta = window.projectOverviewMeta(project);
  const screens = window.renderProjectPhones(project.images, 4);
  const carousel = window.renderProjectPhones(project.images, project.images.length);
  const chapters = [
    { id: 'overview', label: 'Overview' },
    { id: 'features', label: 'Features' },
    { id: 'technologies', label: 'Technologies' },
    { id: 'role', label: 'Role' },
  ];

  const tocLinks = chapters.map((chapter, i) => (
    '<a href="#' + chapter.id + '" class="chapter' + (i === 0 ? ' w--current' : '') + '">' +
      '<div>' + escapeHtml(chapter.label) + '</div>' +
    '</a>'
  )).join('');

  const nextBlock = nextProject
    ? (
      '<div class="section-divider">' +
        '<div class="container-general">' +
          '<div class="divider-wrapper"><div class="divider-line"></div></div>' +
        '</div>' +
      '</div>' +
      '<div class="section-next-project">' +
        '<div class="container-next-project">' +
          '<div class="text-projectpage-heading next-project">Next project:</div>' +
          '<article class="project-card-outline theme-' + escapeHtml(nextProject.colorClass) + '">' +
            '<div class="glare-item-top outer-edge"></div>' +
            '<a class="project-card" href="project.html?id=' + nextProject.id + '" data-delay="800">' +
              '<div class="glare-item-top inner-edge"></div>' +
              '<div class="projectcard-top">' +
                '<div class="projectcard-title-row">' +
                  '<div class="text-projectcard-title">' + escapeHtml(nextProject.name) + '</div>' +
                  '<svg class="icon-projectcard-arrow" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M6 16h18M16 8l8 8-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
                '</div>' +
                '<div class="text-projectcard-description">' +
                  '<span class="text-projectcard-description-company">' + escapeHtml(nextProject.cardCompany) + '</span> — ' +
                  escapeHtml(nextProject.cardDescription) +
                '</div>' +
              '</div>' +
              '<div class="project-card-phones">' +
                window.renderProjectPhones(nextProject.images, 2) +
              '</div>' +
              '<div class="project-card-colour ' + nextProject.colorClass + '"></div>' +
            '</a>' +
          '</article>' +
        '</div>' +
      '</div>'
    )
    : '';

  document.body.classList.add('project-themed', 'theme-' + project.colorClass);
  root.innerHTML =
    '<div class="section-back">' +
      '<a class="button-project-back" href="index.html" data-delay="600">' +
        '<svg class="icon-back-to-home" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
          '<path d="M14 8H4M8 4L4 8l4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>' +
        '<div class="text-button">Back</div>' +
      '</a>' +
    '</div>' +
    '<div class="sidebar-structure">' +
      '<div class="sidebar-structure-sides"></div>' +
      '<div class="sidebar-structure-middle"></div>' +
      '<div class="sidebar-structure-sides">' +
        '<div class="sidebar-content">' +
          '<div class="text-projectpage-overline sidebar">CONTENTS</div>' +
          '<div class="sidebar-chapters-wrapper">' + tocLinks + '</div>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<section class="section-banner ' + escapeHtml(project.colorClass) + '">' +
      '<div class="container-banner">' +
        '<div class="project-title-hero-wrapper">' +
          '<div class="title-wrapper">' +
            '<h1 class="text-hero project-title">' + escapeHtml(project.name) + '</h1>' +
            '<div class="text-projectpage-year">' + escapeHtml(meta.credit || project.cardCompany) + '</div>' +
          '</div>' +
          '<div class="project-banner-image-wrapper">' +
            '<div class="project-shots">' +
              '<div class="project-shots-grid">' + screens + '</div>' +
              '<div class="project-shots-carousel" data-carousel>' + carousel + '</div>' +
              '<div class="project-shots-dots" data-dots></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="project-fade"></div>' +
    '</section>' +
    '<section id="overview" class="section-overview">' +
      '<div class="container-overview">' +
        '<div class="overview-left">' +
          '<div class="overview-text-wrapper role-right-indent">' +
            '<div class="text-projectpage-overline">My Role</div>' +
            '<div class="text-projectpage-body info">' +
              '<span class="text-highlighted-body">' + escapeHtml(meta.roleTitle) + '</span> — ' +
              escapeHtml(meta.roleDetail) +
            '</div>' +
          '</div>' +
          '<div class="overview-text-wrapper">' +
            '<div class="text-projectpage-overline">Team</div>' +
            '<div class="text-projectpage-body info team">' + escapeHtml(meta.team) + '</div>' +
          '</div>' +
          '<div class="overview-text-wrapper">' +
            '<div class="text-projectpage-overline">Timeline &amp; Status</div>' +
            '<div class="text-projectpage-body info">' +
              escapeHtml(meta.timelineLead) + ', ' +
              '<span class="text-highlighted-body">' + escapeHtml(meta.timelineStatus) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="overview-right">' +
          '<div class="overview-text-wrapper">' +
            '<div class="text-projectpage-overline">Overview</div>' +
            '<div class="text-projectpage-body info">' + overviewBody(project.moreInfo) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +
    '<div class="section-cv">' +
      '<div class="container-general">' +
        '<section id="features" class="cv-block double-column-block info-experiences">' +
          '<div class="content-leading">' +
            '<h2 class="text-projectpage-heading info-experience">Features</h2>' +
          '</div>' +
          '<div class="content-trailing">' +
            cvList(project.keyFeatures) +
          '</div>' +
        '</section>' +
        '<section id="technologies" class="cv-block double-column-block info-experiences">' +
          '<div class="content-leading">' +
            '<h2 class="text-projectpage-heading info-experience">Technologies</h2>' +
          '</div>' +
          '<div class="content-trailing">' +
            cvStack(project.technology) +
          '</div>' +
        '</section>' +
        '<section id="role" class="cv-block double-column-block info-experiences">' +
          '<div class="content-leading">' +
            '<h2 class="text-projectpage-heading info-experience">Role</h2>' +
          '</div>' +
          '<div class="content-trailing">' +
            cvList(project.roles) +
          '</div>' +
        '</section>' +
      '</div>' +
    '</div>' +
    nextBlock;

  const carouselEl = root.querySelector('[data-carousel]');
  const dotsEl = root.querySelector('[data-dots]');
  if (carouselEl && dotsEl && project.images.length > 1) {
    dotsEl.innerHTML = project.images
      .map((_, i) => '<button type="button" class="project-dot' + (i === 0 ? ' is-active' : '') + '" data-index="' + i + '" aria-label="Show screenshot ' + (i + 1) + '" aria-pressed="' + (i === 0) + '"></button>')
      .join('');

    let page = 0;
    let interacted = false;
    const frames = Array.from(carouselEl.children);

    function updateDots() {
      dotsEl.querySelectorAll('.project-dot').forEach((dot, i) => {
        dot.classList.toggle('is-active', i === page);
        dot.setAttribute('aria-pressed', String(i === page));
      });
    }

    function goTo(next) {
      page = (next + frames.length) % frames.length;
      carouselEl.scrollTo({
        left: carouselEl.scrollLeft + frames[page].getBoundingClientRect().left - carouselEl.getBoundingClientRect().left - (carouselEl.clientWidth - frames[page].clientWidth) / 2,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
      updateDots();
    }

    carouselEl.addEventListener('pointerdown', () => { interacted = true; }, { passive: true });
    carouselEl.addEventListener('scroll', () => {
      const center = carouselEl.getBoundingClientRect().left + carouselEl.clientWidth / 2;
      let nearest = Infinity;
      frames.forEach((frame, i) => {
        const rect = frame.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - center);
        if (distance < nearest) { nearest = distance; page = i; }
      });
      updateDots();
    }, { passive: true });

    dotsEl.addEventListener('click', (event) => {
      const button = event.target.closest('[data-index]');
      if (!button) return;
      interacted = true;
      goTo(Number(button.dataset.index));
    });

    window.setInterval(() => {
      if (!interacted && !document.hidden && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.matchMedia('(max-width: 899px)').matches) {
        goTo(page + 1);
      }
    }, 3000);
  }

  const links = Array.from(root.querySelectorAll('.chapter'));
  const articleSections = Array.from(root.querySelectorAll('section[id]'));

  function setActive(sectionId) {
    links.forEach((link) => {
      link.classList.toggle('w--current', link.getAttribute('href') === '#' + sectionId);
    });
  }

  if (links.length && articleSections.length) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, {
      rootMargin: '-20% 0px -55% 0px',
      threshold: [0.15, 0.4, 0.7],
    });

    articleSections.forEach((section) => observer.observe(section));

    root.addEventListener('click', (event) => {
      const link = event.target.closest('.chapter');
      if (!link) return;
      const sectionId = (link.getAttribute('href') || '').slice(1);
      if (sectionId) setActive(sectionId);
    });
  }
})();
