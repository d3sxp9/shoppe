import { ref, onMounted } from 'vue';
import { getCatalog, getProductInfo } from '../services/api';

export function useProductDetails({ documentId }) {
  const productInfo = ref(null);
  const similarItems = ref(null);
  const isProductLoading = ref(false);

  onMounted(async () => {
    isProductLoading.value = true;
    const productInfoPromise = getProductInfo({ documentId });
    const similarItemsPromise = getCatalog({ limit: 3 });
    try {
      const [productInfoResult, similarItemsResult] = await Promise.all([
        productInfoPromise,
        similarItemsPromise,
      ]);
      productInfo.value = productInfoResult.data;
      similarItems.value = similarItemsResult.data;
    } catch (err) {
      console.error(err);
    } finally {
      isProductLoading.value = false;
    }
  });

  return { productInfo, similarItems, isProductLoading };
}
