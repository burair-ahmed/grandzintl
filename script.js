/* ==========================================================================
   Data: Products, Partners & Hot Sale Items
   ========================================================================== */
const CATEGORY_LABELS = {
  "plastic-polymers": "Plastic Polymers",
  "titanium-dioxide": "Titanium Dioxide TiO2",
  construction: "Construction Chemicals",
  detergent: "Detergent Chemicals",
  "water-treatment": "Water Treatment",
  basic: "Basic Chemicals",
};

const PRODUCTS = [
  { name: "HDPE", category: "plastic-polymers", visual: "pellets", tone: "#f8fafc", bg: "#111827", desc: "High-Density Polyethylene virgin granules suitable for blow molding, injection molding, film extrusion, and pipes." },
  { name: "LLDPE", category: "plastic-polymers", visual: "pellets", tone: "#f1f5f9", bg: "#1e293b", desc: "Linear Low-Density Polyethylene resins offering high tensile strength and puncture resistance for packaging films." },
  { name: "LDPE", category: "plastic-polymers", visual: "pellets", tone: "#eef2f6", bg: "#475569", desc: "Low-Density Polyethylene pellets ideal for heavy-duty film, lamination, coatings, and flexible containers." },
  { name: "Polypropylene PP", category: "plastic-polymers", visual: "pellets-clear", tone: "#e2e8f0", bg: "#334155", desc: "Homopolymer and copolymer PP grades for raffia, yarn, fiber, thermoforming, and injection applications." },
  { name: "PET Chips", category: "plastic-polymers", visual: "pellets", tone: "#ffffff", bg: "#0f172a", desc: "Bottle-grade Polyethylene Terephthalate chips featuring high clarity, low acetaldehyde, and excellent strength." },
  { name: "PVC Resin", category: "plastic-polymers", visual: "bag", label: "PVC-SG5", sub: "25 KG", accent: "#2563eb", desc: "Suspension grade Polyvinyl Chloride resin (SG3, SG5, SG8) for pipes, profiles, cables, and rigid sheets." },
  { name: "Rutile Titanium Dioxide", category: "titanium-dioxide", visual: "double-bag", label: "R-996", sub: "TiO2 RUTILE", accent: "#dc2626", desc: "Rutile TiO2 pigments (R996, BLR-895, BLR-886) delivering high opacity, weather resistance, and gloss." },
  { name: "Anatase Titanium Dioxide", category: "titanium-dioxide", visual: "bag", label: "TiO2", sub: "ANATASE", accent: "#1e3a8a", desc: "Anatase Titanium Dioxide offering brilliant whiteness for coatings, paper, rubber, and masterbatch industries." },
  { name: "SNF/PNS/FND/NSF", category: "construction", visual: "bag", label: "SNF-A", sub: "25 KG", accent: "#1d4ed8", desc: "Sodium Naphthalene Formaldehyde high-range water reducer for ready-mix and precast concrete admixtures." },
  { name: "PCE Powder", category: "construction", visual: "bottles", label: "PCE 50%", sub: "POLYCARBOXYLATE", accent: "#ca8a04", desc: "Polycarboxylate Superplasticizer powder and liquid providing superior slump retention and water reduction." },
  { name: "Sodium Lignosulfonate", category: "construction", visual: "bag", label: "SL-25", sub: "LIGNOSULFONATE", accent: "#92400e", bgTint: "#fef3c7", desc: "Concrete water-reducing admixture, dispersant, and binder widely used in construction and ceramics." },
  { name: "Sodium Gluconate SG 98%", category: "construction", visual: "bag", label: "SG 98%", sub: "RETARDER", accent: "#334155", desc: "High-purity concrete set retarder and steel surface cleaning agent with excellent chelating performance." },
  { name: "Trichloroisocyanuric Acid TCCA", category: "water-treatment", visual: "tablets", tone: "#f8fafc", bg: "#111827", desc: "90% active chlorine disinfectant tablets, granules, and powder for swimming pools and industrial water." },
  { name: "SDIC/NaDCC", category: "water-treatment", visual: "tablets", tone: "#e2e8f0", bg: "#0f172a", desc: "Sodium Dichloroisocyanurate (56% / 60%) fast-dissolving sanitizer for potable water and disinfection." },
  { name: "Poly Aluminium Chloride PAC", category: "water-treatment", visual: "bag", label: "PAC 30%", sub: "WATER GRADE", accent: "#0284c7", desc: "High-efficiency inorganic coagulant for municipal drinking water and industrial wastewater treatment." },
  { name: "Polyacrylamide PAM", category: "water-treatment", visual: "bag", label: "PAM", sub: "25 KG", accent: "#78350f", bgTint: "#f5e6c8", desc: "Anionic, cationic, and nonionic flocculant for sludge dewatering, mining, and papermaking processes." },
  { name: "SLES 70%", category: "detergent", visual: "gel", tone: "#dbeafe", bg: "#1e40af", desc: "Sodium Lauryl Ether Sulfate 70% anionic surfactant for liquid detergents, shampoos, and dishwashing liquids." },
  { name: "LABSA 98%", category: "detergent", visual: "jar", label: "LABSA", sub: "98% MIN", accent: "#7c2d12", desc: "Linear Alkylbenzene Sulfonic Acid raw material for detergent powders, liquid soaps, and emulsifiers." },
  { name: "Caustic Soda Flakes/Pearls", category: "detergent", visual: "split", tone: "#f8fafc", bg: "#64748b", desc: "Sodium Hydroxide 99% flakes and pearls for soaps, textiles, alumina, paper, and water neutralization." },
  { name: "Soda Ash", category: "detergent", visual: "bag", label: "Na2CO3", sub: "LIGHT / DENSE", accent: "#0369a1", desc: "Sodium Carbonate Light and Dense grades for glass manufacturing, detergents, and chemical synthesis." },
  { name: "Sodium Bicarbonate", category: "basic", visual: "bag", label: "NaHCO3", sub: "FOOD GRADE", accent: "#0284c7", desc: "Baking soda (food & industrial grade) for food processing, animal feed, and flue gas desulfurization." },
  { name: "Citric Acid", category: "basic", visual: "bag", label: "CITRIC", sub: "ANHYDROUS", accent: "#16a34a", desc: "Citric Acid Anhydrous and Monohydrate for beverages, food preservation, and industrial cleaning." },
  { name: "Phosphoric Acid", category: "basic", visual: "drum", label: "H3PO4", sub: "85% GRADE", accent: "#1d4ed8", desc: "Food and industrial grade Phosphoric Acid 85% packed in 35kg jerrycans, drums, or IBC tanks." },
  { name: "SHMP", category: "basic", visual: "bag", label: "SHMP 68%", sub: "25 KG", accent: "#475569", desc: "Sodium Hexametaphosphate 68% min for water softening, detergent builders, and ceramics dispersion." },
];

