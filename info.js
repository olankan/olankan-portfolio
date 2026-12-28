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
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function renderRoles() {
    const root = document.querySelector("[data-roles]");
    const items = window.PORTFOLIO_ROLES || [];
    if (!root || !items.length) return;
    root.innerHTML = items
      .map(function (r) {
        return (
          '<li class="about-role">' +
            '<div class="about-role-head">' +
              '<h3 class="about-card-title">' + esc(r.company) + "</h3>" +
              '<span class="about-role-dates">' + esc(r.dates) + "</span>" +
            "</div>" +
            '<span class="about-role-title">' + esc(r.role) + "</span>" +
            "<p>" + esc(r.line) + "</p>" +
          "</li>"
        );
      })
      .join("");
  }

  function renderSkills() {
    const root = document.querySelector("[data-skills]");
    const items = window.PORTFOLIO_SKILLS || [];
    if (!root || !items.length) return;
    root.innerHTML = items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("");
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

  // "Write to me" opens a Gmail draft: the Gmail app on phones where it is
  // installed, otherwise Gmail on the web.
  function setupWriteToMe() {
    const link = document.getElementById("writeToMe");
    if (!link) return;
    link.addEventListener("click", function (event) {
      const ua = navigator.userAgent || "";
      const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      const isAndroid = /Android/i.test(ua);
      if (!isIOS && !isAndroid) return; // desktop: Gmail web compose in a new tab

      const to = encodeURIComponent(link.dataset.email);
      const subject = encodeURIComponent(link.dataset.subject);
      const web = link.href;
      event.preventDefault();

      if (isAndroid) {
        window.location.href =
          "intent://co?to=" + to + "&subject=" + subject +
          "#Intent;scheme=googlegmail;package=com.google.android.gm;S.browser_fallback_url=" +
          encodeURIComponent(web) + ";end";
        return;
      }

      // iOS: try the Gmail app, fall back to Gmail on the web if it doesn't open.
      let left = false;
      const onHide = function () { left = true; };
      document.addEventListener("visibilitychange", onHide, { once: true });
      window.location.href = "googlegmail:///co?to=" + to + "&subject=" + subject;
      window.setTimeout(function () {
        document.removeEventListener("visibilitychange", onHide);
        if (!left && !document.hidden) window.location.href = web;
      }, 1200);
    });
  }

  // Contact form: Netlify Forms. Sends in the background and shows a note,
  // and falls back to a normal form post if that fails.
  function setupContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    const status = document.getElementById("cf-status");
    const button = document.getElementById("cf-submit");
    if (/[?&]sent=1/.test(window.location.search) && status) {
      status.textContent = "Thanks, your message is on its way. I'll get back to you soon.";
    }
    form.addEventListener("submit", function (event) {
      if (!window.fetch || !window.URLSearchParams) return;
      event.preventDefault();
      button.disabled = true;
      status.textContent = "Sending…";
      const body = new URLSearchParams(new FormData(form)).toString();
      fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body })
        .then(function (res) {
          if (!res.ok) throw new Error(String(res.status));
          form.reset();
          status.textContent = "Thanks, your message is on its way. I'll get back to you soon.";
        })
        .catch(function () {
          status.textContent = "That didn't send. Please email me instead.";
        })
        .then(function () { button.disabled = false; });
    });
  }

  applyInfoLayout();
  renderExperience();
  renderRoles();
  renderSkills();
  setupCopyEmail();
  setupWriteToMe();
  setupContactForm();
  window.addEventListener("resize", applyInfoLayout);
})();
