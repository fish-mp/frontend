<script setup lang="ts">
import { computed, onBeforeUnmount, provide, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import GenesisAction from '../components/genesis/GenesisAction.vue';
import GenesisGrantNotice from '../components/genesis/GenesisGrantNotice.vue';
import GenesisStudyOptions from '../components/genesis/GenesisStudyOptions.vue';
import { academicProgrammes, isDegreeId } from '../data/academicProgrammes';
import { careerPaths } from '../data/programmeAdmissions';
import {
  programmeAdmission,
  programmeDocuments,
  useGenesisAdmissions,
} from '../data/genesisAdmissions';
import { programs, schoolShortName } from '../data/genesis';
import { english } from '../data/genesis.en';
import { applySiteMetadata } from '../utils/siteMetadata';
import '../assets/css/genesis.css';

const route = useRoute();
useGenesisAdmissions();
const level = computed(() => (isDegreeId(route.params.level) ? route.params.level : undefined));
const catalogue = computed(() => (level.value ? academicProgrammes[level.value] : []));
const programme = computed(() => catalogue.value.find(({ slug }) => slug === route.params.slug));
const descriptionExpanded = ref(false);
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
  level.value && programme.value ? programmeAdmission(level.value, programme.value.slug) : undefined
);
const documents = computed(() =>
  programme.value ? programmeDocuments(programme.value.code) : []
);
const roles = computed(() =>
  level.value && programme.value ? careerPaths[level.value][programme.value.slug] : []
);
const money = new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'en-GB');
const facts = computed(() => {
  const example = admission.value;
  if (!example) return [];
  const minimum = example.minimum[language];
  return [
    { label: 'Бюджетные места', value: String(example.budget) },
    { label: 'Платные места', value: example.paid == null ? t('Уточняется') : String(example.paid) },
    {
      label: minimum ? 'Вступительные испытания и минимальные баллы' : 'Вступительные испытания',
      value: [example.exams[language], minimum].filter(Boolean).join(' '),
    },
    { label: 'Приём иностранных граждан', value: example.international[language] },
  ];
});
provide('genesis-translate', t);
document.documentElement.lang = language;

watch(
  programme,
  (item) => {
    descriptionExpanded.value = false;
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
          <section class="g-study-topics" aria-labelledby="study-about-title">
            <h2 id="study-about-title">{{ t('О программе') }}</h2>
            <p class="g-study-topics__description">{{ programme.description[language] }}</p>
            <div v-show="descriptionExpanded" id="study-description-extra">
              <p
                v-for="(paragraph, index) in programme.details"
                :key="index"
                class="g-study-topics__description"
              >
                {{ paragraph[language] }}
              </p>
            </div>
            <button
              type="button"
              class="g-study-description__toggle"
              :aria-expanded="descriptionExpanded"
              aria-controls="study-description-extra"
              @click="descriptionExpanded = !descriptionExpanded"
            >
              {{ t(descriptionExpanded ? 'Свернуть описание' : 'Развернуть описание') }}
              <span class="g-study-description__icon" aria-hidden="true"></span>
            </button>
            <h3>{{ t('Что изучают') }}</h3>
            <ul>
              <li v-for="topic in programme.topics" :key="topic.ru">
                <span aria-hidden="true">✦</span>{{ topic[language] }}
              </li>
            </ul>
            <div v-if="documents.length" class="g-study-topics__documents">
              <a
                v-for="document in documents"
                :key="document.kind"
                class="g-programmes-link g-study-topics__document"
                :href="document.href"
              >
                {{ t(document.label) }} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </section>

          <section
            v-if="admission && level"
            id="study-admission"
            class="g-study-admission"
            aria-labelledby="study-admission-title"
          >
            <h2 id="study-admission-title">{{ t('Приём на программу') }}</h2>
            <p class="g-study-admission__note">
              {{ t('Количество мест и стоимость обучения приведены для ориентира.') }}
            </p>
            <GenesisStudyOptions :degree="level" :language="language" :subject="programme.slug" />
            <dl class="g-admission-facts">
              <div v-for="fact in facts" :key="fact.label">
                <dt>{{ t(fact.label) }}</dt>
                <dd>{{ fact.value }}</dd>
              </div>
            </dl>
            <p v-if="admission.formatNote[language]" class="g-study-admission__format-note">
              {{ admission.formatNote[language] }}
            </p>
            <GenesisGrantNotice :degree="level" :language="language" />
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
          <p>{{ t('Ориентиры по зарплатам в России · 2026') }}</p>
          <ul class="g-study-career__jobs">
            <li v-for="role in roles" :key="role.title.ru" class="g-career-card">
              <div class="g-career-card__photo" :data-photo="role.photo" aria-hidden="true"></div>
              <div class="g-career-card__body">
                <h3>{{ role.title[language] }}</h3>
                <p v-if="role.description" class="g-career-card__description">
                  {{ role.description[language] }}
                </p>
                <div class="g-career-card__pay">
                  <strong>
                    {{ t('От') }} {{ money.format(role.salary) }} ₽<span> / {{ t('мес.') }}</span>
                  </strong>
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
