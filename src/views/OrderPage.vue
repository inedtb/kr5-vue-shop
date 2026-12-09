<script setup>
import { computed, inject, reactive, ref } from 'vue';
import { useRoute } from 'vue-router';
import { shopKey } from '../shop';
const route = useRoute();
const { products, loading, error } = inject(shopKey);
const available = computed(() => products.value.filter(item => item.isAvailable));
const fields = reactive({ name:'', email:'', phone:'', product:String(route.query.product || ''), comment:'', consent:false });
const mistakes = ref({});
const success = ref(false);
function submit() {
  const next = {};
  if (!fields.name.trim()) next.name = 'Укажите имя.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = 'Введите действующий e-mail.';
  if (!/^\+?[\d\s()-]+$/.test(fields.phone.trim()) || !/^\d{10,15}$/.test(fields.phone.replace(/\D/g,''))) next.phone = 'Введите телефон с 10–15 цифрами.';
  if (fields.product !== 'cart' && !available.value.some(item => String(item.id) === fields.product)) next.product = 'Выберите товар или заявку по корзине.';
  if (!fields.consent) next.consent = 'Подтвердите согласие.';
  mistakes.value = next;
  success.value = Object.keys(next).length === 0;
}
</script>

<template>
  <h1>Заявка</h1>
  <p v-if="loading" role="status">Загрузка каталога…</p>
  <p v-else-if="error" role="alert">{{ error }}</p>
  <form v-else novalidate @submit.prevent="submit" @input="success=false">
    <label>Имя<input v-model="fields.name" autocomplete="name" required :aria-invalid="!!mistakes.name" :aria-describedby="mistakes.name ? 'name-error' : undefined" /><span v-if="mistakes.name" id="name-error" class="error">{{ mistakes.name }}</span></label>
    <label>E-mail<input v-model="fields.email" type="email" autocomplete="email" required :aria-invalid="!!mistakes.email" :aria-describedby="mistakes.email ? 'email-error' : undefined" /><span v-if="mistakes.email" id="email-error" class="error">{{ mistakes.email }}</span></label>
    <label>Телефон<input v-model="fields.phone" type="tel" autocomplete="tel" required :aria-invalid="!!mistakes.phone" :aria-describedby="mistakes.phone ? 'phone-error' : undefined" /><span v-if="mistakes.phone" id="phone-error" class="error">{{ mistakes.phone }}</span></label>
    <label>Товар или тема<select v-model="fields.product" required :aria-invalid="!!mistakes.product" :aria-describedby="mistakes.product ? 'product-error' : undefined"><option value="">Выберите тему</option><option value="cart">Заявка по корзине</option><option v-for="item in available" :key="item.id" :value="String(item.id)">{{ item.title }}</option></select><span v-if="mistakes.product" id="product-error" class="error">{{ mistakes.product }}</span></label>
    <label>Комментарий<textarea v-model="fields.comment" maxlength="500" /></label>
    <label class="consent"><input v-model="fields.consent" type="checkbox" required :aria-invalid="!!mistakes.consent" :aria-describedby="mistakes.consent ? 'consent-error' : undefined" />Согласен на обработку данных<span v-if="mistakes.consent" id="consent-error" class="error">{{ mistakes.consent }}</span></label>
    <button>Подготовить заявку</button>
    <p v-if="success" role="status">Заявка подготовлена. Данные остались в браузере.</p>
  </form>
</template>
