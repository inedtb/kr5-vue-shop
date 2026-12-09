<script setup>
import { computed, inject, ref } from 'vue';
import { categories, shopKey } from '../shop';
import SearchInput from '../components/SearchInput.vue';
import ProductCard from '../components/ProductCard.vue';
const { products, loading, error, add, load } = inject(shopKey);
const query = ref('');
const category = ref('');
const sort = ref('default');
const visible = computed(() => {
  const term = query.value.trim().toLocaleLowerCase('ru');
  const matches = products.value.filter(product => product.title.toLocaleLowerCase('ru').includes(term) && (!category.value || product.category === category.value));
  if (sort.value === 'asc') matches.sort((a,b) => a.price - b.price);
  if (sort.value === 'desc') matches.sort((a,b) => b.price - a.price);
  return matches;
});
</script>

<template>
  <h1>Каталог</h1>
  <p v-if="loading" role="status">Загрузка каталога…</p>
  <div v-else-if="error"><p role="alert">{{ error }}</p><button @click="load">Повторить</button></div>
  <template v-else>
    <div class="filters">
      <SearchInput v-model="query" />
      <label>Категория<select v-model="category"><option value="">Все категории</option>
        <option v-for="(name,id) in categories" :key="id" :value="id">{{ name }}</option>
      </select></label>
      <label>Сортировка<select v-model="sort">
        <option value="default">По умолчанию</option><option value="asc">Сначала дешевле</option><option value="desc">Сначала дороже</option>
      </select></label>
    </div>
    <p role="status">Найдено товаров: {{ visible.length }}</p>
    <div v-if="visible.length" class="grid">
      <ProductCard v-for="product in visible" :key="product.id" :product="product" @add="add" />
    </div>
    <p v-else>По заданным параметрам ничего не найдено.</p>
  </template>
</template>