const PARTNERS = [
  { name: "SABIC", color: "#0093dd", sub: "sabic", accent: "#f59e0b" },
  { name: "ExxonMobil", color: "#e11d48", style: "bold" },
  { name: "Dow", color: "#dc2626", shape: "diamond" },
  { name: "Borouge", color: "#0284c7", sub: "بروج" },
  { name: "LOTTE CHEMICAL", color: "#dc2626", badge: "L" },
  { name: "SK", color: "#ef4444", sub: "global" },
  { name: "XINFA GROUP", color: "#15803d", sub: "信发集团" },
  { name: "HyGain", color: "#1e293b", sub: "海晶" },
  { name: "BEIYUAN GROUP", color: "#0f172a", sub: "北元集团", accent: "#dc2626" },
  { name: "ELION", color: "#b45309", sub: "亿利化学" },
  { name: "HUBEI YIHUA", color: "#dc2626", sub: "湖北宜化" },
  { name: "JUNZHENG", color: "#1d4ed8", sub: "君正集团" },
];

const HOT_SALES = [
  { title: "YISHENG PET RESIN", badge: "JADE", sub: "PET BOTTLE GRADE CHIPS", accent: "#0d9488", category: "plastic-polymers" },
  { title: "PP FIBER", badge: "WKAI", sub: "POLYPROPYLENE FIBER", accent: "#0284c7", category: "plastic-polymers" },
  { title: "CHINA RESOURCES PET", badge: "CR-BRIGHT", sub: "PET RESIN GRADE", accent: "#1e3a8a", category: "plastic-polymers" },
  { title: "LOMON TITANIUM DIOXIDE", badge: "BLR-895", sub: "TITANIUM DIOXIDE", accent: "#0369a1", category: "titanium-dioxide" },
  { title: "PP HP550J", badge: "JINPP", sub: "POLYPROPYLENE RESIN", accent: "#047857", category: "plastic-polymers" },
  { title: "PANGANG TITANIUM DIOXIDE", badge: "TiO2", sub: "R-248 / CR-350", accent: "#1d4ed8", category: "titanium-dioxide" },
];

