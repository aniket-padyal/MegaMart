import { getWishlist, removeFromWishlist } from "../services/wishlist.js";
import { initCartBadge } from "../components/cart-badge.js";
import { initSearch } from "../components/search.js";

const wishlistGrid = document.getElementById("all-products-grid");

initCartBadge();
initSearch();

function renderWishlist() {
  const items = getWishlist();

  if (!items || items.length === 0) {
    wishlistGrid.innerHTML = `
      <div class="empty-wishlist">
        <p>Your wishlist is empty.</p>
        <a href="index.html" class="continue-btn">Explore Products</a>
      </div>
    `;
    return;
  }

  wishlistGrid.innerHTML = items
    .map(
      (product) => `
        <div class="product-card wishlist-card">
          <button 
            type="button" 
            class="remove-wishlist-btn" 
            data-id="${product.id}" 
            aria-label="Remove from wishlist"
          >
            <span class="icomoon-icon icon-cross" aria-hidden="true"></span>
          </button>

          <a href="product-view.html?id=${product.id}">
            <div class="product-image">
              <img src="${product.thumbnail}" alt="${product.title}" />
            </div>
            <div class="product-info">
              <p class="productName">${product.title}</p>

              <div class="horizontal-line"></div>

              <div class="price-wish">
                <p class="selling-price">$${product.price}</p>
              
                <div class="product-rating">
                  <span class="icon-star">★</span>
                  <span class="rating-number" aria-hidden="true">${product.rating}</span>
                </div>
              </div>
            </div>
          </a>
        </div>
      `,
    )
    .join("");
}

// Remove product when clicking the × button
wishlistGrid?.addEventListener("click", (e) => {
  const removeBtn = e.target.closest(".remove-wishlist-btn");
  if (!removeBtn) return;

  e.preventDefault();
  e.stopPropagation();
  removeFromWishlist(removeBtn.dataset.id);
  renderWishlist();
});

// Re-render on same-tab custom event or cross-tab localStorage update
window.addEventListener("wishlistUpdated", renderWishlist);
window.addEventListener("storage", (e) => {
  if (e.key === "megamart_wishlist") renderWishlist();
});

renderWishlist();
