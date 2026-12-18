
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Dynamic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Scroll reveal animation
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}

// Respect reduced-motion preferences
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealElements.forEach(element => element.classList.add("visible"));
}

// WhatsApp contact configuration
// Replace with your active WhatsApp number.
// Format: country code + number, without +, spaces, or dashes.
const WHATSAPP_NUMBER = "";

const whatsappLink = document.getElementById("whatsappLink");

if (WHATSAPP_NUMBER.trim()) {
  const message = encodeURIComponent(
    "Halo Zed Dev, saya tertarik menggunakan layanan digital Anda. Saya ingin berkonsultasi mengenai proyek."
  );

  whatsappLink.href =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  whatsappLink.target = "_blank";
  whatsappLink.rel = "noopener noreferrer";
} else {
  whatsappLink.href = "#contact";
  whatsappLink.addEventListener("click", event => {
    event.preventDefault();
    alert("Nomor WhatsApp belum dikonfigurasi. Hubungi administrator Zed Dev.");
  });
}
