/**
 * Eng. Adham Mohamed — Editorial Author Hero & Interactive Portfolio Scripts
 * Phone: +201013984024
 * GitHub: https://github.com/ADHAmmk
 * LinkedIn: https://www.linkedin.com/in/eng-adham-mohamed-16ab2240a/
 * Khamsat: https://khamsat.com/user/farget_1142
 */

const WHATSAPP_PHONE = "201013984024";

function openWhatsAppWithMessage(message) {
  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

function sendWhatsApp() {
  openWhatsAppWithMessage("Hello Eng. Adham, I'd like to inquire about your web design and development services.");
}

function sendWhatsApp5() {
  openWhatsAppWithMessage("Hello Eng. Adham, I'd like to know more about your website packages and pricing.");
}

function sendWhatsApp6() {
  openWhatsAppWithMessage("Hello Eng. Adham, I'd like to start a new professional website project with you.");
}

function sendWhatsApp9() {
  openWhatsAppWithMessage("Hello Eng. Adham, I'm ready to kick off my website development right away.");
}

function sendServiceWhatsApp(serviceName) {
  openWhatsAppWithMessage(`Hello Eng. Adham, I'm interested in your "${serviceName}" service and would love to discuss the details.`);
}

function submitOrderForm(event) {
  if (event) event.preventDefault();
  const siteType = document.getElementById("order-site-type")?.value || "Custom Website";
  const clientName = document.getElementById("order-name")?.value.trim() || "Client";
  const notes = document.getElementById("order-notes")?.value.trim() || "No additional notes";
  const message = `Hello Eng. Adham 👋\n\nName: ${clientName}\nProject Type: ${siteType}\nDetails / Notes: ${notes}\n\nPlease share the estimated timeline and quote to get started.`;
  openWhatsAppWithMessage(message);
}

/* ── 0. DARK / LIGHT THEME TOGGLE ── */
(function applyInitialTheme() {
  try {
    const saved = localStorage.getItem("adham_theme_v1");
    if (saved === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  } catch {}
})();

function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  const syncAria = () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.setAttribute("aria-pressed", String(isDark));
    btn.setAttribute("title", isDark ? "Switch to Light Mode" : "Switch to Dark Mode");
  };
  syncAria();
  btn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("adham_theme_v1", next);
    } catch {}
    syncAria();
  });
}

/* ── 1. INK SPLASH OPENING ── */
function initInkSplash() {
  const hero = document.getElementById("top");
  const splash = document.getElementById("ea-splash");
  if (!hero) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!splash || reduced) {
    hero.classList.add("is-started");
    if (splash) splash.classList.add("is-done");
    return;
  }

  let opened = false;
  document.documentElement.style.overflow = "hidden";

  function openHero() {
    if (opened) return;
    opened = true;
    hero.classList.add("is-started");
    document.documentElement.style.overflow = "";

    const radius = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 30;
    const start = performance.now();
    const duration = 850;

    function animateMask(now) {
      const t = Math.min((now - start) / duration, 1);
      // easeInOutCubic (SWEEP_EASE feel)
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const r = radius * eased;
      const edge = Math.max(0, r - 1);
      const mask = `radial-gradient(circle ${r}px at 50% 50%, transparent ${edge}px, #000 ${r}px)`;
      splash.style.maskImage = mask;
      splash.style.webkitMaskImage = mask;

      if (t < 1) {
        requestAnimationFrame(animateMask);
      } else {
        splash.classList.add("is-done");
      }
    }

    requestAnimationFrame(animateMask);
  }

  const fontWait = Promise.race([
    document.fonts.ready,
    new Promise((res) => setTimeout(res, 1100))
  ]);

  fontWait.then(() => {
    splash.classList.add("is-tracing");
    setTimeout(openHero, 1450);
  });

  splash.addEventListener("pointerdown", openHero);
  window.addEventListener("keydown", openHero, { once: true });
}

