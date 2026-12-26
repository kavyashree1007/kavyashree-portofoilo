/* =========================================================
   CENTRAL CONFIGURATION — EDIT YOUR REAL DETAILS HERE
   ========================================================= */
const PORTFOLIO_CONFIG = {
  profilePhoto: "profile.jpg.jpeg", // e.g., "assets/profile.jpg" (leave empty for KM initials)
  resumePdfUrl: "", // e.g., "assets/Kavyashree_Resume.pdf"
  portfolio: {
  email: "kavyashreea1007@gmail.com",
  linkedin: "https://www.linkedin.com/in/kavya-shree-512384424?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  github: "https://github.com/kavyashreea1007-collab"
}
};

const SKILLS_DATA = [
  {
    category: "Programming",
    icon: "code-2",
    items: [
      { name: "Python", note: "Core" },
      { name: "HTML", note: "Core" },
      { name: "CSS", note: "Core" },
      { name: "JavaScript", note: "Learning" },
    ],
  },
  {
    category: "Tools",
    icon: "wrench",
    items: [
      { name: "Microsoft Excel", note: "Tool" },
      { name: "VS Code", note: "Editor" },
      { name: "GitHub", note: "Version Control" },
      { name: "MongoDB", note: "Database" },
    ],
  },
  {
    category: "Additional Skills",
    icon: "sparkles",
    items: [
      { name: "Data Entry", note: "Strength" },
      { name: "Internet and Email", note: "Strength" },
      { name: "Basic Programming", note: "Foundation" },
      { name: "Creative Problem Solving", note: "Mindset" },
    ],
  },
];

const CERTIFICATES_DATA = [
  {
    title: "AI and Innovation: How MongoDB Enables a Resilient AI Strategy",
    issuer: "MongoDB",
    category: "mongodb",
    type: "Certificate",
    date: "Add issue date",
    verifyUrl: "",
    fileUrl: "AI and innovationmongoDB.png",
    note: "MongoDB digital badge / learning completion.",
  },
  {
    title: "Building AI Agents with MongoDB",
    issuer: "MongoDB",
    category: "mongodb",
    type: "Certificate",
    date: "Add issue date",
    verifyUrl: "",
    fileUrl: "AI Agents with mongoDB.jpeg.png",
    note: "MongoDB learning badge.",
  },
  {
    title: "Building RAG Apps Using MongoDB",
    issuer: "MongoDB",
    category: "mongodb",
    type: "Certificate",
    date: "Add issue date",
    verifyUrl: "",
    fileUrl: "RAG with mongoDB.jpeg",
    note: "MongoDB learning badge.",
  },
  {
    title: "Building AI-Powered Search with MongoDB Vector Search",
    issuer: "MongoDB",
    category: "mongodb",
    type: "Certificate",
    date: "Add issue date",
    verifyUrl: "",
    fileUrl: "MongoDB vector seach fundamentals.jpeg",
    note: "MongoDB digital badge for Vector Search.",
  },
  {
    title: "MongoDB Basics for Students",
    issuer: "MongoDB",
    category: "mongodb",
    type: "Certificate",
    date: "Add issue date",
    verifyUrl: "",
    fileUrl: "MongoDB basic for students.jpeg",
    note: "MongoDB Student badge.",
  },
  {
    title: "Data Analytics Webinar Participation Certificate",
    issuer: "Webinar Organizer",
    category: "additional",
    type: "Participation Certificate",
    date: "Add issue date",
    verifyUrl: "",
    fileUrl: "",
    note: "Participation certificate.",
  },
  {
    title: "Claude 101",
    issuer: "Claude Academy",
    category: "additional",
    type: "Badge / Certificate",
    date: "Add issue date",
    verifyUrl: "",
    fileUrl: "calude101.png",
    note: "Completion badge on Claude Academy.",
  },
  {
    title: "Claude Code in Action",
    issuer: "Claude Academy",
    category: "additional",
    type: "Badge / Certificate",
    date: "Add issue date",
    verifyUrl: "",
    fileUrl: "caludecodeaction.png",
    note: "Completion badge on Claude Academy.",
  },
  {
    title: "Introduction to Model Context Protocol",
    issuer: "Claude Academy",
    category: "additional",
    type: "Badge / Certificate",
    date: "Add issue date",
    verifyUrl: "",
    fileUrl: "calude code in action.png",
    note: "Completion badge on Claude Academy.",
  },
  {
    title: "Introduction to UX Design",
    issuer: "Online Learning Platform",
    category: "additional",
    type: "Completion Record",
    date: "Add completion date",
    verifyUrl: "",
    fileUrl: "",
    note: "Recorded as a completion record (not claimed as an official certificate).",
  },
];

const PROJECTS_DATA = [
  {
    title: "Student Expense Tracker",
    description:
      "A beginner-friendly web project designed to track and organize student expenses.",
    tags: ["HTML", "CSS", "JavaScript"],
    icon: "wallet",
    liveUrl: "",
    repoUrl: "",
  },
  {
    title: "Upcoming Project Slot",
    description:
      "Ready for your next web development, Python, or AI project. Add your details in script.js.",
    tags: ["Coming Soon"],
    icon: "rocket",
    liveUrl: "",
    repoUrl: "",
  },
];

