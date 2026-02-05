<template>
  <button
    :class="computedClasses"
    :disabled="props.disabled"
    @click.prevent="$emit('click')"
  >
    <slot></slot>
  </button>
</template>

<script setup>
import { computed } from 'vue';

/**
 * Custom Button component
 */
const props = defineProps({
  /**
   * Classes from Parent component
   */
  className: {
    type: String
  },
  /**
   * Whether the button is disabled
   */
  disabled: {
    type: Boolean,
    default: false,
  },
  /**
   * Whether the button is already selected
   */
  selected: {
    type: Boolean,
    default: false,
  },
  /**
   * Whether the button have style "width: 100%"
   */
  fullWidth: {
    type: Boolean,
    default: false
  },
  /**
   * The size of the Button
   * @values sm, md, lg
   */
  size: {
    type: String,
    default: 'sm',
  },
  /**
   * Whether the button is filled
   */
  filled: {
    type: Boolean,
    default: false,
  },
  /**
   * Whether the button is have 'white' primary color
   */
  white: {
    type: Boolean,
    default: false,
  },
});

const computedClasses = computed(() => [
  props.className,
  'ui-btn',
  `ui-btn--${{ sm: 'sm', md: 'md', lg: 'lg' }[props.size]}`,
  `ui-btn--${ props.filled ? 'filled' : 'transparent' }`,
  `ui-btn--${ props.white ? 'white' : 'black' }`,
  {
    'ui-btn--selected': props.selected,
    'ui-btn--full-width': props.fullWidth,
  },
]);

defineEmits(['click']);
</script>

<style lang="scss" src="./ButtonUi.scss"></style>
