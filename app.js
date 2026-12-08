(function () {
  "use strict";

  /* Контакт: вставьте ссылку на Telegram-канал, когда будет готова.
     Например: telegram: "https://t.me/matvey_web" */
  const CONTACT = {
    telegram: "https://t.me/justnormallyc",
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Header ---------- */

  const header = document.querySelector(".site-header");
  let ticking = false;

  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  onScroll();

  /* ---------- Mobile nav ---------- */

  const nav = document.getElementById("nav");
  const toggle = document.getElementById("nav-toggle");

  if (nav && toggle) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */

  if (!reduceMotion.matches && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    document.querySelectorAll(".reveal").forEach((el, index) => {
      const siblings = Array.from(el.parentElement.children).filter((c) =>
        c.classList.contains("reveal")
      );
      const localIndex = siblings.indexOf(el);
      el.style.setProperty("--reveal-delay", Math.min(localIndex, 4) * 70 + "ms");

      el.addEventListener(
        "animationend",
        () => {
          el.classList.remove("reveal", "is-visible");
          el.style.removeProperty("--reveal-delay");
        },
        { once: true }
      );

      observer.observe(el);
    });
  }

  /* ---------- Hero mockup tilt ---------- */

  const card = document.getElementById("hero-card");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  if (card && finePointer.matches && !reduceMotion.matches) {
    let pending = null;
    let frame = 0;

    function applyTilt() {
      frame = 0;
      if (!pending) return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const px = Math.min(Math.max((pending.x - rect.left) / rect.width, 0), 1);
      const py = Math.min(Math.max((pending.y - rect.top) / rect.height, 0), 1);

      card.style.transform =
        "perspective(1200px)" +
        " rotateY(" + (-8 + (px - 0.5) * 8).toFixed(2) + "deg)" +
        " rotateX(" + (3 + (0.5 - py) * 7).toFixed(2) + "deg)" +
        " translateY(-2px)";
    }

    card.addEventListener(
      "pointermove",
      (event) => {
        pending = { x: event.clientX, y: event.clientY };
        if (!frame) frame = requestAnimationFrame(applyTilt);
      },
      { passive: true }
    );

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
      pending = null;
    });
  }

  /* ---------- Telegram placeholder ---------- */

  const tgLink = document.getElementById("tg-link");
  const tgNote = document.getElementById("tg-note");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }

  if (tgLink) {
    if (CONTACT.telegram) {
      tgLink.href = CONTACT.telegram;
      tgLink.target = "_blank";
      tgLink.rel = "noopener";
      tgLink.removeAttribute("aria-disabled");
      if (tgNote) tgNote.textContent = "Отвечаю в Telegram — обычно в течение дня.";
    } else {
      tgLink.addEventListener("click", (event) => {
        event.preventDefault();
        showToast("Ссылка на Telegram скоро появится");
      });
    }
  }

  /* ---------- Footer year ---------- */

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
