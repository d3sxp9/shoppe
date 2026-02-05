const swiperConfig = {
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
}

export default swiperConfig;