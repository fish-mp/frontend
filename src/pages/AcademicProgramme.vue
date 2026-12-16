<script setup lang="ts">
import { computed, onBeforeUnmount, provide, watch } from 'vue';
import { useRoute } from 'vue-router';
import GenesisAction from '../components/genesis/GenesisAction.vue';
import GenesisGrantNotice from '../components/genesis/GenesisGrantNotice.vue';
import GenesisStudyOptions from '../components/genesis/GenesisStudyOptions.vue';
import { academicProgrammes, isDegreeId } from '../data/academicProgrammes';
import {
  admissionExamples,
  bachelorExams,
  bachelorMinimum,
  careerPaths,
  graduateExams,
} from '../data/programmeAdmissions';
import { programs, schoolShortName } from '../data/genesis';
import { english } from '../data/genesis.en';
import { applySiteMetadata } from '../utils/siteMetadata';
import '../assets/css/genesis.css';

const route = useRoute();
const level = computed(() => (isDegreeId(route.params.level) ? route.params.level : undefined));
const catalogue = computed(() => (level.value ? academicProgrammes[level.value] : []));
const programme = computed(() => catalogue.value.find(({ slug }) => slug === route.params.slug));
const otherProgrammes = computed(() => catalogue.value.filter((item) => item !== programme.value));
const levelTitle = computed(() => programs.find(({ id }) => id === level.value)?.title || '');
const allProgrammes = computed(() => ({
  name: 'Home',
  query: level.value ? { programmes: level.value } : {},
  hash: level.value ? `#${level.value}` : '#directions',
}));

const originalLang = document.documentElement.lang;
function getLanguage() {
  try {
    return localStorage.getItem('genesis-language') === 'en' ? 'en' : 'ru';
  } catch {
    return 'ru';
  }
}
const language = getLanguage();
const t = (value: string) => (language === 'en' ? english[value] || value : value);
const admission = computed(() =>
  level.value && programme.value ? admissionExamples[level.value][programme.value.slug] : undefined
);
const roles = computed(() =>
  level.value && programme.value ? careerPaths[level.value][programme.value.slug] : []
);
const money = new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'en-GB');
const facts = computed(() => {
  const example = admission.value;
  const degree = level.value;
  const subject = programme.value?.slug;
  if (!example || !degree || !subject) return [];
  const exam =
    degree === 'bachelor'
      ? `${bachelorExams[subject][language]} ${bachelorMinimum[language]}`
      : graduateExams[degree][language];
  return [
    { label: 'Бюджетные места', value: String(example.budget) },
    { label: 'Платные места', value: String(example.paid) },
    {
      label:
        degree === 'bachelor'
          ? 'Вступительные испытания и минимальные баллы'
          : 'Вступительные испытания',
      value: exam,
    },
  ];
});
provide('genesis-translate', t);
document.documentElement.lang = language;

watch(
  programme,
  (item) => {
    applySiteMetadata('university', {
      title: `${item?.title[language] || t('Программа не найдена')} — ${t(schoolShortName)}`,
      description: item?.overview[language],
    });
  },
  { immediate: true }
);
onBeforeUnmount(() => {
  document.documentElement.lang = originalLang;
});
</script>

