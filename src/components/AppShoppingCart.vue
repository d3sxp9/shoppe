<template>
  <div class="shopping-cart">
    <div class="shopping-cart__overlay" @click.stop="emit('closeCart')"></div>
    <div class="shopping-cart__wrapper">
      <button class="shopping-cart__close" @click="emit('closeCart')">
        <svg
          width="10"
          height="16"
          viewBox="0 0 10 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8.93468 14.463C9.01039 14.5381 9.05298 14.6403 9.05298 14.747C9.05298 14.8536 9.01039 14.9558 8.93468 15.0309L8.08681 15.8788C8.01423 15.9561 7.9129 16 7.80685 16C7.7008 16 7.59947 15.9561 7.52689 15.8788L0.176008 8.52792C0.0634705 8.41552 0.000175199 8.26303 3.50226e-05 8.10398L3.50407e-05 7.89602C0.000175245 7.73696 0.0634706 7.58448 0.176008 7.47208L7.52689 0.121197C7.59947 0.043866 7.7008 -1.18212e-07 7.80685 -1.0894e-07C7.9129 -9.96687e-08 8.01423 0.0438661 8.08681 0.121197L8.93468 0.969068C9.01039 1.04416 9.05298 1.14639 9.05298 1.25303C9.05298 1.35966 9.01039 1.46189 8.93468 1.53698L2.47166 8L8.93468 14.463Z"
            fill="black"
          />
        </svg>
      </button>
      <div class="shopping-cart__title">Shopping bag</div>
      <span class="shopping-cart__total-qty" v-if="cartStore.productsQuantity">
        {{ cartStore.productsQuantity }} items
      </span>
      <div
        class="shopping-cart__items"
        v-if="!isCartItemsLoading && cartItems && cartItems.length > 0"
      >
        <div
          class="shopping-cart__item cart-item"
          v-for="item in cartItems"
          :key="item.data.documentId"
        >
          <button
            class="cart-item__remove"
            @click="handleDeleteFromCart(item.data.documentId)"
          >
            &times;
          </button>
          <img
            class="cart-item__image"
            :src="item.data.image"
            alt="jewelry picture"
          />
          <div class="cart-item__info">
            <div class="cart-item__title">{{ item.data.title }}</div>
            <div class="cart-item__properties">
              {{ item.data.color }} / {{ item.data.material }}
            </div>
            <div class="cart-item__price">
              <span
                class="cart-item__primary-price"
                :class="{
                  'cart-item__primary-price--crossed':
                    item.data.discountPercent,
                }"
              >
                &dollar; {{ item.data.price.toFixed(2).split('.').join(',') }}
              </span>
              <span
                v-if="item.data.discountPercent"
                class="cart-item__discounted-price"
              >
                &dollar;
                {{
                  (
                    item.data.price -
                    item.data.price * ((item.data.discountPercent || 0) / 100)
                  )
                    .toFixed(2)
                    .split('.')
                    .join(',')
                }}
              </span>
            </div>
            <div class="cart-item__qty">
              <label for="qty-input">QTY:</label>
              <button
                :disabled="getItemsInCartQuantity(item.data.documentId) <= 1"
                @click="
                  cartStore.decrementQuantity({
                    documentId: item.data.documentId,
                  })
                "
              >
                -
              </button>
              <input
                type="text"
                id="qty-input"
                disabled
                :value="getItemsInCartQuantity(item.data.documentId)"
              />
              <button
                :disabled="
                  getItemsInCartQuantity(item.data.documentId) >=
                  item.data.itemsInStock
                "
                @click="
                  cartStore.incrementQuantity({
                    documentId: item.data.documentId,
                  })
                "
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="shopping-cart__loader" v-else-if="isCartItemsLoading">
        <LoaderUi />
      </div>
      <div
        class="shopping-cart__empty"
        v-else-if="
          (!isCartItemsLoading && !cartItems) ||
          (!isCartItemsLoading && cartItems.length === 0)
        "
      >
        <span class="shopping-cart__empty-msg">Your cart is empty.</span>
        <button
          class="shopping-cart__empty-action"
          @click="handleGoShoppingClick"
        >
          <span> Go shopping </span>
          <svg width="12" height="7">
            <use xlink:href="@/assets/icons/primary-icons.svg#chevron-down" />
          </svg>
        </button>
      </div>
    </div>
    <div class="shopping-cart__footer">
      <div class="shopping-cart__footer-info">
        <span class="shopping-cart__footer-qty">
          Subtotal ({{ cartStore.productsQuantity }} items)
        </span>
        <span
          class="shopping-cart__footer-total-price"
          :class="{
            'shopping-cart__footer-total-price--crossed':
              totalPrice !== discountedPrice,
          }"
        >
          &dollar; {{ totalPrice?.toFixed(2).split('.').join(',') }}
        </span>
        <span
          v-if="totalPrice !== discountedPrice"
          class="shopping-cart__footer-discounted-price"
        >
          &dollar; {{ discountedPrice?.toFixed(2).split('.').join(',') }}
        </span>
      </div>
      <div class="shopping-cart__footer-action">
        <ButtonUi full-width size="md" @click="handleViewCartClick">
          View Cart
        </ButtonUi>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import ButtonUi from '@/ui/ButtonUi.vue';
