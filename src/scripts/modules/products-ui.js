export class ProductsUi {
  _containerElem;

  constructor(containerSelector) {
    this._containerElem = document.querySelector(containerSelector);
  }

  appendProducts(productsHTML) {
    this._containerElem.innerHTML = productsHTML;
  }
}