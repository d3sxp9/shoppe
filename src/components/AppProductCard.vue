<template>
  <div
    :class="[className, { 'product-card--disabled': disabled }]"
    class="product-card"
  >
    <div
      class="product-card__cover"
      :style="{ 'background-image': 'url(' + product.image + ')' }"
    >
      <div class="product-card__badge" v-if="!product.itemsInStock">
        Sold Out
      </div>
      <div class="product-card__badge" v-else-if="product.discountPercent">
        - {{ product.discountPercent }} &percnt;
      </div>
      <div class="product-card__actions">
        <button
          class="product-card__action"
          :class="{
            'product-card__action--active': isProductInCart,
          }"
          :disabled="!product.itemsInStock"
          @click="handleCartClick"
        >
          <svg width="25" height="25">
            <use xlink:href="@/assets/icons/primary-icons.svg#cart" />
          </svg>
        </button>
        <button
          class="product-card__action"
          @click="router.push(`/products/${product.documentId}`)"
        >
          <svg width="32" height="18">
            <use xlink:href="@/assets/icons/primary-icons.svg#eye" />
          </svg>
        </button>
        <button
          class="product-card__action"
          :class="{
            'product-card__action--active': isProductInFavorites,
          }"
          @click="favoritesStore.toggleFavorite(product.documentId)"
        >
          <svg width="25" height="23">
            <use xlink:href="@/assets/icons/primary-icons.svg#like" />
          </svg>
        </button>
      </div>
      <div class="product-card__overlay">
        <button class="product-card__overlay-btn" @click="handleCartClick">
          {{ isProductInCart ? 'Remove from cart' : 'Add to cart' }}
        </button>
      </div>
    </div>
    <RouterLink
      v-if="!disabled"
      :to="`/products/${product.documentId}`"
      class="product-card__title"
    >
      {{ product.title }}
    </RouterLink>
    <span v-else class="product-card__title">
      {{ product.title }}
    </span>
    <div class="product-card__price">
      <span
        class="product-card__price-primary"
        :class="{
          'product-card__price-primary--crossed': product.discountPercent,
        }"
      >
        &dollar; {{ rawPrice }}
      </span>
      <span
        class="product-card__price-discounted"
        v-if="product.discountPercent"
      >
        &dollar; {{ discountedPrice }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { useCartStore } from '@/state/useCartStore';
import { useFavoritesStore } from '@/state/useFavoritesStore';

const router = useRouter();
const cartStore = useCartStore();
const favoritesStore = useFavoritesStore();

const { product, className, disabled } = defineProps({
  product: Object,
  className: String,
  disabled: Boolean,
});

const isProductInCart = computed(() =>
  cartStore.isInCart({ documentId: product.documentId }),
);

const isProductInFavorites = computed(() =>
  favoritesStore.isInFavorites(product.documentId),
);

const rawPrice = computed(() => product.price.toFixed(2).split('.').join(','));

const discountedPrice = computed(() =>
  (product.price - product.price * ((product.discountPercent || 0) / 100))
    .toFixed(2)
    .split('.')
    .join(','),
);

function handleCartClick() {
  isProductInCart.value
    ? cartStore.removeFromCart({ documentId: product.documentId })
    : cartStore.addToCart({
        documentId: product.documentId,
        productName: product.title,
      });
}
</script>

<style lang="scss">
.product-card {
  &__cover {
    aspect-ratio: 1 / 1;
    border-radius: 8px;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    margin-bottom: 24px;
    position: relative;
    overflow: hidden;
  }

  &__badge {
    position: absolute;
    @include body-sm;
    color: $clr-white;
    background-color: $clr-accent;
    padding: 2px 8px;
    border-radius: 4px;
    left: 16px;
    top: 16px;
    z-index: 10;
  }

  &__actions {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #ffffff99;
    opacity: 0;
    transition: opacity 0.2s ease-in-out;
  }

  &__action {
    color: $clr-black;
    transition: color 0.2s ease-in-out;

    &:not(:last-child) {
      margin-right: 30px;
    }

    &--active {
      color: $clr-accent;
    }

    &:disabled {
      color: $clr-gray;
      cursor: not-allowed;
    }
  }

  &__overlay {
    height: 100%;
    flex-direction: column;
    justify-content: end;
    display: none;

    &-btn {
      font-weight: $fw-bold;
      text-transform: uppercase;
      font-size: 8px;
      text-align: center;
      background-color: $clr-light-gray;
      width: 100%;
      padding-top: 11px;
      padding-bottom: 11px;
    }
  }

  &__title {
    @include heading-3;

    & {
      display: block;
      margin-bottom: 16px;
      color: $clr-black;
    }
  }

  &__price {
    @include heading-4;

    & {
      display: flex;
      align-items: center;
      justify-content: start;
    }

    &-primary {
      color: $clr-accent;

      &--crossed {
        color: $clr-gray;
        text-decoration: line-through;
        margin-right: 10px;
      }
    }

    &-discounted {
      color: $clr-accent;
    }
  }

  &:hover {
    .product-card__actions {
      opacity: 1;
    }
  }

  &--disabled {
    opacity: .5;

    .product-card__actions {
      display: none;
    }

    .product-card__title {
      cursor: default;
    }
  }
}

@media (max-width: $bp-mobile) {
  .product-card {
    &__cover {
      margin-bottom: 6px;
    }

    &__badge {
      left: 4px;
      top: 4px;
    }

    &__actions {
      display: none;
    }

    &__overlay {
      display: flex;
    }

    &__title {
      margin-bottom: 4px;
    }

    &__price {
      font-size: 12px;
      font-weight: $fw-regular;
    }
  }
}
</style>
