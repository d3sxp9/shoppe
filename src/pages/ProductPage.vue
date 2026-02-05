<template>
  <main class="product">
    <div
      class="product__container container"
      v-if="productData && !isProductDataLoading"
    >
      <div class="product__info">
        <AppImagesGallery
          class-name="product__images-gallery"
          :images="productImages"
        />
        <AppProductInfo
          class-name="product__primary-info"
          :product-data="productData"
          :average-rating="averageRating"
        />
      </div>
      <AppProductInfoTabs 
        class-name="product__additional-info"
        :product-data="productData"  
      />
      <div class="product__similar-items" v-if="!isProductDataLoading">
        <AppProductCard
          v-for="product in similarItems"
          :key="product.documentId"
          :product="product"
          @get-details="handleGetDetails(product.documentId)"
        />
      </div>
    </div>
  </main>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router';
import { useProductDetails } from '@/composables/useProductDetails';
import AppImagesGallery from '@/components/AppImagesGallery.vue';
import AppProductInfo from '@/components/AppProductInfo.vue';
import AppProductInfoTabs from '@/components/AppProductInfoTabs.vue';
import AppProductCard from '@/components/AppProductCard.vue';

const route = useRoute();
const router = useRouter();
const documentId = route.params.id;

const {
  productData,
  productImages,
  averageRating,
  similarItems,
  isProductDataLoading,
} = useProductDetails({
  documentId,
});

function handleAddToCart(documentId) {

}

function handleToggleIsFavorite(documentId) {

}

function handleAddReview(formData) {

}

function handleGetDetails(documentId) {
  router.push(`/products/${documentId}`);
}
</script>

<style lang="scss">
.product {
  &__container {
    padding-top: 128px;
    padding-bottom: 250px;
  }

  &__info {
    display: flex;
    margin-bottom: 123px;
  }

  &__images-gallery {
    margin-right: 62px;
  }

  &__additional-info {
    margin-bottom: 96px;
  }

  &__similar-items {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    column-gap: 54px;
  }
}
</style>
