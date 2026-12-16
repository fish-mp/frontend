<script setup lang="ts">
import { computed, inject } from 'vue';
import type { DegreeId } from '../../data/academicProgrammes';
import { degreeAdmission } from '../../data/genesisAdmissions';

const props = defineProps<{ degree: DegreeId; language: 'ru' | 'en' }>();
const t = inject<(text: string) => string>('genesis-translate', (text) => text);
const description = computed(() => degreeAdmission(props.degree).grant[props.language]);
</script>

<template>
  <div v-if="description" class="g-grant-notice">
    <h3>{{ t('Грантовое обучение') }}</h3>
    <p>{{ description }}</p>
  </div>
</template>
