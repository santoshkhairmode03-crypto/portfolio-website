const config = window.PORTFOLIO_CONFIG;

const refs = {
  brandName: document.getElementById("brand-name"),
  heroName: document.getElementById("hero-name"),
  heroTitle: document.getElementById("hero-title"),
  heroTagline: document.getElementById("hero-tagline"),
  heroImage: document.getElementById("hero-image"),
  aboutIntro: document.getElementById("about-intro"),
  skillsList: document.getElementById("skills-list"),
  statsGrid: document.getElementById("stats-grid"),
  filterRow: document.getElementById("portfolio-filters"),
  projectGrid: document.getElementById("project-grid"),
  videoModal: document.getElementById("video-modal"),
  closeModal: document.getElementById("close-modal"),
  videoWrap: document.getElementById("video-wrap"),
  serviceGrid: document.getElementById("service-grid"),
  timeline: document.getElementById("timeline"),
  contactCards: document.getElementById("contact-cards"),
  resumeBtn: document.getElementById("resume-btn"),
  footerCopy: document.getElementById("footer-copy"),
  footerLinks: document.getElementById("footer-links"),
  floatingSocial: document.getElementById("floating-social"),
  heroWorkBtn: document.getElementById("hero-work-btn"),
  heroContactBtn: document.getElementById("hero-contact-btn"),
  menuBtn: document.getElementById("menu-btn"),
  siteNav: document.getElementById("site-nav"),
  pageLoader: document.getElementById("page-loader"),
  videoModal: document.getElementById("video-modal"),
  closeModal: document.getElementById("close-modal"),
  videoWrap: document.getElementById("video-wrap"),
  contactStatus: document.getElementById("contact-status"),
  contactForm: document.getElementById("contact-form")
};

function safeText(element, value) {
  if (!element) return;
  element.textContent = value || "";
}

function getIconMarkup(type) {
  const icons = {
    email:
      "<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M4 6h16c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V8c0-1.1.9-2 2-2zm0 2v.2l8 5.3 8-5.3V8H4zm16 8V10l-7.4 4.9c-.3.2-.6.3-.6.3s-.3-.1-.6-.3L4 10v6h16z'/></svg>",
    linkedin:
      "<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M6.94 6.5A1.94 1.94 0 1 1 3.06 6.5a1.94 1.94 0 0 1 3.88 0zM3.5 8.75h3V21h-3zM9.5 8.75h2.87v1.68h.04c.4-.75 1.39-1.55 2.86-1.55 3.06 0 3.63 2.01 3.63 4.62V21h-3v-5.2c0-1.24-.02-2.83-1.72-2.83-1.72 0-1.98 1.35-1.98 2.74V21h-3z'/></svg>",
    instagram:
      "<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 2.75A5.25 5.25 0 1 1 6.75 12 5.25 5.25 0 0 1 12 6.75zm0 2A3.25 3.25 0 1 0 15.25 12 3.25 3.25 0 0 0 12 8.75zM17.7 6.2a1.1 1.1 0 1 1-1.1 1.1 1.1 1.1 0 0 1 1.1-1.1z'/></svg>",
    whatsapp:
      "<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M20.5 3.5A11.8 11.8 0 0 0 1.8 17.6L1 23l5.5-1.4A11.8 11.8 0 1 0 20.5 3.5zm-8.6 18.1a9.7 9.7 0 0 1-4.9-1.3l-.35-.2-3.3.85.88-3.22-.22-.34A9.7 9.7 0 1 1 11.9 21.6zm5.6-6.9c-.3-.15-1.8-.9-2.07-1-.28-.1-.48-.15-.68.15s-.78 1-.95 1.2-.35.22-.65.07a8.2 8.2 0 0 1-2.4-1.48 9 9 0 0 1-1.66-2.07c-.18-.3 0-.46.14-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.07-.15-.68-1.65-.93-2.26-.25-.6-.5-.52-.68-.53h-.58c-.2 0-.53.07-.8.38s-1.04 1.02-1.04 2.5 1.07 2.91 1.22 3.1c.15.18 2.1 3.2 5.08 4.5 2.99 1.3 2.99.86 3.53.8.53-.05 1.8-.74 2.05-1.47.25-.73.25-1.35.18-1.47-.07-.12-.27-.18-.57-.33z'/></svg>"
  };

  return icons[type] || "";
}

function initBaseContent() {
  safeText(refs.brandName, config.personal.name);
  safeText(refs.heroName, config.personal.name);
  safeText(refs.heroTitle, config.personal.title);
  safeText(refs.heroTagline, config.personal.tagline);
  safeText(refs.aboutIntro, config.personal.aboutIntro);

  refs.heroImage.src = config.personal.heroImage;

  refs.heroWorkBtn.textContent = config.cta.workText;
  refs.heroWorkBtn.href = config.cta.workLink;
  refs.heroContactBtn.textContent = config.cta.contactText;
  refs.heroContactBtn.href = config.cta.contactLink;
  refs.resumeBtn.href = config.personal.resumeUrl;

  const year = new Date().getFullYear();
  refs.footerCopy.textContent = "Copyright " + year + " " + config.personal.name + ". All rights reserved.";
}

