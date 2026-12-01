document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // 1. HEADER DINÂMICO (TEMA DARK GLASS) & MENU MOBILE ACESSÍVEL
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
  // 5. ANIMAÇÕES SUAVES DE ENTRADA (INTERSECTION OBSERVER) & ANO DO RODAPÉ
  // =========================================================================
  const revealElements = document.querySelectorAll(".reveal:not(.is-visible)");

  if (revealElements.length > 0 && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
});
