import { ref, onMounted } from "vue";
import { getCatalog } from "../services/api";

export function useHomeProducts() {
  const productsData = ref(null);
  const isProductsLoading = ref(false);

  onMounted(async () => {
    isProductsLoading.value = true;

    try {
      const res = await getCatalog({ page: 1 });
      productsData.value = res.data;
    } catch (error) {
      console.error(error);
    } finally {
      isProductsLoading.value = false;
    }
  });

  return { productsData, isProductsLoading };
}