/**
 * Vishnu Tech Solutions - Shared UI, Config Binding & Form Validation
 */
(function () {
  "use strict";

  const cfg = window.VTS_CONFIG || {};

  function buildWhatsAppUrl(customMessage) {
    const number = (cfg.whatsappNumber || "").replace(/\D/g, "");
    const text = encodeURIComponent(
      customMessage || cfg.whatsappDefaultMessage || "Hello, I have a project enquiry."
    );
    return `https://wa.me/${number}?text=${text}`;
  }

  function applyConfigBindings() {
    document.querySelectorAll("[data-config]").forEach((el) => {
      const key = el.getAttribute("data-config");
      if (!key) return;

      if (key === "phone") {
        el.textContent = cfg.phoneDisplay || "";
        if (el.tagName === "A" && cfg.phoneHref) el.setAttribute("href", cfg.phoneHref);
      } else if (key === "email") {
        el.textContent = cfg.email || "";
        if (el.tagName === "A" && cfg.email) el.setAttribute("href", `mailto:${cfg.email}`);
      } else if (key === "address") {
        el.textContent = cfg.address || "";
      } else if (key === "workingHours") {
        el.textContent = cfg.workingHours || "";
      } else if (key === "whatsapp") {
        if (el.tagName === "A") el.setAttribute("href", buildWhatsAppUrl());
      } else if (key.startsWith("social.") && cfg.social) {
        const socialKey = key.split(".")[1];
        const url = cfg.social[socialKey];
        if (url && el.tagName === "A") {
          el.setAttribute("href", url);
          if (url !== "#") {
            el.setAttribute("target", "_blank");
            el.setAttribute("rel", "noopener noreferrer");
          }
        }
      }
    });

    // Optional domain filtering from config.js
    if (cfg.enabledDomains) {
      document.querySelectorAll("[data-domain]").forEach((card) => {
        const id = card.getAttribute("data-domain");
        if (cfg.enabledDomains[id] === false) {
          card.style.display = "none";
        }
      });
    }

    // Optional Google Map embed
    const mapContainer = document.getElementById("vts-map-container");
    if (mapContainer && cfg.mapEmbedUrl) {
      mapContainer.innerHTML = `<iframe src="${cfg.mapEmbedUrl}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Vishnu Tech Solutions Location Map"></iframe>`;
    }
  }

  function initNavigation() {
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.querySelector(".nav-menu");
    if (toggle && menu) {
      toggle.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });

      menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          menu.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Highlight active nav link
    const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll(".nav-links a").forEach((link) => {
      const href = (link.getAttribute("href") || "").toLowerCase();
      if (href === currentPage || (currentPage === "" && href === "index.html")) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function injectFloatingWhatsApp() {
    if (document.querySelector(".whatsapp-float")) return;
    const btn = document.createElement("a");
    btn.className = "whatsapp-float";
    btn.href = buildWhatsAppUrl();
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";
    btn.setAttribute("aria-label", "Chat on WhatsApp with Vishnu Tech Solutions");
    btn.innerHTML = `
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.6 1.8 6.6L3 29l6.6-1.7C11.5 28.4 13.7 29 16 29c7.2 0 13-5.8 13-13S23.2 3 16 3zm0 23.6c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4C5.6 19.9 5 18 5 16 5 9.9 9.9 5 16 5s11 4.9 11 11-4.9 10.6-11 10.6zm6-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-1.7-.8-2.8-1.5-3.9-3.4-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 1.8.8 2.5.8 3.4.7.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4z"/>
      </svg>
      <span>WhatsApp Us</span>
    `;
    document.body.appendChild(btn);
  }

  function initFaqAccordion() {
    const items = document.querySelectorAll(".faq-item");
    if (!items.length) return;

    items.forEach((item) => {
      const btn = item.querySelector(".faq-question");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        items.forEach((other) => {
          other.classList.remove("open");
          const otherBtn = other.querySelector(".faq-question");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  function initRevealAnimations() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyConfigBindings();
    initNavigation();
    injectFloatingWhatsApp();
    initFaqAccordion();
    initRevealAnimations();

    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  });
})();
