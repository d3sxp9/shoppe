import { ref, watch } from "vue";
import { getCatalog } from "../services/api";
import { useCatalogPagination } from "./useCatalogPagination";

export function useCatalogData() {
  let catalogData = ref(null);
  let paginationData = ref(null);
  let isCatalogLoading = ref(false);

  const { currentPage } = useCatalogPagination();

  async function loadData(page) {
    isCatalogLoading.value = true;
    try {
      const res = await getCatalog({ page })
      catalogData.value = res.data;
      paginationData.value = res.meta.pagination;
    } catch (err) {
      console.error(err);
    } finally {
      isCatalogLoading.value = false;
    }
  }

  watch(currentPage, (page) => {
    loadData(page);
  }, { immediate: true });

  return { catalogData, paginationData, isCatalogLoading };
}