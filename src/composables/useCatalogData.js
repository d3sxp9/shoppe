import { ref, onMounted } from "vue";
import { getCatalog } from "../services/api";

export function useCatalogData() {
  let catalogData = ref(null);
  let isCatalogLoading = ref(false);

  onMounted(async () => {
    isCatalogLoading.value = true;

    try {
      const res = await getCatalog();
      catalogData.value = res.data;
    } catch (error) {
      console.error(error);
    } finally {
      isCatalogLoading.value = false;
    }
  });

  return { catalogData, isCatalogLoading };
}