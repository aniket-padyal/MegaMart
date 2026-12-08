const WISHLIST_KEY = "megamart_wishlist";

export function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
  } catch {
    return [];
  }
}

function saveWishlist(wishlist) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  window.dispatchEvent(new Event("wishlistUpdated"));
}

export function isInWishlist(productId) {
  return getWishlist().some((item) => Number(item.id) === Number(productId));
}

export function toggleWishlist(product) {
  const wishlist = getWishlist();
  const exists = wishlist.some(
    (item) => Number(item.id) === Number(product.id),
  );

  let updatedWishlist;
  if (exists) {
    updatedWishlist = wishlist.filter(
      (item) => Number(item.id) !== Number(product.id),
    );
  } else {
    updatedWishlist = [
      ...wishlist,
      {
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        brand: product.brand || product.category,
        rating: product.rating,
      },
    ];
  }

  saveWishlist(updatedWishlist);
  return !exists;
}

export function removeFromWishlist(productId) {
  const updatedWishlist = getWishlist().filter(
    (item) => Number(item.id) !== Number(productId),
  );
  saveWishlist(updatedWishlist);
}

export function clearWishlist() {
  saveWishlist([]);
}
