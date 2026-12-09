<script setup>
import { onMounted, provide } from 'vue';
import AppHeader from './components/AppHeader.vue';
import { createShop, shopKey } from './shop';
const shop = createShop();
const { count } = shop;
provide(shopKey, shop);
onMounted(shop.load);
</script>

<template>
  <AppHeader :count="count" />
  <main><RouterView /></main>
</template>