/* ==========================================================================
   SVG Artwork Generators (Clean, Crisp, Zero External Dependencies)
   ========================================================================== */
function createProductSVG(product) {
  const accent = product.accent || "#009ee2";
  const bg = product.bg || "#f8fafc";
  const bagTint = product.bgTint || "#f1f5f9";

  switch (product.visual) {
    case "pellets":
    case "pellets-clear": {
      const fill = product.visual === "pellets-clear" ? "#dbeafe" : product.tone || "#f8fafc";
      const opacity = product.visual === "pellets-clear" ? "0.78" : "0.96";
      let dots = "";
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 11; col++) {
          const cx = 18 + col * 28 + (row % 2 === 0 ? 0 : 12);
          const cy = 28 + row * 31 + ((col * 7 + row * 3) % 9);
          dots += `<ellipse cx="${cx}" cy="${cy}" rx="11" ry="8" fill="${fill}" fill-opacity="${opacity}" stroke="rgba(148,163,184,0.45)" stroke-width="1"/>`;
        }
      }
      return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="320" height="200" fill="${bg}"/>
        <ellipse cx="160" cy="112" rx="145" ry="72" fill="rgba(255,255,255,0.06)"/>
        ${dots}
      </svg>`;
    }
    case "double-bag":
      return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="320" height="200" fill="#f8fafc"/>
        <ellipse cx="160" cy="176" rx="112" ry="12" fill="rgba(15,23,42,0.08)"/>
        <rect x="64" y="24" width="94" height="150" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="162" y="28" width="94" height="146" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="78" y="64" width="66" height="8" rx="2" fill="${accent}"/>
        <text x="111" y="96" font-family="Montserrat,sans-serif" font-size="14" font-weight="700" fill="#1e293b" text-anchor="middle">${product.label}</text>
        <text x="111" y="114" font-family="Montserrat,sans-serif" font-size="9" font-weight="600" fill="#64748b" text-anchor="middle">${product.sub}</text>
        <rect x="176" y="68" width="66" height="8" rx="2" fill="${accent}"/>
        <text x="209" y="100" font-family="Montserrat,sans-serif" font-size="14" font-weight="700" fill="#1e293b" text-anchor="middle">${product.label}</text>
        <text x="209" y="118" font-family="Montserrat,sans-serif" font-size="9" font-weight="600" fill="#64748b" text-anchor="middle">${product.sub}</text>
      </svg>`;
    case "bottles":
      return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="320" height="200" fill="#e5e7eb"/>
        <rect x="0" y="152" width="320" height="48" fill="#cbd5e1"/>
        <rect x="52" y="54" width="58" height="106" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
        <rect x="64" y="42" width="34" height="14" rx="3" fill="#e2e8f0"/>
        <rect x="131" y="54" width="58" height="106" rx="10" fill="#fef08a" stroke="#ca8a04"/>
        <rect x="143" y="42" width="34" height="14" rx="3" fill="#cbd5e1"/>
        <rect x="210" y="54" width="58" height="106" rx="10" fill="#d97706" fill-opacity="0.72" stroke="#92400e"/>
        <rect x="222" y="42" width="34" height="14" rx="3" fill="#cbd5e1"/>
        <text x="160" y="118" font-family="Montserrat,sans-serif" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">${product.label}</text>
      </svg>`;
    case "tablets":
      return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="320" height="200" fill="${bg}"/>
        <ellipse cx="105" cy="92" rx="42" ry="18" fill="#ffffff"/>
        <rect x="63" y="66" width="84" height="26" fill="#e2e8f0"/>
        <ellipse cx="105" cy="66" rx="42" ry="16" fill="#f8fafc" stroke="#cbd5e1"/>
        <ellipse cx="210" cy="84" rx="28" ry="12" fill="#ffffff"/>
        <rect x="182" y="68" width="56" height="16" fill="#e2e8f0"/>
        <ellipse cx="210" cy="68" rx="28" ry="11" fill="#f8fafc" stroke="#cbd5e1"/>
        <path d="M50 165 Q110 100 175 165 Z" fill="#f8fafc" fill-opacity="0.95"/>
        <path d="M150 168 Q210 112 275 168 Z" fill="#e2e8f0" fill-opacity="0.92"/>
      </svg>`;
    case "gel":
      return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="320" height="200" fill="${bg}"/>
        <circle cx="160" cy="100" r="96" fill="#e2e8f0"/>
        <circle cx="160" cy="100" r="82" fill="#f8fafc"/>
        <path d="M110 92 Q155 48 212 96 Q178 150 108 134 Z" fill="#ffffff" stroke="#cbd5e1"/>
        <circle cx="135" cy="82" r="14" fill="rgba(255,255,255,0.75)"/>
        <circle cx="185" cy="118" r="18" fill="rgba(219,234,254,0.65)"/>
      </svg>`;
    case "jar":
      return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="320" height="200" fill="#ffffff"/>
        <ellipse cx="160" cy="176" rx="54" ry="10" fill="rgba(15,23,42,0.1)"/>
        <rect x="116" y="48" width="88" height="122" rx="18" fill="#7c2d12" stroke="#451a03" stroke-width="2"/>
        <rect x="130" y="26" width="60" height="24" rx="5" fill="#d6d3d1" stroke="#a8a29e"/>
        <rect x="122" y="88" width="76" height="44" fill="#fafaf9"/>
        <text x="160" y="109" font-family="Montserrat,sans-serif" font-size="14" font-weight="700" fill="#1e293b" text-anchor="middle">${product.label}</text>
        <text x="160" y="124" font-family="Montserrat,sans-serif" font-size="9" font-weight="600" fill="#64748b" text-anchor="middle">${product.sub}</text>
      </svg>`;
    case "split":
      return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="320" height="200" fill="#e2e8f0"/>
        <circle cx="96" cy="100" r="76" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
        <path d="M52 108 L84 72 L120 84 L138 118 L92 138 Z" fill="#e2e8f0" stroke="#cbd5e1"/>
        <path d="M74 114 L112 96 L128 122 L88 136 Z" fill="#ffffff"/>
        <circle cx="224" cy="100" r="76" fill="#94a3b8" stroke="#64748b" stroke-width="2"/>
        <circle cx="204" cy="86" r="6" fill="#fff"/><circle cx="224" cy="78" r="5" fill="#f8fafc"/>
        <circle cx="242" cy="96" r="6" fill="#fff"/><circle cx="216" cy="108" r="6" fill="#f1f5f9"/>
        <circle cx="236" cy="120" r="5" fill="#fff"/><circle cx="198" cy="116" r="5" fill="#f8fafc"/>
        <circle cx="222" cy="92" r="5" fill="#fff"/><circle cx="248" cy="110" r="5" fill="#f1f5f9"/>
      </svg>`;
    case "drum":
      return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="320" height="200" fill="#ffffff"/>
        <ellipse cx="160" cy="178" rx="64" ry="9" fill="rgba(15,23,42,0.12)"/>
        <rect x="108" y="34" width="104" height="142" rx="18" fill="${accent}"/>
        <rect x="122" y="20" width="24" height="18" rx="4" fill="#1e40af"/>
        <rect x="174" y="20" width="24" height="18" rx="4" fill="#1e40af"/>
        <rect x="118" y="82" width="84" height="44" rx="4" fill="rgba(255,255,255,0.18)"/>
        <text x="160" y="103" font-family="Montserrat,sans-serif" font-size="14" font-weight="700" fill="#ffffff" text-anchor="middle">${product.label}</text>
        <text x="160" y="119" font-family="Montserrat,sans-serif" font-size="9" font-weight="600" fill="#dbeafe" text-anchor="middle">${product.sub}</text>
      </svg>`;
    case "bag":
    default:
      return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="320" height="200" fill="#ffffff"/>
        <ellipse cx="160" cy="178" rx="68" ry="10" fill="rgba(15,23,42,0.08)"/>
        <path d="M108 26 L212 26 L220 166 Q160 180 100 166 Z" fill="${bagTint}" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="108" y="26" width="104" height="12" fill="#cbd5e1"/>
        <rect x="122" y="64" width="76" height="8" rx="2" fill="${accent}"/>
        <text x="160" y="104" font-family="Montserrat,sans-serif" font-size="16" font-weight="700" fill="#1e293b" text-anchor="middle">${product.label || product.name}</text>
        <text x="160" y="124" font-family="Montserrat,sans-serif" font-size="10" font-weight="600" fill="#475569" text-anchor="middle">${product.sub || "25 KG NET"}</text>
        <line x1="126" y1="142" x2="194" y2="142" stroke="${accent}" stroke-width="2" stroke-opacity="0.6"/>
      </svg>`;
  }
}

function createPartnerSVG(partner) {
  if (partner.shape === "diamond") {
    return `<svg viewBox="0 0 180 70" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="90,8 162,35 90,62 18,35" fill="${partner.color}"/>
      <text x="90" y="42" font-family="Montserrat,sans-serif" font-size="22" font-weight="700" font-style="italic" fill="#ffffff" text-anchor="middle">${partner.name}</text>
    </svg>`;
  }
  return `<svg viewBox="0 0 180 70" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <text x="90" y="${partner.sub ? 34 : 42}" font-family="Montserrat,sans-serif" font-size="${partner.name.length > 10 ? 15 : 22}" font-weight="700" fill="${partner.color}" text-anchor="middle">${partner.name}</text>
    ${partner.sub ? `<text x="90" y="54" font-family="Montserrat,sans-serif" font-size="13" font-weight="600" fill="${partner.accent || '#475569'}" text-anchor="middle">${partner.sub}</text>` : ""}
  </svg>`;
}

function createHotSaleSVG(item) {
  return `<svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="hs-${item.badge.replace(/\W/g, "")}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#87d8ee"/>
        <stop offset="60%" stop-color="#b8dce8"/>
        <stop offset="100%" stop-color="#8faec0"/>
      </linearGradient>
    </defs>
    <rect width="480" height="270" fill="url(#hs-${item.badge.replace(/\W/g, "")})"/>
    <path d="M135 28 L345 28 L358 242 Q240 258 122 242 Z" fill="rgba(255,255,255,0.48)" stroke="rgba(255,255,255,0.75)" stroke-width="2"/>
    <rect x="158" y="68" width="164" height="10" rx="2" fill="${item.accent}" fill-opacity="0.72"/>
    <text x="240" y="128" font-family="Montserrat,sans-serif" font-size="34" font-weight="700" fill="${item.accent}" fill-opacity="0.75" text-anchor="middle">${item.badge}</text>
    <text x="240" y="156" font-family="Montserrat,sans-serif" font-size="13" font-weight="600" fill="#1e3a5f" fill-opacity="0.65" text-anchor="middle">${item.sub}</text>
  </svg>`;
}

function createQRCodeSVG(seed) {
  let rects = "";
  let hash = seed.split("").reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7);
  const size = 21;
  const cell = 100 / size;

  const isFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

  const drawFinder = (x, y) => `
    <rect x="${x * cell}" y="${y * cell}" width="${7 * cell}" height="${7 * cell}" fill="#111827"/>
    <rect x="${(x + 1) * cell}" y="${(y + 1) * cell}" width="${5 * cell}" height="${5 * cell}" fill="#ffffff"/>
    <rect x="${(x + 2) * cell}" y="${(y + 2) * cell}" width="${3 * cell}" height="${3 * cell}" fill="#111827"/>
  `;

  rects += drawFinder(0, 0);
  rects += drawFinder(size - 7, 0);
  rects += drawFinder(0, size - 7);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (isFinder(r, c)) continue;
      hash = (hash * 1103515245 + 12345) & 0x7fffffff;
      if (hash % 2 === 0) {
        rects += `<rect x="${c * cell}" y="${r * cell}" width="${cell + 0.15}" height="${cell + 0.15}" fill="#111827"/>`;
      }
    }
  }
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${rects}</svg>`;
}