/* ── 2. CUSTOM INK CURSOR, PARALLAX DEPTH & INK SPOTLIGHT ── */
function initHeroPointerEffects() {
  const hero = document.getElementById("top");
  const canvas = document.getElementById("ea-canvas");
  const cursorLayer = document.getElementById("ea-cursor-layer");
  const trailEl = document.getElementById("ea-cursor-trail");
  const dotEl = document.getElementById("ea-cursor-dot-wrap");

  if (!hero || !canvas) return;

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reduced) return;

  hero.classList.add("ea-has-cursor");

  let targetX = -100;
  let targetY = -100;
  let trailX = -100;
  let trailY = -100;

  let spotTargetX = 0;
  let spotTargetY = 0;
  let spotCurrX = 0;
  let spotCurrY = 0;
  let spotTargetR = 0;
  let spotCurrR = 0;
  let spotOpen = false;
  let spotReady = false;

  let depthTargetX = 0;
  let depthTargetY = 0;
  let depthCurrX = 0;
  let depthCurrY = 0;

  setTimeout(() => {
    spotReady = true;
  }, 1900);

  const firstEls = hero.querySelectorAll(".ea-name-first");
  const lastEls = hero.querySelectorAll(".ea-name-last");
  const portraitEls = hero.querySelectorAll(".ea-portrait");

  function modeFor(target) {
    if (!(target instanceof Element)) return "dot";
    if (target.closest(".ea-book-frame")) return "read";
    if (target.closest("a, button")) return "link";
    return "dot";
  }

  hero.addEventListener("pointermove", (e) => {
    const heroRect = hero.getBoundingClientRect();
    targetX = e.clientX - heroRect.left;
    targetY = e.clientY - heroRect.top;

    if (cursorLayer) {
      cursorLayer.setAttribute("data-mode", modeFor(e.target));
    }
    if (trailEl) trailEl.style.opacity = "1";
    if (dotEl) dotEl.style.opacity = "1";

    depthTargetX = (e.clientX / window.innerWidth) * 2 - 1;
    depthTargetY = (e.clientY / window.innerHeight) * 2 - 1;

    if (spotReady) {
      const cRect = canvas.getBoundingClientRect();
      const sx = e.clientX - cRect.left;
      const sy = e.clientY - cRect.top;
      if (!spotOpen) {
        spotOpen = true;
        if (spotCurrR < 1) {
          spotCurrX = sx;
          spotCurrY = sy;
        }
        spotTargetR = 145;
      }
      spotTargetX = sx;
      spotTargetY = sy;
    }
  });

  hero.addEventListener("pointerleave", () => {
    if (trailEl) trailEl.style.opacity = "0";
    if (dotEl) dotEl.style.opacity = "0";
    depthTargetX = 0;
    depthTargetY = 0;
    spotOpen = false;
    spotTargetR = 0;
  });

  function loop() {
    trailX += (targetX - trailX) * 0.24;
    trailY += (targetY - trailY) * 0.24;

    if (dotEl) dotEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    if (trailEl) trailEl.style.transform = `translate3d(${trailX}px, ${trailY}px, 0)`;

    depthCurrX += (depthTargetX - depthCurrX) * 0.08;
    depthCurrY += (depthTargetY - depthCurrY) * 0.08;

    firstEls.forEach((el) => {
      el.style.transform = `translate3d(${depthCurrX * -6}px, ${depthCurrY * -2.4}px, 0)`;
    });
    lastEls.forEach((el) => {
      el.style.transform = `translate3d(${depthCurrX * -9}px, ${depthCurrY * -2.7}px, 0)`;
    });
    portraitEls.forEach((el) => {
      el.style.transform = `translate3d(${depthCurrX * 14}px, 0, 0)`;
    });

    spotCurrX += (spotTargetX - spotCurrX) * 0.24;
    spotCurrY += (spotTargetY - spotCurrY) * 0.24;
    spotCurrR += (spotTargetR - spotCurrR) * 0.14;

    canvas.style.setProperty("--ea-spot-x", `${spotCurrX}px`);
    canvas.style.setProperty("--ea-spot-y", `${spotCurrY}px`);
    canvas.style.setProperty("--ea-spot-r", `${spotCurrR}px`);

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
}

