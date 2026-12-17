<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch, provide } from 'vue';
import { useRoute } from 'vue-router';
import { academicProgrammes, isDegreeId, type DegreeId } from '../data/academicProgrammes';
import { programmeAdmission, studyFormLabels, studyForms, useGenesisAdmissions } from '../data/genesisAdmissions';
import GenesisAction from '../components/genesis/GenesisAction.vue';
import GenesisGalaxy from '../components/genesis/GenesisGalaxy.vue';
import GenesisGrantNotice from '../components/genesis/GenesisGrantNotice.vue';
import GenesisStudyOptions from '../components/genesis/GenesisStudyOptions.vue';
import {
  admissionFields,
  educationUnits,
  facultyStructure,
  leadershipSections,
  schoolName,
  schoolShortName,
  universityContacts as sourceUniversityContacts,
  discoveries as sourceDiscoveries,
  feedbackEmail,
  faculties as sourceFaculties,
  news as sourceNews,
  programs as sourcePrograms,
  universes as sourceUniverses,
} from '../data/genesis';
import { AQUARIUM_URL } from '../utils/site';
import { applySiteMetadata } from '../utils/siteMetadata';
import '../assets/css/genesis.css';
import { english } from '../data/genesis.en';

const route = useRoute();
useGenesisAdmissions();
const page = ref<HTMLElement>();
const dialog = ref<HTMLDialogElement>();
type DialogKind =
  | 'menu'
  | 'search'
  | 'info'
  | 'coming-soon'
  | 'aquarium'
  | 'dpo'
  | 'programme'
  | 'programme-list';
const dialogKind = ref<DialogKind>('menu');
const dialogTitle = ref('');
const dialogText = ref('');
const query = ref('');
const programmesButton = ref<HTMLButtonElement>();
const language = ref<'ru' | 'en'>('ru');
function t(text: string): string {
  return language.value === 'en' ? english[text.trim().replace(/\s+/g, ' ')] || text : text;
}
function localize<T>(value: T): T {
  if (typeof value === 'string') return t(value) as T;
  if (Array.isArray(value)) return value.map(localize) as T;
  if (value && typeof value === 'object')
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, localize(item)])
    ) as T;
  return value;
}
const dpoSchoolIds = new Set(['digital-school', 'aquarium']);
const universes = computed(() => localize(sourceUniverses));
const heroUniverses = computed(() => universes.value.filter(({ id }) => !dpoSchoolIds.has(id)));
const dpoSchools = computed(() => universes.value.filter(({ id }) => dpoSchoolIds.has(id)));
const programs = computed(() => localize(sourcePrograms));
const programCards = computed(() => programs.value.filter(({ id }) => !dpoSchoolIds.has(id)));
const faculties = computed(() => localize(sourceFaculties));
const activeDegree = ref<DegreeId>();
const activeProgramme = computed(() => programs.value.find(({ id }) => id === activeDegree.value));
const programmeCatalogue = computed(() => {
  const degree = activeDegree.value;
  if (!degree) return [];

  const number = new Intl.NumberFormat(language.value === 'ru' ? 'ru-RU' : 'en-GB');
  return academicProgrammes[degree].map((programme) => {
    const { budget, paid, forms } = programmeAdmission(degree, programme.slug);
    const combined = forms.full_time && forms.part_time &&
      forms.full_time.semesterTuition === forms.part_time.semesterTuition;
    const tuition = studyForms.flatMap((form) => {
      const study = forms[form];
      if (!study || (combined && form === 'part_time')) return [];
      return [{
        label: combined && form === 'full_time' ? 'Очная и очно-заочная' : studyFormLabels[form],
        cost: study.semesterTuition === null ? t('Уточняется') : `${number.format(study.semesterTuition)} ₽`,
      }];
    });
    return { ...programme, budget, paid, tuition };
  });
});
function degreeForms(level: DegreeId) {
  const data = academicProgrammes[level].map(({ slug }) => programmeAdmission(level, slug));
  const available = studyForms.filter((form) => data.some(({ forms }) => forms[form]));
  if (available.length === 3) return t('Очная, очно-заочная, заочная');
  return available.map((form) => t(studyFormLabels[form])).join(', ');
}
const levelAdmission = computed<Record<string, string | undefined>>(() => {
  if (!activeDegree.value) return {};
  const level = activeDegree.value;
  const data = academicProgrammes[level].map(({ slug }) => programmeAdmission(level, slug));
  function common(values: (number | string | null)[]) {
    const [first] = values;
    if (first === null && values.every((value) => value === null)) return t('Уточняется');
    return first != null && new Set(values).size === 1 ? String(first) : undefined;
  }
  return {
    'Бюджетные места': common(data.map(({ budget }) => budget)),
    'Платные места': common(data.map(({ paid }) => paid)),
    'Вступительные испытания':
      level === 'bachelor'
        ? common(data.map(({ minimum }) => minimum[language.value]))
        : common(data.map(({ exams }) => exams[language.value])),
  };
});
const snoTitle = 'Студенческое научное общество (СНО)';
const snoDescription =
  'Сообщество для студентов, которые интересуются исследованиями и научными проектами.';
