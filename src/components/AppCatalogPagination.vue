<template>
  <div
    :class="[className, { 'pagination--disabled': disabled }]"
    class="pagination"
  >
    <button
      class="pagination__button pagination__button--text"
      :disabled="curPage === 1 || disabled"
      @click="emit('page-change', curPage - 1)"
    >
      Prev
    </button>
    <button
      class="pagination__button"
      v-for="page in pageCount"
      :key="page"
      :class="{ 'pagination__button--active': curPage === page }"
      :disabled="disabled"
      @click="emit('page-change', page)"
    >
      {{ page }}
    </button>
    <button
      class="pagination__button pagination__button--text"
      :disabled="curPage === pageCount || disabled"
      @click="emit('page-change', curPage + 1)"
    >
      Next
    </button>
  </div>
</template>

<script setup>
defineProps({
  className: String,
  curPage: Number,
  pageCount: Number,
  disabled: Boolean,
});

const emit = defineEmits(['page-change']);
</script>

<style lang="scss">
.pagination {
  margin: 0 auto;
  width: fit-content;

  &__button {
    font-weight: $fw-regular;
    color: $clr-black;
    height: 60px;
    min-width: 60px;
    text-align: center;
    font-size: 20px;
    border-radius: 10px;
    background-color: $clr-accent-faded;

    &:not(:last-child) {
      margin-right: 11px;
    }

    &:disabled {
      opacity: 0.4;
      cursor: default;
    }

    &--text {
      width: 98px;
    }

    &--active {
      background-color: $clr-accent;
      color: $clr-white;
    }
  }
}
</style>
