import { createRouter, createWebHistory, type Router } from 'vue-router';
import { HomePage } from './pages';

const router: Router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    {
      path: '/products',
      component: () => import('@/pages/CatalogPage/CatalogPage.vue'),
    },
    {
      path: '/products/:id',
      component: () => import('@/pages/ProductPage/ProductPage.vue'),
    },
  ],
  scrollBehavior() {
    return { top: 0 };
  },
});

export default router;
