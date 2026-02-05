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
          :window-width="windowWidth"
        />
      </div>
      <AppProductInfoTabs
        v-if="windowWidth > 576"
        class-name="product__additional-info"
        :product-data="productData"
      />
      <AppProductInfoTabsMobile
        v-else
        class-name="product__additional-info"
        :product-data="productData"
      />
      <div class="product__similar" v-if="!isProductDataLoading">
        <h4 class="product__similar-title">Similar Items</h4>
        <div class="product__similar-cards">
          <AppProductCard
            class-name="product__similar-card"
            v-for="product in similarItems"
            :key="product.documentId"
            :product="product"
            @get-details="handleGetDetails(product.documentId)"
          />
        </div>
      </div>
      <RouterLink class="product__bottom-link" to="/products">
        <span>Continue shopping</span>
        <svg width="10" height="6">
          <use xlink:href="@/assets/icons/primary-icons.svg#chevron-down" />
        </svg>
      </RouterLink>
    </div>
  </main>
</template>

<script setup>
import { useRoute, useRouter, RouterLink } from 'vue-router';
import { useProductDetails } from '@/composables/useProductDetails';
import { useWindowSize } from '@/composables/useWindowSize';
import AppImagesGallery from '@/components/AppImagesGallery.vue';
import AppProductInfo from '@/components/AppProductInfo.vue';
import AppProductInfoTabs from '@/components/AppProductInfoTabs.vue';
import AppProductInfoTabsMobile from '@/components/AppProductInfoTabsMobile.vue';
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

const { windowWidth } = useWindowSize();

// function handleAddReview(formData) {}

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

  &__similar {
    &-title {
      @include heading-2;

      & {
        margin-bottom: 47px;
      }
    }

    &-cards {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      column-gap: 54px;
    }
  }

  &__bottom-link {
    display: none;
  }
}

@media (max-width: $bp-xl) {
  .product {
    &__images-gallery {
      margin-right: 31px;
    }
  }
}

@media (max-width: $bp-lg) {
  .product {
    &__info {
      flex-direction: column;
      margin-bottom: 62px;
    }

    &__images-gallery {
      margin-right: 0;
      margin-bottom: 31px;
    }
  }
}

@media (max-width: $bp-mobile) {
  .product {
    &__container {
      padding-top: 0;
      padding-bottom: 25px;
    }

    &__info {
      border-bottom: 1px solid $clr-gray;
      margin-bottom: 0;
    }

    &__images-gallery {
      margin-bottom: 40px;
    }

    &__additional-info {
      margin-bottom: 0;
      border-bottom: 1px solid $clr-gray;
    }

    &__similar {
      padding-top: 21px;
      margin-bottom: 39px;

      &-title {
        @include heading-5;

        & {
          margin-bottom: 13px;
        }
      }

      &-cards {
        column-gap: 12px;
        grid-template-columns: repeat(3, minmax(136px, 1fr));
        overflow-x: scroll;
      }
    }

    &__bottom-link {
      @include body-sm;

      & {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      span {
        color: $clr-accent;
      }

      svg {
        rotate: -90deg;
      }
    }
  }
}
</style>