/* ── 3. 3D HARDCOVER PROJECT CAROUSEL (.ea-book) ── */
function initBookCarousel() {
  const frame = document.getElementById("ea-book-frame");
  const stage = document.getElementById("ea-book-stage");
  const labelEl = document.getElementById("ea-book-label");
  const topicsEl = document.getElementById("ea-book-topics");
  const arrowLink = document.getElementById("ea-book-arrow");
  const liveRegion = document.getElementById("ea-book-live");

  if (!frame || !stage) return;

  const BOOKS = [
    {
      label: "Featured Project",
      title: "EL SADAT SCHOOL",
      coverLines: ["EL SADAT", "BOYS", "SCHOOL"],
      topics: ["Education", "Portal"],
      art: "sunrise",
      colors: { cover: "#f8dccb", type: "#171412", spine: "#ff4829" },
      chapter: "Case 01",
      chapterTitle: "School Portal",
      text: "A structured digital portal built for school announcements, schedules, and student info.",
      href: "https://el-sadat-school.vercel.app/",
      folio: "01"
    },
    {
      label: "Featured Project",
      title: "IPHONE APPLE",
      coverLines: ["IPHONE", "APPLE", "SHOWCASE"],
      topics: ["Tech", "Product UI"],
      art: "lamp",
      colors: { cover: "#d3e3d2", type: "#171412", spine: "#ff4829" },
      chapter: "Case 02",
      chapterTitle: "Apple Showcase",
      text: "A sleek product showcase highlighting iPhone models, specs, and responsive design.",
      href: "https://i-phone-apple.vercel.app/",
      folio: "02"
    },
    {
      label: "Featured Project",
      title: "GAMING STORE",
      coverLines: ["PUBG &", "GAMING", "STORE"],
      topics: ["E-Commerce", "Fast UI"],
      art: "path",
      colors: { cover: "#e2daf0", type: "#171412", spine: "#ff4829" },
      chapter: "Case 03",
      chapterTitle: "Digital Store",
      text: "Fast-loading gaming storefront engineered for quick browsing and instant WhatsApp orders.",
      href: "https://el-bakre-store.vercel.app/",
      folio: "03"
    },
    {
      label: "Featured Studio",
      title: "ADHAM STUDIO",
      coverLines: ["ADHAM", "WEB", "STUDIO"],
      topics: ["UI/UX", "Code"],
      art: "days",
      colors: { cover: "#d3e6f1", type: "#171412", spine: "#ff4829" },
      chapter: "Case 04",
      chapterTitle: "Web Craft",
      text: "Modern HTML5, CSS3, and JavaScript builds crafted with smooth animations and SEO.",
      href: "#portfolio",
      folio: "04"
    }
  ];

  function getArtSvg(art) {
    if (art === "sunrise") {
      return `<svg class="ea-book-art" viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="100" height="139" fill="#f8dccb" />
        <circle cx="50" cy="96" r="38" fill="#fbe7da" />
        <path d="M20 96a30 30 0 0 1 60 0Z" fill="#ff9f80" />
        <rect y="96" width="100" height="43" fill="#f3c7ae" />
        <rect x="14" y="104" width="72" height="2.4" rx="1.2" fill="#eab295" />
        <rect x="24" y="112" width="52" height="2.4" rx="1.2" fill="#eab295" />
      </svg>`;
    }
    if (art === "lamp") {
      return `<svg class="ea-book-art" viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="100" height="139" fill="#d3e3d2" />
        <circle cx="70" cy="86" r="30" fill="#e6efdf" />
        <circle cx="70" cy="86" r="14" fill="#f6efd9" />
        <rect x="12" y="112" width="56" height="10" rx="1.5" fill="#8fb59a" />
        <rect x="18" y="102" width="46" height="10" rx="1.5" fill="#a9c8b1" />
        <rect x="14" y="92" width="40" height="10" rx="1.5" fill="#f2e9d6" />
        <rect x="0" y="122" width="100" height="17" fill="#bcd4bd" />
      </svg>`;
    }
    if (art === "path") {
      return `<svg class="ea-book-art" viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="100" height="139" fill="#e2daf0" />
        <circle cx="84" cy="30" r="7" fill="#f6f1fb" />
        <path d="M92 139c-10-14-34-14-30-28s24-12 14-26-46-6-50-18" fill="none" stroke="#b4a6d8" stroke-width="8" stroke-linecap="round" />
        <circle cx="79" cy="128" r="1.6" fill="#f6f1fb" />
        <circle cx="65" cy="116" r="1.6" fill="#f6f1fb" />
        <circle cx="73" cy="100" r="1.6" fill="#f6f1fb" />
      </svg>`;
    }
    let dots = "";
    for (let i = 0; i < 20; i++) {
      const x = 20 + (i % 5) * 15;
      const y = 84 + Math.floor(i / 5) * 11;
      const marked = i === 12;
      dots += `<circle cx="${x}" cy="${y}" r="${marked ? 5 : 3.4}" fill="${marked ? "#ff9f80" : "#a3c8de"}" />`;
    }
    return `<svg class="ea-book-art" viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="100" height="139" fill="#d3e6f1" />${dots}
    </svg>`;
  }

  let index = 0;
  let open = false;
  let hovered = false;
  let cycleTimer = null;
  let swapTimer = null;
  let tiltX = 0;
  let tiltY = 0;

  function applyTransform(slot) {
    const book3d = slot.querySelector(".ea-book-3d");
    const cover = slot.querySelector(".ea-book-cover");
    const shadow = stage.querySelector(".ea-book-shadow");
    if (!book3d || !cover) return;

    const ry = open ? tiltX * 3 : -24 + tiltX * 14;
    const rx = open ? -tiltY * 2 : 6 - tiltY * 7;
    const tx = open ? "50%" : "0%";
    const sc = open ? 1.2 : 1;
    book3d.style.transform = `translateX(${tx}) scale(${sc}) rotateY(${ry}deg) rotateX(${rx}deg)`;

    const coverDeg = open ? -178 : hovered ? -34 : 0;
    cover.style.transform = `rotateY(${coverDeg}deg)`;
    if (shadow) shadow.style.transform = `scaleX(${open ? 2.1 : 1})`;
  }

  function renderBook(animateSlide) {
    const book = BOOKS[index];
    const oldSlot = stage.querySelector(".ea-book-slot");

    const slot = document.createElement("span");
    slot.className = `ea-book-slot${animateSlide ? " is-entering" : ""}`;
    slot.innerHTML = `
      <span class="ea-book-3d" style="--ea-cover:${book.colors.cover};--ea-cover-type:${book.colors.type};--ea-spine:${book.colors.spine};">
        <span class="ea-book-back"></span>
        <span class="ea-book-edge"></span>
        <span class="ea-book-spine"><span>${book.title}</span></span>
        <span class="ea-book-page">
          <span class="ea-book-page-text">${book.text}</span>
          <span class="ea-book-folio">${book.folio}</span>
        </span>
        <span class="ea-book-hinge">
          <span class="ea-book-cover">
            <span class="ea-book-cover-front">
              ${getArtSvg(book.art)}
              <span class="ea-book-title">${book.coverLines.map((l) => `<span>${l}</span>`).join("")}</span>
              <span class="ea-book-byline"><span>ENG. ADHAM MOHAMED</span></span>
            </span>
            <span class="ea-book-cover-inside">
              <span class="ea-book-page-chapter">${book.chapter}</span>
              <span class="ea-book-inside-title">${book.chapterTitle}</span>
            </span>
          </span>
        </span>
      </span>
    `;

    stage.appendChild(slot);
    applyTransform(slot);

    if (animateSlide) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          slot.classList.remove("is-entering");
          if (oldSlot) {
            oldSlot.classList.add("is-leaving");
            setTimeout(() => oldSlot.remove(), 800);
          }
        });
      });
    } else if (oldSlot) {
      oldSlot.remove();
    }

    if (labelEl) labelEl.textContent = book.label;
    if (topicsEl) {
      topicsEl.innerHTML = book.topics
        .map((t, i) => (i > 0 ? `<span style="color:var(--ea-accent);"> / </span>${t}` : t))
        .join("");
    }
    if (arrowLink) {
      arrowLink.href = book.href;
      arrowLink.target = book.href.startsWith("http") ? "_blank" : "_self";
    }
    frame.setAttribute("aria-label", `${open ? "Close" : "Open"} ${book.title}`);
  }

  function scheduleNext() {
    clearTimeout(cycleTimer);
    if (hovered || open) return;
    cycleTimer = setTimeout(() => {
      index = (index + 1) % BOOKS.length;
      renderBook(true);
      scheduleNext();
    }, 3400);
  }

  frame.addEventListener("pointerenter", () => {
    hovered = true;
    clearTimeout(cycleTimer);
    const slot = stage.querySelector(".ea-book-slot");
    if (slot) applyTransform(slot);
  });

  frame.addEventListener("pointermove", (e) => {
    const rect = frame.getBoundingClientRect();
    tiltX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    tiltY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    const slot = stage.querySelector(".ea-book-slot");
    if (slot) applyTransform(slot);
  });

  frame.addEventListener("pointerleave", () => {
    hovered = false;
    tiltX = 0;
    tiltY = 0;
    const slot = stage.querySelector(".ea-book-slot");
    if (slot) applyTransform(slot);
    scheduleNext();
  });

  frame.addEventListener("click", () => {
    clearTimeout(swapTimer);
    if (!open) {
      open = true;
      frame.setAttribute("aria-expanded", "true");
      const slot = stage.querySelector(".ea-book-slot");
      if (slot) applyTransform(slot);
      if (liveRegion) liveRegion.textContent = `${BOOKS[index].title}: ${BOOKS[index].text}`;
      return;
    }

    open = false;
    frame.setAttribute("aria-expanded", "false");
    const slot = stage.querySelector(".ea-book-slot");
    if (slot) applyTransform(slot);
    swapTimer = setTimeout(() => {
      index = (index + 1) % BOOKS.length;
      renderBook(true);
      scheduleNext();
    }, 620);
  });

  renderBook(false);
  scheduleNext();
}

