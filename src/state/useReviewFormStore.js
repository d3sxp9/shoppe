import { ref } from 'vue';
import { defineStore } from 'pinia';

export const useReviewFormStore = defineStore(
  'reviewForm',
  () => {
    const name = ref('');

    return { name };
  },
  {
    persist: true,
  },
);
