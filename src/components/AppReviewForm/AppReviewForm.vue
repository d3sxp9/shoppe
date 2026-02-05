<template>
  <form :class="reviewFormClasses">
    <h4 class="review-form__title">Add a Review</h4>
    <p class="review-form__note">Required Fields Are Markered *</p>
    <div :class="reviewInputWrapperClasses">
      <label for="review">Your Review*</label>
      <input type="text" id="review" v-model="formData.review" />
    </div>
    <div :class="nameInputWrapperClasses">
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
      :size="submitFormBtnSize"
      :full-width="isMobileDevice"
      filled
      @click="handleSubmitForm"
    >
      Submit
    </ButtonUi>
  </form>
</template>

<script setup>
import { ref, toRaw, computed, watch, onMounted, inject } from 'vue';
import { RatingUi, ButtonUi } from '@/ui';
import { useWindowSize } from '@/composables/useWindowSize';
import { useReviewFormStore } from '@/state/useReviewFormStore';

const props = defineProps({ className: String });

const submitReview = inject('submitReview');

const { isMobileDevice } = useWindowSize();
const reviewFormStore = useReviewFormStore();

const formData = ref({
  review: '',
  name: '',
  rememberMe: false,
  rating: 0,
});

onMounted(() => {
  if (reviewFormStore.name) {
    formData.value.name = reviewFormStore.name;
    formData.value.rememberMe = true;
  }
})

const reviewFormClasses = computed(() => [props.className, 'review-form']);

const isReviewFieldEmpty = computed(() => !formData.value.review);

const isNameFieldEmpty = computed(() => !formData.value.name);

const reviewInputWrapperClasses = computed(() => [
  'review-form__text-input',
  { 'review-form__text-input--dirty': !isReviewFieldEmpty.value },
]);

const nameInputWrapperClasses = computed(() => [
  'review-form__text-input',
  { 'review-form__text-input--dirty': !isNameFieldEmpty.value },
]);

const submitFormBtnSize = computed(() => (isMobileDevice ? 'sm' : 'md'));

watch(
  () => [formData.value.name, formData.value.rememberMe],
  ([newNameValue, newRememberMeValue]) => {
    if (newRememberMeValue) {
      reviewFormStore.name = newNameValue
    } else {
      reviewFormStore.name = ''
    }
  }
)

function handleSubmitForm() {
  submitReview(toRaw(formData.value));
  formData.value.review = '';
  formData.value.rating = 0;
  if (!formData.value.rememberMe) formData.value.name = '';
}
</script>

<style lang="scss" src="./AppReviewForm.scss"></style>
