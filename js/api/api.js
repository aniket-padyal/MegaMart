const BASE_URL = "https://dummyjson.com/products";

// api call for categories
export async function getProductsByCategory(slug) {
  try {
    const response = await fetch(
      `${BASE_URL}/category/${encodeURIComponent(slug)}`,
    );
    const data = await response.json();
    // console.log(`Success (${slug}):`, data.products);
    return data.products;
  } catch (error) {
    console.error("Error:", error);
    return [];
  }
}

// api call through product id
export async function getProductById(id) {
  try {
    const response = await fetch(`${BASE_URL}/${encodeURIComponent(id)}`);
    if (!response.ok) throw new Error("Product not found");

    const product = await response.json();
    // console.log("Single product:", product);
    return product;
  } catch (error) {
    console.error("Error:", error);
    return null;
  }
}

// api call for keyword search (with automatic singular fallback for words like "watches")
export async function searchProductsByKeyword(keyword) {
  try {
    const response = await fetch(
      `${BASE_URL}/search?q=${encodeURIComponent(keyword)}`,
    );
    const data = await response.json();
    let products = data.products || [];

    // If plural search (e.g. "watches", "laptops") returns 0 results, retry with singular
    if (products.length === 0) {
      const singular = keyword
        .trim()
        .replace(/ies$/i, "y")
        .replace(/(ch|sh|x|s|z)es$/i, "$1")
        .replace(/s$/i, "");

      if (singular && singular.toLowerCase() !== keyword.trim().toLowerCase()) {
        const retryRes = await fetch(
          `${BASE_URL}/search?q=${encodeURIComponent(singular)}`,
        );
        const retryData = await retryRes.json();
        products = retryData.products || [];
      }
    }

    // console.log(`Search results (${keyword}):`, products);
    return products;
  } catch (error) {
    console.error("Error searching products:", error);
    return [];
  }
}
