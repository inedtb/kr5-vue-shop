<script setup>
defineProps({ count: { type: Number, required: true } });
</script>

<template>
  <header><nav aria-label="Основная навигация">
    <RouterLink to="/" class="brand">Форма</RouterLink>
    <RouterLink to="/catalog">Каталог</RouterLink>
    <RouterLink to="/order">Заявка</RouterLink>
    <RouterLink to="/cart">Корзина ({{ count }})</RouterLink>
  </nav></header>
</template>
