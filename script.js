// Modernized script: fixes, animations, theme toggle, back-to-top

// Initialize when DOM ready
document.addEventListener("DOMContentLoaded", function () {
  // Initialize AOS if available
  if (window.AOS) AOS.init({ duration: 700, once: true });

  // Contact form
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Terima kasih, pesan Anda telah terkirim!");
      form.reset();
    });
  }

  // Smooth scroll for in-page anchors
  document.querySelectorAll('nav a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#" || href === "#signup") return; // allow buttons
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Hover/card micro-interactions (class toggles for CSS animation)
  document
    .querySelectorAll(".kartu-tutor, .kartu-portofolio")
    .forEach((card) => {
      card.addEventListener("mouseenter", () => card.classList.add("is-hover"));
      card.addEventListener("mouseleave", () =>
        card.classList.remove("is-hover")
      );
    });

  // Modal Sign Up
  const signupBtn = document.getElementById("signupBtn");
  const signupModal = document.getElementById("signupModal");
  const closeSignup = document.getElementById("closeSignup");
  const signupForm = document.getElementById("signupForm");

  function closeModal(modal) {
    if (modal) modal.style.display = "none";
  }
  function openModal(modal) {
    if (modal) modal.style.display = "flex";
  }

  if (signupBtn && signupModal) {
    signupBtn.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(signupModal);
    });
  }
  if (closeSignup) closeSignup.onclick = () => closeModal(signupModal);
  window.addEventListener("click", (ev) => {
    if (ev.target === signupModal) closeModal(signupModal);
  });

  if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("signupName").value.trim();
      const email = document.getElementById("signupEmail").value.trim();
      const pw = document.getElementById("signupPassword").value || "";
      if (name.length < 3) return alert("Nama minimal 3 karakter.");
      if (!email.includes("@") || !email.includes("."))
        return alert("Email tidak valid.");
      if (pw.length < 6) return alert("Password minimal 6 karakter.");
      alert("Pendaftaran berhasil!\nSelamat datang, " + name + "!");
      signupForm.reset();
      closeModal(signupModal);
    });
  }

  // Info modal handlers
  const infoBtns = document.querySelectorAll(".info-btn");
  const infoModal = document.getElementById("infoModal");
  const closeInfo = document.getElementById("closeInfo");
  const infoToSignup = document.getElementById("infoToSignup");

  infoBtns.forEach((btn) =>
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(infoModal);
    })
  );
  if (closeInfo) closeInfo.onclick = () => closeModal(infoModal);
  window.addEventListener("click", (ev) => {
    if (ev.target === infoModal) closeModal(infoModal);
  });
  if (infoToSignup)
    infoToSignup.addEventListener("click", () => {
      closeModal(infoModal);
      openModal(signupModal);
    });

  // Theme toggle (light/dark preference persisted)
  const themeToggle = document.getElementById("themeToggle");
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const savedTheme = localStorage.getItem("rb-theme");
  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeToggle) themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  };
  if (savedTheme) applyTheme(savedTheme);
  else applyTheme(prefersDark ? "dark" : "light");
  if (themeToggle)
    themeToggle.addEventListener("click", () => {
      const current =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "dark"
          : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("rb-theme", next);
    });

  // Back-to-top
  const back = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    if (!back) return;
    if (window.scrollY > 300) back.classList.add("visible");
    else back.classList.remove("visible");
  });
  if (back)
    back.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    );
});
