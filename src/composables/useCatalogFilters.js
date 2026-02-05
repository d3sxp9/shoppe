import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

export function useCatalogFilters() {
  const router = useRouter();
  const route = useRoute();

  const SORTING_OPTIONS = {
    PRICE: 'price',
    RATING: 'rating',
    DATE: 'createdAt',
  };

  const filters = ref({
    searchQuery: route.query.search || '',
    sortBy: route.query.sort || '',
    inStock: route.query.inStock === 'true',
    onSale: route.query.inSale === 'true',
  });

  watch(
    filters,
    (newFilters) => {
      router.push({
        query: {
          ...route.query,
          search: newFilters.searchQuery || undefined,
          sort: newFilters.sortBy || undefined,
          inStock: newFilters.inStock ? 'true' : undefined,
          onSale: newFilters.onSale ? 'true' : undefined,
          page: undefined,
        },
      });
    },
    { deep: true },
  );

  const appliedFilters = computed(() => ({
    search: route.query.search || '',
    sort: route.query.sort || '',
    inStock: route.query.inStock === 'true',
    onSale: route.query.onSale === 'true',
  }));

  return {
    filters,
    appliedFilters,
    SORTING_OPTIONS,
  };
}
