import { getCurrentUser } from "./auth.js";

function getCartKey() {
  const user = getCurrentUser();
  return user ? `megamart_cart_${user.id}` : "megamart_cart_guest";
}

export function getCart() {
  try {
    return JSON.parse(localStorage.getItem(getCartKey())) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(getCartKey(), JSON.stringify(cart));
  window.dispatchEvent(new Event("cartUpdated"));
}

export function addToCart(product, quantity = 1) {
  if (quantity <= 0) return;
  
  const cart = getCart();
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      brand: product.brand || product.category,
      quantity,
    });
  }

  saveCart(cart);
}

export function getCartCount() {
  return getCart().reduce((total, item) => total + item.quantity, 0);
}

// --- Helpers used by pages/cart.js ---
export function updateQuantity(productId, newQuantity) {
  let cart = getCart();

  if (newQuantity <= 0) {
    cart = cart.filter((item) => item.id !== productId);
  } else {
    const item = cart.find((item) => item.id === productId);
    if (item) {
      item.quantity = newQuantity;
    }
  }

  saveCart(cart);
}

export function removeFromCart(productId) {
  const updatedCart = getCart().filter((item) => item.id !== productId);
  saveCart(updatedCart);
}

export function clearCart() {
  saveCart([]);
}
