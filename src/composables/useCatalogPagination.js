import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

export function useCatalogPagination() {
  const route = useRoute();
  const router = useRouter();

  const currentPage = computed(() => Number(route.query.page || 1));

  function goToPage(page) {
    router.push({ query: { ...route.query, page } });
  }

  return { currentPage, goToPage };
}
