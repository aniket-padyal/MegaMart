import { getCartCount } from "../services/cart.js";

function renderBadge() {
  const cartIcon = document.querySelector(".navbar .icon-cart");
  if (!cartIcon) return;

  let badge = cartIcon.querySelector(".cart-badge");
  if (!badge) {
    badge = document.createElement("span");
    badge.className = "cart-badge";
    cartIcon.appendChild(badge);
  }

  const count = getCartCount();
  badge.textContent = count;
  badge.classList.toggle("hidden", count === 0);
}

export function initCartBadge() {
  renderBadge();

  window.removeEventListener("cartUpdated", renderBadge);
  window.addEventListener("cartUpdated", renderBadge);

  // Re-syncs the badge when returning via the browser Back/Forward button
  window.removeEventListener("pageshow", renderBadge);
  window.addEventListener("pageshow", renderBadge);
}