/* ── 4. SELF-WRITING LETTER TO TOMORROW (.ea-pad) ── */
function initTomorrowLetter() {
  const padInner = document.getElementById("ea-pad-inner");
  if (!padInner) return;

  const MESSAGES = [
    "Every site I ship starts with clean code and honest craft.",
    "Fast loads, fluid motion, and details visitors actually feel.",
    "Built for your business today, ready to scale tomorrow.",
    "Let's turn your next idea into a site people remember."
  ];

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function tomorrowLabel() {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  let msgIndex = 0;

  function renderSheet(message, num) {
    const counterStr = `${String(num + 1).padStart(2, "0")} / ${String(MESSAGES.length).padStart(2, "0")}`;
    padInner.innerHTML = `
      <div class="ea-letter-sheet" id="ea-sheet">
        <p class="ea-letter-eyebrow">Letter to tomorrow</p>
        <span class="ea-letter-stamp" id="ea-stamp">Sealed</span>
        <p class="ea-letter-greeting">Dear tomorrow,</p>
        <p class="ea-letter-read"><span id="ea-typed"></span>${reduced ? "" : '<span class="ea-letter-caret"></span>'}</p>
        <p class="ea-letter-meta">Note ${counterStr}</p>
      </div>
    `;
  }

  function renderEnvelope() {
    const date = tomorrowLabel();
    padInner.innerHTML = `
      <div class="ea-letter-envelope-view" id="ea-env-view">
        <p class="ea-letter-eyebrow">Sealed for tomorrow · ${date}</p>
        <span aria-hidden="true" class="ea-envelope" id="ea-env">
          <span class="ea-envelope-letter"></span>
          <span class="ea-envelope-side ea-envelope-left"></span>
          <span class="ea-envelope-side ea-envelope-right"></span>
          <span class="ea-envelope-bottom"></span>
          <span class="ea-envelope-flap"><span class="ea-envelope-flap-shape"></span></span>
          <span class="ea-wax-seal">A</span>
          <span class="ea-postmark"><span>Egypt</span><span class="ea-postmark-date">${date}</span></span>
        </span>
      </div>
    `;

    requestAnimationFrame(() => {
      const view = document.getElementById("ea-env-view");
      const env = document.getElementById("ea-env");
      if (view) view.classList.add("is-visible");
      if (env) env.classList.add("is-sealing");
    });

    setTimeout(() => {
      const view = document.getElementById("ea-env-view");
      if (view) view.classList.add("is-leaving");
      setTimeout(() => {
        msgIndex = (msgIndex + 1) % MESSAGES.length;
        runCycle();
      }, 850);
    }, 4400);
  }

  function runCycle() {
    const message = MESSAGES[msgIndex];
    renderSheet(message, msgIndex);
    const typedEl = document.getElementById("ea-typed");
    const stampEl = document.getElementById("ea-stamp");
    const sheetEl = document.getElementById("ea-sheet");

    if (reduced) {
      if (typedEl) typedEl.textContent = message;
      if (stampEl) stampEl.classList.add("is-ready");
      return;
    }

    let charIdx = 0;

    function typeNext() {
      if (charIdx < message.length) {
        charIdx++;
        if (typedEl) typedEl.textContent = message.slice(0, charIdx);
        const prev = message[charIdx - 1];
        const delay = 62 + (/[,.]/.test(prev) ? 320 : 0);
        setTimeout(typeNext, delay);
      } else {
        if (stampEl) stampEl.classList.add("is-ready");
        setTimeout(() => {
          if (stampEl) stampEl.classList.add("is-pressed");
          setTimeout(() => {
            if (sheetEl) sheetEl.classList.add("is-exiting");
            setTimeout(renderEnvelope, 650);
          }, 750);
        }, 1200);
      }
    }

    setTimeout(typeNext, 900);
  }

  runCycle();
}

/* ── 5. SCROLL REVEALS, PROGRESS BAR & SKILL BARS ── */
function initScrollAndTools() {
  const scrollBar = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    if (!scrollBar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (h > 0) scrollBar.style.width = `${Math.min((window.scrollY / h) * 100, 100)}%`;
  }, { passive: true });

  const reveals = document.querySelectorAll("[data-reveal]");
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((el) => revealObs.observe(el));

  const fills = document.querySelectorAll(".tool-progress-fill");
  const fillObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.getAttribute("data-width") || "90%";
        fillObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });
  fills.forEach((f) => fillObs.observe(f));

  const tabs = document.querySelectorAll(".tool-tab-btn");
  const cards = document.querySelectorAll(".tool-card");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const filter = tab.getAttribute("data-filter");
      cards.forEach((card) => {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("hidden-tool", !match);
        if (match) card.classList.add("revealed");
      });
    });
  });
}

