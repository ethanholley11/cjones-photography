/* C Jones Photography — Interactive UI (Header, Mobile Drawer, Lightbox, Reveal, Enquiry Form) */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  // 1. Sticky Header Scroll State
  const header = document.querySelector(".site-header");
  if (header && !header.classList.contains("site-header--solid")) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // 2. Mobile Navigation Drawer
  const menuBtn = document.querySelector("[data-menu-open]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  const closeBtn = document.querySelector("[data-menu-close]");

  const setDrawer = (open) => {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("no-scroll", open);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
    if (open && closeBtn) closeBtn.focus();
  };

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setDrawer(false));
    });
  }

  // 3. Scroll Reveal
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. Full-screen Accessible Lightbox
  const triggers = Array.from(document.querySelectorAll("[data-lightbox]"));
  if (triggers.length) {
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Image viewer");
    lb.setAttribute("aria-hidden", "true");
    lb.innerHTML = [
      '<div class="lightbox__bar">',
      '  <span class="lightbox__counter">1 / 1</span>',
      '  <button type="button" class="lightbox__btn" data-lb-close aria-label="Close gallery">&times;</button>',
      "</div>",
      '<div class="lightbox__stage">',
      '  <button type="button" class="lightbox__btn lightbox__nav lightbox__nav--prev" data-lb-prev aria-label="Previous photograph">&#8592;</button>',
      '  <img class="lightbox__img" src="" alt="" />',
      '  <button type="button" class="lightbox__btn lightbox__nav lightbox__nav--next" data-lb-next aria-label="Next photograph">&#8594;</button>',
      "</div>",
      '<div class="lightbox__caption"></div>',
    ].join("");
    document.body.appendChild(lb);

    const lbImg = lb.querySelector(".lightbox__img");
    const lbCap = lb.querySelector(".lightbox__caption");
    const lbCount = lb.querySelector(".lightbox__counter");
    const lbClose = lb.querySelector("[data-lb-close]");
    const lbPrev = lb.querySelector("[data-lb-prev]");
    const lbNext = lb.querySelector("[data-lb-next]");

    let idx = 0;
    let isOpen = false;
    let touchStartX = 0;

    const render = () => {
      const item = triggers[idx];
      const src = item.getAttribute("data-full") || item.querySelector("img")?.src || "";
      const alt = item.querySelector("img")?.alt || "";
      const caption = item.getAttribute("data-caption") || alt;
      lbImg.src = src;
      lbImg.alt = alt;
      lbCap.textContent = caption;
      lbCount.textContent = idx + 1 + " / " + triggers.length;
    };

    const openAt = (i) => {
      idx = (i + triggers.length) % triggers.length;
      render();
      isOpen = true;
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      lbClose.focus();
    };

    const closeLb = () => {
      if (!isOpen) return;
      isOpen = false;
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
    };

    const step = (delta) => {
      idx = (idx + delta + triggers.length) % triggers.length;
      render();
    };

    triggers.forEach((el, i) => {
      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "button");
      el.addEventListener("click", () => openAt(i));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openAt(i);
        }
      });
    });

    lbClose.addEventListener("click", closeLb);
    lbPrev.addEventListener("click", () => step(-1));
    lbNext.addEventListener("click", () => step(1));

    lb.addEventListener("click", (e) => {
      if (e.target === lb || e.target.classList.contains("lightbox__stage")) closeLb();
    });

    lb.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );

    lb.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
      },
      { passive: true }
    );

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (isOpen) closeLb();
        if (drawer && drawer.classList.contains("is-open")) setDrawer(false);
      } else if (isOpen && e.key === "ArrowRight") {
        step(1);
      } else if (isOpen && e.key === "ArrowLeft") {
        step(-1);
      }
    });
  } else {
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) {
        setDrawer(false);
      }
    });
  }

  // 5. Enquiry Form (mailto + inline confirmation + one-click copy)
  const form = document.querySelector("[data-enquiry-form]");
  if (form) {
    const confirmBox = document.querySelector("[data-enquiry-confirm]");
    const previewEl = document.querySelector("[data-enquiry-preview]");
    const copyBtn = document.querySelector("[data-copy-enquiry]");
    const mailtoLink = document.querySelector("[data-mailto-link]");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const type = String(data.get("session_type") || "Wedding").trim();
      const date = String(data.get("date") || "Flexible / TBC").trim();
      const location = String(data.get("location") || "Jersey, Channel Islands").trim();
      const notes = String(data.get("message") || "").trim();

      const subject = type + " Enquiry — " + (name || "C Jones Photography");
      const bodyLines = [
        "Hi Callum,",
        "",
        "I would love to enquire about photography with C Jones Photography.",
        "",
        "Name: " + name,
        "Email: " + email,
        "Session Type: " + type,
        "Preferred Date: " + (date || "Flexible / TBC"),
        "Location / Venue: " + (location || "TBC"),
        "",
        "Plans & Details:",
        notes,
      ];
      const body = bodyLines.join("\n");
      const href =
        "mailto:dodgertravels@gmail.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      if (previewEl) previewEl.textContent = "Subject: " + subject + "\n\n" + body;
      if (mailtoLink) mailtoLink.setAttribute("href", href);
      if (confirmBox) {
        confirmBox.hidden = false;
        confirmBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      window.location.href = href;
    });

    if (copyBtn && previewEl) {
      copyBtn.addEventListener("click", async () => {
        const text = previewEl.textContent || "";
        try {
          await navigator.clipboard.writeText(text);
          copyBtn.textContent = "Copied to Clipboard";
          setTimeout(() => {
            copyBtn.textContent = "Copy Enquiry Message";
          }, 2600);
        } catch {
          const range = document.createRange();
          range.selectNodeContents(previewEl);
          const sel = window.getSelection();
          if (sel) {
            sel.removeAllRanges();
            sel.addRange(range);
          }
          copyBtn.textContent = "Message Selected — Press Copy";
        }
      });
    }
  }
})();
