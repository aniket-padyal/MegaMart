import { getProducts } from "./api.js";

const gridContainer = document.getElementById("all-products-grid");

async function renderGrid() {
  if (!gridContainer) return;

  try {
    const products = await getProducts();

    // Empty or invalid API response fallback
    if (!Array.isArray(products) || products.length === 0) {
      gridContainer.innerHTML = `<p class="empty-state">No products available right now.</p>`;
      return;
    }

    gridContainer.innerHTML = products
      .map((product) => {
        // Property fallbacks
        const title = product.title || "Untitled Product";
        const price =
          typeof product.price === "number" ? `₹${product.price}` : "Price N/A";

        return `
      <div class="product-card" key=${product.id} >
        <div class="product-image">
          <img loading="lazy" 
              src="${product.thumbnail}" 
              alt="${title}">       
        </div>

        <div class="product-info">
            <p class="productName">${title}</p>
            <div class="horizontal-line"></div>
            <p class="selling-price">${price}</p>
        </div>
      </div>`;
      })
      .join("");
  } catch (error) {
    console.log("failed to render products", error);
    gridContainer.innerHTML = `<p class="error-state">Something went wrong loading products. Please try again later.</p>`;
  }
}

renderGrid();