const configuredSnoUrl = import.meta.env.VITE_GENESIS_SNO_VK_URL?.trim();
const snoUrl = /^https:\/\/(?:www\.)?(?:vk\.com|vk\.ru)\/[\w.-]+\/?$/i.test(configuredSnoUrl || '')
  ? configuredSnoUrl
  : undefined;
const facultyDetails = computed(() =>
  faculties.value.map((faculty) => ({ ...faculty, ...facultyStructure[faculty.number] }))
);
const discoveries = computed(() => localize(sourceDiscoveries));
const news = computed(() => localize(sourceNews));
const universityContacts = computed(() => localize(sourceUniversityContacts));
provide('genesis-translate', t);
const detailLegalText = computed(
  () => `${t('АНО ВО')} «${t(schoolName)}». ${t('Сведения и документы готовятся к публикации.')}`
);
applySiteMetadata('university');
const originalTitle = document.title;
const originalLang = document.documentElement.lang;
function toggleLanguage() {
  language.value = language.value === 'ru' ? 'en' : 'ru';
  try {
    localStorage.setItem('genesis-language', language.value);
  } catch {
    /* Storage may be disabled. */
  }
}
watch(language, (value) => {
  document.documentElement.lang = value;
  document.title = value === 'en' ? t(schoolName) : originalTitle;
});
const compactHeader = ref(false);
const isDocumentVisible = ref(true);
let observer: IntersectionObserver | undefined;
let motionObserver: IntersectionObserver | undefined;
const feedbackHref = computed(
  () =>
    `mailto:${feedbackEmail}?subject=${encodeURIComponent(language.value === 'en' ? 'Enquiry to the Higher School of IT and AI' : 'Обращение в Высшую школу ИТ и ИИ')}`
);

function updateHeader() {
  compactHeader.value = window.scrollY > 80;
}
function updateDocumentVisibility() {
  isDocumentVisible.value = !document.hidden;
}

const searchItems = computed<Array<{ title: string; id: string; aliases?: string }>>(() => [
  ...programs.value.map((p) => ({
    title: p.title.replace(/\n/g, ' '),
    id: p.id,
    aliases: p.id === 'dpo' ? 'ДПО' : '',
  })),
  { title: t('Факультеты'), id: 'institutes' },
  { title: t('Руководство и структура'), id: 'leadership' },
  ...leadershipSections.map(({ id, title }) => ({ id, title: t(title) })),
  { title: t(snoTitle), id: 'science' },
  ...discoveries.value.map((d) => ({ title: d.title, id: d.id })),
  { title: t('Новости Высшей школы'), id: 'university-news' },
  { title: t('Контакты Высшей школы'), id: 'contacts' },
]);
const searchResults = computed(() => {
  const value = query.value.trim().toLocaleLowerCase('ru');
  return searchItems.value.filter((item) =>
    `${item.title} ${item.aliases || ''}`.toLocaleLowerCase('ru').includes(value)
  );
});

async function openDialog(kind: DialogKind, title = '', text = '') {
  dialogKind.value = kind;
  dialogTitle.value = title;
  dialogText.value = text;
  query.value = '';
  await nextTick();
  if (!dialog.value?.open) dialog.value?.showModal();
}

function openDetails(title: string, aquarium = false) {
  return openDialog(
    aquarium ? 'aquarium' : 'coming-soon',
    title.replace(/\n/g, ' '),
    aquarium
      ? 'Откройте удивительный мир под водой: познакомьтесь с обитателями аквариумов, найдите интересные курсы и создайте свой аквамир вместе со школой аквариумистики.'
      : 'Мы уже готовим этот раздел. Совсем скоро здесь появятся подробная информация и полезные материалы. Загляните к нам чуть позже — будем рады продолжить знакомство!'
  );
}

function openProgramCard(program: (typeof sourcePrograms)[number]) {
  if (isDegreeId(program.id)) return openProgramme(program.id);
  if (program.id === 'dpo') return openDialog('dpo');
  return openDetails(program.title);
}

function openProgramme(level: DegreeId) {
  activeDegree.value = level;
  return openDialog('programme');
}

async function openProgrammeList(level: DegreeId) {
  activeDegree.value = level;
  await openDialog('programme-list');
  document.getElementById('genesis-dialog-title')?.focus();
}

async function returnToProgramme() {
  if (!activeDegree.value) return;
  await openProgramme(activeDegree.value);
  programmesButton.value?.focus();
}

function showAdmissions() {
  closeDialog();
  window.location.hash = 'admissions';
  return jumpTo('admissions');
}

function closeDialog() {
  dialog.value?.close();
}

async function jumpTo(id: string) {
  if (dpoSchoolIds.has(id)) return openDialog('dpo');
  closeDialog();
  await nextTick();
  const target = document.getElementById(id);
  target?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    block: 'start',
  });
  target?.focus({ preventScroll: true });
}

