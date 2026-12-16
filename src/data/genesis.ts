export const schoolName = 'Высшая школа информационных технологий и искусственного интеллекта';
export const schoolShortName = 'Высшая школа ИТ и ИИ';

export const universes = [
  { id: 'bachelor', name: 'Бакалавриат' },
  { id: 'masters', name: 'Магистратура', image: '/genesis/s1-img3.svg' },
  { id: 'postgraduate', name: 'Аспирантура', image: '/genesis/s1-img4.svg' },
  { id: 'dpo', name: 'ДПО', image: '/genesis/s1-img5.svg' },
  { id: 'college', name: 'Колледж', image: '/genesis/s1-img6.svg' },
  { id: 'digital-school', name: 'Цифровая школа «Генезис-X»', image: '/genesis/s1-img7.svg' },
  { id: 'aquarium', name: 'Школа аквариумистики', image: '/genesis/s1-img8.svg' },
];

export const feedbackEmail = 'support@inco-edu.ru';

// Shared phone and opening hours, kept at the owner's request.
export const universityContacts = {
  phone: '+7 (916) 435-40-10',
  phoneHref: 'tel:+79164354010',
  hours: 'Пн–пт, 09:30–18:30',
};

export const degreeIds = ['bachelor', 'masters', 'postgraduate'] as const;
export const admissionFields = [
  'Форма обучения',
  'Срок обучения',
  'Бюджетные места',
  'Платные места',
  'Стоимость обучения',
  'Вступительные испытания',
  'Приём иностранных граждан',
];

export const programs = [
  {
    id: 'bachelor',
    label: 'ВЫСШЕЕ ОБРАЗОВАНИЕ',
    title: 'Бакалавриат',
    description: 'Получите базовую подготовку и выберите направление профессионального развития.',
    art: 'compass',
    theme: 'degree',
  },
  {
    id: 'masters',
    label: 'ВЫСШЕЕ ОБРАЗОВАНИЕ',
    title: 'Магистратура',
    description: 'Углубляйте знания.\nСоздавайте новые возможности\nдля профессионального роста.',
    art: 'layers',
    theme: 'degree',
  },
  {
    id: 'postgraduate',
    label: 'НАУКА И ИССЛЕДОВАНИЯ',
    title: 'Аспирантура',
    description: 'От исследовательского вопроса\nк собственным открытиям\nи развитию науки.',
    art: 'atom',
    theme: 'degree',
  },
  {
    id: 'college',
    label: 'ОБРАЗОВАТЕЛЬНОЕ НАПРАВЛЕНИЕ',
    title: 'Колледж',
    description: 'Экономическое направление',
    art: 'book',
    theme: 'panel',
  },
  {
    id: 'dpo',
    label: 'ПРОФЕССИОНАЛЬНОЕ РАЗВИТИЕ',
    title: 'Дополнительное профессиональное образование',
    description: 'Повышение квалификации и профессиональная переподготовка.',
    art: 'training',
    theme: 'purple',
  },
  {
    id: 'digital-school',
    title: 'Цифровая школа «Генезис-X»',
    description: 'Открывать мир знаний\nи находить свои интересы.',
    theme: 'soft',
  },
  {
    id: 'aquarium',
    title: 'Школа\nаквариумистики',
    description: 'Исследовать жизнь под водой\nи создавать свой аквамир.',
    theme: 'rose',
  },
];

export const faculties = [
  {
    number: '01',
    art: 'chip',
    title: 'Цифровых технологий\nи информационного права',
    description:
      'Искусственный интеллект, анализ данных\nи правовое сопровождение цифровых проектов.',
  },
  {
    number: '02',
    art: 'chart',
    title: 'Цифровой экономики,\nуправления и инновационного\nразвития',
    description: 'Цифровая экономика, управление инновациями\nи предпринимательство.',
  },
  {
    number: '03',
    art: 'certificate',
    title: 'Дополнительного профессионального образования',
    description: 'Повышение квалификации и профессиональная переподготовка.',
  },
];

export const discoveries = [
  {
    id: 'admissions',
    title: 'Приёмная комиссия',
    description: 'Ваш путь в Высшую школу начинается здесь.',
    links: ['Правила приёма', 'Контрольные цифры приёма', 'Профили подготовки'],
    image: '/genesis/s3-img.svg',
    theme: 'lavender',
  },
  {
    id: 'international',
    title: 'Иностранцам',
    description: 'Образование, которое объединяет.',
    links: ['Поступление иностранных граждан', 'Подготовка документов', 'Миграционный учёт'],
    image: '/genesis/s3-img1.svg',
    theme: 'rose',
  },
  {
    id: 'science',
    title: 'Наука',
    description: 'Идеи, исследования и новые открытия.',
    links: ['Лаборатории и центры', 'Направления исследований', 'Научные мероприятия'],
    image: '/genesis/s3-img2.svg',
    theme: 'plum',
  },
  {
    id: 'student-life',
    title: 'Студенческая жизнь',
    description: 'Находите единомышленников. Создавайте своё.',
    links: ['События и сообщества', 'Студенческие проекты', 'Поддержка обучающихся'],
    image: '/genesis/s3-img3.svg',
    theme: 'soft',
  },
];

