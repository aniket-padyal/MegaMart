# MegaMart

A front-end e-commerce site built with HTML, SCSS and vanilla JavaScript (ES modules). Product data comes from the [DummyJSON](https://dummyjson.com/docs/products) API. Login, the cart and the wishlist are saved in the browser's `localStorage`.

## Project structure

```
MegaMart/
├── index.html, product-category.html, product-view.html, cart.html, wishlist.html
├── js/
│   ├── api/          api.js: calls to the DummyJSON products API
│   ├── services/     auth.js, cart.js, wishlist.js: data saved in localStorage, kept separately for each user
│   ├── components/   auth-modal.js, cart-badge.js, search.js, loader.js: UI pieces shared across pages
│   ├── pages/        one entry script per HTML page
│   └── data/         data.js: fixed content used on the home page
└── assets/
    ├── css/          compiled style.css (the file the pages load)
    ├── scss/         SCSS sources (see Styles below)
    ├── fonts/        IcoMoon icon font
    └── images/
```

## Pages

| Page                    | Script                  | Purpose                                     |
| ----------------------- | ----------------------- | ------------------------------------------- |
| `index.html`            | `js/pages/home.js`      | Home page: menus, sliders, product sections |
| `product-category.html` | `js/pages/category.js`  | Products in a category, or search results   |
| `product-view.html`     | `js/pages/product-view.js` | Product details, add to cart or wishlist |
| `cart.html`             | `js/pages/cart.js`      | Cart, promo code, order summary             |
| `wishlist.html`         | `js/pages/wishlist.js`  | Wishlist                                    |

`index.html` also loads `js/components/auth-modal.js` for the login modal.

## Running locally

The scripts are ES modules, so the site has to be served over HTTP. Opening `index.html` straight from your file system (`file://`) won't work. Any static server will do, for example:

```bash
npx serve .
# or use the VS Code "Live Server" extension
```

## Styles

The entry file is `assets/scss/style.scss`. It pulls in partials from these folders:

- `abstracts/`: variables and mixins (they produce no CSS)
- `base/`: reset, global styles, typography
- `layout/`: utility bar, navbar, toggle options, footer
- `components/`: loader, sign-up modal, product grid
- `sections/`: home page sections (slider, smartphones, categories, top brands, essentials)
- `pages/`: cart, product view, wishlist

Compile it to `assets/css/style.css`. The committed CSS includes vendor prefixes, so use a compiler with autoprefixing turned on, such as the VS Code Live Sass Compiler. The project's `.vscode/settings.json` already sets its save path to `/assets/css`, so just click **Watch Sass**. Plain Sass works too, but it leaves the prefixes out:

```bash
npx sass --watch assets/scss/style.scss assets/css/style.css
```
