<template>
  <div :class="className" class="rating-ui">
    <StarIcon
      class="rating-ui__star"
      v-for="item in 5"
      :key="item"
      :state="getStarState(item)"
      @click="emit('update:modelValue', item)"
    />
  </div>
</template>

<script setup>
import StarIcon from './StarIcon.vue';

const { modelValue, className } = defineProps({
  modelValue: Number,
  className: String,
});
const emit = defineEmits(['update:modelValue'])

function getStarState(index) {
  if (modelValue >= index) return 'filled';
  return 'empty';
}
</script>

<style lang="scss">
  .rating-ui {
    display: flex;
    align-items: center;
    justify-content: start;

    &__star {
      cursor: pointer;

      &:not(:last-child) {
        margin-right: 10px;
      }
    }
  }
</style>