import { createRouter, createWebHistory } from 'vue-router';

import HomePage from './pages/HomePage.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    {
      path: '/catalog',
      component: () => import('./pages/CatalogPage.vue'),
    },
    {
      path: '/product',
      component: () => import('./pages/ProductPage.vue'),
    },
  ],
});

export default router;
