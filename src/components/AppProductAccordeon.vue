<template>
  <div :class="className" class="accordeon">
    <div 
      class="accordeon__block"
      :class="{
        'accordeon__block--open': activeTab === TAB_NAMES.DESCRIPTION
      }"
    >
      <button
        class="accordeon__control"
        @click="handleSwithTab(TAB_NAMES.DESCRIPTION)"  
      >
        <span> Description </span>
        <svg width="8" height="5">
          <use xlink:href="@/assets/icons/primary-icons.svg#chevron-down" />
        </svg>
      </button>
      <div class="accordeon__content description-content">
        <p class="description-content__paragraph">
          {{ productData.description }}
        </p>
      </div>
    </div>
    <div
      class="accordeon__block"
      :class="{
        'accordeon__block--open': activeTab === TAB_NAMES.INFORMATION
      }"
    >
      <button
        class="accordeon__control"
        @click="handleSwithTab(TAB_NAMES.INFORMATION)"  
      >
        <span> Aditional information </span>
        <svg width="8" height="5">
          <use xlink:href="@/assets/icons/primary-icons.svg#chevron-down" />
        </svg>
      </button>
      <div class="accordeon__content information-content">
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
    </div>
    <div
      class="accordeon__block"
      :class="{
        'accordeon__block--open': activeTab === TAB_NAMES.REVIEWS
      }"  
    >
      <button
        class="accordeon__control"
        @click="handleSwithTab(TAB_NAMES.REVIEWS)"  
      >
        <span> Reviews({{ productData.reviews.length }}) </span>
        <svg width="8" height="5">
          <use xlink:href="@/assets/icons/primary-icons.svg#chevron-down" />
        </svg>
      </button>
      <div class="accordeon__content reviews-content">
        <AppReviewForm class-name="reviews-content__add-review" />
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

const activeTab = ref(null);

function handleSwithTab(tabName) {
  if (activeTab.value === tabName) {
    activeTab.value = null;
  } else {
    activeTab.value = tabName;
  }
}
</script>

<style lang="scss">
.accordeon {
  padding-top: 16px;
  padding-bottom: 15px;

  &__block {
    &--open {
      .accordeon__control {
        svg {
          rotate: 180deg;
        }
      }

      .accordeon__content {
        display: block;
      }
    }
  }

  &__control {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;

    &:not(:last-child) {
      margin-bottom: 9px;
    }

    span {
      @include body-sm;
    }
  }

  &__content {
    display: none;
    padding-bottom: 9px;
  }

  .description-content {
    &__paragraph {
      @include body-sm;
      color: $clr-dark-gray;
    }
  }

  .information-content {
    &__item {
      @include body-sm;
      color: $clr-dark-gray;

      span {
        color: $clr-black;
        margin-right: 10px;
      }
    }
  }

  .reviews-content {
    &__add-review {
      margin-bottom: 21px;
    }

    &__reviews-title {
      @include heading-3;
      & {
        margin-bottom: 10px;
      }
    }

    &__reviews-list {
      .review {
        &:not(:last-child) {
          margin-bottom: 10px;
        }

        &__author {
          @include heading-3;
          & {
            margin-bottom: 5px;
          }
        }

        &__rating {
          margin-bottom: 5px;

          &-star {
            &:not(:last-child) {
              margin-right: 5px;
            }
          }
        }

        &__text {
          @include body-sm;
          color: $clr-dark-gray;
        }
      }
    }
  }
}
</style>
