<template>
  <form :class="className" class="review-form">
    <h4 class="review-form__title">Add a Review</h4>
    <p class="review-form__note">Required Fields Are Markered *</p>
    <div
      class="review-form__text-input"
      :class="{ 'review-form__text-input--dirty': formData.review }"
    >
      <label for="review">Your Review*</label>
      <input type="text" id="review" v-model="formData.review" />
    </div>
    <div
      class="review-form__text-input"
      :class="{ 'review-form__text-input--dirty': formData.name }"
    >
      <label for="name">Enter your name*</label>
      <input type="text" id="name" v-model="formData.name" />
    </div>
    <div class="review-form__checkbox-input">
      <input type="checkbox" id="remember" v-model="formData.rememberMe" />
      <label for="remember">
        Save my name, and website in this browser for the next time I comment
      </label>
    </div>
    <div class="review-form__rating-input">
      <span>Your Rating*</span>
      <RatingUi v-model="formData.rating" />
    </div>
    <ButtonUi
      class-name="review-form__button"
      :size="windowWidth <= 576 ? 'sm' : 'md'"
      :full-width="windowWidth <= 576"
      filled
      @click="emit('submitForm', toRaw(formData))"
    >
      Submit
    </ButtonUi>
  </form>
</template>

<script setup>
import { ref, toRaw } from 'vue';
import RatingUi from '@/ui/RatingUi.vue';
import ButtonUi from '@/ui/ButtonUi.vue';
import { useWindowSize } from '@/composables/useWindowSize';

const { className } = defineProps({ className: String });

const emit = defineEmits(['submitForm']);

const { windowWidth } = useWindowSize();

const formData = ref({
  review: '',
  name: '',
  rememberMe: false,
  rating: 0,
});
</script>

<style lang="scss">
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
      transition: all 0.2s ease-in-out;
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
      flex-shrink: 0;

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
      cursor: pointer;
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

@media (max-width: $bp-mobile) {
.review-form {
  &__note {
    @include body-sm;

    & {
      margin-bottom: 10px;
    }
  }

  &__text-input {
    margin-bottom: 10px;

    label {
      @include body-sm;
    }

    input {
      @include body-sm;
      padding-bottom: 5px;
    }

    &:has(input:focus),
    &--dirty {
      label {
        bottom: 30px;
      }
    }
  }

  &__checkbox-input {
    margin-bottom: 10px;
  }

  &__rating-input {
    margin-bottom: 15px;

    span {
      @include body-sm;
      margin-bottom: 5px;
    }
  }
}
}
</style>