/* ==========================================================================
   Render Dynamic Sections
   ========================================================================== */
function renderProducts() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map(
    (product, index) => `
      <article class="product-card" data-category="${product.category}" data-index="${index}" tabindex="0" role="button" aria-label="View details for ${product.name}">
        <div class="product-card__media">${createProductSVG(product)}</div>
        <div class="product-card__body">
          <h3 class="product-card__title">${product.name}</h3>
        </div>
      </article>
    `
  ).join("");
}

function renderPartners() {
  const grid = document.getElementById("partners-grid");
  if (!grid) return;
  grid.innerHTML = PARTNERS.map(
    (partner) => `<div class="partner-card" title="${partner.name}">${createPartnerSVG(partner)}</div>`
  ).join("");
}

function renderHotSales() {
  const grid = document.getElementById("hot-sale-grid");
  if (!grid) return;
  grid.innerHTML = HOT_SALES.map(
    (item) => `
      <article class="hot-card" data-hot-title="${item.title}" data-hot-cat="${item.category}" tabindex="0" role="button" aria-label="Inquire about ${item.title}">
        <div class="hot-card__inner">
          ${createHotSaleSVG(item)}
          <h3 class="hot-card__title">${item.title}</h3>
        </div>
      </article>
    `
  ).join("");
}

