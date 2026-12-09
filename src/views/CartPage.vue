<script setup>
import { computed, inject } from 'vue';
import { formatPrice, shopKey } from '../shop';
const { products, cart, loading, error, remove } = inject(shopKey);
const rows = computed(() => products.value.filter(product => cart.value[product.id]));
const total = computed(() => rows.value.reduce((sum, item) => sum + item.price * cart.value[item.id], 0));
</script>

<template>
  <h1>Корзина</h1>
  <p v-if="loading" role="status">Загрузка каталога…</p>
  <p v-else-if="error" role="alert">{{ error }}</p>
  <template v-else-if="rows.length">
    <ul class="cart"><li v-for="item in rows" :key="item.id">
      <RouterLink :to="'/catalog/' + item.id">{{ item.title }}</RouterLink> · {{ cart[item.id] }} шт. · {{ formatPrice(item.price * cart[item.id]) }}
      <button type="button" @click="remove(item.id)">Удалить</button>
    </li></ul>
    <p><strong>Итого: {{ formatPrice(total) }}</strong></p>
    <RouterLink class="button" :to="{ path:'/order', query:{ product:'cart' } }">Оформить заявку</RouterLink>
  </template>
  <p v-else>Корзина пуста. <RouterLink to="/catalog">Перейти в каталог</RouterLink></p>
</template>
