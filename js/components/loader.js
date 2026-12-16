export function getProductViewSkeleton() {
  return `
    <div class="product-view-wrapper product-skeleton">
      <div class="product-gallery">
        <div class="skeleton-box skeleton-main-img"></div>
        <div class="product-carousel">
          <div class="skeleton-box skeleton-thumb"></div>
          <div class="skeleton-box skeleton-thumb"></div>
          <div class="skeleton-box skeleton-thumb"></div>
        </div>
      </div>

      <div class="product-content">
        <div class="skeleton-box skeleton-line short"></div>
        <div class="skeleton-box skeleton-title"></div>
        <div class="skeleton-box skeleton-line medium"></div>
        <div class="skeleton-box skeleton-price"></div>
        <div class="skeleton-box skeleton-line"></div>
        <div class="skeleton-box skeleton-line"></div>
        <div class="skeleton-box skeleton-line medium"></div>
        <div class="skeleton-box skeleton-actions"></div>
      </div>
    </div>
  `;
}

export function getCategoryCardSkeletons(count = 8) {
  return Array.from({ length: count })
    .map(
      () => `
        <div class="product-card product-card-skeleton">
          <div class="product-image">
            <div class="skeleton-box skeleton-card-img"></div>
          </div>
          <div class="product-info">
            <div class="skeleton-box skeleton-line"></div>
            <div class="horizontal-line"></div>
            <div class="price-wish">
              <div class="skeleton-box skeleton-line short"></div>
            </div>
          </div>
        </div>
      `,
    )
    .join("");
}
