<template>
  <div 
    :class="className" 
    class="product-info"
    v-if="productData"
  >
    <span class="product-info__title">{{ productData.title }}</span>
    <span class="product-info__price">
      &dollar; {{ productData.price.toFixed(2).split('.').join(',') }}
    </span>
    <div class="product-info__inner-wrapper">
      <div class="product-info__rating">
        <span class="product-info__rating-stars">
          <StarIcon
            class="product-info__rating-star"
            v-for="(item, index) in 5"
            :key="item"
            :state="getStarState(index)"
          />
        </span>
        <span class="product-info__rating-info">
          {{ productData.reviews.length }} customer review
        </span>
      </div>
      <div class="product-info__about">
        <span>{{ productData.description }}</span>
      </div>
      <div class="product-info__actions">
        <CounterUi
          class="product-info__actions-counter"
          v-model="productCount"
        />
        <ButtonUi
          full-width
          size="md"
          @click="emit('addToCart', productCount)"
        >
          Add to cart
        </ButtonUi>
      </div>
    </div>
    <div class="product-info__favorite">
      <button
        class="product-info__favorite-btn"
        :class="{ 'product-info__favorite-btn--active': isFavorite }"
        @click="emit('toggleFavorite')"
      >
        <svg width="20" height="18">
          <use xlink:href="@/assets/icons/primary-icons.svg#favorite" />
        </svg>
      </button>
    </div>
    <div class="product-info__specifications">
      <ul class="product-info__specifications-items">
        <li class="product-info__specifications-item">
          <span>SKU:</span> {{ productData.SKU }}
        </li>
        <li class="product-info__specifications-item">
          <span>Categories:</span>
          {{
            productData.categories.length > 0
              ? productData.categories.join(', ')
              : 'No categories*'
          }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import StarIcon from '@/ui/StarIcon.vue';
import CounterUi from '@/ui/CounterUi.vue';
import ButtonUi from '@/ui/ButtonUi.vue';

const { productData, averageRating, className } = defineProps({
  productData: Object,
  averageRating: Number,
  className: String,
})

const emit = defineEmits(['addToCart', 'toggleFavorite']);

const productCount = ref(1);
const isFavorite = ref(false);

function getStarState(index) {
  if (index + 1 <= averageRating) return 'filled';
  if (index < averageRating && averageRating < index + 1) return 'half';
  return 'empty';
}
</script>

<style lang="scss">
.product-info {
  display: flex;
  flex-direction: column;

  &__title {
    @include heading-2;
    & {
      margin-bottom: 23px;
    }
  }

  &__price {
    @include heading-4;
    color: $clr-accent;
  }

  &__inner-wrapper {
    display: flex;
    flex-direction: column;
    margin: auto 0;
  }

  &__rating {
    display: flex;
    align-items: center;
    justify-content: start;
    margin-bottom: 23px;

    &-stars {
      display: flex;
      align-items: center;
      justify-content: start;
      margin-right: 24px;
    }

    &-star {
      &:not(:last-child) {
        margin-right: 10px;
      }
    }

    &-info {
      @include heading-5;
      color: $clr-dark-gray;
    }
  }

  &__about {
    margin-bottom: 48px;

    span {
      @include heading-5;
      color: $clr-dark-gray;
    }
  }

  &__actions {
    display: flex;

    &-counter {
      margin-right: 23px;
    }
  }

  &__favorite {
    margin-bottom: 38px;

    &-btn {
      color: $clr-dark-gray;
      transition: color 0.2s ease-in-out;

      &--active {
        color: $clr-black;
      }
    }
  }

  &__specifications {
    &-items {
      @include heading-5;
    }

    &-item {
      color: $clr-dark-gray;

      span {
        color: $clr-black;
        margin-right: 12px;
      }
    }
  }
}
</style>
