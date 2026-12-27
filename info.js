(function () {
  const MOBILE = 600;
  const DESKTOP = 1100;
  const STACK = 900;

  const FRAME_H = { mobile: 480, tablet: 560, desktop: 693 };
  const IMAGE_H = { mobile: 460, tablet: 540, desktop: 672 };
  const DESKTOP_FRAME_H = 693;

  function breakpoint(width) {
    if (width < MOBILE) return "mobile";
    if (width < DESKTOP) return "tablet";
    return "desktop";
  }

  function applyInfoLayout() {
    const width = window.innerWidth;
    const bp = breakpoint(width);
    const mobile = bp === "mobile";
    const tablet = bp === "tablet";
    const stacked = mobile || (tablet && width < STACK);

    const pad = mobile ? 20 : tablet ? 40 : 200;
    const frameH = FRAME_H[bp];
    const imageH = IMAGE_H[bp];
    const scale = frameH / DESKTOP_FRAME_H;

    let frameW;
    let imageW;
    if (mobile) {
      frameW = width * 0.92;
      imageW = width * 0.88;
    } else if (tablet && width < STACK) {
      frameW = width * 0.7;
      imageW = width * 0.68;
    } else if (tablet) {
      frameW = width / 2.6;
      imageW = width / 2.7;
    } else {
      frameW = width / 3;
      imageW = width / 3.1;
    }

    const sepW = mobile ? frameW * 0.85 : width / 2;
    const radius = mobile ? 28 : tablet ? 32 : 35;
    const imageRadius = mobile ? 20 : tablet ? 22 : 25;
    const headline = mobile ? 36 : tablet ? 48 : 65;
    const heroTop = mobile ? 220 : tablet ? 200 : 260;
    const heroBottom = mobile ? 40 : tablet ? 56 : 80;
    const dashH = mobile ? 180 : tablet ? 240 : 300;
    const colGap = tablet ? 24 : 40;
    const beforeFrame = mobile ? 40 : 60;

    const root = document.documentElement;
    root.style.setProperty("--info-pad", pad + "px");
    root.style.setProperty("--info-frame-h", frameH + "px");
    root.style.setProperty("--info-image-h", imageH + "px");
    root.style.setProperty("--info-scale", String(scale));
    root.style.setProperty("--info-frame-w", frameW + "px");
    root.style.setProperty("--info-image-w", imageW + "px");
    root.style.setProperty("--info-sep-w", sepW + "px");
    root.style.setProperty("--info-radius", radius + "px");
    root.style.setProperty("--info-img-radius", imageRadius + "px");
    root.style.setProperty("--info-headline", headline + "px");
    root.style.setProperty("--info-hero-top", heroTop + "px");
    root.style.setProperty("--info-hero-bottom", heroBottom + "px");
    root.style.setProperty("--info-dash-h", dashH + "px");
    root.style.setProperty("--info-col-gap", colGap + "px");
    root.style.setProperty("--info-before-frame", beforeFrame + "px");

    document.body.classList.toggle("info-stacked", stacked);
    document.body.classList.toggle("info-mobile", mobile);
    document.body.classList.toggle("info-tablet", tablet);
  }

  function renderExperienceItem(item) {
    const link =
      item.linkUrl
        ? '<a class="info-experience-link" href="' +
          item.linkUrl +
          '" target="_blank" rel="noopener">' +
          (item.linkLabel || "View") +
          " →</a>"
        : "";

    return (
      '<div class="double-column-block info-experiences">' +
        '<div class="content-leading">' +
          '<h2 class="text-projectpage-heading info-experience">' +
            item.company +
          "</h2>" +
        "</div>" +
        '<div class="content-trailing">' +
          '<div class="experience-block">' +
            '<div class="experience-title-date">' +
              '<div class="text-projectpage-subheading info">' +
                item.role +
              "</div>" +
              '<div class="text-info-meta">' +
                item.dates +
              "</div>" +
            "</div>" +
            '<p class="text-projectpage-body info">' +
              item.summary +
            "</p>" +
            link +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function renderExperienceList(selector, items) {
    const root = document.querySelector(selector);
    if (!root || !items || !items.length) return;
    root.innerHTML = items.map(renderExperienceItem).join("");
  }

  function renderExperience() {
    renderExperienceList("[data-case-studies]", window.PORTFOLIO_CASE_STUDIES || []);
    renderExperienceList(
      "[data-selected-experience]",
      window.PORTFOLIO_SELECTED_EXPERIENCE
    );
    renderExperienceList(
      "[data-additional-experience]",
      window.PORTFOLIO_ADDITIONAL_EXPERIENCE
    );
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function renderJourney() {
    const root = document.querySelector("[data-journey]");
    const items = window.PORTFOLIO_JOURNEY || [];
    if (!root || !items.length) return;
    root.innerHTML = items
      .map(function (item) {
        return (
          '<li class="about-step">' +
            '<span class="about-step-year">' + esc(item.year) + "</span>" +
            '<div class="about-step-body">' +
              '<h3 class="about-step-title">' + esc(item.title) + "</h3>" +
              "<p>" + esc(item.text) + "</p>" +
            "</div>" +
          "</li>"
        );
      })
      .join("");
  }

  function renderSkills() {
    const root = document.querySelector("[data-skills]");
    const groups = window.PORTFOLIO_SKILLS || [];
    if (!root || !groups.length) return;
    root.innerHTML = groups
      .map(function (g) {
        return (
          '<div class="about-skill-group">' +
            '<span class="contact-label">' + esc(g.group) + "</span>" +
            '<ul class="about-chips">' +
              g.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") +
            "</ul>" +
          "</div>"
        );
      })
      .join("");
  }

  function setupCopyEmail() {
    const button = document.getElementById("copyEmail");
    const status = document.getElementById("copyStatus");
    if (!button) return;
    button.addEventListener("click", function () {
      const email = button.dataset.email;
      const done = function (ok) {
        if (status) status.textContent = ok ? "Copied. Paste it into your email app." : email;
        button.textContent = ok ? "Copied" : "Copy address";
        window.setTimeout(function () { button.textContent = "Copy address"; }, 2400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
  }

  applyInfoLayout();
  renderExperience();
  renderJourney();
  renderSkills();
  setupCopyEmail();
  window.addEventListener("resize", applyInfoLayout);
})();
