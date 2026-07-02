/* ==============================================
   KICKSFUSION — Homepage JavaScript
   ============================================== */

// -------- STATE --------
let cartCount = 0;
let currentSlide = 0;
let slideInterval;

// -------- DOM --------
const els = {
  hamburger: document.getElementById("hamburger"),
  mobileMenu: document.getElementById("mobile-menu"),
  mobileMenuClose: document.getElementById("mobile-menu-close"),
  menuOverlay: document.getElementById("menu-overlay"),
  searchToggle: document.getElementById("search-toggle"),
  searchOverlay: document.getElementById("search-overlay"),
  searchClose: document.getElementById("search-close"),
  searchInput: document.getElementById("search-input"),
  cartBadge: document.getElementById("cart-badge"),
  carouselPrev: document.getElementById("carousel-prev"),
  carouselNext: document.getElementById("carousel-next"),
  carouselDots: document.getElementById("carousel-dots"),
  newsletterForm: document.getElementById("newsletter-form"),
  toast: document.getElementById("toast"),
  toastMsg: document.getElementById("toast-msg"),
};

// -------- MOBILE MENU --------
function openMenu() {
  els.mobileMenu.classList.add("open");
  els.menuOverlay.classList.add("show");
  document.body.style.overflow = "hidden";
}
function closeMenu() {
  els.mobileMenu.classList.remove("open");
  els.menuOverlay.classList.remove("show");
  document.body.style.overflow = "";
}

els.hamburger.addEventListener("click", openMenu);
els.mobileMenuClose.addEventListener("click", closeMenu);
els.menuOverlay.addEventListener("click", closeMenu);

document.querySelectorAll(".mobile-menu-links a").forEach(link => {
  link.addEventListener("click", closeMenu);
});

// -------- SEARCH --------
function openSearch() {
  els.searchOverlay.classList.add("open");
  setTimeout(() => els.searchInput.focus(), 350);
}
function closeSearch() {
  els.searchOverlay.classList.remove("open");
  els.searchInput.value = "";
  const results = document.getElementById("search-results");
  if (results) results.innerHTML = "";
  const suggestions = document.getElementById("search-suggestions");
  if (suggestions) suggestions.style.display = "flex";
}

els.searchToggle.addEventListener("click", openSearch);
els.searchClose.addEventListener("click", closeSearch);

// Live search — filter by name or brand
function getAllSearchableProducts() {
  const all = [];
  const seen = new Set();
  for (const [key, cat] of Object.entries(PRODUCTS)) {
    if (key === "sale") continue;
    for (const p of cat.items) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        all.push(p);
      }
    }
  }
  return all;
}

function performSearch(query) {
  const results = document.getElementById("search-results");
  const suggestions = document.getElementById("search-suggestions");
  if (!results) return;

  const q = query.trim().toLowerCase();
  if (q.length === 0) {
    results.innerHTML = "";
    if (suggestions) suggestions.style.display = "flex";
    return;
  }

  if (suggestions) suggestions.style.display = "none";

  const all = getAllSearchableProducts();
  const matches = all.filter(p => {
    const name = (p.name || "").toLowerCase();
    const brand = (p.brand || "").toLowerCase();
    return name.includes(q) || brand.includes(q);
  });

  if (matches.length === 0) {
    results.innerHTML = `<div class="search-no-results">No products found for "${query}"</div>`;
    return;
  }

  results.innerHTML = matches.map(p => `
    <a href="product.html?id=${p.id}" class="search-result-card">
      <div class="search-result-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="search-result-info">
        <div class="search-result-name">${p.name}</div>
        <div class="search-result-price">${p.price}</div>
      </div>
    </a>
  `).join("");
}

els.searchInput.addEventListener("input", (e) => {
  performSearch(e.target.value);
});

els.searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    performSearch(els.searchInput.value);
  }
});

// Search tags click to search
document.querySelectorAll(".search-tag").forEach(tag => {
  tag.addEventListener("click", () => {
    els.searchInput.value = tag.textContent;
    performSearch(tag.textContent);
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeSearch();
    closeMenu();
  }
});

// -------- CAROUSEL --------
const slides = document.querySelectorAll(".carousel-slide");

function initCarousel() {
  if (!els.carouselDots || slides.length <= 1) return;
  slides.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = `carousel-dot ${i === 0 ? "active" : ""}`;
    dot.addEventListener("click", () => goToSlide(i));
    els.carouselDots.appendChild(dot);
  });
  startAutoSlide();
}

