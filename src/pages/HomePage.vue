<template>
  <AppSlider 
    :slides-data="slidesData"
    :is-slides-loading="isSlidesLoading"
  />
  <section class="latest">
    <div class="latest__container container">
      <div class="latest__header">
        <h2 class="latest__title">Shop The Latest</h2>
        <RouterLink to="/products" class="latest__link">View All</RouterLink>
      </div>
      <div class="latest__items" v-if="!isProductsLoading && productsData !== null">
        <AppProductCard
          v-for="product in productsData"
          :key="product.documentId"
          :product="product"
          @get-details="handleGetDetails(product.documentId)"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router';
import AppSlider from '../components/AppSlider.vue';
import AppProductCard from '../components/AppProductCard.vue';
import { useSlidesData } from '../composables/useSlidesData';
import { useLatestData } from '../composables/useLatestData';

const { slidesData, isSlidesLoading } = useSlidesData();
const { productsData, isProductsLoading } = useLatestData();

const router = useRouter();

function handleGetDetails(documentId) {
  router.push(`/products/${documentId}`);
}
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
