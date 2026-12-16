import {
  getCart,
  getCartCount,
  updateQuantity,
  removeFromCart,
  clearCart,
} from "../services/cart.js";
import { initCartBadge } from "../components/cart-badge.js";
import { initSearch } from "../components/search.js";


const cartList = document.getElementById("cart-list");
const itemCountEl = document.getElementById("cart-item-count");
const summaryRowsEl = document.getElementById("summary-rows");
const summaryPanel = document.getElementById("cart-summary");
const promoInput = document.getElementById("promo-input");
const applyPromoBtn = document.getElementById("apply-promo-btn");
const checkoutBtn = document.getElementById("checkout-btn");

initCartBadge();
initSearch();

// Tracks applied promo discount (e.g., 0.10 = 10% off)
let discountRate = 0;

function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

function renderCart() {
  const cart = getCart();
  const totalItems = getCartCount();

  // 1. Update header badge ("2 Items" / "1 Item")
  itemCountEl.textContent = `${totalItems} ${totalItems === 1 ? "Item" : "Items"}`;

  // 2. Empty cart state
  if (cart.length === 0) {
    cartList.innerHTML = `
      <div style="text-align: center; padding: 2.5rem 1rem;">
        <p style="margin-bottom: 1rem;">Your cart is currently empty.</p>
        <a href="./index.html" class="checkout-btn" style="display: inline-block; width: auto; padding: 0.75rem 1.5rem; text-decoration: none;">
          Continue Shopping
        </a>
      </div>
    `;
    summaryPanel.style.display = "none";
    return;
  }

  summaryPanel.style.display = "block";

  // 3. Render each product using your exact <article class="cart-item"> structure
  cartList.innerHTML = cart
    .map(
      (item) => `
      <article class="cart-item" data-id="${item.id}">
        <a href="./product-view.html?id=${item.id}">
          <img
            src="${item.thumbnail}"
            alt="${item.title}"
            class="item-img"
          />
        </a>

        <div class="item-details">
          <a href="./product-view.html?id=${item.id}" style="text-decoration: none; color: inherit;">
            <h3 class="item-title">${item.title}</h3>
          </a>
          <p class="item-meta">Brand: ${item.brand} &bull; ${formatPrice(item.price)}</p>
          <button type="button" class="remove-btn">Remove</button>
        </div>

        <div class="item-qty">
          <button type="button" class="qty-decrease" aria-label="Decrease quantity">
            &minus;
          </button>
          <input type="number" value="${item.quantity}" min="1" readonly />
          <button type="button" class="qty-increase" aria-label="Increase quantity">
            &plus;
          </button>
        </div>

        <div class="item-price">${formatPrice(item.price * item.quantity)}</div>
      </article>
    `,
    )
    .join("");

  // 4. Calculate summary math
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const discountAmount = subtotal * discountRate;
  const discountedSubtotal = subtotal - discountAmount;
  const shipping = discountedSubtotal >= 50 ? 0 : 5.99;
  const estimatedTax = discountedSubtotal * 0.05; // 5% tax
  const total = discountedSubtotal + shipping + estimatedTax;

  // 5. Render your exact .summary-row markup
  summaryRowsEl.innerHTML = `
    <div class="summary-row">
      <span>Subtotal</span>
      <span>${formatPrice(subtotal)}</span>
    </div>

    ${
      discountRate > 0
        ? `<div class="summary-row">
            <span>Promo Discount (50%)</span>
            <span class="free-badge">-${formatPrice(discountAmount)}</span>
          </div>`
        : ""
    }

    <div class="summary-row">
      <span>Shipping</span>
      <span class="${shipping === 0 ? "free-badge" : ""}">
        ${shipping === 0 ? "Free" : formatPrice(shipping)}
      </span>
    </div>

    <div class="summary-row">
      <span>Estimated Tax</span>
      <span>${formatPrice(estimatedTax)}</span>
    </div>

    <div class="summary-row total">
      <span>Total</span>
      <span>${formatPrice(total)}</span>
    </div>
  `;
}

// 6. Event Delegation for -, +, and Remove clicks
cartList.addEventListener("click", (e) => {
  const article = e.target.closest(".cart-item");
  if (!article) return;

  const productId = Number(article.dataset.id);
  const currentItem = getCart().find((item) => item.id === productId);
  if (!currentItem) return;

  if (e.target.closest(".qty-increase")) {
    updateQuantity(productId, currentItem.quantity + 1);
    renderCart();
  } else if (e.target.closest(".qty-decrease")) {
    updateQuantity(productId, currentItem.quantity - 1);
    renderCart();
  } else if (e.target.closest(".remove-btn")) {
    removeFromCart(productId);
    renderCart();
  }
});

// 7. Promo code handler
applyPromoBtn?.addEventListener("click", () => {
  const code = promoInput.value.trim().toUpperCase();

  if (code === "NEWUSER50") {
    discountRate = 0.5;
    renderCart();
  } else {
    discountRate = 0;
    alert("Invalid promo code. Try NEWUSER50 for 50% off.");
    renderCart();
  }
});

// 8. Checkout handler
checkoutBtn?.addEventListener("click", () => {
  // alert("Thank you for your order!");
  // clearCart();
  // renderCart();
  window.location.href = 'checkout.html'
});

renderCart();
