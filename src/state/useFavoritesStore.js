import { ref } from "vue";
import { defineStore } from "pinia";

export const useFavoritesStore = defineStore(
  'favorites',
  () => {
    const favorites = ref([]);

    function addToFavorite(documentId) {
      favorites.value.push(documentId);
    };

    function removeFromFavorite(documentId) {
      favorites.value = favorites.value.filter((item) => item !== documentId);
    };

    function toggleFavorite(documentId) {
      favorites.value.includes(documentId)
        ? removeFromFavorite(documentId)
        : addToFavorite(documentId)
    }

    return { favorites, toggleFavorite, addToFavorite, removeFromFavorite };
  },
  {
    persist: true,
  }
);