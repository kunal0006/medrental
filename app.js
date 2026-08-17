/**
 * MEDRENTAL — app.js
 * Handles:
 *   1. Rent/Buy toggle — global state machine + coordinated price/CTA transition
 *   2. WhatsApp deep link builder
 *   3. Scroll reveal (IntersectionObserver)
 *   4. Catalog category filter
 *   5. Mobile nav toggle
 *   6. Toggle state persistence via sessionStorage
 */

/* ── WHATSAPP CONFIG ─────────────────────────────────────── */
// [CONFIRM WITH CLIENT] Replace with actual WhatsApp business number (country code + number, no +)
const WA_NUMBER = '91XXXXXXXXXX';

/**
 * Build a WhatsApp deep link with pre-filled message.
 * @param {string} message - URL-encoded message text
 * @returns {string} wa.me URL
 */
function buildWALink(message) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* ── PRODUCT DATA ────────────────────────────────────────── */
const PRODUCTS = [
  // Hospital Beds
  {
    slug: 'automatic-bed-3-function',
    name: 'Automatic Bed – 3 Function',
    category: 'hospital-beds',
    categoryLabel: 'Hospital Beds',
    desc: 'Electric adjustment for backrest, knee/leg section and height; side rails and castor wheels.',
    monthlyRent: '₹3,000',
    image: 'assets/01_product.png',
  },
  {
    slug: 'automatic-bed-5-function',
    name: 'Automatic Bed – 5 Function',
    category: 'hospital-beds',
    categoryLabel: 'Hospital Beds',
    desc: 'Advanced electric patient bed with multiple positioning adjustments, safety rails and wheels.',
    monthlyRent: '₹5,000',
    image: 'assets/02_product.png',
  },
  {
    slug: 'manual-fowler-bed',
    name: 'Manual Fowler / Semi-Fowler Bed',
    category: 'hospital-beds',
    categoryLabel: 'Hospital Beds',
    desc: 'Manually adjustable hospital bed for comfortable positioning and home patient care.',
    monthlyRent: '₹1,200',
    image: 'assets/03_product.png',
  },
  {
    slug: 'automatic-backrest',
    name: 'Automatic Backrest',
    category: 'hospital-beds',
    categoryLabel: 'Hospital Beds',
    desc: 'Motorized backrest adjustment for patients who need assisted sitting/positioning.',
    monthlyRent: '₹2,000',
    image: 'assets/04_product.png',
  },
  // Respiratory & Oxygen
  {
    slug: 'oxygen-concentrator-5l',
    name: '5 Litre Oxygen Concentrator',
    category: 'respiratory',
    categoryLabel: 'Respiratory & Oxygen',
    desc: 'Continuous oxygen concentrator generally used for home oxygen therapy; compact and easy to operate.',
    monthlyRent: '₹2,000',
    image: 'assets/05_product.png',
  },
  {
    slug: 'oxygen-concentrator-10l',
    name: '10 Litre Oxygen Concentrator',
    category: 'respiratory',
    categoryLabel: 'Respiratory & Oxygen',
    desc: 'Higher-flow oxygen concentrator for patients requiring greater oxygen flow.',
    monthlyRent: '₹5,000',
    image: 'assets/06_product.png',
  },
  {
    slug: 'bipap-machine',
    name: 'BiPAP Machine',
    category: 'respiratory',
    categoryLabel: 'Respiratory & Oxygen',
    desc: 'Non-invasive respiratory support providing different pressures during inhalation and exhalation.',
    monthlyRent: '₹3,000',
    image: 'assets/07_product.png',
  },
  {
    slug: 'cpap-machine',
    name: 'CPAP Machine',
    category: 'respiratory',
    categoryLabel: 'Respiratory & Oxygen',
    desc: 'Provides continuous positive airway pressure through a mask to support breathing during sleep.',
    monthlyRent: '₹3,000',
    image: 'assets/08_product.png',
  },
  {
    slug: 'resmed-lumis-150',
    name: 'ResMed Lumis 150',
    category: 'respiratory',
    categoryLabel: 'Respiratory & Oxygen',
    desc: 'Advanced non-invasive ventilator for respiratory support; Lumis 150 is a VPAP ST-A device.',
    monthlyRent: '₹4,500',
    image: 'assets/09_product.png',
  },
  // Mobility
  {
    slug: 'wheelchair-standard',
    name: 'Wheelchair',
    category: 'mobility',
    categoryLabel: 'Mobility',
    desc: 'Standard patient wheelchair with comfortable seat, footrests and large rear wheels.',
    monthlyRent: '₹500',
    image: 'assets/10_product.png',
  },
  {
    slug: 'wheelchair-lightweight',
    name: 'Lightweight Wheelchair',
    category: 'mobility',
    categoryLabel: 'Mobility',
    desc: 'Lightweight, foldable wheelchair designed for easier transport and handling.',
    monthlyRent: '₹700',
    image: 'assets/11_product.png',
  },
  // Monitoring
  {
    slug: 'dvt-machine',
    name: 'DVT Machine',
    category: 'monitoring',
    categoryLabel: 'Monitoring',
    desc: 'Sequential compression device used to provide intermittent pneumatic compression to the legs.',
    monthlyRent: '₹2,500',
    image: 'assets/12_product.png',
  },
  {
    slug: 'patient-monitor-5-parameter',
    name: '5-Parameter Patient Monitor',
    category: 'monitoring',
    categoryLabel: 'Monitoring',
    desc: 'Typically monitors parameters such as SpO₂, pulse rate, NIBP, ECG and temperature.',
    monthlyRent: '₹2,500',
    image: 'assets/13_product.png',
  },
  // Suction
  {
    slug: 'suction-machine-single-jar',
    name: 'Suction Machine – Single Jar',
    category: 'suction',
    categoryLabel: 'Suction',
    desc: 'Portable suction equipment for removal of secretions and fluids.',
    monthlyRent: '₹800',
    image: 'assets/14_product.png',
  },
  {
    slug: 'suction-machine-double-jar',
    name: 'Suction Machine – Double Jar',
    category: 'suction',
    categoryLabel: 'Suction',
    desc: 'Higher-capacity suction setup with two collection jars.',
    monthlyRent: '₹1,200',
    image: 'assets/15_product.png',
  },
];