onMounted(() => {
  updateHeader();
  updateDocumentVisibility();
  window.addEventListener('scroll', updateHeader, { passive: true });
  document.addEventListener('visibilitychange', updateDocumentVisibility);
  const galaxies = page.value?.querySelectorAll('.g-galaxy') || [];
  if ('IntersectionObserver' in window) {
    motionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) =>
          entry.target.classList.toggle('g-galaxy--visible', entry.isIntersecting)
        );
      },
      { threshold: 0 }
    );
    galaxies.forEach((galaxy) => motionObserver?.observe(galaxy));
  } else {
    galaxies.forEach((galaxy) => galaxy.classList.add('g-galaxy--visible'));
  }
  try {
    language.value = localStorage.getItem('genesis-language') === 'en' ? 'en' : 'ru';
  } catch {
    /* Use the default theme. */
  }
  if (isDegreeId(route.query.programmes)) void openProgrammeList(route.query.programmes);
  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  )
    return;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('g-is-visible');
          observer?.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  page.value?.querySelectorAll('.g-reveal').forEach((element) => observer?.observe(element));
  page.value?.classList.add('g-motion-ready');
});

onBeforeUnmount(() => {
  observer?.disconnect();
  motionObserver?.disconnect();
  window.removeEventListener('scroll', updateHeader);
  document.removeEventListener('visibilitychange', updateDocumentVisibility);
  closeDialog();
  document.documentElement.lang = originalLang;
  document.title = originalTitle;
});
</script>

