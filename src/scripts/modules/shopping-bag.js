export class ShoppingBag {
  _LOCAL_STORAGE_KEY = 'shopping-bag-state';

  _shoppingBagElement;
  _shoppingBagItemsContainer;
  _desktopCartBtnElement;
  _mobileCartBtnElement;
  _closeBagBtnElement;
  _totalQuantityElem;
  _footerQuantityElem;
  _totalPriceElem;
  _addToCartBtnsArray;
  _removeFromCartBtnsArray;

  _allProducts;

  init(productsArrayLink) {
    this._allProducts = productsArrayLink;

    this._shoppingBagElement = document.querySelector('.shopping-bag');
    this._shoppingBagItemsContainer = document.querySelector(
      '.shopping-bag__items'
    );
    this._desktopCartBtnElement = document.querySelector('#cart-desktop');
    this._mobileCartBtnElement = document.querySelector('#cart-mobile');
    this._closeBagBtnElement = document.querySelector('#shopping-bag-close');
    this._totalQuantityElem = document.querySelector(
      '.shopping-bag__total-qty'
    );
    this._footerQuantityElem = document.querySelector(
      '.shopping-bag__footer-qty'
    );
    this._totalPriceElem = document.querySelector(
      '.shopping-bag__footer-price'
    );
    this._addToCartBtnsArray = [
      ...document.querySelectorAll('[data-action-type="add-to-cart"]'),
    ];

    if (!localStorage.getItem(this._LOCAL_STORAGE_KEY)) {
      localStorage.setItem(this._LOCAL_STORAGE_KEY, JSON.stringify([]));
    } else {
      this._checkItemsInCart();
    }

    [this._desktopCartBtnElement, this._mobileCartBtnElement].forEach(
      (item) => {
        item.addEventListener('click', this._handleShowAction.bind(this));
      }
    );

    this._closeBagBtnElement.addEventListener(
      'click',
      this._handleHideAction.bind(this)
    );

    document.addEventListener('click', (e) => {
      if (
        !this._shoppingBagElement.contains(e.target) &&
        !this._mobileCartBtnElement.contains(e.target) &&
        !this._desktopCartBtnElement.contains(e.target)
      ) {
        this._handleHideAction();
      }
    });

    this._addToCartBtnsArray.forEach((btn) => {
      btn.addEventListener('click', this._handleAddToCart.bind(this, btn));
    });

    this._updateShoppingCart();
  }

  _checkItemsInCart() {
    const cart = JSON.parse(localStorage.getItem(this._LOCAL_STORAGE_KEY));
    cart.forEach((item) => {
      const targetButton = this._addToCartBtnsArray.find(
        (btn) => +btn.dataset.productId === item.id
      );
      if (targetButton) targetButton.dataset.productInCart = '';
    });
  }

  _handleShowAction() {
    this._shoppingBagElement.dataset.state = 'open';
    document.body.style.overflow = 'hidden';
  }

  _handleHideAction() {
    this._shoppingBagElement.dataset.state = 'close';
    document.body.style.overflow = 'auto';
  }

  _handleAddToCart(btn) {
    if (btn.dataset.productInCart !== undefined) {
      // delete btn.dataset.productInCart;
      this._handleRemoveFromCart(+btn.dataset.productId);
      return;
    } else {
      btn.dataset.productInCart = '';
    }

    const currentState = JSON.parse(
      localStorage.getItem(this._LOCAL_STORAGE_KEY)
    );
    const product = { id: +btn.dataset.productId, quantity: 1 };
    if (currentState.find((item) => item.id === product.id)) return;
    const newState = [...currentState, product];
    localStorage.setItem(this._LOCAL_STORAGE_KEY, JSON.stringify(newState));

    this._updateShoppingCart();
  }

  _handleRemoveFromCart(productId) {
    const currentState = JSON.parse(
      localStorage.getItem(this._LOCAL_STORAGE_KEY)
    );
    const newState = currentState.filter((item) => item.id !== +productId);
    localStorage.setItem(this._LOCAL_STORAGE_KEY, JSON.stringify(newState));

    const targetButton = this._addToCartBtnsArray.find(
      (btn) => +btn.dataset.productId === productId
    );
    delete targetButton.dataset.productInCart;

    this._updateShoppingCart();
  }

  _handleIncreaseQuantity(productId) {
    const currentState = JSON.parse(
      localStorage.getItem(this._LOCAL_STORAGE_KEY)
    );

    const newState = currentState.map((item) => {
      if (item.id === +productId) {
        return {
          ...item,
          quantity: item.quantity + 1,
        };
      } else {
        return item;
      }
    });

    localStorage.setItem(this._LOCAL_STORAGE_KEY, JSON.stringify(newState));

    this._updateShoppingCart();
  }

  _handleDecreaseQuantity(productId) {
    const currentState = JSON.parse(
      localStorage.getItem(this._LOCAL_STORAGE_KEY)
    );

    const newState = currentState.map((item) => {
      if (item.id === +productId && item.quantity > 1) {
        return {
          ...item,
          quantity: item.quantity - 1,
        };
      } else {
        return item;
      }
    });

    localStorage.setItem(this._LOCAL_STORAGE_KEY, JSON.stringify(newState));

    this._updateShoppingCart();
  }

  _generateShoppingBagCard(productData) {
    const { image, title, id, price, color, material, quantity } = productData;

    return `
      <div class="shopping-bag__item">
        <button class="shopping-bag__item-remove" data-product-id="${id}">&times;</button>
        <img
          class="shopping-bag__item-image"
          src="${image}"
          alt="jewelry picture"
        />
        <div class="shopping-bag__item-info">
          <div class="shopping-bag__item-title">${title}</div>
          <div class="shopping-bag__item-properties">${color} / ${material}</div>
          <div class="shopping-bag__item-price">&dollar; ${price
            .toFixed(2)
            .split('.')
            .join(',')}</div>
          <div class="shopping-bag__item-qty">
            <label for="shopping-bag-qty-input">QTY:</label>
            <button data-bag-action="decrease" data-product-id="${id}" ${
      quantity === 1 && 'disabled'
    }>-</button>
            <input type="text" id="shopping-bag-qty-input" disabled value="${quantity}" />
            <button data-bag-action="increase" data-product-id="${id}">+</button>
          </div>
        </div>
      </div>
    `;
  }

  _updateShoppingCart() {
    const bagItems = JSON.parse(localStorage.getItem(this._LOCAL_STORAGE_KEY));

    const prepearedItemsList = bagItems.map((item) => {
      const findedItem = this._allProducts.find(
        (product) => product.id === item.id
      );
      const { image, title, id, price, color, material } = findedItem;

      return {
        image,
        title,
        id,
        price,
        color,
        material,
        quantity: item.quantity,
      };
    });

    this._shoppingBagItemsContainer.innerHTML =
      bagItems.length > 0
        ? prepearedItemsList
            .map((item) => this._generateShoppingBagCard(item))
            .join('')
        : '';

    this._removeFromCartBtnsArray = [
      ...document.querySelectorAll('.shopping-bag__item-remove'),
    ];

    this._removeFromCartBtnsArray.forEach((btn) =>
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this._handleRemoveFromCart(+btn.dataset.productId);
      })
    );

    [...document.querySelectorAll('[data-bag-action="increase"]')].forEach(
      (btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this._handleIncreaseQuantity(+btn.dataset.productId);
        });
      }
    );

    [...document.querySelectorAll('[data-bag-action="decrease"]')].forEach(
      (btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this._handleDecreaseQuantity(+btn.dataset.productId);
        });
      }
    );

    if (prepearedItemsList.length) {
      this._desktopCartBtnElement.dataset.counterVisibility = 'shown';
      this._mobileCartBtnElement.dataset.counterVisibility = 'shown';
      this._desktopCartBtnElement.querySelector('span').innerText =
        prepearedItemsList.length;
      this._mobileCartBtnElement.querySelector('span').innerText =
        prepearedItemsList.length;
    } else {
      this._desktopCartBtnElement.dataset.counterVisibility = 'hided';
      this._mobileCartBtnElement.dataset.counterVisibility = 'hided';
      this._desktopCartBtnElement.querySelector('span').innerText = '';
      this._mobileCartBtnElement.querySelector('span').innerText = '';
    }

    this._totalQuantityElem.innerHTML = `${prepearedItemsList.length} items`;
    this._footerQuantityElem.innerHTML = `Subtotal (${prepearedItemsList.length} items)`;

    const sum = prepearedItemsList.reduce((acc, product) => {
      return acc + product.price * product.quantity;
    }, 0);

    this._totalPriceElem.innerHTML = `&dollar; ${sum
      .toFixed(2)
      .split('.')
      .join(',')}`;
  }
}
