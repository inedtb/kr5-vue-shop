import { computed, ref, watch } from 'vue';

export const categories = { chairs: 'Кресла и стулья', tables: 'Столы', lighting: 'Освещение' };
export const descriptions = { chairs: 'Мебель для отдыха и повседневных дел.', tables: 'Стол для гостиной или зоны отдыха.', lighting: 'Светильник для мягкого локального освещения.' };
const money = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 });
export const formatPrice = value => money.format(value);
export const asset = path => import.meta.env.BASE_URL + path;
export const shopKey = Symbol('shop');

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('forma-kr5-cart') ?? '{}');
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
    return Object.fromEntries(Object.entries(saved).filter(([id, count]) => /^\d+$/.test(id) && Number.isSafeInteger(count) && count > 0));
  } catch {
    return {};
  }
}

export function createShop() {
  const cart = ref(readCart());
  const products = ref([]);
  const loading = ref(true);
  const error = ref('');
  const count = computed(() => products.value.reduce((sum, product) => sum + (cart.value[product.id] ?? 0), 0));

  watch(cart, value => {
    try { localStorage.setItem('forma-kr5-cart', JSON.stringify(value)); } catch {}
  }, { deep: true, flush: 'sync' });

  async function load() {
    loading.value = true;
    error.value = '';
    try {
      const response = await fetch(asset('products.json'));
      if (!response.ok) throw new Error('Не удалось загрузить каталог.');
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('Каталог имеет неожиданный формат.');
      products.value = data;
    } catch (failure) {
      error.value = failure.message || 'Ошибка загрузки каталога.';
    } finally {
      loading.value = false;
    }
  }

  function add(id) {
    if (products.value.some(product => product.id === id && product.isAvailable)) {
      cart.value[id] = (cart.value[id] ?? 0) + 1;
    }
  }
  function remove(id) { delete cart.value[id]; }
  return { products, loading, error, count, cart, add, remove, load };
}
