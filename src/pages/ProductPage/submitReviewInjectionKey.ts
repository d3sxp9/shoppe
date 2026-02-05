import type { AddReviewFn } from '@/composables/useProductDetails';
import type { InjectionKey } from 'vue';

export const sumbitReviewKey = Symbol() as InjectionKey<AddReviewFn>;
