import type { DegreeId, ProgrammeSubject } from './academicProgrammes';

type Copy = { ru: string; en: string };
type ProgrammeData<T> = Record<DegreeId, Record<ProgrammeSubject, T>>;

const copy = (ru: string, en: string): Copy => ({ ru, en });

interface StudyOptions {
  inPersonDuration: Copy;
  correspondenceDuration: Copy;
  earlyPaymentDiscount: number;
}

export const studyOptions: Record<DegreeId, StudyOptions> = {
  bachelor: {
    inPersonDuration: copy('4 года', '4 years'),
    correspondenceDuration: copy('4 года 6 месяцев', '4 years 6 months'),
    earlyPaymentDiscount: 280000,
  },
  masters: {
    inPersonDuration: copy('2 года', '2 years'),
    correspondenceDuration: copy('2 года 6 месяцев', '2 years 6 months'),
    earlyPaymentDiscount: 250000,
  },
  postgraduate: {
    inPersonDuration: copy('3 года', '3 years'),
    correspondenceDuration: copy('4 года', '4 years'),
    earlyPaymentDiscount: 250000,
  },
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
type Salary = { amount: number; source: string; url: string };
type CareerRole = { title: Copy; photo: CareerPhoto; salary?: Salary; description?: Copy };

const roleWithSalary = (
  photo: CareerPhoto,
  ru: string,
  en: string,
  amount: number,
  source: string,
  url: string
): CareerRole => ({
  photo,
  title: copy(ru, en),
  salary: { amount, source, url },
});

// Rosstat's 2025 yearbook, table 7.30. The other amounts are December 2026 snapshots.
const rosstat = 'https://rosstat.gov.ru/storage/mediabank/Trud_2025.pdf#page=166';
const economist = roleWithSalary(
  'economics-tl',
  'Экономист',
  'Economist',
  84950,
  'Росстат',
  rosstat
);
const financialAnalyst = roleWithSalary(
  'economics-tr',
  'Финансовый аналитик',
  'Financial analyst',
  99583,
  'Росстат',
  rosstat
);
const softwareDeveloper = roleWithSalary(
  'technology-tl',
  'Разработчик ПО',
  'Software developer',
  154799,
  'Росстат',
  rosstat
);
const lecturer = roleWithSalary(
  'economics-br',
  'Преподаватель вуза',
  'University lecturer',
  77626,
  'Росстат',
  rosstat
);
const mlEngineer = roleWithSalary(
  'technology-tr',
  'ML-инженер',
  'ML engineer',
  185000,
  'Dream Job',
  'https://dreamjob.ru/salary/ml-engineer'
);
const dataAnalyst = roleWithSalary(
  'technology-bl',
  'Аналитик данных',
  'Data analyst',
  120000,
  'Dream Job',
  'https://dreamjob.ru/salary/analitik-dannyh'
);
const dataScientist = roleWithSalary(
  'technology-br',
  'Data Scientist',
  'Data scientist',
  140000,
  'Dream Job',
  'https://dreamjob.ru/salary/data-scientist'
);
const legalAssistant = roleWithSalary(
  'law-bl',
  'Помощник юриста',
  'Legal assistant',
  89966,
  'Finder',
  'https://finder.work/salaries/pomoschnik_yurista'
);
const lawyer = roleWithSalary(
  'law-tl',
  'Юрист',
  'Lawyer',
  99100,
  'Finder',
  'https://finder.work/salaries/jurist'
);
const legalCounsel = roleWithSalary(
  'law-tr',
  'Юрисконсульт',
  'Legal counsel',
  79023,
  'Finder',
  'https://finder.work/salaries/yuriskonsult'
);

const civilServant: CareerRole = {
  photo: 'law-br',
  title: copy('Госслужащий', 'Civil servant'),
  description: copy('Практика в государственных органах', 'Placement with a government body'),
};

export const careerPaths: ProgrammeData<CareerRole[]> = {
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
