import { createRouter, createWebHashHistory } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import CatalogPage from '../views/CatalogPage.vue';
import ProductPage from '../views/ProductPage.vue';
import CartPage from '../views/CartPage.vue';
import OrderPage from '../views/OrderPage.vue';
import NotFoundPage from '../views/NotFoundPage.vue';

export default createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomePage },
    { path: '/catalog', component: CatalogPage },
    { path: '/catalog/:productId', component: ProductPage },
    { path: '/cart', component: CartPage },
    { path: '/order', component: OrderPage },
    { path: '/:pathMatch(.*)*', component: NotFoundPage },
  ],
});
