# MegaMart

A front-end e-commerce site built with HTML, SCSS and vanilla JavaScript (ES modules). Product data comes from the [DummyJSON](https://dummyjson.com/docs/products) API. Login, the cart and the wishlist are saved in the browser's `localStorage`.

## Pages

| Page                    | Script            | Purpose                                     |
| ----------------------- | ----------------- | ------------------------------------------- |
| `index.html`            | `script.js`       | Home page: menus, sliders, product sections |
| `product-category.html` | `category.js`     | Products in a category, or search results   |
| `product-view.html`     | `product-view.js` | Product details, add to cart or wishlist    |
| `cart.html`             | `cart-page.js`    | Cart, promo code, order summary             |
| `listWish.html`         | `wishlist-page.js`| Wishlist                                    |

## Shared modules

- `api.js`: calls to the DummyJSON products API
- `auth.js`, `auth-modal.js`: sign up and sign in (stored in `localStorage`), and the login modal
- `cart.js`, `listWish.js`: cart and wishlist storage, kept separately for each user
- `cart-badge.js`, `search.js`, `loader.js`: the header cart count, search dropdown and loading skeletons
- `data.js`: fixed content used on the home page

## Running locally

The scripts are ES modules, so the site has to be served over HTTP. Opening `index.html` straight from your file system (`file://`) won't work. Any static server will do, for example:

```bash
npx serve .
# or use the VS Code "Live Server" extension
```

## Styles

The SCSS sources are in `assets/scss/`. The entry file is `style.scss`, which pulls in the partials from `imports/`. The pages load the compiled `assets/scss/style.css`, so recompile it after you change any SCSS:

```bash
npx sass --watch assets/scss/style.scss assets/scss/style.css
```

Icons come from an IcoMoon font in `assets/scss/icomoon/`.
