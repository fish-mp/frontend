<script setup lang="ts">
import { computed, inject } from 'vue';
import {
  academicProgrammes,
  type DegreeId,
  type ProgrammeSubject,
} from '../../data/academicProgrammes';
import {
  degreeAdmission,
  programmeAdmission,
  studyFormLabels,
  studyForms,
} from '../../data/genesisAdmissions';

const props = defineProps<{
  degree: DegreeId;
  language: 'ru' | 'en';
  subject?: ProgrammeSubject;
}>();

const t = inject<(text: string) => string>('genesis-translate', (text) => text);
const options = computed(() => degreeAdmission(props.degree));
const locale = computed(() => (props.language === 'ru' ? 'ru-RU' : 'en-GB'));
const money = computed(() => new Intl.NumberFormat(locale.value));
const plural = computed(() => new Intl.PluralRules(locale.value));
const programmes = computed(() => {
  const subjects = props.subject
    ? [props.subject]
    : academicProgrammes[props.degree].map(({ slug }) => slug);
  return subjects.map((subject) => programmeAdmission(props.degree, subject));
});
const forms = computed(() =>
  studyForms.flatMap((key) => {
    const values = programmes.value.flatMap(({ forms }) => (forms[key] ? [forms[key]] : []));
    if (!values.length) return [];
    const fees = values.flatMap(({ semesterTuition }) =>
      semesterTuition === null ? [] : [semesterTuition]
    );
    return [
      {
        key,
        label: studyFormLabels[key],
        fees: fees.length === values.length ? range(fees, money.value.format) : '',
        duration: range(
          values.map(({ months }) => months),
          formatMonths
        ),
      },
    ];
  })
);
const rows = computed(() => {
  const [fullTime, partTime] = forms.value;
  const canGroup = programmes.value.every(
    ({ forms: { full_time, part_time } }) =>
      full_time?.months === part_time?.months &&
      full_time?.semesterTuition === part_time?.semesterTuition
  );
  if (fullTime?.key === 'full_time' && partTime?.key === 'part_time' && canGroup) {
    return [{ ...fullTime, label: 'Очная и очно-заочная' }, ...forms.value.slice(2)];
  }
  return forms.value;
});
const eligible = computed(() =>
  forms.value.filter(({ key }) => options.value.earlyPaymentForms.includes(key))
);
const deadline = computed(() => {
  if (!options.value.deadline) return options.value.deadlineLabel[props.language];
  return new Intl.DateTimeFormat(locale.value, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${options.value.deadline}T00:00:00Z`)
  );
});

function range(values: number[], format: (value: number) => string) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  return min === max ? format(min) : `${format(min)}–${format(max)}`;
}

function formatMonths(total: number) {
  const years = Math.floor(total / 12);
  const months = total % 12;
  const unit = (value: number, names: [string, string, string]) => {
    const category = plural.value.select(value);
    return `${value} ${names[category === 'one' ? 0 : category === 'few' ? 1 : 2]}`;
  };
  return [
    years &&
      unit(years, props.language === 'ru' ? ['год', 'года', 'лет'] : ['year', 'years', 'years']),
    months &&
      unit(
        months,
        props.language === 'ru' ? ['месяц', 'месяца', 'месяцев'] : ['month', 'months', 'months']
      ),
  ]
    .filter(Boolean)
    .join(' ');
}
</script>

<template>
  <div class="g-study-options">
    <h3>{{ t('Формы и сроки обучения') }}</h3>
    <dl
      class="g-study-options__formats"
      :class="{ 'g-study-options__formats--single': rows.length === 1 }"
    >
      <div v-for="row in rows" :key="row.key">
        <dt>{{ t(row.label) }}</dt>
        <dd>
          <strong>{{ row.duration }}</strong>
        </dd>
        <dd v-if="row.fees">{{ row.fees }} ₽ {{ t('за семестр') }}</dd>
        <dd v-else>{{ t('Стоимость уточняется') }}</dd>
      </div>
    </dl>
    <div v-if="options.earlyPaymentAnnualTuition && eligible.length" class="g-study-options__offer">
      <div>
        <p>{{ t('Стоимость обучения') }}</p>
        <p>{{ deadline ? `${t('При оплате до')} ${deadline}` : t('При ранней оплате') }}</p>
        <p v-if="eligible.length === forms.length && forms.length > 1">
          {{ t('Для всех форм обучения') }}
        </p>
        <p v-else-if="eligible.length < forms.length">
          {{ eligible.map(({ label }) => t(label)).join(', ') }}
        </p>
      </div>
      <strong>{{ money.format(options.earlyPaymentAnnualTuition) }} ₽ {{ t('в год') }}</strong>
    </div>
  </div>
</template>