export const news = [
  {
    cover: 'НОВЫЕ\nВОЗМОЖНОСТИ',
    category: 'ВЫСШАЯ ШКОЛА',
    title: 'Знакомство с Высшей школой ИТ и ИИ',
    description: 'Образовательные направления и возможности для вашего развития.',
    image: '/genesis/s4-img.svg',
    theme: 'plum',
  },
  {
    cover: 'ВАША\nТРАЕКТОРИЯ',
    category: 'ОБРАЗОВАНИЕ',
    title: 'Как найти свою образовательную траекторию',
    description: 'От первого интереса до следующей профессиональной ступени.',
    image: '/genesis/s4-img2.svg',
    theme: 'purple',
  },
  {
    cover: 'ПРОСТРАНСТВО\nОТКРЫТИЙ',
    category: 'НАУКА',
    title: 'Большие открытия начинаются с вопроса',
    description: 'О поиске идей и интересе к научным исследованиям.',
    image: '/genesis/s4-img3.svg',
    theme: 'panel',
  },
];

export const leadershipSections: {
  id: string;
  title: string;
  members?: { id: string; title: string }[];
  council?: {
    secretary: string;
    rosterTitle: string;
    vacancies: number;
    documents: string[];
  };
}[] = [
  {
    id: 'rectorate',
    title: 'Ректорат',
    members: [
      { id: 'rector', title: 'Ректор' },
      { id: 'rector-assistant', title: 'Помощник ректора' },
      { id: 'vice-rector', title: 'Проректор по научной работе' },
      {
        id: 'digital-vice-rector',
        title: 'Проректор по цифровой трансформации и инновационной деятельности',
      },
      {
        id: 'education-vice-rector',
        title: 'Проректор по учебной работе и цифровым образовательным технологиям',
      },
      {
        id: 'international-vice-rector',
        title:
          'Проректор по международному сотрудничеству и цифровой интернационализации образования',
      },
      { id: 'finance-vice-rector', title: 'Проректор по экономике и финансам' },
      {
        id: 'partnerships-vice-rector',
        title:
          'Проректор по взаимодействию с партнёрами, цифровому развитию профессионального и дополнительного образования',
      },
      {
        id: 'security-vice-rector',
        title:
          'Проректор по информационной безопасности и операционной устойчивости цифровой образовательной среды',
      },
      {
        id: 'youth-vice-rector',
        title: 'Проректор по молодёжной политике и развитию цифровых проектов',
      },
      {
        id: 'social-vice-rector',
        title: 'Проректор по социальной политике и цифровым коммуникациям',
      },
      {
        id: 'operations-vice-rector',
        title: 'Проректор по административно-хозяйственной работе и управлению персоналом',
      },
    ],
  },
  {
    id: 'board-of-trustees',
    title: 'Попечительский совет',
    members: [
      { id: 'trustees-chair', title: 'Председатель попечительского совета' },
      { id: 'trustee', title: 'Член попечительского совета' },
    ],
  },
  {
    id: 'supervisory-board',
    title: 'Наблюдательный совет',
    council: {
      secretary: 'Секретарь наблюдательного совета',
      rosterTitle: 'Состав наблюдательного совета',
      vacancies: 6,
      documents: ['Положение о наблюдательном совете', 'Приказ о составе наблюдательного совета'],
    },
  },
  {
    id: 'academic-council',
    title: 'Учёный совет',
    council: {
      secretary: 'Учёный секретарь',
      rosterTitle: 'Состав учёного совета',
      vacancies: 4,
      documents: [],
    },
  },
  { id: 'departments', title: 'Структурные подразделения' },
];

export const facultyStructure: Partial<
  Record<string, { departments?: (string | null)[]; fields?: string[] }>
> = {
  '01': { departments: [null, null, 'Кафедра информационных технологий и бизнеса'] },
  '02': { departments: [null, null, null] },
  '03': {
    fields: [
      'Английский язык',
      'Испанский язык',
      'Китайский язык',
      'Русский язык',
      'Искусственный интеллект',
      'Развитие когнитивных способностей',
      'Программирование',
      'Аквариумистика',
      'Дизайн растений',
    ],
  },
};

export const educationUnits = [
  { id: 'college', title: 'Колледж', roles: ['Директор'] },
  {
    id: 'digital-school',
    title: 'Цифровая школа «Генезис-X»',
    roles: ['Директор', 'Заместитель директора'],
  },
];
