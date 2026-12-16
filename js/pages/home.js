// Initialize Lenis
const lenis = new Lenis({
  autoRaf: true,
});

// Listen for the scroll event and log the event data
lenis.on("scroll", (e) => {
  // console.log(e);
});

import {
  toggleOptions,
  slidesData,
  smartphones,
  categories,
  electronicBrands,
  essentials,
} from "../data/data.js";

import { initCartBadge } from "../components/cart-badge.js";
import { initSearch } from "../components/search.js";

initCartBadge();
initSearch();

// for menu toggleButton||for menu toggleButton||for menu toggleButton
const menuButton = document.getElementById("menu-icon");
const mainMenu = document.getElementById("main-menu");
const mainMenuContainer = document.getElementById("main-menu-content");

// 1. Render menu options
const mainMenuHTML = toggleOptions
  .map((option) => {
    return `
      <div class="menu-options-card" data-id="${option.id}">
        <span class="menu-options-text">${option.label}</span>
        <span class="icomoon-icon icon-circle-right" aria-hidden="true"></span>
      </div>
    `;
  })
  .join("");

mainMenuContainer.innerHTML = mainMenuHTML;

// 2. Toggle menu on button click
menuButton.addEventListener("click", (e) => {
  e.stopPropagation(); // Prevents immediate closing from the document listener
  mainMenu.classList.toggle("active");
});

// 3. Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (!mainMenu.contains(e.target) && !menuButton.contains(e.target)) {
    mainMenu.classList.remove("active");
  }
});

// toggle options section
const toggleBar = document.getElementById("toggle-options-bar");
const toggleContainer = document.getElementById("toggle-options");
const megaMenu = document.getElementById("mega-menu");
const megaMenuContent = document.getElementById("mega-menu-content");

// Render the toggle cards
const toggleBarHTML = toggleOptions
  .map((option) => {
    return `
    <div class="toggle-options-card" data-id="${option.id}">
      <span class="toggle-options-text">${option.label}</span>
      <span class="icomoon-icon icon-circle-down" aria-hidden="true"></span>
    </div>
  `;
  })
  .join("");
toggleContainer.innerHTML = toggleBarHTML;

// Render columns inside the dropdown
function renderMegaMenu(categoryObj) {
  megaMenuContent.innerHTML = `
    <div class="mega-menu-grid">
      ${categoryObj.columns
        .map(
          (col) => `
          <div class="mega-menu-col">
            <h4>${col.heading}</h4>
            <ul>
              ${col.items.map((item) => `<li><a href="#">${item}</a></li>`).join("")}
            </ul>
          </div>
        `,
        )
        .join("")}
    </div>`;
}

// Hover logic for cards and mega menu
const optionCards = document.querySelectorAll(".toggle-options-card");
let closeTimeout;

function closeMegaMenu() {
  closeTimeout = setTimeout(() => {
    megaMenu.classList.remove("open");
    optionCards.forEach((c) => c.classList.remove("active"));
  }, 100);
}

optionCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    clearTimeout(closeTimeout);

    const categoryId = card.getAttribute("data-id");

    // Reset all cards and highlight the hovered one
    optionCards.forEach((c) => c.classList.remove("active"));
    card.classList.add("active");

    // Populate and open the menu
    const selectedData = toggleOptions.find((item) => item.id === categoryId);
    if (selectedData) {
      renderMegaMenu(selectedData);
      megaMenu.classList.add("open");
    }
  });
});

// Close when leaving the bar or the menu
toggleBar.addEventListener("mouseleave", closeMegaMenu);
megaMenu.addEventListener("mouseleave", closeMegaMenu);

// Keep open if cursor moves into the mega menu
megaMenu.addEventListener("mouseenter", () => {
  clearTimeout(closeTimeout);
});

const dotsContainer = document.querySelector(".dots");
const leftArrow = document.querySelector(".left-arrow");
const rightArrow = document.querySelector(".right-arrow");
const trackContainer = document.getElementById("slides-track");

trackContainer.innerHTML = slidesData
  .map(
    (item) => `
    <div class="slide" style="background: ${item.bgColor};">
      <div class="slider-left">
        <div class="slider-text">
          <div class="slider-sub-heading">${item.topSubtitle}</div>
          <div class="slider-heading">${item.heading}</div>
          <div class="slider-sub-heading">${item.bottomSubtitle}</div>
        </div>
      </div>

      <div class="slider-right">
        <img src="${item.image}" alt="${item.alt}" />
      </div>

      <div class="slider-mask">
        <img src="assets/images/mask/main-mask.png" alt="" />
      </div>
    </div>
  `,
  )
  .join("");

