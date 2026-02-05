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
import { AppHeader, AppFooter, AppShoppingCart } from '@/components'

const isCartOpen = ref(false);
</script>

<style lang="scss" src="./App.scss"></style>
