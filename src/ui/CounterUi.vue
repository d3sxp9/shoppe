<template>
  <div class="counter">
    <button
      class="counter__decrease"
      @click="handleDecreaseCount"
      :disabled="modelValue <= 1"
    >-</button>
    <input
      class="counter__input"
      type="text"
      :value="modelValue"
      @input="handleInputChange"
      disabled
    >
    <button
      class="counter__increase"
      @click="handleIncreaseCount"
      :disabled="modelValue >= maxValue"
    >+</button>
  </div>
</template>

<script setup>
const { modelValue, maxValue } = defineProps({
  modelValue: Number,
  maxValue: Number,
});
const emit = defineEmits(['update:modelValue']);

function handleInputChange(event) {
  const newValue = parseInt(event.target.value, 10);
  emit('update:modelValue', newValue);
}

function handleIncreaseCount() {
  emit('update:modelValue', modelValue + 1);
}

function handleDecreaseCount() {
  emit('update:modelValue', modelValue - 1);
}
</script>

<style lang="scss">
  .counter {
    display: flex;

    &__decrease,
    &__input,
    &__increase {
      @include heading-5;
      height: 100%;
      background-color: $clr-light-gray;
      color: $clr-dark-gray;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
    }

    &__decrease:disabled,
    &__increase:disabled {
      cursor: not-allowed;
    }

    &__decrease {
      border-top-left-radius: 4px;
      border-bottom-left-radius: 4px;
      width: 26px;
    }

    &__input {
      cursor: default;
      width: 50px;
    }

    &__increase {
      border-top-right-radius: 4px;
      border-bottom-right-radius: 4px;
      width: 26px;
    }
  }
</style>