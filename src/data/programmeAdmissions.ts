import type { DegreeId, ProgrammeSubject } from './academicProgrammes';

type Copy = { ru: string; en: string };
type ProgrammeData<T> = Record<DegreeId, Record<ProgrammeSubject, T>>;

const copy = (ru: string, en: string): Copy => ({ ru, en });

export const studyFormats = [
  copy('Очная', 'Full-time'),
  copy('Заочная', 'Correspondence'),
  copy('Очно-заочная', 'Part-time'),
];

export const studyDurations: Record<DegreeId, Copy> = {
  bachelor: copy('Около 4 лет очно', 'About 4 years full-time'),
  masters: copy('Около 2 лет очно', 'About 2 years full-time'),
  postgraduate: copy('Около 3 лет очно', 'About 3 years full-time'),
};

interface AdmissionExample {
  budget: number;
  paid: number;
  semesterTuition: number;
  formatNote?: Copy;
}

export const admissionExamples: ProgrammeData<AdmissionExample> = {
  bachelor: {
    economics: { budget: 10, paid: 116, semesterTuition: 167000 },
    ai: { budget: 10, paid: 200, semesterTuition: 170000 },
    law: {
      budget: 10,
      paid: 462,
      semesterTuition: 210000,
      // https://priem.spb.ranepa.ru/?programs=yurisprudencziya
      formatNote: copy(
        'Заочная форма доступна на базе высшего или профильного среднего профессионального образования.',
        'Correspondence study requires prior higher education or a relevant vocational qualification.'
      ),
    },
  },
  masters: {
    economics: { budget: 8, paid: 12, semesterTuition: 200000 },
    ai: { budget: 15, paid: 20, semesterTuition: 180000 },
    law: { budget: 5, paid: 16, semesterTuition: 180000 },
  },
  postgraduate: {
    economics: { budget: 3, paid: 116, semesterTuition: 210000 },
    ai: { budget: 3, paid: 200, semesterTuition: 190000 },
    law: { budget: 3, paid: 2, semesterTuition: 160000 },
  },
};

export const bachelorMinimum = copy(
  'Минимум — 45 баллов по каждому предмету.',
  'Minimum: 45 points per subject.'
);
export const bachelorExams: Record<ProgrammeSubject, Copy> = {
  economics: copy(
    'ЕГЭ: профильная математика и русский язык. Предмет по выбору: обществознание или информатика.',
    'Unified State Exam: advanced mathematics and Russian. Elective: social studies or computer science.'
  ),
  ai: copy(
    'ЕГЭ: профильная математика и русский язык. Предмет по выбору: информатика или физика.',
    'Unified State Exam: advanced mathematics and Russian. Elective: computer science or physics.'
  ),
  law: copy(
    'ЕГЭ: обществознание и русский язык. Предмет по выбору: история или иностранный язык.',
    'Unified State Exam: social studies and Russian. Elective: history or a foreign language.'
  ),
};

export const graduateExams: Record<Exclude<DegreeId, 'bachelor'>, Copy> = {
  masters: copy(
    'Комплексный экзамен (собеседование + тест).',
    'Comprehensive exam (interview + test).'
  ),
  postgraduate: copy('Экзамен (собеседование + портфолио).', 'Exam (interview + portfolio).'),
};

type CareerPhoto = `${'economics' | 'technology' | 'law'}-${'tl' | 'tr' | 'bl' | 'br'}`;
type PayEstimate = { title: Copy; amount: number; photo: CareerPhoto; description?: Copy };
const careerPayIncrease = 80000;
const pay = (
  photo: CareerPhoto,
  ru: string,
  en: string,
  baseAmount: number
): PayEstimate => ({
  photo,
  title: copy(ru, en),
  amount: baseAmount + careerPayIncrease,
});

// Base amounts from Rosstat, Labour and Employment in Russia, table 7.30.
// https://rosstat.gov.ru/storage/mediabank/Trud_2025.pdf#page=166
const economist = pay('economics-tl', 'Экономист', 'Economist', 84950);
const financialAnalyst = pay(
  'economics-tr',
  'Финансовый аналитик',
  'Financial analyst',
  99583
);
const softwareDeveloper = pay(
  'technology-tl',
  'Разработчик ПО',
  'Software developer',
  154799
);
const lawyer = pay('law-tl', 'Юрист', 'Lawyer', 86798);
const lecturer = pay(
  'economics-br',
  'Преподаватель вуза',
  'University lecturer',
  77626
);

// https://dreamjob.ru/salary/ml-engineer
const mlEngineer = pay('technology-tr', 'ML-инженер', 'ML engineer', 185000);
// https://dreamjob.ru/salary/analitik-dannyh
const dataAnalyst = pay('technology-bl', 'Аналитик данных', 'Data analyst', 117000);
// https://dreamjob.ru/salary/data-scientist
const dataScientist = pay('technology-br', 'Data Scientist', 'Data scientist', 150000);
// https://finder.work/salaries/pomoschnik_yurista
const legalAssistant = pay('law-bl', 'Помощник юриста', 'Legal assistant', 89700);
// https://finder.work/salaries/yuriskonsult
const legalCounsel = pay('law-tr', 'Юридический консультант', 'Legal counsel', 83500);

// Use the former analytical department role as the illustrative salary baseline.
const civilServant: PayEstimate = {
  ...pay('law-br', 'Госслужащий', 'Civil servant', 98000),
  description: copy('Практика в государственных органах', 'Placement with a government body'),
};

export const careerPaths: ProgrammeData<PayEstimate[]> = {
  bachelor: {
    economics: [economist, financialAnalyst, civilServant],
    ai: [softwareDeveloper, dataAnalyst, civilServant],
    law: [legalAssistant, lawyer, civilServant],
  },
  masters: {
    economics: [financialAnalyst, economist, civilServant],
    ai: [mlEngineer, dataScientist, civilServant],
    law: [lawyer, legalCounsel, civilServant],
  },
  postgraduate: {
    economics: [economist, lecturer, civilServant],
    ai: [dataScientist, mlEngineer, civilServant],
    law: [lawyer, lecturer, civilServant],
  },
};
