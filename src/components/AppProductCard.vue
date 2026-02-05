<template>
  <div class="product-card">
    <div
      class="product-card__cover"
      :style="{ 'background-image': 'url(' + productImage + ')' }"
    >
      <div class="product-card__badge" v-if="productQuantity === 0">
        Sold Out
      </div>
      <div class="product-card__badge" v-else-if="productDiscount > 0">
        - {{ productDiscount }} &percnt;
      </div>
      <div class="product-card__actions">
        <button class="product-card__action">
          <svg width="25" height="25">
            <use xlink:href="@/assets/icons/primary-icons.svg#cart" />
          </svg>
        </button>
        <button class="product-card__action" data-product-action>
          <svg width="32" height="18">
            <use xlink:href="@/assets/icons/primary-icons.svg#eye" />
          </svg>
        </button>
        <button class="product-card__action" data-product-action>
          <svg width="25" height="23">
            <use xlink:href="@/assets/icons/primary-icons.svg#like" />
          </svg>
        </button>
      </div>
    </div>
    <a href="#" class="product-card__title">{{ productTitle }}</a>
    <span class="product-card__price">
      &dollar; {{ productPrice.toFixed(2).split('.').join(',') }}
    </span>
  </div>
</template>

<script setup>
const {
  productImage,
  productTitle,
  productPrice,
  productDiscount,
  productQuantity,
} = defineProps({
  productImage: String,
  productTitle: String,
  productPrice: Number,
  productDiscount: Number,
  productQuantity: Number,
});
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

    &[data-product-in-cart] {
      color: $clr-accent;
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
    color: $clr-accent;
  }

  &:hover {
    .product-card__actions {
      opacity: 1;
    }
  }
}

@media (max-width: $bp-mobile) {
  .product-card {
    &__cover {
      margin-bottom: 6px;
    }

    &__actions {
      display: none;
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