/* ── TOGGLE STATE MACHINE ────────────────────────────────── */
// true = RENT mode (default), false = BUY mode
let isRentMode = true;

/**
 * Read persisted toggle state from sessionStorage.
 * Falls back to RENT mode if not set.
 */
function loadToggleState() {
  const stored = sessionStorage.getItem('medrental-mode');
  isRentMode = stored !== 'buy'; // default to rent
}

/**
 * Persist current toggle state to sessionStorage.
 */
function saveToggleState() {
  sessionStorage.setItem('medrental-mode', isRentMode ? 'rent' : 'buy');
}

/**
 * Update all toggle UI elements on the page to reflect current mode.
 */
function syncToggleUI() {
  const housings = document.querySelectorAll('.toggle-housing');
  housings.forEach(housing => {
    if (isRentMode) {
      housing.classList.remove('is-buy');
      housing.setAttribute('aria-label', 'Currently in Rent mode. Click to switch to Buy mode.');
    } else {
      housing.classList.add('is-buy');
      housing.setAttribute('aria-label', 'Currently in Buy mode. Click to switch to Rent mode.');
    }

    // Sync the hidden checkbox for a11y
    const cb = housing.querySelector('input[type="checkbox"]');
    if (cb) cb.checked = !isRentMode; // checked = BUY
  });
}

/**
 * Switch all price displays and CTA labels with a coordinated transition.
 * Transition: 200ms fade-out → update DOM → 200ms fade-in
 */
