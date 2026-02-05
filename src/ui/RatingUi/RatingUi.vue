<template>
  <div :class="ratingUiClasses">
    <StarIcon
      class="rating-ui__star"
      v-for="item in 5"
      :key="item"
      :state="getStarState(item)"
      @click="$emit('update:modelValue', item)"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { StarIcon } from '@/ui';

const props = defineProps({
  modelValue: Number,
  className: String,
});

defineEmits(['update:modelValue']);

function getStarState(index) {
  if (props.modelValue >= index) return 'filled';
  return 'empty';
}

const ratingUiClasses = computed(() => [props.className, 'rating-ui']);
</script>

<style lang="scss" src="./RatingUi.scss"></style>
