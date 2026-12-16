<template>
  <router-view v-if="isUniversityPage" />
  <template v-else>
    <Layout>
      <router-view v-if="ready" />
      <p v-else role="status" style="padding: 140px 24px 64px; text-align: center">
        Восстанавливаем сессию…
      </p>
    </Layout>
    <CookiePreferences />
  </template>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import CookiePreferences from './components/CookiePreferences.vue';
import { useAuthStore } from './stores/auth';
import { useCartStore } from './stores/cart';

const Layout = defineAsyncComponent(() => import('./components/Layout.vue'));
const route = useRoute();
const isUniversityPage = computed(() => route.meta.university === true);
const auth = useAuthStore();
const cart = useCartStore();
const ready = ref(false);

watch(
  isUniversityPage,
  async (university, _previous, onCleanup) => {
    if (university) return;
    ready.value = false;
    let active = true;
    onCleanup(() => { active = false; });
    try {
      await auth.initAuth();
      if (active && auth.isAuthenticated) await cart.fetchCart();
    } finally {
      if (active) ready.value = true;
    }
  },
  { immediate: true }
);
</script>

<style src="./assets/css/index.css"></style>