function updatePricesAndCTAs() {
  const priceEls = document.querySelectorAll('[data-price]');
  const ctaEls   = document.querySelectorAll('[data-cta-label]');
  const allEls   = [...priceEls, ...ctaEls];

  // Step 1: fade out
  allEls.forEach(el => el.classList.add('transitioning'));

  // Step 2: after fade-out, update values and fade back in
  setTimeout(() => {
    priceEls.forEach(el => {
      const slug = el.dataset.slug;
      const product = PRODUCTS.find(p => p.slug === slug);
      if (!product) return;

      if (isRentMode) {
        el.innerHTML = `${product.monthlyRent} <span class="product-card__period">/ mo</span>`;
        el.classList.remove('product-card__price--contact');
      } else {
        // BUY mode: purchase price not yet available
        // [CONFIRM WITH CLIENT] Update with actual purchase prices once supplied
        el.innerHTML = `<a href="${buildWALink(`Hi, I'd like to know more about buying the ${product.name}.`)}" 
          class="product-card__price--contact" 
          target="_blank" 
          rel="noopener noreferrer"
          aria-label="Contact for purchase price of ${product.name}">Contact for price</a>`;
      }
    });

    ctaEls.forEach(el => {
      const slug = el.dataset.slug;
      const product = PRODUCTS.find(p => p.slug === slug);
      if (!product) return;

      if (isRentMode) {
        el.textContent = 'Rent via WhatsApp';
        el.href = buildWALink(`Hi, I'd like to know more about renting the ${product.name}.`);
        el.setAttribute('aria-label', `Rent ${product.name} via WhatsApp`);
      } else {
        el.textContent = 'Buy via WhatsApp';
        el.href = buildWALink(`Hi, I'd like to know more about buying the ${product.name}.`);
        el.setAttribute('aria-label', `Buy ${product.name} via WhatsApp`);
      }
    });

    // Step 3: fade in
    allEls.forEach(el => el.classList.remove('transitioning'));
  }, 210);
}

/**
 * Toggle between RENT and BUY mode.
 */
function toggleMode() {
  isRentMode = !isRentMode;
  saveToggleState();
  syncToggleUI();
  updatePricesAndCTAs();
}

/**
 * Attach click/keyboard handlers to all toggle housings.
 */
function initToggles() {
  const housings = document.querySelectorAll('.toggle-housing');
  housings.forEach(housing => {
    housing.addEventListener('click', toggleMode);
    housing.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleMode();
      }
    });
  });
}

/* ── PRODUCT CARD BUILDER ────────────────────────────────── */
/**
 * Create a product card element.
 * @param {Object} product
 * @param {boolean} rentMode
 * @returns {HTMLElement}
 */
function buildProductCard(product, rentMode) {
  const card = document.createElement('article');
  card.className = 'product-card reveal';
  card.dataset.category = product.category;

  const rentMsg = `Hi, I'd like to know more about renting the ${product.name}.`;
  const buyMsg  = `Hi, I'd like to know more about buying the ${product.name}.`;
  const waHref  = buildWALink(rentMode ? rentMsg : buyMsg);
  const ctaLabel = rentMode ? 'Rent via WhatsApp' : 'Buy via WhatsApp';
  const ctaAriaLabel = `${ctaLabel} — ${product.name}`;

  const priceContent = rentMode
    ? `${product.monthlyRent} <span class="product-card__period">/ mo</span>`
    : `<a href="${buildWALink(buyMsg)}" 
         class="product-card__price--contact" 
         target="_blank" 
         rel="noopener noreferrer"
         aria-label="Contact for purchase price of ${product.name}">Contact for price</a>`;

  card.innerHTML = `
    <div class="product-card__image-wrap">
      <img 
        class="product-card__image" 
        src="${product.image}" 
        alt="${product.name} — medical equipment available for rent and purchase"
        loading="lazy"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
      >
      <div class="product-card__placeholder" style="display:none;" aria-hidden="true">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-7 3a1 1 0 0 1 1 1v3h3a1 1 0 0 1 0 2h-3v3a1 1 0 0 1-2 0v-3H8a1 1 0 0 1 0-2h3V7a1 1 0 0 1 1-1z"/>
        </svg>
        ${product.name}
      </div>
    </div>
    <div class="product-card__body">
      <span class="product-card__category">${product.categoryLabel}</span>
      <h3 class="product-card__name">${product.name}</h3>
      <p class="product-card__desc">${product.desc}</p>
      <div class="product-card__footer">
        <div class="product-card__price-wrap">
          <span class="product-card__price-label">${rentMode ? 'Monthly rent' : 'Purchase'}</span>
          <div 
            class="product-card__price text-mono" 
            data-price 
            data-slug="${product.slug}"
          >${priceContent}</div>
        </div>
        <a 
          href="${waHref}"
          class="btn btn--primary btn--card"
          data-cta-label
          data-slug="${product.slug}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${ctaAriaLabel}"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
          </svg>
          ${ctaLabel}
        </a>
      </div>
    </div>
  `;

  return card;
}

/* ── CATALOG GRID RENDERER ───────────────────────────────── */
/**
 * Render or re-render the product grid.
 * Called on page load and when category filter changes.
 * @param {string} activeCategory - 'all' or a category slug
 */
