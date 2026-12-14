/* ==========================================================================
   PERSONAL PORTFOLIO DATA (Edit the arrays below to update site content)
   ========================================================================== */

/**
 * 1. GitHub username used to auto-load public repositories.
 */
const GITHUB_USERNAME = "purrrotocol";

/**
 * 2. Interests shown in the hero typing animation.
 */
const INTERESTS = [
  "Software Development",
  "Full Stack Development",
  "AI",
  "Machine Learning",
  "Quantum Computing",
];

/**
 * 3. Quick-facts card items in the About section.
 */
const QUICK_FACTS = [
  { label: "Degree", value: "B.Tech in Computer Science & Engineering" },
  { label: "College", value: "SRM University AP" },
  { label: "Year", value: "First Year" },
  { label: "Research Lab", value: "Member, Singularity Research Lab" },
];

/**
 * 4. Technical skills (names only — no levels, percentages, or progress bars).
 * TODO: Add any additional verified skills from LinkedIn here.
 */
const SKILLS = [
  "C",
  "Python",
  "HTML",
  "CSS",
  "JavaScript",
  "Git & GitHub",
  "Quantum Computing",
];

/**
 * 5. Featured projects.
 * - Any additional public repos from GitHub are appended automatically below.
 * - Leave liveDemo as null (or "") to hide the Live Demo button.
 * - TODO: Replace the marked placeholder fields on NexEdit once you provide its repo URL/details.
 */
const FEATURED_PROJECTS = [
  {
    title: "NexEdit",
    badge: "Hackathon Project",
    collaborator: "Built in collaboration with Anmol Jaiswal",
    description:
      "[Placeholder: Add a short description of what NexEdit does once the repository URL or project summary is provided.]",
    tech: ["Placeholder: Tech Stack"],
    githubUrl: "", // TODO: Add NexEdit GitHub repository URL here
    liveDemoUrl: null, // Optional: add live demo URL or keep null to hide
    isPlaceholder: true,
  },
  {
    title: "quantum-foundation-task_anushka",
    badge: "GitHub Repository",
    collaborator: "",
    description: "Quantum projects and research work",
    tech: ["PowerShell"],
    githubUrl: "https://github.com/purrrotocol/quantum-foundation-task_anushka",
    liveDemoUrl: null,
    isPlaceholder: false,
  },
];

/**
 * 6. Experience, Hackathons, and Certifications cards.
 * TODO: Add any additional verified roles/items from LinkedIn here.
 */
const EXPERIENCE_ITEMS = [
  {
    category: "Research",
    icon: "lab",
    title: "Singularity Research Lab",
    meta: "SRM University AP",
    description:
      "Member of the Singularity Research Lab, exploring foundational research and emerging technologies alongside peers.",
    linkLabel: "",
    linkUrl: "",
  },
  {
    category: "Hackathon",
    icon: "trophy",
    title: "2nd Position — Synora Hackathon",
    meta: 'Team "Desperados" · Microsoft Student Community',
    description:
      'Secured 2nd position with Team "Desperados" in the Synora hackathon conducted via Microsoft Student Community.',
    linkLabel: "",
    linkUrl: "",
  },
  {
    category: "Certification",
    icon: "badge",
    title: "IBM — Basics of Quantum Information",
    meta: "Issued Nov 23, 2026",
    description:
      "Verified IBM credential covering foundational concepts in quantum information.",
    linkLabel: "Verify credential",
    linkUrl: "https://www.credly.com/badges/e6907c10-bbc1-4511-b296-6aabf91ca423",
  },
];

/**
 * 7. Currently Exploring topics in the Experience section.
 */
const CURRENTLY_EXPLORING = [
  "Full Stack Development",
  "Quantum Computing",
  "AI/ML",
  "Data Structures & Algorithms",
];

/**
 * 8. Contact cards (no form — direct external links opening in a new tab).
 */
const CONTACT_LINKS = [
  {
    label: "Email",
    handle: "anushkaranjan.ranchi@gmail.com",
    href: "mailto:anushkaranjan.ranchi@gmail.com",
    icon: "email",
    cta: "Send an email",
  },
  {
    label: "Instagram",
    handle: "@anushka.rnjn",
    href: "https://www.instagram.com/anushka.rnjn/?hl=en",
    icon: "instagram",
    cta: "Visit profile",
  },
  {
    label: "GitHub",
    handle: "@purrrotocol",
    href: "https://github.com/purrrotocol",
    icon: "github",
    cta: "View repositories",
  },
  {
    label: "LinkedIn",
    handle: "Anushka Ranjan",
    href: "https://www.linkedin.com/in/anushka-ranjan-35387a421/",
    icon: "linkedin",
    cta: "Connect on LinkedIn",
  },
];