function renderQRCodes() {
  document.querySelectorAll("[data-qr]").forEach((el) => {
    el.innerHTML = createQRCodeSVG(el.dataset.qr || "grandztrading");
  });
}

/* ==========================================================================
   Hero Carousel (Native Scroll-Snap + Accessible Controls & Status)
   ========================================================================== */
function initHeroCarousel() {
  const carousel = document.querySelector(".hero-carousel");
  const track = document.getElementById("hero-track");
  const markersNav = document.getElementById("hero-markers");
  const statusEl = document.getElementById("hero-status");
  if (!carousel || !track || !markersNav || !statusEl) return;
  const slides = Array.from(track.children);
  const prevBtn = carousel.querySelector('[data-direction="previous"]');
  const nextBtn = carousel.querySelector('[data-direction="next"]');

  if (slides.length === 0) return;

  let currentIndex = 0;
  let lastSettledIndex = 0;
  let rafId = null;
  let scrollDebounce = null;
  let autoTimer = null;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Build marker buttons from slide metadata
  markersNav.innerHTML = "";
  const markers = slides.map((slide, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hero-carousel__marker";
    btn.setAttribute("aria-label", slide.dataset.markerName || `Go to slide ${idx + 1}`);
    btn.setAttribute("aria-current", idx === 0 ? "true" : "false");
    btn.addEventListener("click", () => goToSlide(idx, true));
    markersNav.appendChild(btn);
    return btn;
  });

  function updateMarkers(activeIdx) {
    markers.forEach((btn, idx) => {
      btn.setAttribute("aria-current", idx === activeIdx ? "true" : "false");
    });
  }

  function getNearestSlideIndex() {
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let nearest = 0;
    let minDistance = Infinity;
    slides.forEach((slide, idx) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const dist = Math.abs(slideCenter - trackCenter);
      if (dist < minDistance) {
        minDistance = dist;
        nearest = idx;
      }
    });
    return nearest;
  }

  function goToSlide(idx, userInitiated = false) {
    const target = ((idx % slides.length) + slides.length) % slides.length;
    currentIndex = target;
    updateMarkers(target);
    const targetSlide = slides[target];
    track.scrollTo({
      left: targetSlide.offsetLeft,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    if (userInitiated) {
      restartAutoPlay();
    }
  }

  function handleScrollSettled() {
    const settled = getNearestSlideIndex();
    currentIndex = settled;
    updateMarkers(settled);
    if (settled !== lastSettledIndex) {
      lastSettledIndex = settled;
      statusEl.textContent = `Slide ${settled + 1} of ${slides.length}`;
    }
  }

  prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1, true));
  nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1, true));

  track.addEventListener("scroll", () => {
    if (rafId === null) {
      rafId = requestAnimationFrame(() => {
        const nearest = getNearestSlideIndex();
        if (nearest !== currentIndex) {
          currentIndex = nearest;
          updateMarkers(nearest);
        }
        rafId = null;
      });
    }
    if (!("onscrollend" in window)) {
      clearTimeout(scrollDebounce);
      scrollDebounce = setTimeout(handleScrollSettled, 140);
    }
  });

  if ("onscrollend" in window) {
    track.addEventListener("scrollend", handleScrollSettled);
  }

  function startAutoPlay() {
    if (prefersReducedMotion || slides.length < 2) return;
    stopAutoPlay();
    autoTimer = setInterval(() => goToSlide(currentIndex + 1, false), 5500);
  }

  function stopAutoPlay() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function restartAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  carousel.addEventListener("mouseenter", stopAutoPlay);
  carousel.addEventListener("mouseleave", startAutoPlay);
  carousel.addEventListener("focusin", stopAutoPlay);
  carousel.addEventListener("focusout", startAutoPlay);

  startAutoPlay();
}

