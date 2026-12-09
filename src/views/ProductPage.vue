<script setup>
import { computed, inject } from 'vue';
import { useRoute } from 'vue-router';
import { asset, categories, descriptions, formatPrice, shopKey } from '../shop';
const route = useRoute();
const { products, loading, error, add } = inject(shopKey);
const product = computed(() => products.value.find(item => String(item.id) === route.params.productId));
</script>

<template>
  <p v-if="loading" role="status">Загрузка каталога…</p>
  <p v-else-if="error" role="alert">{{ error }}</p>
  <section v-else-if="product" class="hero">
    <img :src="asset(product.image)" :alt="product.title" />
    <div><RouterLink to="/catalog">В каталог</RouterLink><h1>{{ product.title }}</h1>
      <p>{{ descriptions[product.category] }}</p><p>Категория: {{ categories[product.category] }}</p>
      <p>Артикул: {{ String(product.id).padStart(3, '0') }}</p>
      <p>{{ product.isAvailable ? 'В наличии' : 'Нет в наличии' }}</p>
      <p><strong>{{ formatPrice(product.price) }}</strong></p>
      <button type="button" :disabled="!product.isAvailable" @click="add(product.id)">В корзину</button>
      <RouterLink v-if="product.isAvailable" :to="{ path:'/order', query:{ product:product.id } }">Оформить заявку</RouterLink>
    </div>
  </section>
  <template v-else><h1>Товар не найден</h1><RouterLink to="/catalog">В каталог</RouterLink></template>
</template>