<template>
  <div class="genesis g-study-page">
    <a class="g-skip" href="#study-main">{{ t('Перейти к содержимому') }}</a>
    <header class="g-shell g-study-header">
      <RouterLink class="g-brand" :to="{ name: 'Home' }">
        <img src="/genesis/s1-img.svg" width="48" height="48" alt="" />
        <span>{{ t(schoolShortName) }}</span>
      </RouterLink>
      <RouterLink class="g-programmes-link" :to="allProgrammes">
        <span aria-hidden="true">←</span> {{ t('Все программы уровня') }}
      </RouterLink>
    </header>

    <main id="study-main" class="g-shell g-study-main" tabindex="-1">
      <template v-if="programme">
        <section class="g-study-hero" :data-subject="programme.slug" aria-labelledby="study-title">
          <div class="g-study-hero__art" aria-hidden="true"></div>
          <div class="g-study-hero__body">
            <p class="g-study-hero__meta">
              <span>{{ t(levelTitle) }}</span>
              <span class="g-study-code">{{ programme.code }}</span>
            </p>
            <h1 id="study-title">{{ programme.title[language] }}</h1>
            <p v-if="programme.field" class="g-study-hero__field">
              {{ programme.field[language] }}
            </p>
            <p class="g-study-hero__intro">{{ programme.overview[language] }}</p>
            <GenesisAction href="#study-admission" tone="pink">{{
              t('Условия поступления')
            }}</GenesisAction>
          </div>
        </section>

        <div class="g-study-layout">
          <section class="g-study-topics" aria-labelledby="study-topics-title">
            <h2 id="study-topics-title">{{ t('Ключевые темы') }}</h2>
            <ul>
              <li v-for="topic in programme.topics" :key="topic.ru">
                <span aria-hidden="true">✦</span>{{ topic[language] }}
              </li>
            </ul>
            <a class="g-programmes-link g-study-topics__document" :href="programme.documentUrl">
              {{
                t(
                  level === 'postgraduate'
                    ? 'Паспорт научной специальности (PDF)'
                    : 'Образовательный стандарт (ФГОС)'
                )
              }}
              <span aria-hidden="true">↗</span>
            </a>
          </section>

          <section
            v-if="admission && level"
            id="study-admission"
            class="g-study-admission"
            aria-labelledby="study-admission-title"
          >
            <h2 id="study-admission-title">{{ t('Приём на программу') }}</h2>
            <p class="g-study-admission__note">
              {{
                t('Количество мест и стоимость за семестр для очной формы приведены для ориентира.')
              }}
            </p>
            <GenesisStudyOptions
              :degree="level"
              :language="language"
              :semester-tuition="admission.semesterTuition"
            />
            <dl class="g-admission-facts">
              <div v-for="fact in facts" :key="fact.label">
                <dt>{{ t(fact.label) }}</dt>
                <dd>{{ fact.value }}</dd>
              </div>
              <div>
                <dt>{{ t('Приём иностранных граждан') }}</dt>
                <dd>
                  {{ t('Паспорт, документ об образовании и заверенные переводы.') }}
                </dd>
              </div>
            </dl>
            <p v-if="admission.formatNote" class="g-study-admission__format-note">
              {{ admission.formatNote[language] }}
            </p>
            <GenesisGrantNotice />
            <RouterLink class="g-action g-action--pink" :to="{ name: 'Home', hash: '#admissions' }">
              <span>{{ t('Приёмная комиссия') }}</span>
              <img src="/genesis/s1-imgArrow.svg" width="22" height="22" alt="" />
            </RouterLink>
          </section>

          <section class="g-study-related" aria-labelledby="study-related-title">
            <h2 id="study-related-title">{{ t('Другие программы уровня') }}</h2>
            <ul class="g-catalogue">
              <li v-for="item in otherProgrammes" :key="item.slug">
                <RouterLink
                  :to="{ name: 'AcademicProgramme', params: { level, slug: item.slug } }"
                  class="g-catalogue__item"
                  :data-subject="item.slug"
                >
                  <div>
                    <span class="g-catalogue__code">{{ item.code }}</span>
                    <span class="g-catalogue__title">{{ item.title[language] }}</span>
                    <span v-if="item.field" class="g-catalogue__field">{{
                      item.field[language]
                    }}</span>
                  </div>
                  <span class="g-catalogue__arrow" aria-hidden="true">↗</span>
                </RouterLink>
              </li>
            </ul>
          </section>
        </div>

        <section
          class="g-study-career"
          :data-subject="programme.slug"
          aria-labelledby="study-career-title"
        >
          <h2 id="study-career-title">{{ t('Карьера после обучения') }}</h2>
          <p>{{ t('Ориентиры по зарплатам в России') }}</p>
          <ul class="g-study-career__jobs">
            <li v-for="role in roles" :key="role.title.ru" class="g-career-card">
              <div class="g-career-card__photo" :data-photo="role.photo" aria-hidden="true"></div>
              <div class="g-career-card__body">
                <h3>{{ role.title[language] }}</h3>
                <p v-if="role.description" class="g-career-card__description">
                  {{ role.description[language] }}
                </p>
                <div v-if="role.salary" class="g-career-card__pay">
                  <strong>
                    {{ money.format(role.salary.amount) }} ₽<span> / {{ t('мес.') }}</span>
                  </strong>
                  <a class="g-programmes-link" :href="role.salary.url">{{
                    t(role.salary.source)
                  }}</a>
                </div>
              </div>
            </li>
          </ul>
        </section>
      </template>

      <section v-else class="g-study-hero">
        <div class="g-study-hero__body">
          <h1>{{ t('Программа не найдена') }}</h1>
          <RouterLink class="g-programmes-link" :to="allProgrammes">
            {{ t('К образовательным направлениям') }} <span aria-hidden="true">↗</span>
          </RouterLink>
        </div>
      </section>
    </main>
  </div>
</template>