/* ==========================================================================
   ICON HELPERS (Inline SVGs — zero external icon dependency)
   ========================================================================== */
const ICONS = {
  github: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>`,
  external: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>`,
  lab: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"></path><path d="M8.5 2h7"></path><path d="M7 16h10"></path></svg>`,
  trophy: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>`,
  badge: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg>`,
  email: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`,
  instagram: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
};

/* ==========================================================================
   DOM HELPERS & RENDERERS
   ========================================================================== */
function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (typeof text === "string") el.textContent = text;
  return el;
}

function renderQuickFacts() {
  const list = document.getElementById("quick-facts-list");
  if (!list) return;
  list.replaceChildren();

  QUICK_FACTS.forEach((fact) => {
    const item = createEl("div", "fact-item");
    const dt = createEl("dt", "", fact.label);
    const dd = createEl("dd", "", fact.value);
    item.append(dt, dd);
    list.appendChild(item);
  });
}

function renderSkills() {
  const list = document.getElementById("skills-list");
  if (!list) return;
  list.replaceChildren();

  SKILLS.forEach((skillName) => {
    const li = createEl("li", "skill-pill", skillName);
    list.appendChild(li);
  });
}

function buildProjectCard(project) {
  const card = createEl("article", "neu-card project-card reveal");

  // Preview area
  const preview = createEl("div", "project-preview");
  const previewTop = createEl("div", "preview-top");
  const badgeClass = project.isPlaceholder
    ? "preview-badge is-placeholder"
    : "preview-badge";
  const badge = createEl("span", badgeClass, project.badge || "Project");
  previewTop.appendChild(badge);

  const motif = createEl("p", "preview-motif", project.title);
  preview.append(previewTop, motif);

  // Body
  const body = createEl("div", "project-body");
  const title = createEl("h3", "project-title", project.title);
  body.appendChild(title);

  if (project.collaborator) {
    const collab = createEl("p", "project-collab", project.collaborator);
    body.appendChild(collab);
  }

  const descClass = project.isPlaceholder
    ? "project-desc is-placeholder"
    : "project-desc";
  const desc = createEl(
    "p",
    descClass,
    project.description || "No description provided on GitHub."
  );
  body.appendChild(desc);

  // Tech chips
  if (Array.isArray(project.tech) && project.tech.length > 0) {
    const chips = createEl("div", "tech-chips");
    project.tech.forEach((item) => {
      const chipClass = project.isPlaceholder
        ? "tech-chip is-placeholder"
        : "tech-chip";
      chips.appendChild(createEl("span", chipClass, item));
    });
    body.appendChild(chips);
  }

  // Action links
  const links = createEl("div", "project-links");
  if (project.githubUrl) {
    const ghLink = createEl("a", "project-link");
    ghLink.href = project.githubUrl;
    ghLink.target = "_blank";
    ghLink.rel = "noopener";
    ghLink.setAttribute("aria-label", `View ${project.title} on GitHub`);
    ghLink.innerHTML = `${ICONS.github}<span>GitHub</span>`;
    links.appendChild(ghLink);
  } else {
    const ghPlaceholder = createEl(
      "span",
      "project-link is-placeholder",
      "GitHub URL placeholder"
    );
    links.appendChild(ghPlaceholder);
  }

  // Hide live demo link unless a valid URL is present
  if (project.liveDemoUrl) {
    const demoLink = createEl("a", "project-link");
    demoLink.href = project.liveDemoUrl;
    demoLink.target = "_blank";
    demoLink.rel = "noopener";
    demoLink.setAttribute("aria-label", `Open live demo for ${project.title}`);
    demoLink.innerHTML = `${ICONS.external}<span>Live Demo</span>`;
    links.appendChild(demoLink);
  }

  body.appendChild(links);
  card.append(preview, body);
  return card;
}

function renderProjects(projects) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  grid.replaceChildren();

  projects.forEach((project) => {
    grid.appendChild(buildProjectCard(project));
  });

  observeRevealElements();
}

async function loadGitHubRepos() {
  const statusEl = document.getElementById("github-status");
  const baseProjects = FEATURED_PROJECTS.map((item) => ({ ...item }));

  renderProjects(baseProjects);

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(
        GITHUB_USERNAME
      )}/repos?sort=updated&per_page=20`,
      { headers: { Accept: "application/vnd.github+json" } }
    );

    if (!response.ok) {
      throw new Error(`GitHub API responded with ${response.status}`);
    }

    const repos = await response.json();
    if (!Array.isArray(repos)) return;

    const knownUrls = new Set(
      baseProjects
        .map((p) => (p.githubUrl || "").toLowerCase().replace(/\/+$/, ""))
        .filter(Boolean)
    );
    const knownTitles = new Set(
      baseProjects.map((p) => (p.title || "").toLowerCase())
    );

    // Sync real description / language / homepage if a featured repo matches GitHub
    const mergedProjects = baseProjects.map((project) => {
      const match = repos.find(
        (repo) =>
          repo.name.toLowerCase() === project.title.toLowerCase() ||
          repo.html_url.toLowerCase() ===
            (project.githubUrl || "").toLowerCase()
      );
      if (!match) return project;

      const tech = [];
      if (match.language) tech.push(match.language);
      if (Array.isArray(match.topics)) {
        match.topics.forEach((t) => {
          if (!tech.includes(t)) tech.push(t);
        });
      }

      return {
        ...project,
        description: match.description || project.description,
        tech: tech.length > 0 ? tech : project.tech,
        githubUrl: match.html_url || project.githubUrl,
        liveDemoUrl: match.homepage ? match.homepage : project.liveDemoUrl,
      };
    });

    // Append any additional public repositories not already listed
    const extraRepos = repos
      .filter((repo) => {
        if (repo.private) return false;
        const normalizedUrl = repo.html_url.toLowerCase().replace(/\/+$/, "");
        return (
          !knownUrls.has(normalizedUrl) &&
          !knownTitles.has(repo.name.toLowerCase())
        );
      })
      .map((repo) => {
        const tech = [];
        if (repo.language) tech.push(repo.language);
        if (Array.isArray(repo.topics)) {
          repo.topics.slice(0, 4).forEach((topic) => {
            if (!tech.includes(topic)) tech.push(topic);
          });
        }
        return {
          title: repo.name,
          badge: repo.fork ? "Forked Repository" : "GitHub Repository",
          collaborator: "",
          description: repo.description || "Public repository on GitHub.",
          tech: tech.length > 0 ? tech : ["GitHub"],
          githubUrl: repo.html_url,
          liveDemoUrl: repo.homepage ? repo.homepage : null,
          isPlaceholder: false,
        };
      });

    if (extraRepos.length > 0) {
      renderProjects([...mergedProjects, ...extraRepos]);
      if (statusEl) {
        statusEl.textContent = `Showing ${
          mergedProjects.length + extraRepos.length
        } projects (synced with GitHub @${GITHUB_USERNAME}).`;
      }
    } else {
      renderProjects(mergedProjects);
      if (statusEl) {
        statusEl.textContent = `Synced with GitHub @${GITHUB_USERNAME} (${repos.length} public repo${
          repos.length === 1 ? "" : "s"
        } found).`;
      }
    }
  } catch (error) {
    if (statusEl) {
      statusEl.textContent =
        "Showing curated project details (live GitHub sync unavailable right now).";
    }
  }
}