import { useCartStore } from '@/state/useCartStore';
import { getProductInfo } from '@/services/api';
import LoaderUi from '@/ui/LoaderUi.vue';

const emit = defineEmits(['closeCart']);
const router = useRouter();
const cartStore = useCartStore();
const cartItems = ref(null);
const isCartItemsLoading = ref(false);

function getItemsInCartQuantity(documentId) {
  const item = cartStore.cart.find((item) => item.documentId === documentId);

  return item ? item.quantity : 0;
}

const totalPrice = computed(() =>
  cartItems.value?.reduce(
    (acc, item) =>
      acc + item.data.price * getItemsInCartQuantity(item.data.documentId),
    0,
  ),
);

const discountedPrice = computed(() =>
  cartItems.value?.reduce(
    (acc, item) =>
      acc +
      (item.data.price -
        item.data.price * ((item.data.discountPercent || 0) / 100)) *
        getItemsInCartQuantity(item.data.documentId),
    0,
  ),
);

onMounted(async () => {
  document.body.style.overflow = 'hidden';

  isCartItemsLoading.value = true;

  cartItems.value = await Promise.all(
    cartStore.cart.map((item) =>
      getProductInfo({ documentId: item.documentId }),
    ),
  );

  isCartItemsLoading.value = false;
});

onUnmounted(() => {
  document.body.style.overflow = 'auto';
});

function handleDeleteFromCart(documentId) {
  cartItems.value = cartItems.value.filter(
    (item) => item.data.documentId !== documentId,
  );
  cartStore.removeFromCart({ documentId });
}

function handleViewCartClick() {
  emit('closeCart');
  router.push('/');
}

function handleGoShoppingClick() {
  emit('closeCart');
  router.push('/products');
}
</script>

<style lang="scss">
.shopping-cart {
  position: fixed;
  right: 0;
  top: 0;
  z-index: 25;
  width: 360px;
  height: 100dvh;
  background-color: $clr-white;
  border-left: 1px solid $clr-gray;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease-in-out;

  &__overlay {
    position: fixed;
    width: 100dvw;
    height: 100dvh;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    z-index: -1;
  }

  &__close {
    display: none;
    position: absolute;
    top: 19px;
    left: 16px;
  }

  &__wrapper {
    padding: 72px 36px 0;
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  &__title {
    @include heading-5;
    margin-bottom: 17px;
  }

  &__total-qty {
    @include body-sm;
    color: $clr-dark-gray;
    margin-bottom: 3px;
    line-height: 167%;
  }

  &__items {
    overflow-y: auto;
    flex: 1 1 auto;
    padding-bottom: 20px;

    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }

    .cart-item {
      height: 140px;
      display: flex;
      position: relative;

      &:not(:last-child) {
        margin-bottom: 20px;
      }

      &__remove {
        position: absolute;
        right: 0;
        top: 0;
        font-size: 20px;
        line-height: 20px;
      }

      &__image {
        height: 100%;
        aspect-ratio: 1 / 1;
        object-fit: cover;
        border-radius: 4px;
        margin-right: 8px;
      }

      &__info {
        display: flex;
        flex-direction: column;
      }

      &__title {
        @include body-md;
        line-height: normal;
        max-width: 120px;
        margin-bottom: 5px;
      }

      &__properties {
        @include body-md;
        line-height: 157%;
        color: $clr-dark-gray;
      }

      &__price {
        @include body-md;
        line-height: 157%;
      }

      &__primary-price {
        color: $clr-accent;
        display: inline-block;

        &--crossed {
          color: $clr-dark-gray;
          text-decoration: line-through;
        }
      }

      &__discounted-price {
        color: $clr-accent;
        display: inline-block;
        margin-left: 10px;
      }

      &__qty {
        margin-top: auto;
        display: flex;
        align-items: center;

        label {
          @include body-sm;
          color: $clr-dark-gray;
          margin-right: 8px;
        }

        button {
          @include body-md;
          color: $clr-dark-gray;

          &:disabled {
            cursor: not-allowed;
            color: $clr-gray;
          }
        }

        input {
          @include body-md;
          color: $clr-dark-gray;
          width: 20px;
          text-align: center;
        }
      }
    }
  }

  &__loader {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__empty {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    &-msg {
      @include heading-5;
    }

    &-action {
      @include heading-5;
      color: $clr-accent;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      justify-content: center;

      span {
        margin-right: 15px;
      }

      svg {
        rotate: -90deg;
      }
    }
  }

  &__footer {
    border-top: 1px solid $clr-gray;
    flex: 0 0 auto;
    padding: 20px 36px 26px;

    &-info {
      @include heading-5;
      display: flex;
      align-items: center;
      justify-content: start;
      margin-bottom: 21px;
    }

    &-total-price {
      margin-left: auto;

      &--crossed {
        text-decoration: line-through;
        color: $clr-dark-gray;
      }
    }

    &-discounted-price {
      margin-left: 5px;
    }

    &-action {
      display: flex;
    }
  }
}

@media (max-width: $bp-mobile) {
  .shopping-cart {
    width: 100%;

    &__close {
      display: block;
    }

    &__wrapper {
      padding: 13px 16px 0;
    }

    &__title {
      text-align: center;
    }
  }
}
</style>
