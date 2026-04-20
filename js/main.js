// ===== Shared site script =====

// Mark current nav link as active
(function setActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const target = a.getAttribute("data-nav");
    if (target === path || (path === "" && target === "index.html")) {
      a.classList.add("active");
    }
  });
})();

// Sticky nav background on scroll
(function stickyNav() {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  const onScroll = () => {
    if (window.scrollY > 20) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

// Mobile menu toggle
(function mobileMenu() {
  const btn = document.querySelector(".menu-btn");
  const menu = document.querySelector(".mobile-menu");
  if (!btn || !menu) return;
  btn.addEventListener("click", () => {
    btn.classList.toggle("open");
    menu.classList.toggle("show");
  });
})();

// Copy email button (Contact page)
(function copyEmail() {
  const btn = document.querySelector("[data-copy-email]");
  if (!btn) return;
  const email = btn.getAttribute("data-copy-email");
  const original = btn.textContent;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      btn.textContent = "COPIED ✓";
      setTimeout(() => { btn.textContent = original; }, 2000);
    } catch (e) {
      btn.textContent = "COPY_FAILED";
    }
  });
})();
