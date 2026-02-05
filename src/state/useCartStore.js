import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import { useNotificationStore } from './useNotificationStore';

export const useCartStore = defineStore(
  'cart',
  () => {
    const cart = ref([]);
    const { notify } = useNotificationStore();

    const productsQuantity = computed(() => cart.value.length);

    const isCartEmpty = computed(() => !productsQuantity.value)

    function addToCart({ documentId, productName, quantity = 1 }) {
      cart.value.push({ documentId, quantity });
      notify.success(productName + ' added to your Shopping bag.');
    }

    function removeFromCart({ documentId }) {
      cart.value = cart.value.filter((item) => item.documentId !== documentId);
    }

    function incrementQuantity({ documentId }) {
      cart.value.find((item) => item.documentId === documentId).quantity++;
    }

    function decrementQuantity({ documentId }) {
      cart.value.find((item) => item.documentId === documentId).quantity--;
    }

    function setQuantity({ documentId, value }) {
      cart.value.find((item) => item.documentId === documentId).quantity = value;
    }

    function isInCart({ documentId }) {
      return cart.value.some((item) => item.documentId === documentId);
    }

    return {
      cart,
      productsQuantity,
      isCartEmpty,
      addToCart,
      removeFromCart,
      incrementQuantity,
      decrementQuantity,
      setQuantity,
      isInCart,
    };
  },
  {
    persist: true,
  },
);
