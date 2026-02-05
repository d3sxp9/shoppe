<template>
  <main class="catalog">
    <div class="catalog__container container">
      <h2 class="catalog__title">Shop The Latest</h2>
      <button class="catalog__toggler" @click="isFiltersOpen = !isFiltersOpen">
        <svg width="14" height="14">
          <use xlink:href="@/assets/icons/primary-icons.svg#filters" />
        </svg>
        Filters
      </button>
      <div class="catalog__wrapper">
        <AppCatalogFilters
          v-show="isFiltersOpen || windowWidth > 1024"
          class-name="catalog__filters"
          @close-filters="isFiltersOpen = false"
        />
        <section class="catalog__content">
          <div class="catalog__loader" v-if="!catalogData && isCatalogLoading">
            <LoaderUi />
          </div>
          <div class="catalog__items" v-else-if="catalogData">
            <AppProductCard
              class-name="catalog__item"
              v-for="catalogItem in catalogData"
              :key="catalogItem.documentId"
              :product="catalogItem"
              :disabled="isCatalogLoading"
            />
          </div>
          <AppCatalogPagination
            class-name="catalog__pagination"
            v-if="paginationData && paginationData.pageCount > 1"
            :cur-page="currentPage"
            :page-count="paginationData.pageCount"
            :disabled="isCatalogLoading"
            @page-change="goToPage"
          />
        </section>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue';
import AppProductCard from '@/components/AppProductCard.vue';
import AppCatalogFilters from '@/components/AppCatalogFilters.vue';
import AppCatalogPagination from '@/components/AppCatalogPagination.vue';
import { useCatalogData } from '@/composables/useCatalogData';
import { useCatalogPagination } from '@/composables/useCatalogPagination';
import LoaderUi from '@/ui/LoaderUi.vue';
import { useWindowSize } from '@/composables/useWindowSize';

const { catalogData, paginationData, isCatalogLoading } = useCatalogData();
const { currentPage, goToPage } = useCatalogPagination();
const { windowWidth } = useWindowSize();

const isFiltersOpen = ref(false);
</script>

<style lang="scss">
.catalog {
  &__container {
    padding-top: 96px;
    padding-bottom: 130px;
  }

  &__title {
    @include heading-1;

    & {
      margin-bottom: 39px;
    }
  }

  &__toggler {
    @include delails-link;
    align-items: center;
    justify-content: start;
    display: none;
    margin-bottom: 19px;

    svg {
      width: 18px;
      height: 18px;
      margin-right: 6px;
    }
  }

  &__wrapper {
    display: flex;
  }

  &__filters {
    flex: 0 0 auto;
    margin-right: 36px;
  }

  &__content {
    flex: 1 1 auto;
  }

  &__items {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    column-gap: 24px;
    row-gap: 70px;
    margin-bottom: 59px;
  }

  &__loader {
    display: flex;
    justify-content: center;
    padding-top: 50px;
  }
}

@media (max-width: $bp-lg) {
  .catalog {
    &__container {
      position: relative;
    }

    &__toggler {
      display: flex;
    }

    &__filters {
      box-sizing: border-box;
      position: absolute;
      z-index: 20;
      top: 0;
      left: 0;
      width: 100%;
      padding-top: 16px;
    }
  }
}

@media (max-width: $bp-tablet) {
  .catalog__items {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: $bp-mobile) {
  .catalog {
    &__container {
      padding-top: 24px;
      padding-bottom: 72px;
    }

    &__title {
      margin-bottom: 15px;
    }

    &__toggler {
      font-size: 12px;
      font-weight: $fw-regular;

      svg {
        width: 14px;
        height: 14px;
      }
    }

    &__filters {
      z-index: 20;
      background-color: $clr-white;
      display: block;
      position: absolute;
      top: 0;
      left: -16px;
      height: 100%;
      width: calc(100% + 32px);
    }

    &__items {
      column-gap: 16px;
      row-gap: 24px;
      margin-bottom: 0;
    }

    &__pagination {
      display: none;
    }
  }
}
</style>