/* ==========================================================================
   Category Filtering
   ========================================================================== */
function setActiveFilter(filter) {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    const active = btn.dataset.filter === filter;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll(".product-card").forEach((card) => {
    const show = filter === "all" || card.dataset.category === filter;
    card.hidden = !show;
    if (show) {
      card.classList.remove("is-filtered-in");
      void card.offsetWidth;
      card.classList.add("is-filtered-in");
    }
  });
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  if (buttons.length === 0) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => setActiveFilter(btn.dataset.filter));
  });

  document.querySelectorAll("[data-filter-link]").forEach((link) => {
    link.addEventListener("click", () => {
      setActiveFilter(link.dataset.filterLink);
    });
  });

  const urlFilter = new URLSearchParams(window.location.search).get("filter");
  if (urlFilter && CATEGORY_LABELS[urlFilter]) {
    setActiveFilter(urlFilter);
  }
}

/* ==========================================================================
   Animated Counters in About Stats Card
   ========================================================================== */
function initCounters() {
  const statsCard = document.getElementById("stats-card");
  if (!statsCard) return;
  const counters = Array.from(statsCard.querySelectorAll(".stat-item__number"));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let animated = false;

  const animate = () => {
    if (animated) return;
    animated = true;
    counters.forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || "";
      if (prefersReducedMotion) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      const duration = 1200;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = `${current}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(statsCard);
  } else {
    animate();
  }
}

/* ==========================================================================
   Modals (Product Detail, Search, Inquiry) & Navigation Controls
   ========================================================================== */
function initModals() {
  const searchDialog = document.getElementById("search-dialog");
  const productDialog = document.getElementById("product-dialog");
  const inquiryDialog = document.getElementById("inquiry-dialog");
  const searchInput = document.getElementById("product-search-input");
  const searchResults = document.getElementById("search-results");
  const inquiryProduct = document.getElementById("inq-product");
  const inquiryForm = document.getElementById("inquiry-form");
  const inquiryFeedback = document.getElementById("inquiry-feedback");

  // Light dismiss on backdrop click
  [searchDialog, productDialog, inquiryDialog].forEach((dlg) => {
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
    dlg.querySelectorAll("[data-close-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => dlg.close());
    });
  });

  function openProductDetail(product) {
    document.getElementById("product-dialog-title").textContent = product.name;
    document.getElementById("product-dialog-body").innerHTML = `
      <div class="product-dialog__media">${createProductSVG(product)}</div>
      <span class="product-dialog__meta">${CATEGORY_LABELS[product.category] || product.category}</span>
      <p>${product.desc}</p>
      <button type="button" class="btn-primary-full" id="dialog-inquire-btn">Request Quote for ${product.name}</button>
    `;
    document.getElementById("dialog-inquire-btn").addEventListener("click", () => {
      productDialog.close();
      inquiryProduct.value = product.name;
      inquiryFeedback.hidden = true;
      inquiryDialog.showModal();
    });
    productDialog.showModal();
  }

  const productsGrid = document.getElementById("products-grid");
  if (productsGrid) {
    productsGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".product-card");
      if (!card) return;
      openProductDetail(PRODUCTS[Number(card.dataset.index)]);
    });

    productsGrid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest(".product-card");
      if (!card) return;
      e.preventDefault();
      openProductDetail(PRODUCTS[Number(card.dataset.index)]);
    });
  }

  const hotSaleGrid = document.getElementById("hot-sale-grid");
  if (hotSaleGrid) {
    hotSaleGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".hot-card");
      if (!card) return;
      inquiryProduct.value = card.dataset.hotTitle || "";
      inquiryFeedback.hidden = true;
      inquiryDialog.showModal();
    });
  }

  const aboutInquiryForm = document.getElementById("about-inquiry-form");
  const aboutInquiryFeedback = document.getElementById("about-inquiry-feedback");
  if (aboutInquiryForm && aboutInquiryFeedback) {
    aboutInquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      aboutInquiryFeedback.textContent = "Thank you! Your message has been recorded. Our sales team will respond shortly.";
      aboutInquiryFeedback.hidden = false;
      aboutInquiryForm.reset();
    });
  }

  document.getElementById("open-inquiry-btn").addEventListener("click", () => {
    inquiryFeedback.hidden = true;
    inquiryDialog.showModal();
  });

  inquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    inquiryFeedback.textContent = "Thank you! Your inquiry has been recorded. Our sales team will respond shortly.";
    inquiryFeedback.hidden = false;
    inquiryForm.reset();
  });

  // Search
  function updateSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matches = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (CATEGORY_LABELS[p.category] || "").toLowerCase().includes(q)
    );
    searchResults.innerHTML = matches.length
      ? matches
          .map(
            (p) => `
              <li data-search-index="${PRODUCTS.indexOf(p)}">
                <strong>${p.name}</strong>
                <span>${CATEGORY_LABELS[p.category]}</span>
              </li>
            `
          )
          .join("")
      : `<li>No matching products found.</li>`;
  }

  document.getElementById("open-search-btn").addEventListener("click", () => {
    updateSearchResults(searchInput.value);
    searchDialog.showModal();
    searchInput.focus();
  });

  searchInput.addEventListener("input", () => updateSearchResults(searchInput.value));

  searchResults.addEventListener("click", (e) => {
    const item = e.target.closest("[data-search-index]");
    if (!item) return;
    searchDialog.close();
    openProductDetail(PRODUCTS[Number(item.dataset.searchIndex)]);
  });
}

function initHeaderAndWidgets() {
  // Language Switcher
  const langToggle = document.getElementById("lang-toggle");
  const langMenu = langToggle.nextElementSibling;
  const langCurrent = document.getElementById("lang-current");
  const langFlag = langToggle.querySelector(".lang-flag");

  langToggle.addEventListener("click", () => {
    const open = langMenu.hidden;
    langMenu.hidden = !open;
    langToggle.setAttribute("aria-expanded", String(open));
  });

  langMenu.querySelectorAll("[data-lang]").forEach((option) => {
    option.addEventListener("click", () => {
      langCurrent.textContent = option.dataset.lang;
      langFlag.textContent = option.dataset.flag;
      langMenu.querySelectorAll("[data-lang]").forEach((o) => o.setAttribute("aria-selected", "false"));
      option.setAttribute("aria-selected", "true");
      langMenu.hidden = true;
      langToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".lang-switcher")) {
      langMenu.hidden = true;
      langToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Mobile Nav Toggle
  const navToggle = document.getElementById("nav-toggle");
  const mainNav = document.getElementById("main-nav");
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Mobile Dropdown Accordions
  document.querySelectorAll(".main-nav__trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const parent = trigger.closest(".has-dropdown");
      const open = parent.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(open));
    });
  });

  // Close mobile nav after link click
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Sticky header shadow & scroll to top button
  const siteHeader = document.getElementById("site-header");
  const topBtn = document.getElementById("back-to-top");
  const onScroll = () => {
    const y = window.scrollY;
    siteHeader.classList.toggle("is-scrolled", y > 24);
    topBtn.hidden = y < 420;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Progressive scroll-reveal for major sections
  const revealTargets = document.querySelectorAll(
    ".section-heading, .filter-bar, .about-section__inner, .stats-card, .partners-grid, .hot-card"
  );
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach((el) => el.classList.add("reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */
renderProducts();
renderPartners();
renderHotSales();
renderQRCodes();
initHeroCarousel();
initFilters();
initCounters();
initModals();
initHeaderAndWidgets();
