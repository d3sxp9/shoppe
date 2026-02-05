export class Products {
  productsList;

  async load() {
    const response = await fetch(
      'https://api.dev.cwe.su/api/products/?populate=*'
    );
    const result = await response.json();

    this.productsList = result.data;
  }

  findProductById(id) {
    return this.productsList.find((product) => product.id === id);
  }

  getAllIds() {
    return this.productsList;
  }
  
  generateProductCard(productData) {
    const { image, title, id, price } = productData;

    return `
      <div class="product-card">
        <div
          class="product-card__cover"
          style="
            background-image: url(${image});
          "
        >
          <div class="product-card__actions">
            <button class="product-card__action" data-action-type="add-to-cart" data-product-id="${id}">
              <svg width="25" height="25">
                <use xlink:href="./src/images/icons/primary-icons.svg#cart" />
              </svg>
            </button>
            <button class="product-card__action" data-product-action>
              <svg width="32" height="18">
                <use xlink:href="./src/images/icons/primary-icons.svg#eye" />
              </svg>
            </button>
            <button class="product-card__action" data-product-action>
              <svg width="25" height="23">
                <use xlink:href="./src/images/icons/primary-icons.svg#like" />
              </svg>
            </button>
          </div>
        </div>
        <a href="#" class="product-card__title">${title}</a>
        <span class="product-card__price">&dollar; ${price
          .toFixed(2)
          .split('.')
          .join(',')}</span>
      </div>
    `;
  }
}
