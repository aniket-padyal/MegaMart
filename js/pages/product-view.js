import { getProductById } from "../api/api.js";
import { addToCart } from "../services/cart.js";
// for wishlist
import { isInWishlist, toggleWishlist } from "../services/wishlist.js";
import { initCartBadge } from "../components/cart-badge.js";
import { getProductViewSkeleton } from "../components/loader.js";
import { initSearch } from "../components/search.js";

const productDetailsContainer = document.getElementById("product-details");

initCartBadge();
initSearch();

function getRatingBreakdown(product) {
  const seed = product.id * 17;
  const r = product.rating;

  const counts = {
    5: r >= 4 ? 45 + (seed % 25) : 12 + (seed % 10),
    4: r >= 3.5 ? 25 + (seed % 15) : 18 + (seed % 10),
    3: 10 + (seed % 12),
    2: r < 3.5 ? 18 + (seed % 10) : 4 + (seed % 5),
    1: r < 3 ? 22 + (seed % 12) : 3 + (seed % 4),
  };

  (product.reviews || []).forEach((rev) => {
    const star = Math.round(rev.rating);
    if (counts[star] !== undefined) counts[star] += 1;
  });

  const totalReviews = Object.values(counts).reduce((sum, n) => sum + n, 0);

  const bars = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: counts[star],
    percent: Math.round((counts[star] / totalReviews) * 100),
  }));

  return { bars, totalReviews };
}

function setupProductActions(product) {
  const mainImg = document.getElementById("main-product-img");
  const carousel = document.getElementById("product-carousel");
  const qtyInput = document.querySelector(".product-quantity input");
  const decreaseBtn = document.querySelector(".product-quantity .decrease");
  const increaseBtn = document.querySelector(".product-quantity .increase");
  const addToCartBtn = document.querySelector(".cart-btn");
  const wishlistBtn = document.querySelector(".wishlist");

  const imagesList =
    product.images && product.images.length > 0
      ? product.images
      : [product.thumbnail];

  let activeIndex = 0;

  carousel?.addEventListener("click", (e) => {
    const thumbBtn = e.target.closest(".carousel-thumb");
    if (!thumbBtn) return;

    mainImg.src = thumbBtn.dataset.src;

    const allThumbs = [...carousel.querySelectorAll(".carousel-thumb")];
    allThumbs.forEach((btn) => btn.classList.remove("active"));
    thumbBtn.classList.add("active");

    activeIndex = allThumbs.indexOf(thumbBtn);
  });

  if (mainImg && window.Fancybox) {
    mainImg.style.cursor = "zoom-in";
    mainImg.addEventListener("click", () => {
      const slides = imagesList.map((src, idx) => ({
        src,
        caption: `${product.title} (${idx + 1} / ${imagesList.length})`,
      }));

      window.Fancybox.show(slides, {
        startIndex: activeIndex,
      });
    });
  }

  decreaseBtn?.addEventListener("click", () => {
    const current = Number(qtyInput.value) || 1;
    if (current > 1) qtyInput.value = current - 1;
  });

  increaseBtn?.addEventListener("click", () => {
    const current = Number(qtyInput.value) || 1;
    if (current < product.stock) qtyInput.value = current + 1;
  });

  addToCartBtn?.addEventListener("click", () => {
    const quantity = Number(qtyInput.value) || 1;
    addToCart(product, quantity);

    const label = addToCartBtn.querySelector("span:last-child");
    if (label) {
      label.textContent = "Added!";
      setTimeout(() => {
        label.textContent = "Add to cart";
      }, 1200);
    }
  });

  if (wishlistBtn) {
    if (isInWishlist(product.id)) {
      wishlistBtn.classList.add("active");
    }

    wishlistBtn.addEventListener("click", () => {
      const added = toggleWishlist(product);
      wishlistBtn.classList.toggle("active", added);
    });
  }
}

