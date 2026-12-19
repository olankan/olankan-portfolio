(function () {
  const list = document.querySelector('[data-work-list]');
  const projects = window.PORTFOLIO_PROJECTS || [];
  if (!list || !projects.length) return;

  list.innerHTML = projects.map((project) => (
    '<article class="project-card-outline theme-' + project.colorClass + '">' +
      '<div class="glare-item-top outer-edge"></div>' +
      '<a class="project-card" href="project.html?id=' + project.id + '" data-delay="800">' +
        '<div class="glare-item-top inner-edge"></div>' +
        '<div class="projectcard-top">' +
          '<div class="projectcard-title-row">' +
            '<div class="text-projectcard-title">' + project.name + '</div>' +
            '<svg class="icon-projectcard-arrow" viewBox="0 0 32 32" fill="none" aria-hidden="true">' +
              '<path d="M6 16h18M16 8l8 8-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
            '</svg>' +
          '</div>' +
          '<div class="text-projectcard-description">' +
            '<span class="text-projectcard-description-company">' + project.cardCompany + '</span> — ' +
            project.cardDescription +
          '</div>' +
        '</div>' +
        '<div class="project-card-phones">' +
          window.renderProjectPhones(project.images, 2) +
        '</div>' +
        '<div class="project-card-colour ' + project.colorClass + '"></div>' +
      '</a>' +
    '</article>'
  )).join('');
})();