let currentIndex = 0;

// 1. Generate matching dots
dotsContainer.innerHTML = slidesData
  .map(
    (_, i) =>
      `<div class="${i === 0 ? "active" : ""}" data-index="${i}"></div>`,
  )
  .join("");

const dots = dotsContainer.querySelectorAll("div");

// 2. Move track & update active dot
function goToSlide(index) {
  currentIndex = index;
  trackContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
  dots.forEach((dot, i) => dot.classList.toggle("active", i === currentIndex));
}

// 3. Click events for dots and arrows
dots.forEach((dot) => {
  dot.addEventListener("click", () => goToSlide(Number(dot.dataset.index)));
});

rightArrow.addEventListener("click", () => {
  goToSlide((currentIndex + 1) % slidesData.length);
});

leftArrow.addEventListener("click", () => {
  goToSlide((currentIndex - 1 + slidesData.length) % slidesData.length);
});

// for smartPhones section
const smartphonesContainer = document.getElementById("smartphone-options");
const carouselWrapper = document.querySelector(".carousel-wrapper");
const leftBtn = document.getElementById("scroll-left");
const rightBtn = document.getElementById("scroll-right");
const viewAllBtn = document.getElementById("view-all-btn");
const viewAllLabel = viewAllBtn.querySelector("span");

// 1. Render your existing smartphone cards
const smartphonesHTML = smartphones
  .map((item) => {
    // Optional: dynamically calculate discount if not in your data object
    const discount =
      item.discount ||
      Math.round(
        ((item.originalPrice - item.sellingPrice) / item.originalPrice) * 100,
      );

    return `
      <div class="smartphone-card">
        <div class="smartphone-image">
          <img src="${item.image}" alt="${item.smartphoneName}">
          <div class="offer">${discount}% OFF</div>        
        </div>

        <div class="smartphone-info">
          <p class="productName">${item.smartphoneName}</p>
          <div class="prices">
            <p class="selling-price">₹${item.sellingPrice}</p>
            <p class="original-price">₹${item.originalPrice}</p>
          </div>
          <div class="horizontal-line"></div>
          <div class="saved">Save - ₹${item.saved}</div>
        </div>
      </div>`;
  })
  .join("");

smartphonesContainer.innerHTML = smartphonesHTML;

// 2. Scroll Button Logic (222px card width + 10px gap = 232px)
const SCROLL_STEP = 232;

leftBtn.addEventListener("click", () => {
  smartphonesContainer.scrollBy({ left: -SCROLL_STEP, behavior: "smooth" });
});

rightBtn.addEventListener("click", () => {
  smartphonesContainer.scrollBy({ left: SCROLL_STEP, behavior: "smooth" });
});

// 3. Auto-hide/disable arrows at the start and end edges
function updateArrowVisibility() {
  const maxScroll =
    smartphonesContainer.scrollWidth - smartphonesContainer.clientWidth;
  leftBtn.disabled = smartphonesContainer.scrollLeft <= 2;
  rightBtn.disabled = smartphonesContainer.scrollLeft >= maxScroll - 2;
}

smartphonesContainer.addEventListener("scroll", updateArrowVisibility);
window.addEventListener("resize", updateArrowVisibility);

// 4. Toggle "View All" / "Show Less"
viewAllBtn.addEventListener("click", () => {
  const isExpanded = smartphonesContainer.classList.toggle("expanded");
  carouselWrapper.classList.toggle("is-expanded", isExpanded);
  viewAllBtn.classList.toggle("active", isExpanded);

  viewAllLabel.textContent = isExpanded ? "Show Less" : "View All";

  if (!isExpanded) {
    updateArrowVisibility();
  }
});

// 5. Initialize button states immediately after cards are injected
updateArrowVisibility();

// for category section
const categoryContainer = document.getElementById("category-option");
const categoryLeftBtn = document.getElementById("category-scroll-left");
const categoryRightBtn = document.getElementById("category-scroll-right");

if (categoryContainer) {
  const categoryHTML = categories
    .map((item) => {
      return `
        <a href="product-category.html?category=${encodeURIComponent(item.slug)}" class="category-card">
          <div class="product-image">
            <img src="${item.image}" alt="${item.categoryName}">
          </div>
          <p class="product-name">${item.categoryName}</p>
        </a>
      `;
    })
    .join("");

  categoryContainer.innerHTML = categoryHTML;
}

// Scroll logic (132px circle width + 24px gap = 156px per step)
const CATEGORY_SCROLL_STEP = 156;