function createStats() {
  refs.statsGrid.innerHTML = "";
  config.stats.forEach((item) => {
    const card = document.createElement("article");
    card.className = "stat-item";
    card.innerHTML =
      "<strong data-target='" + item.value + "'>0" + (item.suffix || "") + "</strong><span>" + item.label + "</span>";
    refs.statsGrid.appendChild(card);
  });
}

function createSkills() {
  refs.skillsList.innerHTML = "";
  config.skills.forEach((skill) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = skill;
    refs.skillsList.appendChild(chip);
  });
}

function createFilters() {
  refs.filterRow.innerHTML = "";
  config.portfolioCategories.forEach((category, index) => {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (index === 0 ? " active" : "");
    btn.textContent = category;
    btn.type = "button";
    btn.dataset.category = category;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      createProjects(category);
    });
    refs.filterRow.appendChild(btn);
  });
}

function createProjects(activeCategory = "All") {
  refs.projectGrid.innerHTML = "";

  const filtered =
    activeCategory === "All"
      ? config.projects
      : config.projects.filter((project) => project.category === activeCategory);

  filtered.forEach((project) => {
    const article = document.createElement("article");
    article.className = "project-card reveal";
    const previewMarkup = project.videoUrl
      ? "<video class='project-preview' muted loop playsinline preload='metadata' src='" + project.videoUrl + "'></video>"
      : "<div class='project-preview placeholder'><span>No video added yet</span></div>";
    article.innerHTML =
      "<div class='project-thumb'>" +
      previewMarkup +
      "<button class='play-btn' type='button' aria-label='Play " + project.title + "'>▶</button>" +
      "</div>" +
      "<div class='project-body'><p class='project-meta'>" +
      project.category +
      "</p></div>";
    article.addEventListener("click", () => openVideoModal(project));
    refs.projectGrid.appendChild(article);

    // Play preview on hover (muted) and pause on leave
    const previewVid = article.querySelector("video.project-preview");
    if (previewVid) {
      previewVid.muted = true;

      const playPreview = () => {
        if (previewVid.readyState >= 3) {
          previewVid.play().catch(() => {});
        } else {
          const onCan = () => {
            previewVid.play().catch(() => {});
            previewVid.removeEventListener("canplay", onCan);
          };
          previewVid.addEventListener("canplay", onCan);
        }
      };

      article.addEventListener("pointerenter", playPreview);
      article.addEventListener("mouseenter", playPreview);

      const stopPreview = () => {
        previewVid.pause();
        try {
          previewVid.currentTime = 0;
        } catch (e) {}
      };

      article.addEventListener("pointerleave", stopPreview);
      article.addEventListener("mouseleave", stopPreview);
    }
  });

  activateReveal();
}

