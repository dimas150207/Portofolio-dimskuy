document
  .getElementById("contactFrom")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for your message!");
  });

// Tambahan interaksi form kontak
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Terima kasih, pesan Anda telah terkirim!");
      form.reset();
    });
  }
});

// Smooth scroll untuk navigasi
document.querySelectorAll('nav ul li a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Efek hover pada kartu tutor dan portofolio
document.querySelectorAll(".kartu-tutor, .kartu-portofolio").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "scale(1.07)";
    this.style.transition = "transform 0.2s";
    this.style.boxShadow = "0 4px 16px rgba(0,0,0,0.12)";
  });
  card.addEventListener("mouseleave", function () {
    this.style.transform = "scale(1)";
    this.style.boxShadow = "none";
  });
});

// ...existing code...

// Animasi fade-in saat scroll
const faders = document.querySelectorAll(
  ".kartu-tutor, .kartu-portofolio, section img"
);
const appearOptions = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };
const appearOnScroll = new IntersectionObserver(function (
  entries,
  appearOnScroll
) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.style.opacity = 1;
    entry.target.style.transform = "translateY(0)";
    appearOnScroll.unobserve(entry.target);
  });
},
appearOptions);

faders.forEach((fader) => {
  fader.style.opacity = 0;
  fader.style.transform = "translateY(40px)";
  appearOnScroll.observe(fader);
});

// Modal Sign Up
document.addEventListener("DOMContentLoaded", function () {
  const signupBtn = document.querySelector('.tbl-biru[href="#"]');
  const modal = document.getElementById("signupModal");
  const closeBtn = document.getElementById("closeSignup");
  const signupForm = document.getElementById("signupForm");

  if (signupBtn && modal && closeBtn && signupForm) {
    signupBtn.addEventListener("click", function (e) {
      e.preventDefault();
      modal.style.display = "flex";
    });

    closeBtn.onclick = function () {
      modal.style.display = "none";
    };

    window.onclick = function (event) {
      if (event.target == modal) {
        modal.style.display = "none";
      }
    };

    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();
      // Validasi sederhana
      const name = document.getElementById("signupName").value.trim();
      const email = document.getElementById("signupEmail").value.trim();
      const password = document.getElementById("signupPassword").value;

      if (name.length < 3) {
        alert("Nama minimal 3 karakter.");
        return;
      }
      if (!email.includes("@") || !email.includes(".")) {
        alert("Email tidak valid.");
        return;
      }
      if (password.length < 6) {
        alert("Password minimal 6 karakter.");
        return;
      }

      alert("Pendaftaran berhasil!\nSelamat datang, " + name + "!");
      signupForm.reset();
      modal.style.display = "none";
    });
  }
});

// Modal Info Pelajari Lebih Lanjut
document.addEventListener("DOMContentLoaded", function () {
  const infoBtns = document.querySelectorAll(".info-btn");
  const infoModal = document.getElementById("infoModal");
  const closeInfo = document.getElementById("closeInfo");
  const infoToSignup = document.getElementById("infoToSignup");
  const signupModal = document.getElementById("signupModal");

  infoBtns.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      infoModal.style.display = "flex";
    });
  });

  if (closeInfo) {
    closeInfo.onclick = function () {
      infoModal.style.display = "none";
    };
  }

  window.addEventListener("click", function (event) {
    if (event.target == infoModal) {
      infoModal.style.display = "none";
    }
  });

  // Tombol Daftar Sekarang di modal info langsung buka modal signup
  if (infoToSignup && signupModal) {
    infoToSignup.onclick = function () {
      infoModal.style.display = "none";
      signupModal.style.display = "flex";
    };
  }
});