function goToSlide(index) {
  if (!els.carouselDots) return;
  slides[currentSlide].classList.remove("active");
  els.carouselDots.children[currentSlide].classList.remove("active");
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  els.carouselDots.children[currentSlide].classList.add("active");
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function startAutoSlide() {
  clearInterval(slideInterval);
  if (slides.length > 1) {
    slideInterval = setInterval(nextSlide, 5000);
  }
}

if (els.carouselNext) els.carouselNext.addEventListener("click", () => { nextSlide(); startAutoSlide(); });
if (els.carouselPrev) els.carouselPrev.addEventListener("click", () => { prevSlide(); startAutoSlide(); });

// -------- SWIPE SUPPORT --------
function setupSwipe() {
  const track = document.getElementById("carousel-track");
  if (!track) return;

  let touchStartX = 0;
  let touchEndX = 0;

  track.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
      startAutoSlide();
    }
  }, { passive: true });
}

// -------- HERO → SMOOTH SCROLL TO CATEGORIES --------
document.querySelectorAll('.slide-btn[href="#categories"]').forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.getElementById("categories");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// -------- TOAST --------
function showToast(msg) {
  els.toastMsg.textContent = msg;
  els.toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    els.toast.classList.remove("show");
  }, 3000);
}

// -------- NEWSLETTER --------
els.newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("newsletter-email").value;
  if (email) {
    showToast("You're in! Welcome to the KicksFusion crew 🎉");
    els.newsletterForm.reset();
  }
});

// -------- SCROLL REVEAL + CATEGORY ANIMATIONS --------
function setupReveal() {
  // Standard reveal elements
  const revealEls = document.querySelectorAll(".promo-banner, .experience-section, .brand-marquee, .newsletter-section, .category-section");
  revealEls.forEach(el => el.classList.add("reveal"));

  // Category card staggered reveal
  const catCards = document.querySelectorAll(".cat-animate");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
  catCards.forEach(el => observer.observe(el));
}

// -------- RECOMMENDED PRODUCTS --------
function renderRecommended() {
  const grid = document.getElementById("recommended-grid");
  if (!grid) return;

  // Collect all products from real categories
  const allProducts = [];
  const seen = new Set();
  for (const [key, cat] of Object.entries(PRODUCTS)) {
    if (key === "sale") continue;
    for (const p of cat.items) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        allProducts.push(p);
      }
    }
  }

  // Shuffle and pick up to 6
  const picks = allProducts.sort(() => Math.random() - 0.5).slice(0, 6);

  if (picks.length === 0) {
    grid.innerHTML = `<p style="color:var(--mid-grey);text-align:center;padding:20px;">No products available yet.</p>`;
    return;
  }

  function calcDiscount(price, oldPrice) {
    const curr = parseInt(price.replace(/[^\d]/g, ""));
    const old = parseInt(oldPrice.replace(/[^\d]/g, ""));
    const pct = Math.round(((old - curr) / old) * 100);
    return `${pct}% OFF`;
  }

  grid.innerHTML = picks.map(p => {
    const oldPriceHTML = p.oldPrice
      ? `<span class="rec-old-price">${p.oldPrice}</span>`
      : "";
    const discountHTML = p.oldPrice
      ? `<span class="rec-discount">${calcDiscount(p.price, p.oldPrice)}</span>`
      : "";
    const wishlist = getWishlist();
    const isLiked = wishlist.includes(p.id);
    return `
    <a href="product.html?id=${p.id}" class="rec-card">
      <div class="rec-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        ${p.badge ? `<span class="rec-badge badge-${p.badge}">${p.badge.toUpperCase()}</span>` : ""}
        <button class="rec-like-btn ${isLiked ? 'liked' : ''}" onclick="event.preventDefault();event.stopPropagation();toggleLike(${p.id},this);" aria-label="Wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
        </button>
      </div>
      <div class="rec-info">
        <div class="rec-brand">${p.brand}</div>
        <div class="rec-name">${p.name}</div>
        <div class="rec-price-row">
          <span class="rec-price">${p.price}</span>
          ${oldPriceHTML}
          ${discountHTML}
        </div>
      </div>
    </a>
  `;
  }).join("");
}

// -------- INIT --------
document.addEventListener("DOMContentLoaded", () => {
  initCarousel();
  setupSwipe();
  setupReveal();
  renderRecommended();
});
