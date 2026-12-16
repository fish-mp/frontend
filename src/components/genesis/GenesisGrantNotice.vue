<script setup lang="ts">
import { inject } from 'vue';

const t = inject<(text: string) => string>('genesis-translate', (text) => text);
</script>

<template>
  <div class="g-grant-notice">
    <h3>{{ t('Грантовое обучение') }}</h3>
    <p>{{ t('Возможно обучение за счет вуза') }}</p>
  </div>
</template>
