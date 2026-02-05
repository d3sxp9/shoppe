import { ref, watch } from 'vue';
import { getCatalog } from '@/services/api';
import { useCatalogPagination } from '@/composables/useCatalogPagination';
import { useCatalogFilters } from '@/composables/useCatalogFilters';

export function useCatalogData() {
  const catalogData = ref(null);
  const paginationData = ref(null);
  const isCatalogLoading = ref(false);

  const { currentPage } = useCatalogPagination();
  const { appliedFilters } = useCatalogFilters();

  async function loadData(page, filters) {
    isCatalogLoading.value = true;
    try {
      const res = await getCatalog({ page, ...filters });
      catalogData.value = res.data;
      paginationData.value = res.meta.pagination;
    } catch (err) {
      console.error(err);
    } finally {
      isCatalogLoading.value = false;
    }
  }

  watch(
    [currentPage, appliedFilters],
    ([page, filters]) => {
      loadData(page, filters);
    },
    { immediate: true },
  );

  return { catalogData, paginationData, isCatalogLoading };
}
