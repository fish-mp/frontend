import type { DegreeId, ProgrammeSubject } from './academicProgrammes';

export type Copy = { ru: string; en: string };
type ProgrammeData<T> = Record<DegreeId, Record<ProgrammeSubject, T>>;

const copy = (ru: string, en: string): Copy => ({ ru, en });

interface StudyOptions {
  inPersonMonths: number;
  correspondenceMonths?: number;
  earlyPaymentDiscount: number;
}

export const studyOptions: Record<DegreeId, StudyOptions> = {
  bachelor: {
    inPersonMonths: 48,
    correspondenceMonths: 54,
    earlyPaymentDiscount: 280000,
  },
  masters: {
    inPersonMonths: 24,
    correspondenceMonths: 30,
    earlyPaymentDiscount: 250000,
  },
  postgraduate: {
    inPersonMonths: 36,
    correspondenceMonths: 48,
    earlyPaymentDiscount: 250000,
  },
};

interface AdmissionExample {
  budget: number;
  paid: number;
  semesterTuition: number;
  correspondenceTuition?: number;
  formatNote?: Copy;
}

// Each reference contains [full-time, correspondence] in thousands of roubles per semester.
// Dividing the sums is equivalent to dividing the averages for the same set of universities.
const correspondenceTuitionIncrease = 0.1;

function withCorrespondenceTuition(
  admission: AdmissionExample,
  references: readonly (readonly [number, number])[]
): AdmissionExample {
  let fullTimeTotal = 0;
  let correspondenceTotal = 0;
  for (const [fullTime, correspondence] of references) {
    fullTimeTotal += fullTime;
    correspondenceTotal += correspondence;
  }
  const fee = (admission.semesterTuition * correspondenceTotal) / fullTimeTotal;
  const previousFee = Math.round(fee / 1000) * 1000;
  const estimate = previousFee + Math.round(previousFee * correspondenceTuitionIncrease);
  return {
    ...admission,
    correspondenceTuition: Math.max(estimate, Math.ceil(admission.semesterTuition / 2)),
  };
}

export const admissionExamples: ProgrammeData<AdmissionExample> = {
  bachelor: {
    // IGA and IILE.
    economics: withCorrespondenceTuition({ budget: 10, paid: 116, semesterTuition: 167000 }, [
      [129, 59],
      [165, 60],
    ]),
    // IGA and MFUA.
    ai: withCorrespondenceTuition({ budget: 10, paid: 200, semesterTuition: 180000 }, [
      [99, 48],
      [189, 50],
    ]),
    // IGA.
    law: withCorrespondenceTuition(
      {
        budget: 10,
        paid: 462,
        semesterTuition: 210000,
        formatNote: copy(
          'Заочная форма доступна на базе высшего или профильного среднего профессионального образования.',
          'Correspondence study requires prior higher education or a relevant vocational qualification.'
        ),
      },
      [[129, 59]]
    ),
  },
  masters: {
    // IGA.
    economics: withCorrespondenceTuition({ budget: 8, paid: 12, semesterTuition: 125000 }, [
      [110, 55],
    ]),
    // Tula State University and UUST.
    ai: withCorrespondenceTuition({ budget: 15, paid: 20, semesterTuition: 143000 }, [
      [102.5, 44.5],
      [96.4, 34.75],
    ]),
    // IGA, Irkutsk State University and UUST.
    law: withCorrespondenceTuition({ budget: 5, paid: 16, semesterTuition: 180000 }, [
      [110, 55],
      [112.95, 41.6],
      [86.6, 59.8],
    ]),
  },
  postgraduate: {
    // IFL, 5.2.3: total fees spread over six and eight semesters respectively.
    economics: withCorrespondenceTuition({ budget: 3, paid: 116, semesterTuition: 210000 }, [
      [435 / 6, 430 / 8],
    ]),
    // KGASU, comparable 09.06.01 postgraduate programme, fourth year in 2024/25.
    ai: withCorrespondenceTuition({ budget: 3, paid: 200, semesterTuition: 190000 }, [
      [170.12 / 2, 33.07 / 2],
    ]),
    // University of the Prosecutor's Office, postgraduate tariffs for the 2026 intake.
    law: withCorrespondenceTuition({ budget: 3, paid: 2, semesterTuition: 158000 }, [
      [349.95 / 2, 154.326 / 2],
    ]),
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
