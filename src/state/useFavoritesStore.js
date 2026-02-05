import { ref } from 'vue';
import { defineStore } from 'pinia';

export const useFavoritesStore = defineStore(
  'favorites',
  () => {
    const favorites = ref([]);

    function addToFavorite(documentId) {
      favorites.value.push(documentId);
    }

    function removeFromFavorite(documentId) {
      favorites.value = favorites.value.filter((item) => item !== documentId);
    }

    function toggleFavorite(documentId) {
      isInFavorites(documentId)
        ? removeFromFavorite(documentId)
        : addToFavorite(documentId);
    }

    function isInFavorites(documentId) {
      return favorites.value.includes(documentId);
    }

    return {
      favorites,
      toggleFavorite,
      addToFavorite,
      removeFromFavorite,
      isInFavorites,
    };
  },
  {
    persist: true,
  },
);
