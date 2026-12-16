import { searchProductsByKeyword } from "../api/api.js";

const LISTING_PAGE = "product-category.html";
const PRODUCT_PAGE = "product-view.html";

export function initSearch() {
  const searchBars = document.querySelectorAll(".search-bar");

  searchBars.forEach((searchBar) => {
    const input = searchBar.querySelector('input[type="text"]');
    const searchIcon = searchBar.querySelector(".search-icon");
    if (!input) return;

    const dropdown = document.createElement("div");
    dropdown.className = "search-dropdown";
    searchBar.appendChild(dropdown);

    let debounceTimer;

    const goToListingPage = () => {
      const keyword = input.value.trim();
      if (keyword) {
        window.location.href = `${LISTING_PAGE}?search=${encodeURIComponent(keyword)}`;
      }
    };

    // 1. Live search: show top 5 matching products as user types
    input.addEventListener("input", () => {
      const keyword = input.value.trim();
      clearTimeout(debounceTimer);

      if (!keyword) {
        dropdown.innerHTML = "";
        dropdown.classList.remove("is-open");
        return;
      }

      debounceTimer = setTimeout(async () => {
        const products = await searchProductsByKeyword(keyword);
        renderDropdown(products, keyword, dropdown);
      }, 250);
    });

    // 2. Enter key or Search icon -> open full listing page
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        goToListingPage();
      }
    });

    if (searchIcon) {
      searchIcon.style.cursor = "pointer";
      searchIcon.addEventListener("click", goToListingPage);
    }

    // 3. Re-open dropdown on focus if results exist
    input.addEventListener("focus", () => {
      if (dropdown.innerHTML.trim() !== "") {
        dropdown.classList.add("is-open");
      }
    });
  });

  // 4. Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-bar")) {
      document.querySelectorAll(".search-dropdown.is-open").forEach((dd) => {
        dd.classList.remove("is-open");
      });
    }
  });
}

function renderDropdown(products, keyword, dropdown) {
  if (!products || products.length === 0) {
    // textContent, not innerHTML: keyword is what the user typed
    const message = document.createElement("p");
    message.className = "search-dropdown__empty";
    message.textContent = `No products found for "${keyword}"`;
    dropdown.replaceChildren(message);
    dropdown.classList.add("is-open");
    return;
  }

  const topProducts = products.slice(0, 5);

  dropdown.innerHTML =
    topProducts
      .map(
        (product) => `
        <a href="${PRODUCT_PAGE}?id=${product.id}" class="search-dropdown__item">
          <img src="${product.thumbnail}" alt="${product.title}" />
          <div class="search-dropdown__info">
            <p class="title">${product.title}</p>
            <span class="price">$${product.price}</span>
          </div>
        </a>
      `,
      )
      .join("") +
    `<a href="${LISTING_PAGE}?search=${encodeURIComponent(keyword)}" class="search-dropdown__all">
      View all ${products.length} results →
    </a>`;

  dropdown.classList.add("is-open");
}


// const LISTING_PAGE = "product-category.html";

// export function initSearch() {
//   const searchBars = document.querySelectorAll(".search-bar");

//   searchBars.forEach((searchBar) => {
//     const input = searchBar.querySelector('input[type="text"]');
//     const searchIcon = searchBar.querySelector(".search-icon");
//     if (!input) return;

//     const triggerSearch = () => {
//       const keyword = input.value.trim();
//       if (keyword) {
//         window.location.href = `${LISTING_PAGE}?search=${encodeURIComponent(keyword)}`;
//       }
//     };

//     // Redirect when pressing Enter
//     input.addEventListener("keydown", (e) => {
//       if (e.key === "Enter") {
//         e.preventDefault();
//         triggerSearch();
//       }
//     });

//     // Redirect when clicking the search icon
//     if (searchIcon) {
//       searchIcon.style.cursor = "pointer";
//       searchIcon.addEventListener("click", triggerSearch);
//     }
//   });
// }

// // Auto-initialize when imported
// initSearch();
