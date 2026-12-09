<script setup>
const query = defineModel({ type: String, required: true });
</script>

<template>
  <label>Поиск<input v-model="query" type="search" /></label>
</template>
