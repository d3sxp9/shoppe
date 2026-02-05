<template>
  <div class="counter">
    <button
      class="counter__decrease"
      @click="handleDecreaseCount"
      :disabled="props.modelValue <= 1"
    >
      -
    </button>
    <input
      class="counter__input"
      type="text"
      :value="props.modelValue"
      @input="handleInputChange"
      disabled
    />
    <button
      class="counter__increase"
      @click="handleIncreaseCount"
      :disabled="props.modelValue >= props.maxValue"
    >
      +
    </button>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: Number,
  maxValue: Number,
});
const emit = defineEmits(['update:modelValue']);

function handleInputChange(event) {
  const newValue = parseInt(event.target.value, 10);
  emit('update:modelValue', newValue);
}

function handleIncreaseCount() {
  emit('update:modelValue', props.modelValue + 1);
}

function handleDecreaseCount() {
  emit('update:modelValue', props.modelValue - 1);
}
</script>

<style lang="scss" src="./CounterUi.scss"></style>
