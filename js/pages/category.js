import { categories } from "../data/data.js";
import { getProductsByCategory, searchProductsByKeyword } from "../api/api.js";
import { getCategoryCardSkeletons } from "../components/loader.js";
import { initCartBadge } from "../components/cart-badge.js";
import { initSearch } from "../components/search.js";

const categoryHeading = document.getElementById("category-heading");
const productsGrid = document.getElementById("all-products-grid");

initCartBadge();
initSearch();

async function loadProducts() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("category");
  const searchQuery = params.get("search");

  if (!slug && !searchQuery) {
    productsGrid.innerHTML = "<p>Nothing to show here</p>";
    return;
  }

  if (searchQuery) {
    if (categoryHeading) {
      categoryHeading.textContent = `Search results for "${searchQuery}"`;
    }
    document
      .querySelectorAll('.search-bar input[type="text"]')
      .forEach((input) => (input.value = searchQuery));
  } else if (slug) {
    const matchedCategory = categories.find((item) => item.slug === slug);
    if (categoryHeading) {
      categoryHeading.textContent = matchedCategory
        ? matchedCategory.categoryName
        : slug;
    }
  }

  // Show skeleton cards immediately before API call
  productsGrid.innerHTML = getCategoryCardSkeletons(8);

  const products = searchQuery
    ? await searchProductsByKeyword(searchQuery)
    : await getProductsByCategory(slug);

  if (!products || products.length === 0) {
    // textContent, not innerHTML: searchQuery comes from the URL
    const message = document.createElement("p");
    message.textContent = searchQuery
      ? `No products found for "${searchQuery}"`
      : "Nothing to show here";
    productsGrid.replaceChildren(message);
    return;
  }

  productsGrid.innerHTML = products
    .map(
      (product) => `
        <a href="product-view.html?id=${product.id}" class="product-card">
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
      `,
    )
    .join("");
}

loadProducts();
