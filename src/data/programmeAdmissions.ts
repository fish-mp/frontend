import type { DegreeId, ProgrammeSubject } from './academicProgrammes';

export type Copy = { ru: string; en: string };
type ProgrammeData<T> = Record<DegreeId, Record<ProgrammeSubject, T>>;

const copy = (ru: string, en: string): Copy => ({ ru, en });

interface StudyOptions {
  inPersonMonths: number;
  correspondenceMonths?: number;
  earlyPaymentAnnualTuition: number;
}

export const studyOptions: Record<DegreeId, StudyOptions> = {
  bachelor: {
    inPersonMonths: 48,
    correspondenceMonths: 54,
    earlyPaymentAnnualTuition: 280000,
  },
  masters: {
    inPersonMonths: 24,
    correspondenceMonths: 30,
    earlyPaymentAnnualTuition: 250000,
  },
  postgraduate: {
    inPersonMonths: 36,
    correspondenceMonths: 48,
    earlyPaymentAnnualTuition: 250000,
  },
};

interface AdmissionExample {
  budget: number;
  paid: number | null;
  semesterTuition: number;
  formatNote?: Copy;
}

export const admissionExamples: ProgrammeData<AdmissionExample> = {
  bachelor: {
    economics: { budget: 10, paid: 116, semesterTuition: 187500 },
    ai: { budget: 10, paid: 200, semesterTuition: 191500 },
    law: {
      budget: 10,
      paid: 462,
      semesterTuition: 200000,
      formatNote: copy(
        'Заочная форма доступна на базе высшего или профильного среднего профессионального образования.',
        'Correspondence study requires prior higher education or a relevant vocational qualification.'
      ),
    },
  },
  masters: {
    economics: { budget: 8, paid: 29, semesterTuition: 175000 },
    ai: { budget: 15, paid: 50, semesterTuition: 180500 },
    law: { budget: 5, paid: 116, semesterTuition: 191500 },
  },
  postgraduate: {
    economics: { budget: 3, paid: 15, semesterTuition: 200000 },
    ai: { budget: 3, paid: 25, semesterTuition: 194000 },
    law: { budget: 3, paid: 58, semesterTuition: 184500 },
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
type CareerRole = { title: Copy; photo: CareerPhoto; salary: number; description?: Copy };

const roleWithSalary = (
  photo: CareerPhoto,
  ru: string,
  en: string,
  salary: number
): CareerRole => ({
  photo,
  title: copy(ru, en),
  salary,
});

// Restore the earlier displayed estimates. The legal figures are ordered by responsibility.
const economist = roleWithSalary('economics-tl', 'Экономист', 'Economist', 164950);
const financialAnalyst = roleWithSalary(
  'economics-tr',
  'Финансовый аналитик',
  'Financial analyst',
  179583
);
const softwareDeveloper = roleWithSalary(
  'technology-tl',
  'Разработчик ПО',
  'Software developer',
  234799
);
const lecturer = roleWithSalary(
  'economics-br',
  'Преподаватель вуза',
  'University lecturer',
  157626
);
const mlEngineer = roleWithSalary('technology-tr', 'ML-инженер', 'ML engineer', 265000);
const dataAnalyst = roleWithSalary('technology-bl', 'Аналитик данных', 'Data analyst', 197000);
const dataScientist = roleWithSalary('technology-br', 'Data Scientist', 'Data scientist', 230000);
const legalAssistant = roleWithSalary('law-bl', 'Помощник юриста', 'Legal assistant', 163500);
const lawyer = roleWithSalary('law-tl', 'Юрист', 'Lawyer', 166798);
const legalCounsel = roleWithSalary('law-tr', 'Юридический консультант', 'Legal counsel', 169700);

const civilServant: CareerRole = {
  ...roleWithSalary('law-br', 'Госслужащий', 'Civil servant', 178000),
  description: copy('Работа в государственных органах', 'Work in government bodies'),
};

export const careerPaths: ProgrammeData<CareerRole[]> = {
  bachelor: {
    economics: [economist, financialAnalyst, civilServant],
    ai: [dataAnalyst, softwareDeveloper, civilServant],
    law: [legalAssistant, lawyer, civilServant],
  },
  masters: {
    economics: [economist, financialAnalyst, civilServant],
    ai: [dataScientist, mlEngineer, civilServant],
    law: [lawyer, legalCounsel, civilServant],
  },
  postgraduate: {
    economics: [lecturer, economist, civilServant],
    ai: [dataScientist, mlEngineer, civilServant],
    law: [lecturer, lawyer, civilServant],
  },
};