function openVideoModal(project) {
  if (!project.videoUrl || !refs.videoModal || !refs.videoWrap) return;

  refs.videoWrap.innerHTML =
    "<div class='video-shell'><video id='modal-video-player' class='modal-video' controls autoplay playsinline preload='metadata' src='" +
    project.videoUrl +
    "'></video></div>";

  const player = refs.videoWrap.querySelector("#modal-video-player");
  player.addEventListener("canplay", () => player.play().catch(() => {}), { once: true });

  refs.videoModal.classList.add("active");
  refs.videoModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeVideoModal() {
  if (!refs.videoModal || !refs.videoWrap) return;
  refs.videoModal.classList.remove("active");
  refs.videoModal.setAttribute("aria-hidden", "true");
  refs.videoWrap.innerHTML = "";
  document.body.classList.remove("modal-open");
}

function createServices() {
  refs.serviceGrid.innerHTML = "";
  config.services.forEach((service) => {
    const card = document.createElement("article");
    card.className = "service-card reveal";
    card.innerHTML = "<h4>" + service.name + "</h4><p>" + service.description + "</p>";
    refs.serviceGrid.appendChild(card);
  });
}

function createTimeline() {
  refs.timeline.innerHTML = "";
  config.experience.forEach((item) => {
    const row = document.createElement("article");
    row.className = "timeline-item reveal";
    row.innerHTML =
      "<p class='timeline-date'>" +
      item.date +
      "</p><h4>" +
      item.role +
      " - " +
      item.company +
      "</h4><p>" +
      item.detail +
      "</p>";
    refs.timeline.appendChild(row);
  });
}

function createContactCards() {
  refs.contactCards.innerHTML = "";
  const cards = [
    { label: "Email", value: config.personal.email, href: "mailto:" + config.personal.email, icon: "email" },
    {
      label: "LinkedIn",
      value: config.personal.linkedinUrl || "Profile",
      href: config.socials.linkedin,
      icon: "linkedin"
    },
    {
      label: "Instagram",
      value: "@" + (config.personal.instagramHandle || "instagram"),
      href: config.socials.instagram,
      icon: "instagram"
    },
    {
      label: "WhatsApp",
      value: config.personal.whatsappNumber || "Chat Now",
      href: config.socials.whatsapp,
      icon: "whatsapp"
    }
  ];

  cards.forEach((item) => {
    const card = document.createElement("a");
    card.className = "contact-card reveal";
    card.href = item.href;
    card.target = "_blank";
    card.rel = "noreferrer";
    card.innerHTML =
      "<span class='contact-icon'>" +
      getIconMarkup(item.icon) +
      "</span><div><h4>" +
      item.label +
      "</h4><p>" +
      item.value +
      "</p></div>";
    refs.contactCards.appendChild(card);
  });
}

function createFooterLinks() {
  refs.footerLinks.innerHTML = "";
  config.footerQuickLinks.forEach((item) => {
    const link = document.createElement("a");
    link.href = item.href;
    link.textContent = item.label;
    refs.footerLinks.appendChild(link);
  });
}

function createFloatingSocial() {
  refs.floatingSocial.innerHTML = "";
  const icons = [
    { key: "email", label: "Email" },
    { key: "linkedin", label: "LinkedIn" },
    { key: "instagram", label: "Instagram" },
    { key: "whatsapp", label: "WhatsApp" }
  ];

  icons.forEach((icon) => {
    const url = icon.key === "email" ? "mailto:" + config.personal.email : config.socials[icon.key];
    if (!url) return;

    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.target = "_blank";
    anchor.rel = "noreferrer";
    anchor.setAttribute("aria-label", icon.key);
    anchor.innerHTML = getIconMarkup(icon.key);
    refs.floatingSocial.appendChild(anchor);
  });
}

function setShowreel() {
  if (config.showreel.embedUrl) {
    if (/\.(mp4|mov|webm|avi)(\?|$)/i.test(config.showreel.embedUrl)) {
      refs.showreelCard.innerHTML =
        "<video id='showreel-player' class='showreel-video' controls playsinline preload='metadata' src='" +
        config.showreel.embedUrl +
        "'></video>";
    } else {
      refs.showreelPlayer.src = config.showreel.embedUrl;
      refs.showreelCard.addEventListener("mouseenter", () => {
        if (config.showreel.hoverPreviewUrl) {
          refs.showreelPlayer.src = config.showreel.hoverPreviewUrl;
        }
      });
      refs.showreelCard.addEventListener("mouseleave", () => {
        refs.showreelPlayer.src = config.showreel.embedUrl;
      });
    }
  } else {
    refs.showreelCard.innerHTML = "<div class='video-placeholder showreel-placeholder'><h3>Showreel slot available</h3><p>Add your featured edit in config.js when you send it.</p></div>";
  }
}

function activateReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  document.querySelectorAll(".reveal").forEach((item, index) => {
    item.style.transitionDelay = Math.min(index * 55, 220) + "ms";
    observer.observe(item);
  });
}

function animateStats() {
  const counters = document.querySelectorAll(".stat-item strong");
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const target = entry.target;
        const finalNumber = Number(target.dataset.target || "0");
        const suffix = target.textContent.replace(/[\d]/g, "");
        const duration = 1100;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const value = Math.floor(progress * finalNumber);
          target.textContent = value + suffix;
          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        };

        requestAnimationFrame(tick);
        statsObserver.unobserve(target);
      });
    },
    { threshold: 0.7 }
  );

  counters.forEach((counter) => statsObserver.observe(counter));
}

function wireNavigation() {
  refs.menuBtn.addEventListener("click", () => refs.siteNav.classList.toggle("open"));

  refs.siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => refs.siteNav.classList.remove("open"));
  });
}

function wireVideoModal() {
  if (!refs.videoModal || !refs.closeModal) return;

  refs.closeModal.addEventListener("click", (event) => {
    event.stopPropagation();
    closeVideoModal();
  });

  refs.videoModal.addEventListener("click", (event) => {
    if (event.target === refs.videoModal) {
      closeVideoModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeVideoModal();
    }
  });
}

function wireContactForm() {
  refs.contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(refs.contactForm);
    const subject = encodeURIComponent("Portfolio Inquiry: " + data.get("subject"));
    const body = encodeURIComponent(
      "Name: " +
        data.get("name") +
        "\nEmail: " +
        data.get("email") +
        "\n\nMessage:\n" +
        data.get("message")
    );
    refs.contactStatus.textContent = "Thank you. Your inquiry is ready to be sent through your email app.";
    refs.contactStatus.classList.add("show");
    refs.contactForm.reset();
    window.location.href = "mailto:" + config.personal.email + "?subject=" + subject + "&body=" + body;
  });
}

function hideLoader() {
  window.addEventListener("load", () => {
    setTimeout(() => {
      refs.pageLoader.classList.add("hidden");
    }, 350);
  });
}

function init() {
  initBaseContent();
  createStats();
  createSkills();
  createFilters();
  createProjects();
  createServices();
  createTimeline();
  createContactCards();
  createFooterLinks();
  createFloatingSocial();

  wireNavigation();
  wireVideoModal();
  wireContactForm();

  activateReveal();
  animateStats();
  hideLoader();
}

init();
