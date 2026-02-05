<template>
  <main class="product">
    <div
      class="product__container container"
      v-if="productInfo && !isProductLoading"
    >
      <div class="product__info">
        <div class="product__images">
          <div class="product__thumbnails">
            <img
              class="product__thumbnail"
              v-for="(url, index) of imagesState.thumbnails"
              :key="url"
              :src="url"
              alt="product picture"
              @click="handleChangeImage(index)"
            />
          </div>
          <img
            class="product__cover"
            :src="imagesState.mainImage"
            alt="product picture"
          />
        </div>
        <div class="product__description main-description">
          <span class="main-description__title">{{ productInfo.title }}</span>
          <span class="main-description__price">
            &dollar; {{ productInfo.price.toFixed(2).split('.').join(',') }}
          </span>
          <div class="main-description__inner-wrapper">
            <div class="main-description__rating">
              <span class="main-description__rating-stars">
                <StarIcon
                  class="main-description__rating-star"
                  v-for="(item, index) in 5"
                  :key="item"
                  :state="getStarState(index)"
                />
              </span>
              <span class="main-description__rating-info">
                {{ productInfo.reviews.length }} customer review
              </span>
            </div>
            <div class="main-description__about">
              <span>{{ productInfo.description }}</span>
            </div>
            <div class="main-description__actions">
              <CounterUi
                class="main-description__actions-counter"
                v-model="addToCartQuantity"
              />
              <ButtonUi full-width size="md" @click="handleAddToCart">
                Add to cart
              </ButtonUi>
            </div>
          </div>
          <div class="main-description__favorite">
            <button
              class="main-description__favorite-btn"
              :class="{ 'main-description__favorite-btn--active': isFavorite }"
              @click="handleAddToFavorite"
            >
              <svg width="20" height="18">
                <use xlink:href="@/assets/icons/primary-icons.svg#favorite" />
              </svg>
            </button>
          </div>
          <div class="main-description__specifications">
            <ul class="main-description__specifications-items">
              <li class="main-description__specifications-item">
                <span>SKU:</span> {{ productInfo.SKU }}
              </li>
              <li class="main-description__specifications-item">
                <span>Categories:</span>
                {{
                  productInfo.categories.length > 0
                    ? productInfo.categories.join(', ')
                    : 'No categories*'
                }}
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="product__additional-info info-tabs">
        <div class="info-tabs__controls">
          <button
            class="info-tabs__controls-item"
            :class="{
              'info-tabs__controls-item--active': activeTab === 'description',
            }"
            @click="activeTab = 'description'"
          >
            Description
          </button>
          <button
            class="info-tabs__controls-item"
            :class="{
              'info-tabs__controls-item--active': activeTab === 'information',
            }"
            @click="activeTab = 'information'"
          >
            Aditional infromation
          </button>
          <button
            class="info-tabs__controls-item"
            :class="{
              'info-tabs__controls-item--active': activeTab === 'reviews',
            }"
            @click="activeTab = 'reviews'"
          >
            Reviews({{ productInfo.reviews.length }})
          </button>
        </div>
        <div class="info-tabs__contents">
          <div
            class="info-tabs__contents-item description-content"
            v-show="activeTab === 'description'"
          >
            <p class="description-content__paragraph">
              {{ productInfo.description }}
            </p>
          </div>
          <div
            class="info-tabs__contents-item information-content"
            v-show="activeTab === 'information'"
          >
            <ul class="information-content__items">
              <li class="information-content__item">
                <span>Weight:</span>
                {{ productInfo.weight }} kg
              </li>
              <li class="information-content__item">
                <span>Dimensions:</span>
                {{ productInfo.dimensions }} cm
              </li>
              <li class="information-content__item">
                <span>Colours:</span>
                {{ productInfo.color }}
              </li>
              <li class="information-content__item">
                <span>Material:</span>
                {{ productInfo.material }}
              </li>
            </ul>
          </div>
          <div
            class="info-tabs__contents-item reviews-content"
            v-show="activeTab === 'reviews'"
          >
            <div class="reviews-content__reviews-block">
              <h4 class="reviews-content__reviews-title">
                {{ productInfo.reviews.length }} Reviews for
                {{ productInfo.title }}
              </h4>
              <div class="reviews-content__reviews-list">
                <div
                  class="reviews-content__reviews-item review"
                  v-for="review in productInfo.reviews"
                  :key="review.id"
                >
                  <h4 class="review__author">{{ review.author }}</h4>
                  <div class="review__rating">
                    <StarIcon
                      class="review__rating-star"
                      v-for="item in 5"
                      :key="item"
                      :state="item > review.rate ? 'empty' : 'filled'"
                    />
                  </div>
                  <p class="review__text">{{ review.text }}</p>
                </div>
              </div>
            </div>
            <form class="reviews-content__add-review review-form">
              <h4 class="review-form__title">Add a Review</h4>
              <p class="review-form__note">Required Fields Are Markered *</p>
              <div
                class="review-form__text-input"
                :class="{ 'review-form__text-input--dirty': reviewForm.review }"
              >
                <label for="review">Your Review*</label>
                <input type="text" id="review" v-model="reviewForm.review" />
              </div>
              <div 
                class="review-form__text-input"
                :class="{ 'review-form__text-input--dirty': reviewForm.name }"
              >
                <label for="name">Enter your name*</label>
                <input type="text" id="name" v-model="reviewForm.name" />
              </div>
              <div class="review-form__checkbox-input">
                <input
                  type="checkbox"
                  id="remember"
                  v-model="reviewForm.remember"
                />
                <label for="remember">
                  Save my name, and website in this browser for the next time I
                  comment
                </label>
              </div>
              <div class="review-form__rating-input">
                <span>Your Rating*</span>
                <RatingUi v-model="reviewForm.rating" />
              </div>
              <ButtonUi
                class-name="review-form__button"
                size="md"
                filled
                @click="handleFormSubmit"
              >
                Submit
              </ButtonUi>
            </form>
          </div>
        </div>
      </div>
      <div class="product__similar-items" v-if="!isProductLoading">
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
import { computed, ref, toRaw, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useProductDetails } from '@/composables/useProductDetails';
import AppProductCard from '@/components/AppProductCard.vue';
import StarIcon from '@/ui/StarIcon.vue';
import RatingUi from '@/ui/RatingUi.vue';
import CounterUi from '@/ui/CounterUi.vue';
import ButtonUi from '@/ui/ButtonUi.vue';