function renderExperience() {
  const grid = document.getElementById("experience-grid");
  if (grid) {
    grid.replaceChildren();

    EXPERIENCE_ITEMS.forEach((item) => {
      const card = createEl("article", "neu-card exp-card reveal");

      const top = createEl("div", "exp-top");
      const iconBox = createEl("span", "exp-icon");
      iconBox.innerHTML = ICONS[item.icon] || ICONS.badge;
      const category = createEl("span", "exp-category", item.category);
      top.append(iconBox, category);

      const title = createEl("h3", "exp-title", item.title);
      const meta = createEl("p", "exp-meta", item.meta);
      const desc = createEl("p", "exp-desc", item.description);

      card.append(top, title, meta, desc);

      if (item.linkUrl && item.linkLabel) {
        const link = createEl("a", "exp-link");
        link.href = item.linkUrl;
        link.target = "_blank";
        link.rel = "noopener";
        link.innerHTML = `<span>${item.linkLabel}</span>${ICONS.external}`;
        card.appendChild(link);
      }

      grid.appendChild(card);
    });
  }

  const exploringList = document.getElementById("exploring-list");
  if (exploringList) {
    exploringList.replaceChildren();
    CURRENTLY_EXPLORING.forEach((topic) => {
      exploringList.appendChild(createEl("li", "exploring-pill", topic));
    });
  }
}