async function loadProductView() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");

  if (!productId) {
    productDetailsContainer.innerHTML = "<p>Nothing to show here</p>";
    return;
  }

  // Show skeleton immediately before API call
  productDetailsContainer.innerHTML = getProductViewSkeleton();

  const product = await getProductById(productId);

  if (!product) {
    productDetailsContainer.innerHTML = "<p>Product not found.</p>";
    return;
  }

  document.title = product.title;

  const imagesList =
    product.images && product.images.length > 0
      ? product.images
      : [product.thumbnail];

  const carouselHTML =
    imagesList.length > 1
      ? imagesList
          .map(
            (imgUrl, index) => `
            <button 
              type="button" 
              class="carousel-thumb ${index === 0 ? "active" : ""}" 
              data-src="${imgUrl}"
            >
              <img src="${imgUrl}" alt="${product.title} view ${index + 1}" />
            </button>
          `,
          )
          .join("")
      : "";

  const { bars, totalReviews } = getRatingBreakdown(product);

  const ratingBarsHTML = bars
    .map(
      (item) => `
        <div class="bar-row">
          <span class="star-label">${item.star} ★</span>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${item.percent}%"></div>
          </div>
          <span class="bar-percent">${item.percent}%</span>
        </div>
      `,
    )
    .join("");

  const reviewsListHTML = (product.reviews || [])
    .map(
      (review) => `
        <div class="review-card">
          <div class="review-header">
            <strong>${review.reviewerName}</strong>
            <span class="review-date">${new Date(review.date).toLocaleDateString()}</span>
          </div>
          <span class="star-rating" style="--rating: ${review.rating};">★★★★★</span>
          <p class="review-comment">${review.comment}</p>
        </div>
      `,
    )
    .join("");

  productDetailsContainer.innerHTML = `
    <div class="product-view-wrapper">
      <div class="product-gallery">
        <div class="product-thumbnail">
          <img id="main-product-img" src="${imagesList[0]}" alt="${product.title}" />
        </div>

        <div class="product-carousel" id="product-carousel">
          ${carouselHTML}
        </div>
      </div>

      <div class="product-content">
        <span class="product-brand">${product.brand || product.category}</span>
        <h1>${product.title}</h1>
        <p class="product-rating">
          <span class="star-rating" style="--rating: ${product.rating};">★★★★★</span>
          <span>${product.rating} (${totalReviews} reviews)</span>
        </p>
        
        <div class="price-box">
          <h2 class="selling-price">$${product.price}</h2>
          <span class="discount">${product.discountPercentage}% OFF</span>
        </div>

        <p class="product-description">${product.description}</p>

        <div class="product-purchase">
          <div class="product-quantity">
            <button class="decrease" type="button" aria-label="Decrease quantity">&minus;</button>
            <input type="number" value="1" min="1" max="${product.stock}" readonly />
            <button class="increase" type="button" aria-label="Increase quantity">&plus;</button>
          </div>

          <button class="cart-btn" type="button">
            <span class="icomoon-icon icon-cart" aria-hidden="true"></span>
            <span>Add to cart</span>
          </button>

          <button class="wishlist" type="button">
            <span class="icomoon-icon icon-heart" aria-hidden="true"></span>
          </button>
        </div>

        <ul class="product-meta">
          <li><span class="green-dot"></span> ${product.availabilityStatus} (${product.stock} left)</li>
          <li><span class="icomoon-icon icon-truck"></span> ${product.shippingInformation}</li>
          <li><span class="icomoon-icon icon-checkmark"></span> ${product.warrantyInformation}</li>
          <li><span class="icomoon-icon icon-loop"></span> ${product.returnPolicy}</li>
        </ul>
      </div>

      <div class="product-review">
        <h2>Customer Reviews</h2>
        <div class="reviews-layout">
          <div class="rating-summary">
            <div class="overall-score">
              <span class="score-number">${product.rating.toFixed(1)}</span>
              <div>
                <span class="star-rating" style="--rating: ${product.rating};">★★★★★</span>
                <p>Based on ${totalReviews} ratings</p>
              </div>
            </div>
            <div class="rating-bars">
              ${ratingBarsHTML}
            </div>
          </div>

          <div class="reviews-list">
            ${reviewsListHTML}
          </div>
        </div>
      </div>
    </div>`;

  setupProductActions(product);
}

loadProductView();
