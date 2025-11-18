<template>
  <div class="app">
    <h1>Нагрузочный тест GET /items</h1>

    <form @submit.prevent="startTest" class="form">
      <label>
        Количество запросов:
        <input type="number" v-model.number="requestsCount" min="1" />
      </label>

      <label>
        Задержка между запросами (мс):
        <input type="number" v-model.number="delayMs" min="0" />
      </label>

      <label>
        limit:
        <input type="number" v-model.number="limit" min="1" />
      </label>

      <label>
        offset:
        <input type="number" v-model.number="offset" min="0" />
      </label>

      <button type="submit" :disabled="isRunning">
        {{ isRunning ? 'Идёт тест...' : 'Старт нагрузочного теста' }}
      </button>
    </form>

    <div class="stats">
      <h2>Статистика</h2>
      <p>Отправлено запросов: {{ sent }}</p>
      <p>Успешно: {{ success }}</p>
      <p>С ошибкой: {{ errors }}</p>
      <p>Примерное время выполнения: {{ elapsedSeconds }} c</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue';

const API_BASE_URL = 'http://192.168.99.100:3000';

const requestsCount = ref(100);
const delayMs = ref(0);
const limit = ref(100);
const offset = ref(0);

const sent = ref(0);
const success = ref(0);
const errors = ref(0);

const isRunning = ref(false);
const startTime = ref<number | null>(null);
const elapsedMs = ref(0);
let timerId: number | null = null;

const elapsedSeconds = computed(() =>
  ((elapsedMs.value || 0) / 1000).toFixed(1)
);

function startTimer() {
  stopTimer();
  startTime.value = Date.now();
  elapsedMs.value = 0;
  timerId = window.setInterval(() => {
    if (startTime.value) {
      elapsedMs.value = Date.now() - startTime.value;
    }
  }, 200);
}

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

onUnmounted(() => {
  stopTimer();
});

async function doRequest() {
  try {
    const url = `${API_BASE_URL}/items?limit=${limit.value}&offset=${offset.value}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await res.json();
    success.value++;
  } catch {
    errors.value++;
  } finally {
    sent.value++;
    if (sent.value >= requestsCount.value) {
      isRunning.value = false;
      stopTimer();
    }
  }
}

function startTest() {
  if (isRunning.value) return;

  sent.value = 0;
  success.value = 0;
  errors.value = 0;
  isRunning.value = true;

  startTimer();

  for (let i = 0; i < requestsCount.value; i++) {
    setTimeout(doRequest, i * delayMs.value);
  }
}
</script>

<style scoped>
.app {
  max-width: 600px;
  margin: 40px auto;
  padding: 16px;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI',
    sans-serif;
}
.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}
label {
  display: flex;
  flex-direction: column;
  font-size: 14px;
}
input {
  padding: 6px;
  border-radius: 6px;
  border: 1px solid #aaa;
}
button {
  padding: 8px;
  margin-top: 8px;
  background: #2fa56a;
  color: white;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}
button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.stats {
  border-top: 1px solid #ddd;
  padding-top: 12px;
}
</style>
