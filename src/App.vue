<template>
  <AppHeader
    @open-cart="isCartOpen = true"
  />
  <div class="main-content">
    <RouterView />
  </div>
  <AppFooter />

  <Teleport to="body">
    <AppShoppingCart
      v-if="isCartOpen"
      @close-cart="isCartOpen = false"  
    />
  </Teleport>
</template>

<script setup>
import { ref } from 'vue';
import { RouterView } from 'vue-router';
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
import AppShoppingCart from '@/components/AppShoppingCart.vue';

const isCartOpen = ref(false);
</script>

<style lang="scss">
html,
body {
  height: 100%;
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}

.main-content {
  flex: 1;
}
</style>
