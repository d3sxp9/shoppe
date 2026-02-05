import Swiper from 'swiper';
import 'swiper/css';
import { Manipulation, Pagination } from 'swiper/modules';

const swiper = new Swiper('.swiper', {
  loop: true,
  pagination: {
    el: '.slider__control',
    bulletClass: 'slider__controller',
    bulletActiveClass: 'slider__controller--active',
    clickable: true,
    renderBullet: function (_, className) {
      return `<button class="${className}"></button>`;
    },
  },
  modules: [Pagination, Manipulation],
});

function generateSlide({ img, title, price }) {
  return `
    <div
      class="slider__item slide swiper-slide"
      style="background-image: url(${img})"
    >
      <h3 class="slide__title">${title}</h3>
      <span class="slide__price"> &dollar; ${price.toFixed(2).split('.').join(',')} </span>
      <button class="slide__action">View Product</button>
    </div>
  `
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
