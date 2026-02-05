export default class ShoppingBag {
  _shoppingBagElement;
  _desktopCartBtnElement;
  _mobileCartBtnElement;
  _closeBagBtnElement;

  constructor({
    shoppingBagElemSelector,
    desktopCartBtnSelector,
    mobileCartBtnSelector,
    closeBtnSelector,
  }) {
    try {
      this._shoppingBagElement = document.querySelector(
        shoppingBagElemSelector
      );
      this._desktopCartBtnElement = document.querySelector(
        desktopCartBtnSelector
      );
      this._mobileCartBtnElement = document.querySelector(
        mobileCartBtnSelector
      );
      this._closeBagBtnElement = document.querySelector(closeBtnSelector);
    } catch (error) {
      console.log(error);
    }

    this._init();
  }

  _init() {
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
  }

  _handleShowAction() {
    this._shoppingBagElement.dataset.state = 'open';
    document.body.style.overflow = 'hidden';
  }

  _handleHideAction() {
    this._shoppingBagElement.dataset.state = 'close';
    document.body.style.overflow = 'auto';
  }
}