categoryLeftBtn.addEventListener("click", () => {
  categoryContainer.scrollBy({
    left: -CATEGORY_SCROLL_STEP,
    behavior: "smooth",
  });
});

categoryRightBtn.addEventListener("click", () => {
  categoryContainer.scrollBy({
    left: CATEGORY_SCROLL_STEP,
    behavior: "smooth",
  });
});

function updateCategoryArrows() {
  const maxScroll =
    categoryContainer.scrollWidth - categoryContainer.clientWidth;
  categoryLeftBtn.disabled = categoryContainer.scrollLeft <= 2;
  categoryRightBtn.disabled = categoryContainer.scrollLeft >= maxScroll - 2;
}

categoryContainer.addEventListener("scroll", updateCategoryArrows);
window.addEventListener("resize", updateCategoryArrows);

// Initialize button visibility after injecting cards
updateCategoryArrows();

// for essentials section
const essentialContainer = document.getElementById("essential-option");
const essentialLeftBtn = document.getElementById("essential-scroll-left");
const essentialRightBtn = document.getElementById("essential-scroll-right");

const essentialHTML = essentials
  .map((item) => {
    return `
    <div class="essential-card">
      <div class="product-image">
        <img src="${item.image}" alt="${item.productName}">
      </div>
      <div class="text">
        <p class="product-name">${item.productName}</p>
        <h2 class="product-offer">${item.offer}</h2>
      </div>
    </div>
  `;
  })
  .join("");

essentialContainer.innerHTML = essentialHTML;

// Scroll logic (178px card width + 16px gap = 194px per step)
const ESSENTIAL_SCROLL_STEP = 194;

essentialLeftBtn.addEventListener("click", () => {
  essentialContainer.scrollBy({
    left: -ESSENTIAL_SCROLL_STEP,
    behavior: "smooth",
  });
});

essentialRightBtn.addEventListener("click", () => {
  essentialContainer.scrollBy({
    left: ESSENTIAL_SCROLL_STEP,
    behavior: "smooth",
  });
});

function updateEssentialArrows() {
  const maxScroll =
    essentialContainer.scrollWidth - essentialContainer.clientWidth;
  essentialLeftBtn.disabled = essentialContainer.scrollLeft <= 2;
  essentialRightBtn.disabled = essentialContainer.scrollLeft >= maxScroll - 2;
}

essentialContainer.addEventListener("scroll", updateEssentialArrows);
window.addEventListener("resize", updateEssentialArrows);

// Initialize button visibility after injecting cards
updateEssentialArrows();

// for electronicBrands section
const brandTrack = document.getElementById("card-slides-track");
const brandDotsContainer = document.getElementById("card-slider-dots");

if (brandTrack && electronicBrands.length) {
  // 1. Render all brand cards (including text color contrast for dark vs light cards)
  brandTrack.innerHTML = electronicBrands
    .map((item) => {
      const textColor = item.bgColor === "#313131" ? "#ffffff" : "#222222";
      return `
        <div class="slide" style="background-color: ${item.bgColor}; color: ${textColor}; bra">
          <div class="left">
            <span style="background-color: ${item.spanBg}; color: ${item.spanColor};">
              ${item.brandName}
            </span>
            <div class="brand-logo" style="width: ${item.brandLogoWidth}; background-color: ${item.brandLogoBG}; padding:${item.brandLogoPadding}" >
              <img src="${item.brandLogo}" alt="${item.brandName} logo" />
            </div>
            <h1>UP to 80% OFF</h1>
          </div>

          <div class="right">
            <div class="brand-image" style="right: ${item.positionRight}">
              <img src="${item.image}" alt="${item.brandName} phone" />
            </div>
          </div>

          <div class="brand-mask">
            <img src="${item.maskImage}" alt="" />
          </div>
        </div>
      `;
    })
    .join("");

  // 2. Calculate pages (3 cards per view) and generate dots
  const cardsPerView = 3;
  const totalPages = Math.ceil(electronicBrands.length / cardsPerView);

  brandDotsContainer.innerHTML = Array.from({ length: totalPages })
    .map(
      (_, index) =>
        `<div class="${index === 0 ? "active" : ""}" data-page="${index}"></div>`,
    )
    .join("");

  // 3. Dot click handler
  const dots = brandDotsContainer.querySelectorAll("div");
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const page = Number(dot.dataset.page);
      brandTrack.style.transform = `translateX(calc(-${page * 100}% - ${page * 16}px))`;

      dots.forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");
    });
  });
}
