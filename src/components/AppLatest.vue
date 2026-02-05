<template>
  <section class="latest">
    <div class="latest__container container">
      <div class="latest__header">
        <h2 class="latest__title">Shop The Latest</h2>
        <RouterLink to="/catalog" class="latest__link">View All</RouterLink>
      </div>
      <div class="latest__items" v-if="!isCatalogLoading">
        <AppProductCard
          v-for="product in catalogData"
          :key="product.id"
          :product-image="product.image"
          :product-title="product.title"
          :product-price="product.price"
          :product-discount="product.discountPercent"
          :product-quantity="product.itemsInStock"
        />
      </div>
      <div v-else>
        <span>Loading...</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import AppProductCard from './AppProductCard.vue';

const { catalogData, isCatalogLoading } = defineProps({
  catalogData: Array,
  isCatalogLoading: Boolean,
});
</script>

<style lang="scss">
.latest {
  &__container {
    padding-top: 64px;
    padding-bottom: 250px;
  }

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 39px;
  }

  &__title {
    @include heading-1;
  }

  &__link {
    @include delails-link;
  }

  &__items {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    column-gap: 54px;
    row-gap: 86px;
  }
}

@media (max-width: $bp-lg) {
  .latest {
    &__items {
      column-gap: 16px;
      row-gap: 24px;
    }
  }
}

@media (max-width: $bp-tablet) {
  .latest {
    &__items {
      grid-template-columns: repeat(2, 1fr);
      column-gap: 54px;
      row-gap: 86px;
    }
  }
}

@media (max-width: $bp-mobile) {
  .latest {
    &__container {
      padding-top: 21px;
      padding-bottom: 94px;
    }

    &__header {
      margin-bottom: 13px;
    }

    &__link {
      font-size: 14px;
      font-weight: $fw-regular;
    }

    &__items {
      column-gap: 16px;
      row-gap: 24px;
    }
  }
}
</style>