/* =========================================================
   INIT & RENDER
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
  document.getElementById("year").textContent = new Date().getFullYear();

  applyProfilePhotos();
  renderSkills();
  renderCertificates("all");
  renderProjects();
  renderResumeDetails();
  renderSocialLinks();
  initNavigation();
  initTypingEffect();
  initCertFilters();
  initModal();
  initContactForm();
  initParticlesCanvas();
});

function applyProfilePhotos() {
  if (!PORTFOLIO_CONFIG.profilePhoto) return;
  ["hero-photo", "about-photo"].forEach((id) => {
    const img = document.getElementById(id);
    const fallback = document.getElementById(`${id}-fallback`);
    img.src = PORTFOLIO_CONFIG.profilePhoto;
    img.style.display = "block";
    fallback.style.display = "none";
  });
}

function renderSkills() {
  const container = document.getElementById("skills-container");
  container.innerHTML = SKILLS_DATA.map(
    (group) => `
      <div class="glass card">
        <h3><i data-lucide="${group.icon}" class="accent"></i> ${group.category}</h3>
        <div class="skill-list">
          ${group.items
            .map(
              (item) => `
            <div class="skill-item">
              <span>${item.name}</span>
              <span class="skill-pill">${item.note}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>`
  ).join("");
  lucide.createIcons();
}

function renderCertificates(filter) {
  const container = document.getElementById("certs-container");
  const filtered =
    filter === "all"
      ? CERTIFICATES_DATA
      : CERTIFICATES_DATA.filter((c) => c.category === filter);

  container.innerHTML = filtered
    .map(
      (cert, idx) => `
      <div class="glass card cert-card">
        <span class="timeline-badge">${cert.type}</span>
        <h3>${cert.title}</h3>
        <p class="muted small">${cert.issuer} • ${cert.date}</p>
        <button class="btn btn-secondary view-cert-btn" data-index="${CERTIFICATES_DATA.indexOf(cert)}">
          <i data-lucide="eye"></i> View Details
        </button>
      </div>`
    )
    .join("");
  lucide.createIcons();

  document.querySelectorAll(".view-cert-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cert = CERTIFICATES_DATA[Number(btn.dataset.index)];
      openCertModal(cert);
    });
  });
}

function renderProjects() {
  const container = document.getElementById("projects-container");
  container.innerHTML = PROJECTS_DATA.map(
    (proj) => `
      <div class="glass card project-card">
        <div>
          <div class="project-thumb"><i data-lucide="${proj.icon}"></i></div>
          <h3>${proj.title}</h3>
          <p class="muted small" style="margin-top:8px;">${proj.description}</p>
          <div class="tag-group">
            ${proj.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
        </div>
        <div class="project-actions">
          ${
            proj.liveUrl
              ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener" class="btn btn-primary">Live Demo</a>`
              : `<button class="btn btn-secondary" disabled>Live Demo (Add URL)</button>`
          }
          ${
            proj.repoUrl
              ? `<a href="${proj.repoUrl}" target="_blank" rel="noopener" class="btn btn-ghost">GitHub</a>`
              : `<button class="btn btn-ghost" disabled>GitHub (Add URL)</button>`
          }
        </div>
      </div>`
  ).join("");
  lucide.createIcons();
}

function renderResumeDetails() {
  document.getElementById("resume-contact-info").innerHTML = `
    <div>${PORTFOLIO_CONFIG.email}</div>
    <div>${PORTFOLIO_CONFIG.linkedin || "LinkedIn: Add URL in script.js"}</div>
    <div>${PORTFOLIO_CONFIG.github || "GitHub: Add URL in script.js"}</div>
  `;
  document.getElementById("resume-certs-list").innerHTML = CERTIFICATES_DATA.map(
    (c) => `<li>${c.title} <span class="muted">(${c.type})</span></li>`
  ).join("");

  document.getElementById("download-resume-btn").addEventListener("click", () => {
    if (PORTFOLIO_CONFIG.resumePdfUrl) {
      const a = document.createElement("a");
      a.href = PORTFOLIO_CONFIG.resumePdfUrl;
      a.download = "Kavyashree_M_Resume.pdf";
      a.click();
    } else {
      window.print();
    }
  });
}

function renderSocialLinks() {
  const container = document.getElementById("social-links-container");
  const links = [
    {
      label: "Email",
      value: PORTFOLIO_CONFIG.email,
      href: `mailto:${PORTFOLIO_CONFIG.email}`,
      icon: "mail",
    },
    {
      label: "LinkedIn",
      value: PORTFOLIO_CONFIG.linkedin || "Add LinkedIn URL in script.js",
      href: PORTFOLIO_CONFIG.linkedin || "#",
      icon: "linkedin",
    },
    {
      label: "GitHub",
      value: PORTFOLIO_CONFIG.github || "Add GitHub URL in script.js",
      href: PORTFOLIO_CONFIG.github || "#",
      icon: "github",
    },
  ];
  container.innerHTML = links
    .map(
      (l) => `
      <a class="social-item" href="${l.href}" ${l.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>
        <i data-lucide="${l.icon}" class="accent"></i>
        <div>
          <strong>${l.label}</strong>
          <div class="muted small">${l.value}</div>
        </div>
      </a>`
    )
    .join("");
  lucide.createIcons();
}

/* =========================================================
   NAVIGATION & INTERACTIONS
   ========================================================= */
