import Swiper from 'swiper';
import 'swiper/css';
import { Manipulation, Pagination } from 'swiper/modules';
import swiperConfig from './config/swiper-config';
import generateSlide from './utils/generate-slide';
import ShoppingBag from './shopping-bag';

const swiper = new Swiper('.swiper', {
  ...swiperConfig,
  modules: [Pagination, Manipulation],
});

function handleAddToCard() {
  localStorage.setItem({});
}

function generateProductCard({ img, id, title, price }) {
  return `
    <div class="latest__item product-card">
      <div
        class="product-card__cover"
        style="
          background-image: url(${img});
        "
      >
        <div class="product-card__actions">
          <button class="product-card__action" data-product-action data-action-type="add-to-cart" data-product-id="${id}">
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

fetch('https://api.dev.cwe.su/api/promos/?populate=*')
  .then((response) => response.json())
  .then((result) =>
    swiper.appendSlide(
      result.data.map((item) =>
        generateSlide({
          img: item.desktopImage,
          title: item.product.title,
          price: item.product.price,
        })
      )
    )
  );

const latestProductsContainer = document.querySelector('.latest__items');

fetch('https://api.dev.cwe.su/api/products/?populate=*')
  .then((response) => response.json())
  .then(
    (result) =>
      (latestProductsContainer.innerHTML = result.data
        .slice(0, 6)
        .map((item) =>
          generateProductCard({
            img: item.image,
            title: item.title,
            id: item.id,
            price: item.price,
          })
        )
        .join(''))
  );

(new ShoppingBag({
  shoppingBagElemSelector: '.shopping-bag',
  desktopCartBtnSelector: '#cart-desktop',
  mobileCartBtnSelector: '#cart-mobile',
  closeBtnSelector: '#shopping-bag-close',
}))