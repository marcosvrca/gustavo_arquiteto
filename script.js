if (window.lucide) {
  lucide.createIcons();
}

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const header = document.getElementById("main-header");
window.addEventListener("scroll", () => {
  if (!header) return;
  if (window.scrollY > 60) {
    header.classList.add("header-scrolled");
  } else {
    header.classList.remove("header-scrolled");
  }
});

const menuToggle = document.getElementById("menu-toggle");
const menuClose = document.getElementById("menu-close");
const mobileMenu = document.getElementById("mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-link");

function setMenuOpen(open) {
  if (!mobileMenu || !menuToggle) return;
  mobileMenu.classList.toggle("menu-open", open);
  document.body.classList.toggle("overflow-hidden", open);
  menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
}

function toggleMenu() {
  if (!mobileMenu) return;
  setMenuOpen(!mobileMenu.classList.contains("menu-open"));
}

if (menuToggle) menuToggle.addEventListener("click", toggleMenu);
if (menuClose) menuClose.addEventListener("click", () => setMenuOpen(false));
mobileLinks.forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));

function setupServiceDetailsToggle(buttonId, detailsId) {
  const button = document.getElementById(buttonId);
  const details = document.getElementById(detailsId);
  if (!button || !details) return;

  const icon = button.querySelector('i[data-lucide="chevron-right"]');

  button.addEventListener("click", () => {
    const isOpen = Boolean(details.style.maxHeight);
    if (isOpen) {
      details.style.maxHeight = "";
      if (icon) icon.style.transform = "rotate(0deg)";
    } else {
      details.style.maxHeight = details.scrollHeight + "px";
      if (icon) icon.style.transform = "rotate(90deg)";
    }
  });
}

setupServiceDetailsToggle("toggle-interiores-btn", "interiores-details");
setupServiceDetailsToggle("toggle-escolas-btn", "escolas-details");
setupServiceDetailsToggle("toggle-pavimentacao-btn", "pavimentacao-details");
setupServiceDetailsToggle("toggle-interiores2-btn", "interiores2-details");
setupServiceDetailsToggle("toggle-consultoria-btn", "consultoria-details");
setupServiceDetailsToggle("toggle-portfolio-btn", "portfolio-details");

const revealEls = document.querySelectorAll(".reveal:not(.is-visible)");
if (revealEls.length && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");
const lightboxTiles = Array.from(document.querySelectorAll("#projetos [data-lightbox-src]"));
let lightboxIndex = 0;

function getLightboxItems() {
  return lightboxTiles.map((tile) => ({
    src: tile.getAttribute("data-lightbox-src"),
    alt: tile.getAttribute("data-lightbox-alt") || "",
  }));
}

function showLightboxImage(index) {
  const items = getLightboxItems();
  if (!items.length || !lightboxImage) return;
  lightboxIndex = (index + items.length) % items.length;
  const item = items[lightboxIndex];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt;
  if (lightboxCaption) lightboxCaption.textContent = item.alt;
}

function openLightbox(index) {
  if (!lightbox) return;
  showLightboxImage(index);
  lightbox.hidden = false;
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  requestAnimationFrame(() => lightbox.classList.add("is-open"));
  if (lightboxClose) lightboxClose.focus();
  if (window.lucide) lucide.createIcons();
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.classList.remove("is-open");
  document.body.classList.remove("lightbox-open");
  lightbox.setAttribute("aria-hidden", "true");
  window.setTimeout(() => {
    if (!lightbox.classList.contains("is-open")) {
      lightbox.hidden = true;
      if (lightboxImage) lightboxImage.removeAttribute("src");
    }
  }, 280);
}

lightboxTiles.forEach((tile, index) => {
  tile.addEventListener("click", () => openLightbox(index));
});

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightboxPrev) {
  lightboxPrev.addEventListener("click", (e) => {
    e.stopPropagation();
    showLightboxImage(lightboxIndex - 1);
  });
}
if (lightboxNext) {
  lightboxNext.addEventListener("click", (e) => {
    e.stopPropagation();
    showLightboxImage(lightboxIndex + 1);
  });
}

if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}

document.addEventListener("keydown", (e) => {
  if (!lightbox || lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showLightboxImage(lightboxIndex - 1);
  if (e.key === "ArrowRight") showLightboxImage(lightboxIndex + 1);
});
