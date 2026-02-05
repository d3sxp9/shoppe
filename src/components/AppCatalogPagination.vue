<template>
  <div class="catalog__pagination">
    <button
      class="catalog__pagination-button catalog__pagination-button--text"
      :disabled="curPage === 1"
      @click="emit('page-change', curPage - 1)"
    >
      Prev
    </button>
    <button
      class="catalog__pagination-button"
      v-for="page in pageCount"
      :key="page"
      :class="{ 'catalog__pagination-button--active': curPage === page }"
      @click="emit('page-change', page)"
    >
      {{ page }}
    </button>
    <button
      class="catalog__pagination-button catalog__pagination-button--text"
      :disabled="curPage === pageCount"
      @click="emit('page-change', curPage + 1)"
    >
      Next
    </button>
  </div>
</template>

<script setup>
defineProps({
  curPage: Number,
  pageCount: Number,
});

const emit = defineEmits(['page-change']);
</script>

<style lang="scss">
.catalog {
  &__pagination {
    margin: 0 auto;
    width: fit-content;

    &-button {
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
        cursor: not-allowed;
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
}
</style>