function initNavigation() {
  const navLinks = document.querySelectorAll("[data-page]");
  const gotoBtns = document.querySelectorAll("[data-goto]");
  const menuBtn = document.getElementById("menu-btn");
  const navList = document.getElementById("nav-links");

  function showPage(pageId) {
    document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
    const target = document.getElementById(pageId);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.page === pageId);
    });

    navList.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      showPage(link.dataset.page);
    });
  });

  gotoBtns.forEach((btn) => {
    btn.addEventListener("click", () => showPage(btn.dataset.goto));
  });

  menuBtn.addEventListener("click", () => {
    navList.classList.toggle("open");
  });
}

function initTypingEffect() {
  const phrases = ["Aspiring Developer", "Creative Problem Solver", "Tech Enthusiast"];
  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  const el = document.getElementById("typing-text");

  function tick() {
    const current = phrases[phraseIdx];
    el.textContent = deleting
      ? current.substring(0, charIdx--)
      : current.substring(0, charIdx++);

    if (!deleting && charIdx > current.length) {
      deleting = true;
      setTimeout(tick, 1200);
      return;
    }
    if (deleting && charIdx < 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      charIdx = 0;
    }
    setTimeout(tick, deleting ? 55 : 95);
  }
  tick();
}

function initCertFilters() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCertificates(btn.dataset.filter);
    });
  });
}

function initModal() {
  const modal = document.getElementById("cert-modal");
  document.getElementById("modal-close").addEventListener("click", () => {
    modal.classList.remove("open");
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
}

function openCertModal(cert) {
  document.getElementById("modal-type").textContent = cert.type;
  document.getElementById("modal-title").textContent = cert.title;
  document.getElementById("modal-issuer").textContent = `${cert.issuer} • ${cert.date}`;
  document.getElementById("modal-note").textContent = cert.note;

  const actions = document.getElementById("modal-actions");
  actions.innerHTML = "";
  if (cert.verifyUrl) {
    actions.innerHTML += `<a href="${cert.verifyUrl}" target="_blank" rel="noopener" class="btn btn-primary">Verify Link</a>`;
  }
  if (cert.fileUrl) {
    actions.innerHTML += `<a href="${cert.fileUrl}" download class="btn btn-secondary">Download File</a>`;
  }
  if (!cert.verifyUrl && !cert.fileUrl) {
    actions.innerHTML = `<span class="muted small">Add verification link or file path inside <code>script.js</code> when ready.</span>`;
  }

  document.getElementById("cert-modal").classList.add("open");
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
      status.style.color = "#f87171";
      status.textContent = "Please fill in all fields before submitting.";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.style.color = "#f87171";
      status.textContent = "Please enter a valid email address.";
      return;
    }

    status.style.color = "#34d399";
    status.textContent =
      "Form validated successfully! Connect Formspree or EmailJS in script.js to actually receive messages.";
    form.reset();
  });
}

/* =========================================================
   INTERACTIVE PARTICLE BACKGROUND
   ========================================================= */
function initParticlesCanvas() {
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const mouse = { x: null, y: null };
  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  const count = Math.min(55, Math.floor((width * height) / 22000));
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r: Math.random() * 2 + 1,
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 229, 255, 0.55)";
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(0, 229, 255, ${0.14 * (1 - dist / 120)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (mouse.x !== null) {
        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < 140) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(168, 85, 247, ${0.22 * (1 - md / 140)})`;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}
(() => {
  const targets = document.querySelectorAll(
    "main section, section .section-header, section .card, section .cert-card, section .project-card, section .timeline-item, section .skill-item, section p, section li"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      let delay = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        setTimeout(() => el.classList.add("is-shown"), delay);
        delay += 90;
        observer.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => {
    if (el.closest("header, nav, .navbar, .navbar-wrapper, #home, .hero")) {
      el.classList.add("is-shown");
      return;
    }
    el.classList.add("reveal-detail");
    observer.observe(el);
  });
})();
(() => {
  const els = Array.from(
    document.querySelectorAll("section .card, section .cert-card, section .project-card, section .timeline-item, section .skill-item, section .section-header, section p")
  ).filter((el) => !el.closest("header, nav, .navbar, .navbar-wrapper, #home, .hero"));

  els.forEach((el) => el.classList.add("reveal-detail"));

  const showVisible = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    let step = 0;
    els.forEach((el) => {
      if (el.classList.contains("is-shown")) return;
      const top = el.getBoundingClientRect().top;
      if (top < vh * 0.92) {
        setTimeout(() => el.classList.add("is-shown"), step);
        step += 85;
      }
    });
  };

  window.addEventListener("scroll", showVisible, { passive: true });
  window.addEventListener("load", showVisible);
  setTimeout(showVisible, 300);
})();