<template>
  <div ref="page" class="genesis" :class="{ 'genesis--inactive': !isDocumentVisible }">
    <a class="g-skip" href="#university-main"> {{ t('Перейти к содержимому') }} </a>

    <div class="g-shell g-top" :class="{ 'g-top--compact': compactHeader }">
      <header class="g-header" :aria-label="t('Шапка Высшей школы')">
        <div class="g-header__brand">
          <button
            class="g-icon-button g-menu-button"
            type="button"
            :aria-label="t('Открыть меню Высшей школы')"
            aria-haspopup="dialog"
            @click="openDialog('menu')"
          >
            <img src="/genesis/s1-imgMenu.svg" width="24" height="24" alt="" />
          </button>
          <a class="g-brand" href="#" :aria-label="t('Высшая школа ИТ и ИИ — главная')">
            <img src="/genesis/s1-img.svg" width="48" height="48" alt="" />
            <span> {{ t(schoolShortName) }} </span>
          </a>
        </div>
        <nav class="g-header__nav" :aria-label="t('Основная навигация')">
          <a href="#admissions"> {{ t('Поступающим') }} </a>
          <a href="#student-life"> {{ t('Обучающимся') }} </a>
          <a href="#university-news"> {{ t('Новости') }} </a>
          <a href="#contacts"> {{ t('Контакты') }} </a>
        </nav>
        <div class="g-header__tools">
          <button
            class="g-icon-button"
            type="button"
            :aria-label="t('Поиск по сайту')"
            aria-haspopup="dialog"
            @click="openDialog('search')"
          >
            <img src="/genesis/s1-imgSearch.svg" width="24" height="24" alt="" />
          </button>
          <button
            class="g-language"
            type="button"
            :aria-label="language === 'ru' ? 'Switch to English' : t('Переключить на русский')"
            @click="toggleLanguage"
          >
            {{ language.toUpperCase() }} <span aria-hidden="true">↔</span>
          </button>
          <GenesisAction
            class="g-login"
            tone="outline"
            :icon="'/genesis/s1-imgArrow1.svg'"
            @click="
              openDialog(
                'info',
                t('Личный кабинет'),
                t('Вход и регистрация в Высшей школе скоро станут доступны.')
              )
            "
          >
            {{ t('Вход / Регистрация') }}
          </GenesisAction>
        </div>
      </header>
    </div>

    <main id="university-main" tabindex="-1">
      <section class="g-shell g-hero-shell" aria-labelledby="university-title">
        <div class="g-hero">
          <img
            class="g-hero__orbit"
            src="/genesis/s1-img1.svg"
            width="870"
            height="760"
            alt=""
            aria-hidden="true"
          />
          <div class="g-intro">
            <div class="g-intro__heading">
              <h1 id="university-title">{{ t(schoolName) }}</h1>
            </div>
            <div class="g-quick-institutes">
              <a
                v-for="faculty in faculties"
                :key="faculty.number"
                :href="`#institute-${faculty.number}`"
                class="g-quick-institute"
              >
                <div>
                  <p class="g-eyebrow">{{ t('ФАКУЛЬТЕТ /') }} {{ faculty.number }}</p>
                  <h2>{{ faculty.title }}</h2>
                </div>
                <span class="g-inline-link">
                  <span>{{ t('О факультете') }}</span>
                  <span class="g-inline-link__arrow" aria-hidden="true">↗</span>
                </span>
              </a>
            </div>
            <div class="g-intro__actions">
              <GenesisAction href="#admissions" tone="pink"> {{ t('Поступить') }} </GenesisAction>
              <GenesisAction href="#directions" tone="text" icon="/genesis/s1-imgDiag.svg">
                {{ t('Выбрать направление') }}
              </GenesisAction>
            </div>
          </div>

          <div class="g-universes">
            <p class="g-eyebrow">{{ t('ВСЕЛЕННАЯ ВАШИХ ВОЗМОЖНОСТЕЙ') }}</p>
            <div class="g-universes__grid">
              <a
                v-for="universe in heroUniverses"
                :key="universe.id"
                :href="`#${universe.id}`"
                class="g-galaxy"
                :data-universe="universe.id"
              >
                <span class="g-galaxy__space"><GenesisGalaxy :variant="universe.id" /></span>
                <span class="g-galaxy__name">{{ universe.name }}</span>
              </a>
            </div>
          </div>
          <img
            class="g-hero__star g-hero__star--1"
            src="/genesis/s1-img9.svg"
            width="10"
            height="10"
            alt=""
          />
          <img
            class="g-hero__star g-hero__star--2"
            src="/genesis/s1-img10.svg"
            width="12"
            height="12"
            alt=""
          />
          <img
            class="g-hero__star g-hero__star--3"
            src="/genesis/s1-img11.svg"
            width="8"
            height="8"
            alt=""
          />
          <img
            class="g-hero__star g-hero__star--4"
            src="/genesis/s1-img11.svg"
            width="8"
            height="8"
            alt=""
          />
          <img
            class="g-hero__star g-hero__star--5"
            src="/genesis/s1-img10.svg"
            width="12"
            height="12"
            alt=""
          />
          <img
            class="g-hero__star g-hero__star--6"
            src="/genesis/s1-img12.svg"
            width="7"
            height="7"
            alt=""
          />
        </div>
      </section>

      <section
        id="directions"
        class="g-shell g-directions"
        aria-labelledby="directions-title"
        tabindex="-1"
      >
        <div class="g-section-heading g-reveal">
          <p class="g-eyebrow">{{ t('ОБРАЗОВАТЕЛЬНЫЕ НАПРАВЛЕНИЯ') }}</p>
          <h2 id="directions-title">{{ t('Ваша следующая ступень') }}</h2>
        </div>
        <div class="g-program-grid">
          <article
            v-for="program in programCards"
            :id="program.id"
            :key="program.id"
            class="g-program-card g-reveal"
            :class="[
              `g-program-card--${program.id}`,
              `g-theme-${program.theme}`,
              {
                'g-program-card--degree': isDegreeId(program.id),
                'g-program-card--pathway': !isDegreeId(program.id),
              },
            ]"
            tabindex="-1"
            :aria-labelledby="`${program.id}-title`"
          >
            <div class="g-program-card__intro">
              <p v-if="program.label" class="g-eyebrow">{{ program.label }}</p>
              <h3 :id="`${program.id}-title`">{{ program.title }}</h3>
              <p class="g-program-card__description">{{ program.description }}</p>
            </div>
            <span
              v-if="program.art"
              class="g-card-illustration"
              :data-art="program.art"
              aria-hidden="true"
            ></span>
            <div class="g-program-card__bottom">
              <dl v-if="isDegreeId(program.id)" class="g-program-facts">
                <div>
                  <dt>{{ t('Программы') }}</dt>
                  <dd>
                    {{ academicProgrammes[program.id].length }}
                  </dd>
                </div>
                <div>
                  <dt>{{ t('Форма обучения') }}</dt>
                  <dd>{{ degreeForms(program.id) }}</dd>
                </div>
                <div>
                  <dt>{{ t('Ближайший набор') }}</dt>
                  <dd>{{ t('Даты уточняются') }}</dd>
                </div>
              </dl>
              <GenesisAction
                aria-haspopup="dialog"
                @click="openProgramCard(program)"
                :tone="['purple', 'panel'].includes(program.theme) ? 'pink' : 'dark'"
                :icon="
                  ['purple', 'panel'].includes(program.theme)
                    ? '/genesis/s2-imgArrow1.svg'
                    : '/genesis/s2-imgArrow.svg'
                "
              >
                {{ t('Подробнее') }}
              </GenesisAction>
            </div>
          </article>
        </div>

        <div id="institutes" class="g-institutes" tabindex="-1">
          <div class="g-institutes__heading g-reveal">
            <p class="g-eyebrow">
              {{
                t('СТРУКТУРА ВЫСШЕЙ ШКОЛЫ ИНФОРМАЦИОННЫХ ТЕХНОЛОГИЙ И ИСКУССТВЕННОГО ИНТЕЛЛЕКТА')
              }}
            </p>
            <h2>{{ t('Факультеты') }}</h2>
          </div>
          <div class="g-institutes__grid">
            <article
              v-for="faculty in faculties"
              :id="`institute-${faculty.number}`"
              :key="faculty.number"
              class="g-institute g-reveal"
              :class="{ 'g-theme-plum': faculty.number === '02' }"
              tabindex="-1"
            >
              <div class="g-institute__intro">
                <p class="g-eyebrow">{{ t('ФАКУЛЬТЕТ /') }} {{ faculty.number }}</p>
                <h3>{{ faculty.title }}</h3>
                <p>{{ faculty.description }}</p>
              </div>
              <div class="g-institute__nav">
                <div class="g-institute__links">
                  <GenesisAction tone="text" icon="/genesis/s2-img3.svg" unavailable>
                    {{ t('Кафедры') }} </GenesisAction
                  ><GenesisAction tone="text" icon="/genesis/s2-img3.svg" unavailable>
                    {{ t('Лаборатории и центры') }}
                  </GenesisAction>
                </div>
                <GenesisAction
                  tone="outline"
                  @click="
                    openDialog(
                      'info',
                      `${t('Факультет')} ${faculty.title.replace(/\n/g, ' ')}`,
                      faculty.description.replace(/\n/g, ' ')
                    )
                  "
                >
                  {{ t('О факультете') }}
                </GenesisAction>
              </div>
              <span class="g-card-illustration" :data-art="faculty.art" aria-hidden="true"></span>
            </article>
          </div>
        </div>
      </section>

      <section
        id="leadership"
        class="g-shell g-leadership"
        aria-labelledby="leadership-title"
        tabindex="-1"
      >
        <div class="g-section-heading">
          <h2 id="leadership-title">{{ t('Руководство и структура') }}</h2>
        </div>
        <div class="g-leadership__layout">
          <nav class="g-leadership__nav" :aria-label="t('Руководство и структура')">
            <ul>
              <li v-for="item in leadershipSections" :key="item.id">
                <a :href="`#${item.id}`">{{ t(item.title) }}</a>
                <ul v-if="item.members">
                  <li v-for="role in item.members" :key="role.id">
                    <a :href="`#${role.id}`">{{ t(role.title) }}</a>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
          <div class="g-leadership__content">
            <section
              v-for="item in leadershipSections"
              :id="item.id"
              :key="item.id"
              :aria-labelledby="`${item.id}-title`"
              tabindex="-1"
            >
              <h3 :id="`${item.id}-title`">{{ t(item.title) }}</h3>
              <ul v-if="item.members" class="g-leadership__members">
                <li v-for="member in item.members" :id="member.id" :key="member.id" tabindex="-1">
                  <span class="g-leadership__avatar" aria-hidden="true"></span>
                  <div>
                    <h4>{{ t(member.title) }}</h4>
                    <p>{{ t('Имя уточняется') }}</p>
                  </div>
                </li>
              </ul>
              <div v-else-if="item.council" class="g-structure-groups">
                <div>
                  <h4>{{ t(item.council.secretary) }}</h4>
                  <p class="g-structure-status">{{ t('Вакансия') }}</p>
                </div>
                <div>
                  <h4>{{ t(item.council.rosterTitle) }}</h4>
                  <ul class="g-structure-slots">
                    <li v-for="vacancy in item.council.vacancies" :key="vacancy">
                      {{ t('Вакансия') }}
                    </li>
                  </ul>
                </div>
                <div>
                  <h4>{{ t('Документы') }}</h4>
                  <ul v-if="item.council.documents.length" class="g-leadership__roles">
                    <li v-for="document in item.council.documents" :key="document">
                      {{ t(document) }}
                    </li>
                  </ul>
                  <p class="g-structure-status">{{ t('Документы готовятся к публикации.') }}</p>
                </div>
              </div>
              <div v-else class="g-structure-groups">
                <div>
                  <h4>{{ t('Факультеты') }}</h4>
                  <details
                    v-for="faculty in facultyDetails"
                    :key="faculty.number"
                    class="g-structure-unit"
                  >
                    <summary>{{ t('Факультет') }} {{ faculty.title }}</summary>
                    <div class="g-structure-unit__details">
                      <p>{{ t('Декан') }} · {{ t('Имя уточняется') }}</p>
                      <template v-if="faculty.departments">
                        <p>{{ t('Кафедры') }}</p>
                        <ul>
                          <li v-for="(department, i) in faculty.departments" :key="i">
                            {{ t(department ?? 'Кафедра · название уточняется') }}
                          </li>
                        </ul>
                      </template>
                      <template v-if="faculty.fields">
                        <p>{{ t('Направления обучения') }}</p>
                        <ul class="g-structure-slots">
                          <li v-for="field in faculty.fields" :key="field">
                            {{ t(field) }}
                          </li>
                        </ul>
                      </template>
                      <a class="g-programmes-link" :href="`#institute-${faculty.number}`">
                        {{ t('О факультете') }} <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </details>
                </div>
                <details v-for="unit in educationUnits" :key="unit.id" class="g-structure-unit">
                  <summary>{{ t(unit.title) }}</summary>
                  <div class="g-structure-unit__details">
                    <ul class="g-leadership__roles">
                      <li v-for="role in unit.roles" :key="role">
                        {{ t(role) }} · {{ t('Имя уточняется') }}
                      </li>
                    </ul>
                    <a
                      class="g-programmes-link"
                      :href="dpoSchoolIds.has(unit.id) ? '#dpo' : `#${unit.id}`"
                    >
                      {{ t('Подробнее') }} <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </details>
              </div>
            </section>
          </div>
        </div>
      </section>

      <section class="g-discover" aria-labelledby="discover-title">
        <div class="g-shell">
          <div class="g-section-heading g-reveal">
            <p class="g-eyebrow">{{ t('ПОЛЕЗНЫЕ РАЗДЕЛЫ') }}</p>
            <h2 id="discover-title">{{ t('Откройте для себя Высшую школу ИТ и ИИ') }}</h2>
          </div>
          <div class="g-discover__grid">
            <article
              v-for="item in discoveries"
              :id="item.id"
              :key="item.id"
              class="g-discovery g-reveal"
              :class="`g-theme-${item.theme}`"
              tabindex="-1"
            >
              <img
                class="g-discovery__illustration"
                :src="item.image"
                width="260"
                height="260"
                alt=""
                loading="lazy"
              />
              <div class="g-discovery__heading">
                <h3>{{ t(item.title) }}</h3>
                <p>{{ item.description }}</p>
              </div>
              <div class="g-discovery__links">
                <GenesisAction
                  v-for="link in item.links"
                  :key="link"
                  tone="text"
                  :icon="
                    item.theme === 'plum' ? '/genesis/s3-imgDiag1.svg' : '/genesis/s3-imgDiag.svg'
                  "
                  unavailable
                >
                  {{ link }}
                </GenesisAction>
                <GenesisAction
                  v-if="item.id === 'science'"
                  :href="snoUrl"
                  :aria-haspopup="snoUrl ? undefined : 'dialog'"
                  tone="text"
                  icon="/genesis/s3-imgDiag1.svg"
                  @click="!snoUrl && openDialog('info', snoTitle, snoDescription)"
                >
                  {{ t(snoTitle) }}
                </GenesisAction>
              </div>
              <GenesisAction
                :tone="item.theme === 'plum' ? 'pink' : 'dark'"
                :icon="
                  item.theme === 'plum' ? '/genesis/s3-imgArrow1.svg' : '/genesis/s3-imgArrow.svg'
                "
                aria-haspopup="dialog"
                @click="openDetails(item.title)"
              >
                {{ t('Подробнее') }}
              </GenesisAction>
            </article>
          </div>
        </div>
      </section>

      <section
        id="university-news"
        class="g-shell g-news"
        aria-labelledby="news-title"
        tabindex="-1"
      >
        <div class="g-news__heading g-reveal">
          <div class="g-section-heading">
            <p class="g-eyebrow">{{ t('НОВОСТИ И АНОНСЫ') }}</p>
            <h2 id="news-title">{{ t('В орбите Высшей школы') }}</h2>
          </div>
          <GenesisAction href="#news-cards" tone="text" icon="/genesis/s4-imgDiag.svg">
            {{ t('Все анонсы') }}
          </GenesisAction>
        </div>
        <p class="g-news__intro">
          {{ t('Знакомство, образовательные траектории, научные открытия') }}
        </p>
        <div id="news-cards" class="g-news__grid">
          <article v-for="item in news" :key="item.title" class="g-news-card g-reveal">
            <div class="g-news-card__cover" :class="`g-theme-${item.theme}`">
              <p>{{ item.cover }}</p>
              <img
                class="g-news-card__galaxy"
                :src="item.image"
                width="240"
                height="240"
                alt=""
                loading="lazy"
              /><img
                class="g-news-card__star"
                src="/genesis/s4-img1.svg"
                width="19"
                height="19"
                alt=""
                loading="lazy"
              />
            </div>
            <div class="g-news-card__body">
              <div class="g-news-card__meta">
                <span class="g-announcement-badge"> {{ t('Анонс') }} </span>
                <p class="g-eyebrow">{{ item.category }}</p>
              </div>
              <h3>{{ t(item.title) }}</h3>
              <p>{{ item.description }}</p>
              <GenesisAction
                tone="text"
                icon="/genesis/s4-imgDiag.svg"
                @click="
                  openDialog(
                    'info',
                    item.title,
                    `${item.description} ${t('Материал готовится к публикации.')}`
                  )
                "
              >
                {{ t('Об анонсе') }}
              </GenesisAction>
            </div>
          </article>
        </div>
      </section>

      <section class="g-shell g-cta-shell" aria-labelledby="next-step-title">
        <div class="g-cta g-reveal">
          <div>
            <h2 id="next-step-title">
              {{ t('Ваш следующий шаг') }} <br />
              {{ t('начинается здесь.') }}
            </h2>
            <p>{{ t('Выберите направление и откройте свою вселенную знаний.') }}</p>
          </div>
          <GenesisAction href="#admissions" icon="/genesis/s5-imgArrow.svg">
            {{ t('Поступить') }}
          </GenesisAction>
        </div>
      </section>
    </main>

    <footer class="g-footer">
      <div class="g-shell">
        <div class="g-footer__grid">
          <div class="g-footer__about">
            <a href="#" class="g-brand"
              ><img src="/genesis/s6-img.svg" width="48" height="48" alt="" loading="lazy" /><span>
                {{ t(schoolShortName) }}
              </span></a
            >
            <p>{{ t(schoolName) }}</p>
            <p>{{ t('Образование длиною в жизнь.') }}</p>
          </div>
          <nav class="g-footer__column" :aria-label="t('Образование')">
            <h2>{{ t('Образование') }}</h2>
            <a
              v-for="universe in universes"
              :key="universe.id"
              :href="
                universe.id === 'aquarium'
                  ? AQUARIUM_URL
                  : dpoSchoolIds.has(universe.id)
                    ? '#dpo'
                    : `#${universe.id}`
              "
              >{{ universe.name }}</a
            >
            <a href="#institutes">{{ t('Факультеты') }}</a>
          </nav>
          <nav class="g-footer__column" :aria-label="t('Высшая школа')">
            <h2>{{ t('Высшая школа') }}</h2>
            <a href="#leadership">{{ t('Руководство и структура') }}</a>
            <a href="#admissions"> {{ t('Поступающим') }} </a
            ><a href="#student-life"> {{ t('Обучающимся') }} </a
            ><a href="#science"> {{ t('Наука') }} </a
            ><a href="#student-life"> {{ t('Студенческая жизнь') }} </a
            ><a href="#university-news"> {{ t('Новости') }} </a>
            <button
              type="button"
              @click="
                openDialog(
                  'info',
                  t('Личный кабинет'),
                  t('Вход и регистрация в Высшей школе скоро станут доступны.')
                )
              "
            >
              {{ t('Личный кабинет') }}
            </button>
          </nav>
          <div id="contacts" class="g-footer__column g-footer__contacts" tabindex="-1">
            <h2>{{ t('Обратная связь') }}</h2>
            <a class="g-footer__email" :href="feedbackHref">{{ feedbackEmail }}</a>
            <a :href="universityContacts.phoneHref">{{ universityContacts.phone }}</a>
            <p>{{ universityContacts.hours }}</p>
            <p class="g-footer__contact-note">{{ t('По вопросам поступления и работы сайта') }}</p>
          </div>
        </div>
        <div class="g-footer__legal">
          <p>{{ t('© 2026 Высшая школа ИТ и ИИ') }}</p>
          <button
            type="button"
            @click="
              openDialog('info', t('Сведения об образовательной организации'), detailLegalText)
            "
          >
            {{ t('Сведения об образовательной организации') }}</button
          ><button type="button" aria-disabled="true" :title="t('Документ готовится к публикации')">
            {{ t('Политика конфиденциальности') }}
          </button>
        </div>
      </div>
    </footer>

    <dialog
      ref="dialog"
      class="g-dialog"
      :class="{
        'g-dialog--menu': dialogKind === 'menu',
        'g-dialog--programme': dialogKind === 'programme',
        'g-dialog--catalogue': dialogKind === 'programme-list',
        'g-dialog--details': dialogKind === 'coming-soon' || dialogKind === 'aquarium',
      }"
      aria-labelledby="genesis-dialog-title"
      @keydown.esc.capture.stop.prevent="closeDialog"
      @click="$event.target === $event.currentTarget && closeDialog()"
    >
      <div class="g-dialog__inner">
        <button
          class="g-dialog__close g-icon-button"
          type="button"
          :aria-label="t('Закрыть окно')"
          @click="closeDialog"
        >
          ×
        </button>
        <template v-if="dialogKind === 'menu'">
          <p class="g-eyebrow">{{ t(schoolShortName) }}</p>
          <h2 id="genesis-dialog-title">{{ t('Ваша вселенная знаний') }}</h2>
          <nav class="g-dialog__menu" :aria-label="t('Меню Высшей школы')">
            <button
              v-for="item in [
                { id: 'directions', title: t('Образование') },
                { id: 'institutes', title: t('Факультеты') },
                { id: 'leadership', title: t('Руководство и структура') },
                { id: 'admissions', title: t('Поступающим') },
                { id: 'student-life', title: t('Обучающимся') },
                { id: 'science', title: t('Наука') },
                { id: 'university-news', title: t('Новости') },
                { id: 'contacts', title: t('Контакты') },
              ]"
              :key="item.id"
              type="button"
              @click="jumpTo(item.id)"
            >
              {{ t(item.title) }}<span aria-hidden="true">↗</span>
            </button>
          </nav>
          <a class="g-dialog__fish" :href="AQUARIUM_URL">
            {{ t('Школа аквариумистики') }} <span aria-hidden="true">↗</span></a
          >
        </template>
        <template v-else-if="dialogKind === 'search'">
          <p class="g-eyebrow">{{ t('НАЙДИТЕ СВОЮ ТРАЕКТОРИЮ') }}</p>
          <h2 id="genesis-dialog-title">{{ t('Поиск по Высшей школе') }}</h2>
          <label for="genesis-search" class="g-sr-only">
            {{ t('Название направления или раздела') }} </label
          ><input
            id="genesis-search"
            v-model="query"
            class="g-search-input"
            type="search"
            :placeholder="t('Направление или раздел')"
            autofocus
            autocomplete="off"
          />
          <p class="g-search-count" role="status">
            {{
              searchResults.length
                ? `${t('Найдено разделов:')} ${searchResults.length}`
                : t('Ничего не найдено. Попробуйте другое название.')
            }}
          </p>
          <ul class="g-search-results">
            <li v-for="item in searchResults" :key="item.id">
              <button type="button" @click="jumpTo(item.id)">
                {{ t(item.title) }}<span aria-hidden="true">↗</span>
              </button>
            </li>
          </ul>
        </template>
        <template v-else-if="dialogKind === 'programme' && activeDegree && activeProgramme">
          <h2 id="genesis-dialog-title">{{ activeProgramme.title }}</h2>
          <p class="g-dialog__text">{{ activeProgramme.description }}</p>
          <GenesisStudyOptions :degree="activeDegree" :language="language" />
          <section class="g-programme-requirements" aria-labelledby="genesis-requirements-title">
            <h3 id="genesis-requirements-title">{{ t('Места и требования') }}</h3>
            <dl class="g-admission-facts">
              <div v-for="field in admissionFields" :key="field">
                <dt>{{ t(field) }}</dt>
                <dd>{{ levelAdmission[field] || t('См. страницу программы') }}</dd>
              </div>
            </dl>
          </section>
          <div class="g-programme-footer">
            <GenesisGrantNotice :degree="activeDegree" :language="language" />
            <div class="g-programme-actions">
              <button
                ref="programmesButton"
                type="button"
                class="g-action g-action--pink"
                @click="openProgrammeList(activeDegree)"
              >
                <span>{{ t('Смотреть программы') }}</span>
                <img src="/genesis/s1-imgArrow.svg" width="22" height="22" alt="" />
              </button>
              <GenesisAction tone="outline" @click="showAdmissions">
                {{ t('Приёмная комиссия') }}
              </GenesisAction>
            </div>
          </div>
        </template>
        <template v-else-if="dialogKind === 'programme-list' && activeDegree && activeProgramme">
          <div class="g-catalogue-header">
            <button
              type="button"
              class="g-programmes-link g-programmes-back"
              @click="returnToProgramme"
            >
              <span aria-hidden="true">←</span> {{ activeProgramme.title }}
            </button>
            <h2 id="genesis-dialog-title" tabindex="-1">{{ t('Программы обучения') }}</h2>
          </div>
          <ul class="g-catalogue">
            <li v-for="programme in programmeCatalogue" :key="programme.slug">
              <RouterLink
                :to="{
                  name: 'AcademicProgramme',
                  params: { level: activeDegree, slug: programme.slug },
                }"
                class="g-catalogue__item"
                :data-subject="programme.slug"
              >
                <div>
                  <span class="g-catalogue__code">{{ programme.code }}</span>
                  <span class="g-catalogue__title">{{ programme.title[language] }}</span>
                  <span v-if="programme.field" class="g-catalogue__field">{{
                    programme.field[language]
                  }}</span>
                </div>
                <span class="g-catalogue__arrow" aria-hidden="true">↗</span>
                <p class="g-catalogue__overview">{{ programme.overview[language] }}</p>
                <dl class="g-catalogue__facts">
                  <div>
                    <dt>{{ t('Бюджетные места') }}</dt>
                    <dd>{{ programme.budget }}</dd>
                  </div>
                  <div>
                    <dt>{{ t('Платные места') }}</dt>
                    <dd>{{ programme.paid ?? t('Уточняется') }}</dd>
                  </div>
                  <div class="g-catalogue__tuition">
                    <dt>{{ t('Стоимость за семестр') }}</dt>
                    <dd v-for="{ label, cost } in programme.tuition" :key="label">
                      <span>{{ t(label) }}</span>
                      <strong>{{ cost }}</strong>
                    </dd>
                  </div>
                </dl>
              </RouterLink>
            </li>
          </ul>
        </template>
        <template v-else-if="dialogKind === 'dpo'">
          <h2 id="genesis-dialog-title">{{ t('Дополнительное профессиональное образование') }}</h2>
          <div class="g-dpo-schools">
            <GenesisAction
              v-for="school in dpoSchools"
              :key="school.id"
              tone="outline"
              aria-haspopup="dialog"
              @click="openDetails(school.name, school.id === 'aquarium')"
            >
              {{ school.name }}
            </GenesisAction>
          </div>
        </template>
        <template v-else-if="dialogKind === 'coming-soon' || dialogKind === 'aquarium'">
          <div class="g-coming-mark">
            <img src="/genesis/s1-img.svg" width="64" height="64" alt="" />
          </div>
          <p class="g-eyebrow">
            {{
              dialogKind === 'aquarium'
                ? t('ВАША ВСЕЛЕННАЯ УЖЕ ОТКРЫТА')
                : t('ВЫСШАЯ ШКОЛА ИТ И ИИ')
            }}
          </p>
          <h2 id="genesis-dialog-title">{{ t(dialogTitle) }}</h2>
          <p class="g-dialog__text">{{ t(dialogText) }}</p>
          <div class="g-coming-actions">
            <GenesisAction v-if="dialogKind === 'aquarium'" :href="AQUARIUM_URL" tone="pink">
              {{ t('Открыть школу') }}
            </GenesisAction>
            <GenesisAction v-else tone="pink" @click="closeDialog">
              {{ t('Буду ждать') }}
            </GenesisAction>
          </div>
          <p class="g-coming-note">
            {{ t('Образование длиною в жизнь. Новые возможности — впереди.') }}
          </p>
        </template>
        <template v-else
          ><p class="g-eyebrow">{{ t(schoolShortName) }}</p>
          <h2 id="genesis-dialog-title">{{ t(dialogTitle) }}</h2>
          <p class="g-dialog__text">{{ t(dialogText) }}</p>
          <GenesisAction tone="pink" @click="closeDialog">
            {{ t('Понятно') }}
          </GenesisAction></template
        >
      </div>
    </dialog>
  </div>
</template>