/* ── 6. CONTINUOUS MOVING REVIEWS STREAM + WRITE A REVIEW ── */
function initInteractiveReviews() {
  const viewport = document.getElementById("reviews-viewport");
  const track = document.getElementById("reviews-grid");
  const avgScoreEl = document.getElementById("reviews-avg-score");
  const totalCountEl = document.getElementById("reviews-total-count");
  const filterBtns = document.querySelectorAll(".review-filter-btn");
  const toggleFormBtn = document.getElementById("toggle-review-form");
  const closeFormBtn = document.getElementById("close-review-form");
  const composerWrap = document.getElementById("review-composer");
  const composerForm = document.getElementById("review-composer-form");
  const starPicker = document.getElementById("star-picker");
  const ratingLabel = document.getElementById("star-rating-label");
  const toastEl = document.getElementById("review-toast");

  if (!track || !viewport) return;

  const STORAGE_REVIEWS_KEY = "adham_custom_reviews_v1";
  const STORAGE_LIKES_KEY = "adham_review_likes_v1";

  const defaultReviews = [
    {
      id: "rev-1",
      name: "Karim Mansour",
      role: "E-Commerce Brand Founder",
      rating: 5,
      text: "The online store exceeded our expectations. Mobile speed is blazing fast, and the WhatsApp checkout flow immediately lifted our daily conversions.",
      badge: "Khamsat · Verified",
      time: "2 days ago",
      likes: 18,
      isCustom: false
    },
    {
      id: "rev-2",
      name: "Nour El-Din Tarek",
      role: "Operations Lead — El Sadat School",
      rating: 5,
      text: "An exceptional experience from kickoff to launch. Adham delivered our school portal with crisp layout structure and handled every edit smoothly.",
      badge: "Verified Client",
      time: "1 week ago",
      likes: 15,
      isCustom: false
    },
    {
      id: "rev-3",
      name: "Salma Nabil",
      role: "Digital Marketing Specialist",
      rating: 5,
      text: "Clean typography, sharp animations, and on-time delivery. Our landing page converts noticeably better since migrating to Adham's build.",
      badge: "Khamsat · Verified",
      time: "2 weeks ago",
      likes: 22,
      isCustom: false
    },
    {
      id: "rev-4",
      name: "Youssef Haddad",
      role: "Founder — Gaming Top-Up Store",
      rating: 5,
      text: "Super responsive across all devices and great taste in editorial UI aesthetics. Support after handover was genuinely quick and helpful.",
      badge: "Verified Client",
      time: "3 weeks ago",
      likes: 13,
      isCustom: false
    },
    {
      id: "rev-5",
      name: "David Mercer",
      role: "Startup Product Advisor",
      rating: 5,
      text: "Clear communication, semantic code, and zero bloat. Adham turns design ideas into smooth interactive web pages reliably.",
      badge: "LinkedIn Client",
      time: "1 month ago",
      likes: 11,
      isCustom: false
    },
    {
      id: "rev-6",
      name: "Ramy El-Gamal",
      role: "Tech Community Entrepreneur",
      rating: 4,
      text: "Very solid front-end build and fast Lighthouse scores. Needed one tiny spacing tweak on mobile which Adham fixed in minutes.",
      badge: "Khamsat · Verified",
      time: "1 month ago",
      likes: 9,
      isCustom: false
    },
    {
      id: "rev-7",
      name: "Mazen Adel",
      role: "Freelance Web Client",
      rating: 4,
      text: "Great layout and crisp animations across desktop and phone. Delivered right on schedule with helpful guidance on hosting.",
      badge: "Khamsat · Verified",
      time: "1 month ago",
      likes: 7,
      isCustom: false
    }
  ];

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let customReviews = Array.isArray(loadJson(STORAGE_REVIEWS_KEY, [])) ? loadJson(STORAGE_REVIEWS_KEY, []) : [];
  let likesState = loadJson(STORAGE_LIKES_KEY, {});
  let activeFilter = "all";
  let selectedStars = 5;
  let scrollOffset = 0;
  let singleSetWidth = 0;
  let lastFrameTime = null;
  let currentBaseCount = 0;

  function getAllReviews() {
    return [...customReviews, ...defaultReviews];
  }

  function getFilteredReviews() {
    const all = getAllReviews();
    if (activeFilter === "5") return all.filter((r) => Number(r.rating) === 5);
    if (activeFilter === "4") return all.filter((r) => Number(r.rating) === 4);
    return all;
  }

  function updateSummaryStats() {
    const all = getAllReviews();
    const count = all.length;
    const avg = count ? (all.reduce((s, r) => s + Number(r.rating || 5), 0) / count).toFixed(1) : "5.0";
    if (avgScoreEl) avgScoreEl.textContent = avg;
    if (totalCountEl) totalCountEl.textContent = `${count} Review${count === 1 ? "" : "s"}`;
  }

  function renderStarsHtml(rating) {
    const count = Math.max(1, Math.min(5, Number(rating) || 5));
    return "<span>★</span>".repeat(count);
  }

  function buildCardHtml(rev) {
    const isLiked = Boolean(likesState[rev.id]);
    const likeCount = (rev.likes || 0) + (isLiked ? 1 : 0);
    const initial = escapeHtml((rev.name || "C").trim().charAt(0).toUpperCase());
    const badgeClass = rev.isCustom ? "review-badge new-badge" : "review-badge";

    return `
      <div class="review-card" data-rev-id="${escapeHtml(rev.id)}">
        <div>
          <div class="review-card-top">
            <div class="review-stars">${renderStarsHtml(rev.rating)}</div>
            <span class="${badgeClass}">${escapeHtml(rev.badge || "Client")}</span>
          </div>
          <div class="review-bubble">
            <p class="review-text">"${escapeHtml(rev.text)}"</p>
            <div class="review-chat-meta">
              <span><i class="fa-solid fa-check-double"></i> Verified feedback</span>
              <span>${escapeHtml(rev.time || "Just now")}</span>
            </div>
          </div>
        </div>
        <div class="review-footer-bar">
          <div class="reviewer-meta">
            <div class="reviewer-avatar">${initial}</div>
            <div>
              <div class="reviewer-name">${escapeHtml(rev.name)}</div>
              <div class="reviewer-role">${escapeHtml(rev.role || "Web Client")}</div>
            </div>
          </div>
          <div class="review-actions-mini">
            <button type="button" class="like-review-btn ${isLiked ? "liked" : ""}" data-like-id="${escapeHtml(rev.id)}" aria-label="Like review">
              <i class="fa-${isLiked ? "solid" : "regular"} fa-heart"></i>
              <span>${likeCount}</span>
            </button>
            ${rev.isCustom ? `<button type="button" class="delete-review-btn" data-delete-id="${escapeHtml(rev.id)}" aria-label="Delete review"><i class="fa-solid fa-trash-can"></i></button>` : ""}
          </div>
        </div>
      </div>
    `;
  }

  function measureWidth() {
    const cards = track.querySelectorAll(".review-card");
    if (!cards.length || !currentBaseCount) {
      singleSetWidth = 0;
      return;
    }
    const gapPx = parseFloat(getComputedStyle(track).gap) || 22.4;
    singleSetWidth = currentBaseCount * (cards[0].getBoundingClientRect().width + gapPx);
  }

  function renderReviews(resetOffset = true) {
    const list = getFilteredReviews();
    updateSummaryStats();
    currentBaseCount = list.length;

    if (!list.length) {
      singleSetWidth = 0;
      scrollOffset = 0;
      track.style.transform = "translate3d(0, 0, 0)";
      track.innerHTML = "";
      return;
    }

    const copies = list.length === 1 ? 4 : list.length === 2 ? 3 : 2;
    let html = "";
    for (let i = 0; i < copies; i++) html += list.map(buildCardHtml).join("");
    track.innerHTML = html;

    if (resetOffset) scrollOffset = 0;
    requestAnimationFrame(measureWidth);
  }

  function streamTick(now) {
    if (lastFrameTime === null) lastFrameTime = now;
    const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
    lastFrameTime = now;

    if (singleSetWidth > 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      scrollOffset += 48 * dt;
      if (scrollOffset >= singleSetWidth) scrollOffset -= singleSetWidth;
      track.style.transform = `translate3d(-${scrollOffset}px, 0, 0)`;
    }
    requestAnimationFrame(streamTick);
  }

  track.addEventListener("click", (e) => {
    const likeBtn = e.target.closest("[data-like-id]");
    if (likeBtn) {
      const id = likeBtn.getAttribute("data-like-id");
      likesState[id] = !likesState[id];
      saveJson(STORAGE_LIKES_KEY, likesState);
      const rev = getAllReviews().find((r) => r.id === id);
      const liked = Boolean(likesState[id]);
      const count = (rev?.likes || 0) + (liked ? 1 : 0);
      track.querySelectorAll(`[data-like-id="${CSS.escape(id)}"]`).forEach((btn) => {
        btn.classList.toggle("liked", liked);
        btn.innerHTML = `<i class="fa-${liked ? "solid" : "regular"} fa-heart"></i><span>${count}</span>`;
      });
      return;
    }

    const delBtn = e.target.closest("[data-delete-id]");
    if (delBtn) {
      const id = delBtn.getAttribute("data-delete-id");
      customReviews = customReviews.filter((r) => r.id !== id);
      saveJson(STORAGE_REVIEWS_KEY, customReviews);
      renderReviews(true);
    }
  });

  window.addEventListener("resize", measureWidth);

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-rating-filter") || "all";
      renderReviews(true);
    });
  });

  function setComposerOpen(open) {
    if (!composerWrap || !toggleFormBtn) return;
    composerWrap.classList.toggle("open", open);
    composerWrap.setAttribute("aria-hidden", String(!open));
    toggleFormBtn.setAttribute("aria-expanded", String(open));
  }

  if (toggleFormBtn) toggleFormBtn.addEventListener("click", () => setComposerOpen(!composerWrap?.classList.contains("open")));
  if (closeFormBtn) closeFormBtn.addEventListener("click", () => setComposerOpen(false));

  const labels = { 1: "1/5 — Needs Work", 2: "2/5 — Fair", 3: "3/5 — Good", 4: "4/5 — Very Good", 5: "5/5 — Outstanding!" };
  function paintStars(active, hover = 0) {
    if (!starPicker) return;
    starPicker.querySelectorAll(".star-pick-btn").forEach((b) => {
      const v = Number(b.getAttribute("data-star"));
      b.classList.toggle("active", v <= active);
      b.classList.toggle("hovered", hover > 0 && v <= hover);
    });
    if (ratingLabel) ratingLabel.textContent = labels[hover || active] || labels[5];
  }

  if (starPicker) {
    starPicker.querySelectorAll(".star-pick-btn").forEach((b) => {
      b.addEventListener("mouseenter", () => paintStars(selectedStars, Number(b.getAttribute("data-star"))));
      b.addEventListener("click", () => {
        selectedStars = Number(b.getAttribute("data-star"));
        paintStars(selectedStars, 0);
      });
    });
    starPicker.addEventListener("mouseleave", () => paintStars(selectedStars, 0));
  }

  if (composerForm) {
    composerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("rev-name")?.value.trim();
      const role = document.getElementById("rev-role")?.value.trim() || "Website Visitor";
      const text = document.getElementById("rev-comment")?.value.trim();
      if (!name || !text) return;

      customReviews.unshift({
        id: `custom-${Date.now()}`,
        name,
        role,
        rating: selectedStars,
        text,
        badge: "New Review",
        time: "Just now",
        likes: 0,
        isCustom: true
      });
      saveJson(STORAGE_REVIEWS_KEY, customReviews);
      activeFilter = "all";
      filterBtns.forEach((b) => b.classList.toggle("active", b.getAttribute("data-rating-filter") === "all"));
      renderReviews(true);
      composerForm.reset();
      selectedStars = 5;
      paintStars(5, 0);
      if (toastEl) {
        toastEl.textContent = "✓ Thanks! Your review is now live.";
        setTimeout(() => {
          toastEl.textContent = "";
          setComposerOpen(false);
        }, 1500);
      } else {
        setComposerOpen(false);
      }
    });
  }

  paintStars(5, 0);
  renderReviews(true);
  requestAnimationFrame(streamTick);
}

/* ── INIT ALL ── */
document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initInkSplash();
  initHeroPointerEffects();
  initBookCarousel();
  initTomorrowLetter();
  initScrollAndTools();
  initInteractiveReviews();
});
