<template>
  <div :class="className" class="product-info">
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
      <div
        class="product-info__about"
        :class="{
          'product-info__about--open': windowWidth <= 576 && isAboutOpen,
        }"
      >
        <span>{{ productData.description }}</span>
        <button v-if="windowWidth <= 576" @click="isAboutOpen = !isAboutOpen">
          View {{ windowWidth <= 576 && isAboutOpen ? 'less' : 'more' }}
          <svg width="8" height="5">
            <use xlink:href="@/assets/icons/primary-icons.svg#chevron-down" />
          </svg>
        </button>
      </div>
      <div class="product-info__actions">
        <CounterUi
          v-if="windowWidth > 576"
          class="product-info__actions-counter"
          v-model="quantityBinding"
          :max-value="productData.itemsInStock"
        />
        <ButtonUi
          full-width
          :size="windowWidth > 576 ? 'md' : 'sm'"
          @click="handleAddToCart"
          :disabled="localProductQuantity > productData.itemsInStock"
        >
          {{
            cartStore.isInCart({ documentId: productData.documentId })
              ? 'Remove from cart'
              : 'Add to cart'
          }}
        </ButtonUi>
      </div>
    </div>
    <div
      v-if="windowWidth > 576"  
      class="product-info__favorite"
    >
      <button
        class="product-info__favorite-btn"
        :class="{
          'product-info__favorite-btn--active':
            favoritesStore.favorites.includes(productData.documentId),
        }"
        @click="favoritesStore.toggleFavorite(productData.documentId)"
      >
        <svg width="20" height="18">
          <use xlink:href="@/assets/icons/primary-icons.svg#favorite" />
        </svg>
      </button>
    </div>
    <div
      v-if="windowWidth > 576"  
      class="product-info__specifications"
    >
      <ul class="product-info__specifications-items">
        <li class="product-info__specifications-item">
          <span>SKU:</span> {{ productData.SKU }}
        </li>
        <li class="product-info__specifications-item">
          <span>Categories:</span>
          {{
            productData.categories.length > 0
              ? productData.categories.map((item) => item.value).join(', ')
              : 'No categories*'
          }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import StarIcon from '@/ui/StarIcon.vue';
import CounterUi from '@/ui/CounterUi.vue';
import ButtonUi from '@/ui/ButtonUi.vue';
import { useFavoritesStore } from '@/state/useFavoritesStore';
import { useCartStore } from '@/state/useCartStore';

const { productData, averageRating, windowWidth, className } = defineProps({
  productData: Object,
  averageRating: Number,
  windowWidth: Number,
  className: String,
});

const favoritesStore = useFavoritesStore();
const cartStore = useCartStore();

const localProductQuantity = ref(1);
const isAboutOpen = ref(false);

function getStarState(index) {
  if (index + 1 <= averageRating) return 'filled';
  if (index < averageRating && averageRating < index + 1) return 'half';
  return 'empty';
}

const quantityBinding = computed({
  get() {
    return cartStore.isInCart({ documentId: productData.documentId })
      ? cartStore.cart.find(
          (item) => item.documentId === productData.documentId,
        ).quantity
      : localProductQuantity.value;
  },
  set(value) {
    cartStore.isInCart({ documentId: productData.documentId })
      ? cartStore.setQuantity({
          documentId: productData.documentId,
          value,
        })
      : (localProductQuantity.value = value);
  },
});

function handleAddToCart() {
  if (cartStore.isInCart({ documentId: productData.documentId })) {
    windowWidth <= 576
      ? (localProductQuantity.value = 1)
      : (localProductQuantity.value = cartStore.cart.find(
          (item) => item.documentId === productData.documentId,
        ).quantity);
    cartStore.removeFromCart({ documentId: productData.documentId });
  } else {
    cartStore.addToCart({
      documentId: productData.documentId,
      productName: productData.title,
      quantity: localProductQuantity.value,
    });
  }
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

@media (max-width: $bp-lg) {
  .product-info {
    &__price {
      margin-bottom: 23px;
    }

    &__inner-wrapper {
      display: block;
      margin: 0;
    }

    &__about {
      margin-bottom: 23px;
    }

    &__actions {
      margin-bottom: 23px;
    }

    &__favorite {
      margin-bottom: 23px;
    }
  }
}

@media (max-width: $bp-mobile) {
  .product-info {
    &__rating {
      display: none;
    }

    &__inner-wrapper {
      display: flex;
      flex-direction: column-reverse;
    }

    &__about {
      span {
        @include body-sm;

        & {
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          line-clamp: 2;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-bottom: 6px;
        }
      }

      &--open {
        span {
          display: inline-block;
        }

        button {
          svg {
            rotate: 180deg;
          }
        }
      }

      button {
        @include body-sm;

        & {
          color: $clr-accent;
          display: flex;
          align-items: center;
          justify-content: start;
        }

        svg {
          margin-left: 5px;
        }
      }
    }
  }
}
</style>
