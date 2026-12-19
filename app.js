const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Ganti nomor di bawah dengan nomor WhatsApp aktif.
// Format: kode negara + nomor, tanpa tanda +, spasi, atau strip.
// Contoh Indonesia: 6281234567890
const WHATSAPP_NUMBER = "6287836301203";

const contactButton = document.getElementById("contactButton");
if (contactButton && WHATSAPP_NUMBER) {
  const message = encodeURIComponent("Halo Zed Dev, saya ingin konsultasi tentang project.");
  contactButton.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Logo asli (opsional): taruh file di Assets/partners/<nama>.svg atau .png
document.querySelectorAll("img[data-logo]").forEach((img) => {
  const base = img.dataset.logo;
  const box = img.parentElement;
  const tries = [base + ".svg", base + ".png"];
  const next = () => {
    const src = tries.shift();
    if (src) img.src = src;
  };
  img.addEventListener("load", () => box.classList.add("has-logo"));
  img.addEventListener("error", next);
  next();
});
