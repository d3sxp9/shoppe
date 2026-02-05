<template>
  <button
    :class="computedClasses"
    :disabled="disabled"
    @click.prevent="emit('click')"
  >
    <slot></slot>
  </button>
</template>

<script setup>
import { computed } from 'vue';

/**
 * Custom Button component
 */
const { className, disabled, selected, fullWidth, size, filled, white } = defineProps({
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
  className,
  'ui-btn',
  `ui-btn--${{ sm: 'sm', md: 'md', lg: 'lg' }[size]}`,
  `ui-btn--${ filled ? 'filled' : 'transparent' }`,
  `ui-btn--${ white ? 'white' : 'black' }`,
  {
    'ui-btn--selected': selected,
    'ui-btn--full-width': fullWidth,
  },
]);

const emit = defineEmits(['click']);
</script>

<style lang="scss">
.ui-btn {
  border-style: solid;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all .2s ease-in-out;

  &--sm {
    border-radius: 4px;
    font-weight: 500;
    padding-top: 8px;
    padding-bottom: 8px;
    padding-right: 15px;
    padding-left: 15px;
    border-width: 1px;
    text-transform: uppercase;
    font-size: 12px;
  }
  
  &--md {
    border-radius: 4px;
    font-weight: 700;
    padding-top: 16px;
    padding-bottom: 16px;
    padding-right: 34px;
    padding-left: 34px;
    border-width: 1px;
    text-transform: uppercase;
    font-size: 16px;
  }

  &--lg {
    border-radius: 6px;
    font-weight: 700;
    padding-top: 13px;
    padding-bottom: 13px;
    padding-right: 28px;
    padding-left: 28px;
    border-width: 2px;
    text-transform: capitalize;
    font-size: 21px;
  }

  &--full-width {
    width: 100%;
  }

  &--filled {
    &.ui-btn--black {
      background-color: #000;
      color: #fff;
      border-color: #000;

      &:hover,
      &.ui-btn--selected {
        background-color: #fff;
        color: #000;
      }
    }
    &.ui-btn--white {
      background-color: #fff;
      color: #000;
      border-color: #fff;

      &:hover,
      &.ui-btn--selected {
        background-color: #000;
        color: #fff;
      }
    }
  }

  &--transparent {
    &.ui-btn--black {
      background-color: transparent;
      color: #000;
      border-color: #000;

      &:hover,
      &.ui-btn--selected {
        background-color: #000;
        color: #fff;
      }
    }
    &.ui-btn--white {
      background-color: transparent;
      color: #fff;
      border-color: #fff;

      &:hover,
      &.ui-btn--selected {
        background-color: #fff;
        color: #000;
      }
    }
  }

  &:disabled {
    cursor: not-allowed;
    
    &.ui-btn--filled {
      &.ui-btn--black {
        background-color: $clr-dark-gray;
        color: $clr-gray;
        border-color: $clr-dark-gray;

        &:hover,
        &.ui-btn--selected {
          background-color: $clr-dark-gray;
          color: $clr-gray;
          border-color: $clr-dark-gray;
        }
      }

      &.ui-btn--white {
        background-color: $clr-gray;
        color: $clr-dark-gray;
        border-color: $clr-gray;

        &:hover,
        &.ui-btn--selected {
          background-color: $clr-gray;
          color: $clr-dark-gray;
          border-color: $clr-gray;
        }
      }
    }

    &.ui-btn--transparent {
      &.ui-btn--black {
        background-color: transparent;
        color: $clr-dark-gray;
        border-color: $clr-dark-gray;

        &:hover,
        &.ui-btn--selected {
          background-color: transparent;
          color: $clr-dark-gray;
          border-color: $clr-dark-gray;
        }
      }

      &.ui-btn--white {
        background-color: transparent;
        color: $clr-gray;
        border-color: $clr-gray;

        &:hover,
        &.ui-btn--selected {
          background-color: transparent;
          color: $clr-gray;
          border-color: $clr-gray;
        }
      }
    }
  }
}
</style>
