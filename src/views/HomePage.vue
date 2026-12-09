<script setup>
import { asset } from '../shop';
</script>

<template>
  <section class="hero">
    <div><h1>Мебель для дома</h1><p>Кресла, столы и освещение магазина «Форма».</p>
      <RouterLink class="button" to="/catalog">Открыть каталог</RouterLink></div>
    <img :src="asset('images/lounge.webp')" alt="Кресло «Тихо»" />
  </section>
</template>