const route = useRoute();
const router = useRouter();
const documentId = route.params.id;

const { productInfo, similarItems, isProductLoading } = useProductDetails({
  documentId,
});
const activeTab = ref('description');
const reviewForm = ref({
  review: '',
  name: '',
  remember: false,
  rating: 0,
});
const addToCartQuantity = ref(1);
const isFavorite = ref(false);

const imagesState = ref({
  mainImage: null,
  thumbnails: [],
});

watch(productInfo, (productData) => {
  imagesState.value.mainImage = productData.image;
  imagesState.value.thumbnails = Object.values(
    productData.additionalImages.additionalImages[0],
  );
});

function handleChangeImage(index) {
  imagesState.value.mainImage = imagesState.value.thumbnails.splice(
    index,
    1,
    imagesState.value.mainImage,
  )[0];
}

function handleGetDetails(documentId) {
  router.push(`/products/${documentId}`);
}

function handleAddToCart() {
  console.log(addToCartQuantity.value);
}

function handleFormSubmit() {
  console.log(toRaw(reviewForm.value));
}

function handleAddToFavorite() {
  isFavorite.value = !isFavorite.value;
}

const avgRating = computed(() => {
  const reviews = productInfo.value?.reviews;

  if (!reviews || !reviews.length) return 0;

  const sum = reviews.reduce((acc, review) => acc + review.rate, 0);
  const rawRes = sum / reviews.length;

  return Math.round(rawRes * 2) / 2;
});

