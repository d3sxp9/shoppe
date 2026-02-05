import { ref, onMounted, computed } from 'vue';
import { getCatalog, getProductInfo } from '../services/api';

export function useProductDetails({ documentId }) {
  const productData = ref(null);
  const similarItems = ref(null);
  const isProductDataLoading = ref(false);

  onMounted(async () => {
    isProductDataLoading.value = true;
    const productInfoPromise = getProductInfo({ documentId });
    const similarItemsPromise = getCatalog({ limit: 3 });
    try {
      const [productInfoResult, similarItemsResult] = await Promise.all([
        productInfoPromise,
        similarItemsPromise,
      ]);
      productData.value = productInfoResult.data;
      similarItems.value = similarItemsResult.data;
    } catch (err) {
      console.error(err);
    } finally {
      isProductDataLoading.value = false;
    }
  });

  const productImages = computed(() => ({
    primaryImage: productData.value.image,
    secondaryImages: Object.values(
      productData.value.additionalImages.additionalImages[0],
    ),
  }));

  const averageRating = computed(() => {
    const reviews = productData.value?.reviews;

    if (!reviews || !reviews.length) return 0;

    const sum = reviews.reduce((acc, review) => acc + review.rate, 0);
    const rawRes = sum / reviews.length;

    return Math.round(rawRes * 2) / 2;
  });

  return {
    productData,
    productImages,
    averageRating,
    similarItems,
    isProductDataLoading,
  };
}
