<template>
  <section class="slider">
    <Swiper
      v-if="!isSlidesLoading"
      class="slider__container container"
      :modules="[Manipulation, Pagination, Autoplay]"
      loop
      :autoplay="{ delay: 5000 }"
      :pagination="paginationConfig"
    >
      <SwiperSlide
        v-for="slide in slidesData"
        :key="slide.id"
        class="slider__item slide"
        :style="{ 'background-image': 'url(' + slide.desktopImage + ')' }"
      >
        <h3 class="slide__title">{{ slide.product.title }}</h3>
        <span class="slide__price">
          &dollar; {{ slide.product.price.toFixed(2).split('.').join(',') }}
        </span>
        <ButtonUi
          :size="windowWidth > 576 ? 'lg' : 'sm'"
          white
          @click="router.push(`/products/${slide.product.documentId}`)"
        >
          View Product
        </ButtonUi>
      </SwiperSlide>
      <div class="slider__control"></div>
    </Swiper>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Manipulation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import ButtonUi from '@/ui/ButtonUi.vue';
import { useWindowSize } from '@/composables/useWindowSize';

const { slidesData, isSlidesLoading } = defineProps({
  slidesData: Array,
  isSlidesLoading: Boolean,
})

const { windowWidth } = useWindowSize();

const paginationConfig = {
  el: '.slider__control',
  bulletClass: 'slider__controller',
  bulletActiveClass: 'slider__controller--active',
  clickable: true,
  renderBullet: function (_, className) {
    return `<button class="${className}"></button>`;
  },
};

const router = useRouter();
</script>

<style lang="scss">
.swiper-wrapper {
  height: 646px;
}

.slider {
  margin-top: -1px;

  &__container {
    position: relative;
  }

  &__control {
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 18px;
    bottom: 23px;
    width: 100%;
    z-index: 10;
  }

  &__controller {
    width: 7px;
    height: 7px;
    background-color: $clr-white;
    border: 1px solid $clr-white;
    border-radius: 50%;
    display: block;
    flex: none;
    transition: all 0.2s ease-in-out;

    &--active {
      width: 16px;
      height: 16px;
      background-color: transparent;
    }

    &:not(:last-child) {
      margin-right: 14px;
    }
  }

  .slide {
    width: 100%;
    height: 100%;
    background-position: top;
    background-size: cover;
    background-repeat: no-repeat;
    padding: 0 39px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: start;
    box-sizing: border-box;

    &__title {
      @include heading-1;

      & {
        color: $clr-white;
        width: fit-content;
        margin-bottom: 16px;
      }
    }

    &__price {
      @include heading-2;

      & {
        color: $clr-white;
        display: block;
        width: fit-content;
        margin-bottom: 48px;
      }
    }

    &__action {
      @include btn-lg-transparent;
    }
  }
}

@media (max-width: $bp-mobile) {
  .swiper-wrapper {
    height: 354px;
  }

  .slider {
    margin-top: 0;
    border-radius: 8px;
    overflow: hidden;

    &__control {
      bottom: 8px;
    }

    &__controller {
      width: 4px;
      height: 4px;

      &--active {
        width: 9px;
        height: 9px;
      }

      &:not(:last-child) {
        margin-right: 6px;
      }
    }

    .slide {
      padding: 26px 8px;
      justify-content: end;
      background-position: top right;

      &__title {
        margin-bottom: 3px;
      }

      &__price {
        margin-bottom: 10px;
      }
    }
  }
}
</style>