function getStarState(index) {
  if (index + 1 <= avgRating.value) return 'filled';
  if (index < avgRating.value && avgRating.value < index + 1) return 'half';
  return 'empty';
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

  &__images {
    display: flex;
    margin-right: 62px;
  }

  &__thumbnails {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-right: 39px;
  }

  &__thumbnail {
    width: 120px;
    height: 120px;
    object-fit: cover;
    object-position: center;
    border-radius: 8px;
    cursor: pointer;
  }

  &__cover {
    width: 540px;
    height: 600px;
    object-fit: cover;
    object-position: center;
    border-radius: 8px;
  }

  .main-description {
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

  .info-tabs {
    margin-bottom: 96px;

    &__controls {
      border-bottom: 1px solid $clr-gray;

      &-item {
        @include heading-3;

        & {
          color: $clr-dark-gray;
          padding-bottom: 34px;
          margin-bottom: -1px;
        }

        &--active {
          color: $clr-black;
          border-bottom: 1px solid $clr-black;
        }

        &:not(:last-child) {
          margin-right: 96px;
        }
      }
    }

    &__contents-item {
      padding-top: 39px;
    }

    .description-content {
      &__paragraph {
        @include heading-5;
        color: $clr-dark-gray;
      }
    }

    .information-content {
      &__item {
        @include heading-5;
        color: $clr-dark-gray;

        span {
          color: $clr-black;
          margin-right: 10px;
        }

        &:not(:last-child) {
          margin-bottom: 5px;
        }
      }
    }

    .reviews-content {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      column-gap: 87px;

      &__reviews-title {
        @include heading-3;
        & {
          margin-bottom: 76px;
        }
      }

      .review {
        &:not(:first-child) {
          margin-top: 24px;
        }

        &:not(:last-child) {
          padding-bottom: 39px;
          border-bottom: 1px solid $clr-gray;
        }

        &__author {
          @include heading-3;
          & {
            margin-bottom: 16px;
          }
        }

        &__rating {
          margin-bottom: 24px;

          &-star {
            &:not(:last-child) {
              margin-right: 10px;
            }
          }
        }

        &__text {
          @include heading-5;
          color: $clr-dark-gray;
        }
      }

      .review-form {

        &__title {
          @include heading-3;
          & {
            margin-bottom: 11px;
          }
        }

        &__note {
          @include body-md;
          color: $clr-dark-gray;
          & {
            margin-bottom: 31px;
          }
        }

        &__text-input {
          padding-top: 15px;
          position: relative;
          margin-bottom: 31px;

          label {
            @include body-md;
            color: $clr-dark-gray;
            display: block;
            position: absolute;
            bottom: 13px;
            left: 0;
            transition: all .2s ease-in-out;
            z-index: -1;
          }

          input {
            @include heading-5;
            box-sizing: border-box;
            display: block;
            padding-top: 5px;
            padding-bottom: 10px;
            width: 100%;
            border-bottom: 1px solid $clr-gray;
          }

          &:has(input:focus),
          &--dirty {
            label {
              bottom: 42px;
            }
          }
        }

        &__checkbox-input {
          display: flex;
          align-items: center;
          justify-content: start;
          margin-bottom: 46px;

          input {
            width: 18px;
            height: 18px;
            box-sizing: border-box;
            border: 1px solid $clr-black;
            margin-right: 8px;
            position: relative;

            &::after {
              content: '';
              position: absolute;
              left: 3px;
              top: 3px;
              width: 10px;
              height: 10px;
              background-color: $clr-black;
              display: none;
            }

            &:checked {
              &::after {
                display: block;
              }
            }
          }

          label {
            @include body-sm;
            color: $clr-dark-gray;
          }
        }

        &__rating-input {
          margin-bottom: 46px;

          span {
            @include body-md;
            color: $clr-dark-gray;
            margin-bottom: 13px;
            display: block;
          }
        }
      }
    }
  }

  &__similar-items {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    column-gap: 54px;
  }
}
</style>