function renderProductGrid(activeCategory = 'all') {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  const filtered = activeCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  grid.innerHTML = '';

  filtered.forEach((product, idx) => {
    const card = buildProductCard(product, isRentMode);
    card.style.transitionDelay = `${Math.min(idx, 8) * 60}ms`;
    grid.appendChild(card);
  });

  // Trigger scroll reveal for newly created cards
  requestAnimationFrame(() => {
    initScrollReveal();
  });
}

/* ── HOME PAGE POPULAR PRODUCTS ──────────────────────────── */
/**
 * Render the 6 featured products on the home page.
 * Picks a selection across categories.
 */
function renderPopularProducts() {
  const grid = document.getElementById('popular-grid');
  if (!grid) return;

  // Featured selection: deliberate cross-category picks
  const featuredSlugs = [
    'automatic-bed-5-function',
    'oxygen-concentrator-5l',
    'cpap-machine',
    'wheelchair-standard',
    'patient-monitor-5-parameter',
    'suction-machine-single-jar',
  ];

  const featured = featuredSlugs
    .map(slug => PRODUCTS.find(p => p.slug === slug))
    .filter(Boolean);

  grid.innerHTML = '';
  featured.forEach((product, idx) => {
    const card = buildProductCard(product, isRentMode);
    card.style.transitionDelay = `${idx * 60}ms`;
    grid.appendChild(card);
  });

  requestAnimationFrame(() => initScrollReveal());
}

/* ── CATEGORY FILTER ─────────────────────────────────────── */
function initCategoryFilter() {
  const chips = document.querySelectorAll('[data-filter]');
  if (!chips.length) return;

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      // Update active state
      chips.forEach(c => c.classList.remove('category-chip--active'));
      chip.classList.add('category-chip--active');

      const category = chip.dataset.filter;
      renderProductGrid(category);
    });
  });

  // Check URL param for pre-selected category
  const params = new URLSearchParams(window.location.search);
  const catParam = params.get('category');
  if (catParam) {
    const targetChip = document.querySelector(`[data-filter="${catParam}"]`);
    if (targetChip) {
      chips.forEach(c => c.classList.remove('category-chip--active'));
      targetChip.classList.add('category-chip--active');
      renderProductGrid(catParam);
    } else {
      renderProductGrid('all');
    }
  } else {
    renderProductGrid('all');
  }
}

/* ── SCROLL REVEAL ───────────────────────────────────────── */
let revealObserver = null;

function initScrollReveal() {
  if (revealObserver) {
    // Re-observe newly added elements
    document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => {
      revealObserver.observe(el);
    });
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

/* ── MOBILE NAV ──────────────────────────────────────────── */
function initMobileNav() {
  const menuBtn = document.querySelector('.nav__menu-btn');
  const nav = document.querySelector('.nav');
  if (!menuBtn || !nav) return;

  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav--open');
    menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');

    // Animate hamburger → X
    const spans = menuBtn.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close nav on outside click
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && nav.classList.contains('nav--open')) {
      nav.classList.remove('nav--open');
      menuBtn.setAttribute('aria-expanded', 'false');
      const spans = menuBtn.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });
}

/* ── STICKY WA BAR ───────────────────────────────────────── */
function initStickyBar() {
  const bar = document.getElementById('sticky-wa-bar');
  if (!bar) return;
  // The bar is always visible on mobile; just ensure the WA link is current
  // General enquiry link for the sticky bar
  const link = bar.querySelector('a');
  if (link) {
    link.href = buildWALink("Hi, I'd like to enquire about medical equipment rental.");
  }
}

/* ── INIT ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Load persisted mode
  loadToggleState();

  // 2. Sync toggle UI to persisted state
  syncToggleUI();

  // 3. Attach toggle handlers
  initToggles();

  // 4. Render page-specific product grids
  renderPopularProducts();  // home page (no-op if grid not present)
  initCategoryFilter();      // catalog page (no-op if filter not present)

  // 5. Scroll reveal
  initScrollReveal();

  // 6. Mobile nav
  initMobileNav();

  // 7. Sticky bar
  initStickyBar();

  // 8. Apply current mode prices immediately (catches any pre-rendered elements)
  updatePricesAndCTAs();
});
