<template>
  <div :class="className" class="information-tabs">
    <div class="information-tabs__controls">
      <button
        class="information-tabs__control"
        :class="{
          'information-tabs__control--active':
            activeTab === TAB_NAMES.DESCRIPTION,
        }"
        @click="activeTab = TAB_NAMES.DESCRIPTION"
      >
        Description
      </button>
      <button
        class="information-tabs__control"
        :class="{
          'information-tabs__control--active':
            activeTab === TAB_NAMES.INFORMATION,
        }"
        @click="activeTab = TAB_NAMES.INFORMATION"
      >
        Aditional infromation
      </button>
      <button
        class="information-tabs__control"
        :class="{
          'information-tabs__control--active': activeTab === TAB_NAMES.REVIEWS,
        }"
        @click="activeTab = TAB_NAMES.REVIEWS"
      >
        Reviews({{ productData.reviews.length }})
      </button>
    </div>
    <div class="information-tabs__contents">
      <div
        class="information-tabs__content description-content"
        v-show="activeTab === TAB_NAMES.DESCRIPTION"
      >
        <p class="description-content__paragraph">
          {{ productData.description }}
        </p>
      </div>
      <div
        class="information-tabs__content information-content"
        v-show="activeTab === TAB_NAMES.INFORMATION"
      >
        <ul class="information-content__items">
          <li class="information-content__item">
            <span>Weight:</span>
            {{ productData.weight }} kg
          </li>
          <li class="information-content__item">
            <span>Dimensions:</span>
            {{ productData.dimensions }} cm
          </li>
          <li class="information-content__item">
            <span>Colours:</span>
            {{ productData.color }}
          </li>
          <li class="information-content__item">
            <span>Material:</span>
            {{ productData.material }}
          </li>
        </ul>
      </div>
      <div
        class="information-tabs__content reviews-content"
        v-show="activeTab === TAB_NAMES.REVIEWS"
      >
        <div class="reviews-content__reviews-block">
          <h4 class="reviews-content__reviews-title">
            {{ productData.reviews.length }} Reviews for
            {{ productData.title }}
          </h4>
          <div class="reviews-content__reviews-list">
            <div
              class="reviews-content__reviews-item review"
              v-for="review in productData.reviews"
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
        <AppReviewForm class-name="reviews-content__add-review-block" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import StarIcon from '@/ui/StarIcon.vue';
import AppReviewForm from './AppReviewForm.vue';

const { productData, className } = defineProps({
  productData: Object,
  className: String,
});

const TAB_NAMES = {
  DESCRIPTION: 'description',
  INFORMATION: 'information',
  REVIEWS: 'reviews',
};

const activeTab = ref(TAB_NAMES.DESCRIPTION);
</script>

<style lang="scss">
.information-tabs {
  &__controls {
    border-bottom: 1px solid $clr-gray;
  }

  &__control {
    @include heading-3;

    & {
      color: $clr-dark-gray;
      padding-bottom: 34px;
      margin-bottom: -1px;
      border-bottom: 1px solid transparent;
    }

    &--active {
      color: $clr-black;
      border-bottom: 1px solid $clr-black;
    }

    &:not(:last-child) {
      margin-right: 96px;
    }
  }

  &__content {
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
  }
}

@media (max-width: $bp-lg) {
  .information-tabs {
    .reviews-content {
      display: flex;
      flex-direction: column-reverse;

      &__reviews-title {
        margin-bottom: 21px;
      }

      &__add-review-block {
        margin-bottom: 62px;
      }
    }
  }
}

@media (max-width: $bp-tablet) {
  .information-tabs {
    &__controls {
      display: flex;
      justify-content: space-between;
    }

    &__control {
      &:not(:last-child) {
        margin-right: 0;
      }
    }
  }
}
</style>
