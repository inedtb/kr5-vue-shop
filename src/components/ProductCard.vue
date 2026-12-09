<script setup>
import { asset, categories, descriptions, formatPrice } from '../shop';
defineProps({ product: { type: Object, required: true } });
const emit = defineEmits(['add']);
</script>

<template>
  <article class="card">
    <img :src="asset(product.image)" :alt="product.title" />
    <div>
      <p>{{ categories[product.category] }} · {{ product.isAvailable ? 'В наличии' : 'Нет в наличии' }}</p>
      <h2><RouterLink :to="'/catalog/' + product.id">{{ product.title }}</RouterLink></h2>
      <p>{{ descriptions[product.category] }}</p>
      <p><strong>{{ formatPrice(product.price) }}</strong></p>
      <button type="button" :disabled="!product.isAvailable" @click="emit('add', product.id)">В корзину</button>
    </div>
  </article>
</template>
