import { getCart, clearCart } from "../services/cart.js";
import { getCurrentUser } from "../services/auth.js";

document.addEventListener("DOMContentLoaded", () => {
  const orderSummaryEl = document.getElementById("order-summary");
  const paymentBoxEl = document.getElementById("payment-details-box");
  const checkoutForm = document.getElementById("checkout-form");
  const submitBtn = document.getElementById("submit-btn");

  const cart = getCart();
  const currentUser = getCurrentUser();

  // Optional: Pre-fill email if user is logged in
  if (currentUser && currentUser.email) {
    const emailInput = checkoutForm.querySelector('input[name="email"]');
    if (emailInput) emailInput.value = currentUser.email;
  }

  // 1. Render Order Summary using your cart.js structure (title, price, quantity, thumbnail)
  function renderOrderSummary() {
    if (cart.length === 0) {
      orderSummaryEl.innerHTML = `
        <h2>ORDER SUMMARY</h2>
        <p>Your cart is empty.</p>
        <a href="./index.html">Continue Shopping</a>
      `;
      submitBtn.disabled = true;
      return;
    }

    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const shipping = subtotal > 999 ? 0 : 99;
    const total = subtotal + shipping;

    orderSummaryEl.innerHTML = `
  <h2>ORDER SUMMARY</h2>
  <div class="cart-list">
    ${cart
      .map(
        (item) => `
      <div class="summary-item">
        <img src="${item.thumbnail || ""}" alt="${item.title}" />
        <div>
          <div class="summary-item-title">${item.title}</div>
          <div class="summary-item-qty">Qty: ${item.quantity}</div>
        </div>
        <span class="summary-item-price">$${(item.price * item.quantity).toLocaleString("en-IN")}</span>
      </div>
    `,
      )
      .join("")}
  </div>

  <div class="summary-rows">
    <div class="summary-row">
      <span>Subtotal</span>
      <span>$${subtotal.toLocaleString("en-US")}</span>
    </div>
    <div class="summary-row">
      <span>Shipping</span>
      <span class="${shipping === 0 ? "free-badge" : ""}">${shipping === 0 ? "FREE" : "$" + shipping}</span>
    </div>
    <div class="summary-row total">
      <span>Total</span>
      <span>$${total.toLocaleString("en-US")}</span>
    </div>
  </div>
`;
  }

  // 2. Toggle Payment Input Fields Dynamically
  function renderPaymentFields(method) {
    if (method === "card") {
      paymentBoxEl.innerHTML = `
        <input type="text" name="cardNumber" placeholder="Card Number" maxlength="16" required />
        <input type="text" name="expiry" placeholder="MM/YY" maxlength="5" required />
        <input type="password" name="cvv" placeholder="CVV" maxlength="3" required />
      `;
    } else if (method === "upi") {
      paymentBoxEl.innerHTML = `
        <input type="text" name="upiId" placeholder="Enter UPI ID (e.g., name@okicici)" required />
      `;
    } else {
      paymentBoxEl.innerHTML = `<p>Pay with cash or UPI upon delivery.</p>`;
    }
  }

  document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener("change", (e) =>
      renderPaymentFields(e.target.value),
    );
  });

  // 3. Handle Frontend-Only Order Placement
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Placing Order...";

    const formData = new FormData(checkoutForm);
    const customerInfo = Object.fromEntries(formData.entries());

    // Remove sensitive card/CVV details before saving to localStorage
    // delete customerInfo.cardNumber;
    // delete customerInfo.expiry;
    // delete customerInfo.cvv;

    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const shipping = subtotal > 999 ? 0 : 99;

    const newOrder = {
      orderId: "ORD-" + Date.now(),
      userId: currentUser ? currentUser.id : "guest",
      date: new Date().toISOString(),
      customer: customerInfo,
      items: cart,
      total: subtotal + shipping,
      status: "Confirmed",
    };

    // Save order to localStorage so you can display an "Order History" or "Success" page
    const existingOrders =
      JSON.parse(localStorage.getItem("megamart_orders")) || [];
    existingOrders.unshift(newOrder);
    localStorage.setItem("megamart_orders", JSON.stringify(existingOrders));

    // Clear the active user/guest cart using your helper
    clearCart();

    // Redirect or show confirmation
    alert(`Order placed successfully! Order ID: ${newOrder.orderId}`);
    window.location.href = `./order-success.html?id=${newOrder.orderId}`;
  });

  // Initialize
  renderOrderSummary();
  renderPaymentFields("card");
});