function renderContactLinks() {
  const grid = document.getElementById("contact-grid");
  if (!grid) return;
  grid.replaceChildren();

  CONTACT_LINKS.forEach((item) => {
    const card = createEl("a", "contact-card reveal");
    card.href = item.href;
    card.target = "_blank";
    card.rel = "noopener";
    card.setAttribute("aria-label", `${item.label}: ${item.handle}`);

    const icon = createEl("span", "contact-icon");
    icon.innerHTML = ICONS[item.icon] || ICONS.external;

    const label = createEl("span", "contact-label", item.label);
    const handle = createEl("span", "contact-handle", item.handle);
    const arrow = createEl("span", "contact-arrow");
    arrow.innerHTML = `<span>${item.cta}</span>${ICONS.external}`;

    card.append(icon, label, handle, arrow);
    grid.appendChild(card);
  });
}

/* ==========================================================================
   THEME TOGGLE (prefers-color-scheme default + localStorage in try/catch)
   ========================================================================== */
function getSystemTheme() {
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getStoredTheme() {
  try {
    const saved = localStorage.getItem("portfolio-theme");
    return saved === "dark" || saved === "light" ? saved : null;
  } catch (e) {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch (e) {
    // Ignore storage errors in restricted contexts
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    const isDark = theme === "dark";
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute(
      "content",
      theme === "dark" ? "#14121a" : "#faf5ee"
    );
  }
}

function initTheme() {
  const initialTheme = getStoredTheme() || getSystemTheme();
  applyTheme(initialTheme);

  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "dark"
          : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      saveTheme(next);
    });
  }

  if (window.matchMedia) {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (event) => {
      if (!getStoredTheme()) {
        applyTheme(event.matches ? "dark" : "light");
      }
    };
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleSystemChange);
    }
  }
}

/* ==========================================================================
   MOBILE MENU & ACTIVE NAV LINK
   ========================================================================== */
function initNavigation() {
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("primary-nav-links");
  const links = Array.from(document.querySelectorAll(".nav-link"));

  function closeMenu() {
    if (!menuBtn || !navLinks) return;
    navLinks.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open navigation menu");
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    links.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", (event) => {
      if (
        navLinks.classList.contains("is-open") &&
        !navLinks.contains(event.target) &&
        !menuBtn.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  // Highlight active section in navbar
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            links.forEach((link) => {
              link.classList.toggle(
                "is-active",
                link.getAttribute("href") === `#${id}`
              );
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => navObserver.observe(section));
  }
}

/* ==========================================================================
   HERO AVATAR FALLBACK & TYPING ANIMATION
   ========================================================================== */
function initAvatarFallback() {
  const avatarPairs = [
    { imgId: "hero-avatar", containerSelector: ".avatar-ring" },
    { imgId: "brand-avatar", containerSelector: ".brand-monogram" },
  ];

  avatarPairs.forEach(({ imgId, containerSelector }) => {
    const img = document.getElementById(imgId);
    if (!img) return;
    const container = img.closest(containerSelector);
    if (!container) return;

    const showFallback = () => container.classList.add("is-fallback");
    const hideFallback = () => container.classList.remove("is-fallback");

    img.addEventListener("error", showFallback);
    img.addEventListener("load", hideFallback);
    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    }
  });
}

function initTypingAnimation() {
  const textEl = document.getElementById("typing-text");
  if (!textEl || INTERESTS.length === 0) return;

  const reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion) {
    textEl.textContent = INTERESTS[0];
    return;
  }

  let wordIndex = 0;
  let charIndex = INTERESTS[0].length;
  let isDeleting = false;

  function tick() {
    const currentWord = INTERESTS[wordIndex];
    let delay = isDeleting ? 48 : 85;

    if (!isDeleting) {
      if (charIndex < currentWord.length) {
        charIndex += 1;
        textEl.textContent = currentWord.slice(0, charIndex);
      } else {
        isDeleting = true;
        delay = 1700;
      }
    } else if (charIndex > 0) {
      charIndex -= 1;
      textEl.textContent = currentWord.slice(0, charIndex);
    } else {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % INTERESTS.length;
      delay = 320;
    }

    window.setTimeout(tick, delay);
  }

  window.setTimeout(() => {
    isDeleting = true;
    tick();
  }, 1800);
}

/* ==========================================================================
   SCROLL REVEAL OBSERVER
   ========================================================================== */
let revealObserver = null;

function observeRevealElements() {
  const targets = document.querySelectorAll(".reveal:not(.is-visible)");
  if (targets.length === 0) return;

  const reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
  }

  targets.forEach((el) => revealObserver.observe(el));
}

/* ==========================================================================
   INIT
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initAvatarFallback();

  renderQuickFacts();
  renderSkills();
  renderExperience();
  renderContactLinks();
  loadGitHubRepos();

  initTypingAnimation();
  observeRevealElements();

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
