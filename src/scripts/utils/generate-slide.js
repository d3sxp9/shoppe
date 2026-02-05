export default function generateSlide({ img, title, price }) {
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