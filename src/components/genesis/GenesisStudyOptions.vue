<script setup lang="ts">
import { computed, inject } from 'vue';
import type { DegreeId } from '../../data/academicProgrammes';
import { studyOptions } from '../../data/programmeAdmissions';

const props = defineProps<{
  degree: DegreeId;
  language: 'ru' | 'en';
  semesterTuition?: number;
}>();

const t = inject<(text: string) => string>('genesis-translate', (text) => text);
const options = computed(() => studyOptions[props.degree]);
const money = computed(() => new Intl.NumberFormat(props.language === 'ru' ? 'ru-RU' : 'en-GB'));
</script>

<template>
  <div class="g-study-options">
    <h3>{{ t('Формы и сроки обучения') }}</h3>
    <dl class="g-study-options__formats">
      <div>
        <dt>{{ t('Очная и очно-заочная') }}</dt>
        <dd>
          <strong>{{ options.inPersonDuration[language] }}</strong>
        </dd>
        <dd v-if="semesterTuition !== undefined">
          {{ money.format(semesterTuition) }} ₽ {{ t('за семестр') }}
        </dd>
        <dd v-else>{{ t('Стоимость зависит от программы') }}</dd>
      </div>
      <div>
        <dt>{{ t('Заочная') }}</dt>
        <dd>
          <strong>{{ options.correspondenceDuration[language] }}</strong>
        </dd>
        <dd>{{ t('Стоимость уточняйте в приёмной комиссии') }}</dd>
      </div>
    </dl>
    <div class="g-study-options__offer">
      <div>
        <p>{{ t('Скидка при оплате до 13 августа') }}</p>
        <p>{{ t('Для всех форм обучения') }}</p>
      </div>
      <strong>{{ money.format(options.earlyPaymentDiscount) }} ₽</strong>
    </div>
  </div>
</template>
