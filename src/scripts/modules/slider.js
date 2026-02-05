import Swiper from 'swiper';
import 'swiper/css';
import { Autoplay, Manipulation, Pagination } from 'swiper/modules';

export class Slider {
  _baseConfig = {
    loop: true,
    autoplay: {
      delay: 5000,
    },
    pagination: {
      el: '.slider__control',
      bulletClass: 'slider__controller',
      bulletActiveClass: 'slider__controller--active',
      clickable: true,
      renderBullet: function (_, className) {
        return `<button class="${className}"></button>`;
      },
    },
  };

  async init() {
    const response = await fetch(
      'https://api.dev.cwe.su/api/promos/?populate=*'
    );
    const result = await response.json();

    new Swiper('.swiper', {
      ...this._baseConfig,
      modules: [Pagination, Manipulation, Autoplay],
    }).appendSlide(
      result.data.map((product) =>
        this._generateSlide({
          img: product.desktopImage,
          title: product.product.title,
          price: product.product.price,
        })
      )
    );
  }

  _generateSlide({ img, title, price }) {
    return `
      <div
        class="slider__item slide swiper-slide"
        style="background-image: url(${img})"
      >
        <h3 class="slide__title">${title}</h3>
        <span class="slide__price"> &dollar; ${price
          .toFixed(2)
          .split('.')
          .join(',')} </span>
        <button class="slide__action">View Product</button>
      </div>
    `;
  }
}
