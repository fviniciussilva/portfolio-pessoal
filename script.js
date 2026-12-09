document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // 1. HEADER DINÂMICO (OBSIDIAN GLASS) & MENU MOBILE ACESSÍVEL
  // =========================================================================
  const header = document.getElementById("site-header");
  const menuBtn = document.getElementById("nav-toggle-btn");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  const updateHeaderOnScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  updateHeaderOnScroll();
  window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });

  const closeMobileMenu = () => {
    if (!navMenu || !menuBtn) return;
    navMenu.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    const icon = menuBtn.querySelector("i");
    if (icon) {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  };

  if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      const icon = menuBtn.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars", !isOpen);
        icon.classList.toggle("fa-xmark", isOpen);
      }
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("is-open") &&
        !navMenu.contains(event.target) &&
        !menuBtn.contains(event.target)
      ) {
        closeMobileMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        closeMobileMenu();
        menuBtn.focus();
      }
    });
  }

  // =========================================================================
  // 2. SCROLL-SPY — DESTACA A SEÇÃO ATIVA NA BARRA DE NAVEGAÇÃO
  // =========================================================================
  const sections = document.querySelectorAll("main section[id]");

  if (sections.length > 0 && "IntersectionObserver" in window) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute("href") === `#${activeId}`;
              link.classList.toggle("active", isMatch);
            });
          }
        });
      },
      {
        rootMargin: "-32% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  // =========================================================================
  // 3. ABAS INTERATIVAS DO PREVIEW DARK MODE (SISTEMIX OS)
  // =========================================================================
  const mockupTabs = Array.from(document.querySelectorAll(".mockup-tab"));
  const mockupPanels = document.querySelectorAll(".mockup-panel");

  const activateTab = (selectedTab) => {
    const targetId = selectedTab.getAttribute("data-tab-target");
    if (!targetId) return;

    mockupTabs.forEach((tab) => {
      const isSelected = tab === selectedTab;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });

    mockupPanels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.id === targetId);
    });
  };

  mockupTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab));

    tab.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const dir = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (index + dir + mockupTabs.length) % mockupTabs.length;
        mockupTabs[nextIndex].focus();
        activateTab(mockupTabs[nextIndex]);
      }
    });
  });

  // =========================================================================
  // 4. COPIAR E-MAIL COM FEEDBACK VISUAL NO BOTÃO E TOAST GLOBAL
  // =========================================================================
  const copyButtons = document.querySelectorAll(".js-copy-email");
  const toast = document.getElementById("copy-toast");
  const toastText = document.getElementById("copy-toast-text");
  let toastTimeoutId = null;

  const copyTextToClipboard = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    document.body.removeChild(helper);
  };

  const showToast = (message) => {
    if (!toast) return;
    if (toastText) toastText.textContent = message;
    toast.classList.add("is-visible");
    if (toastTimeoutId) clearTimeout(toastTimeoutId);
    toastTimeoutId = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3200);
  };

  copyButtons.forEach((button) => {
    const labelEl = button.querySelector(".js-copy-label");
    const iconEl = button.querySelector("i");
    const originalLabel = labelEl ? labelEl.textContent : "";

    button.addEventListener("click", async () => {
      const email = button.getAttribute("data-email") || "fv050795@gmail.com";

      try {
        await copyTextToClipboard(email);

        button.classList.add("is-copied");
        if (labelEl) labelEl.textContent = "E-mail copiado!";
        if (iconEl) {
          iconEl.className = "fa-solid fa-check";
        }

        showToast(`E-mail copiado: ${email}`);

        setTimeout(() => {
          button.classList.remove("is-copied");
          if (labelEl) labelEl.textContent = originalLabel;
          if (iconEl) {
            iconEl.className = "fa-regular fa-copy";
          }
        }, 2400);
      } catch (_err) {
        window.location.href = `mailto:${email}`;
      }
    });
  });

  // =========================================================================
  // 5. MOUSE-TRACKING RADIAL SPOTLIGHT NOS CARDS BENTO
  // =========================================================================
  const spotlightCards = document.querySelectorAll(".glass-card");

  spotlightCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    });
  });

  // =========================================================================
  // 6. ANIMAÇÕES SUAVES DE ENTRADA (350ms PROGRESSIVE ENHANCEMENT) & ANO
  // =========================================================================
  const revealElements = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealElements.length > 0 && "IntersectionObserver" in window && !prefersReducedMotion) {
    document.documentElement.classList.add("js-reveal-ready");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        let batchIndex = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Math.min(batchIndex * 55, 220);
            entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
            batchIndex += 1;
          }
        });
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (el.classList.contains("is-visible") || rect.top < window.innerHeight * 0.94) {
        el.classList.add("is-visible");
      } else {
        revealObserver.observe(el);
      }
    });
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  // =========================================================================
  // 7. EFEITO DE ABERTURA (1ª VISITA), BARRA DE SCROLL, LETRAS CAINDO & CLIQUE
  // =========================================================================
  if (!prefersReducedMotion) {
    // 7.1 Animação de entrada na primeira abertura (ou via sessionStorage)
    const visitedKey = "fv_portfolio_opened";
    if (!sessionStorage.getItem(visitedKey)) {
      document.documentElement.classList.add("is-first-visit");
      sessionStorage.setItem(visitedKey, "1");
    }

    // 7.2 Barra de progresso de leitura no topo ao rolar
    const progressBar = document.createElement("div");
    progressBar.className = "scroll-progress-bar";
    progressBar.setAttribute("aria-hidden", "true");
    document.body.appendChild(progressBar);

    let scrollBoost = 0;
    let lastScrollY = window.scrollY;

    const updateScrollEffects = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct}%`;

      const delta = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      scrollBoost = Math.min(3.5, scrollBoost + delta * 0.015);
    };

    updateScrollEffects();
    window.addEventListener("scroll", updateScrollEffects, { passive: true });

    // 7.3 Canvas com letras e símbolos de código caindo suavemente
    const canvas = document.createElement("canvas");
    canvas.id = "falling-letters-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");
    if (ctx) {
      const chars = "PYTHONSQLFASTAPI{}[]()<>/01λ*+";
      const fontSize = 14;
      let width = 0;
      let height = 0;
      let columns = 0;
      let drops = [];

      const resizeCanvas = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        columns = Math.max(12, Math.floor(width / 28));
        drops = Array.from({ length: columns }, () => ({
          y: Math.random() * height,
          speed: 0.45 + Math.random() * 0.85,
          char: chars[Math.floor(Math.random() * chars.length)],
          alpha: 0.14 + Math.random() * 0.22,
          changeTick: Math.floor(Math.random() * 40),
        }));
      };

      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);

      const renderRain = () => {
        ctx.clearRect(0, 0, width, height);
        ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`;

        const speedFactor = 1 + scrollBoost;
        scrollBoost *= 0.92;

        for (let i = 0; i < drops.length; i += 1) {
          const drop = drops[i];
          const x = i * (width / columns) + 10;

          ctx.fillStyle = `rgba(37, 99, 235, ${drop.alpha.toFixed(2)})`;
          ctx.fillText(drop.char, x, drop.y);

          drop.y += drop.speed * speedFactor;
          drop.changeTick += 1;

          if (drop.changeTick > 26) {
            drop.char = chars[Math.floor(Math.random() * chars.length)];
            drop.changeTick = 0;
          }

          if (drop.y > height + 20) {
            drop.y = -20;
            drop.speed = 0.45 + Math.random() * 0.85;
          }
        }

        window.requestAnimationFrame(renderRain);
      };

      window.requestAnimationFrame(renderRain);
    }

    // 7.4 Efeitos ao clicar: Ripple nos botões/cards + partículas de código
    const sparkTokens = ["{}", "/>", "01", "λ", "py", "sql"];

    document.addEventListener("click", (event) => {
      const targetEl = event.target.closest(".btn, .quick-chip, .glass-card");
      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 1.4;
        const ripple = document.createElement("span");
        ripple.className = "click-ripple";
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${event.clientX - rect.left}px`;
        ripple.style.top = `${event.clientY - rect.top}px`;
        targetEl.appendChild(ripple);
        window.setTimeout(() => ripple.remove(), 600);
      }

      if (event.clientX > 0 || event.clientY > 0) {
        for (let i = 0; i < 3; i += 1) {
          const spark = document.createElement("span");
          spark.className = "click-spark";
          spark.textContent = sparkTokens[Math.floor(Math.random() * sparkTokens.length)];
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
          const dist = 26 + Math.random() * 28;
          spark.style.left = `${event.clientX}px`;
          spark.style.top = `${event.clientY}px`;
          spark.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
          spark.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
          document.body.appendChild(spark);
          window.setTimeout(() => spark.remove(), 740);
        }
      }
    });
  }

  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
});
