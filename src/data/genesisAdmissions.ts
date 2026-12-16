import { onMounted, shallowRef } from 'vue';
import { academicProgrammes, type DegreeId, type ProgrammeSubject } from './academicProgrammes';
import {
  admissionExamples,
  bachelorExams,
  bachelorMinimum,
  graduateExams,
  studyOptions,
  type Copy,
} from './programmeAdmissions';

export type StudyForm = 'full_time' | 'part_time' | 'correspondence';
export const studyForms: StudyForm[] = ['full_time', 'part_time', 'correspondence'];
export const studyFormLabels: Record<StudyForm, string> = {
  full_time: 'Очная',
  part_time: 'Очно-заочная',
  correspondence: 'Заочная',
};

interface StudyFee {
  months: number;
  semesterTuition: number | null;
}

interface ProgrammeAdmission {
  forms: Partial<Record<StudyForm, StudyFee>>;
  budget: number;
  paid: number;
  exams: Copy;
  minimum: Copy;
  international: Copy;
  formatNote: Copy;
}

interface DegreeAdmission {
  discount: number;
  deadline: string | null;
  deadlineLabel: Copy;
  discountForms: StudyForm[];
  grant: Copy;
}

const documentLabels = {
  standard: 'Образовательный стандарт (ФГОС, PDF)',
  programme_passport: 'Паспорт образовательной программы (PDF)',
  research_passport: 'Паспорт научной специальности (PDF)',
  other: 'Другой документ программы (PDF)',
};
type DocumentKind = keyof typeof documentLabels;

interface AdmissionsResponse {
  programmes: Record<string, ProgrammeAdmission | undefined>;
  levels: Partial<Record<DegreeId, DegreeAdmission>>;
  documents: Record<string, { kind: DocumentKind; path: string }[] | undefined>;
}

const apiOrigin = import.meta.env.VITE_GENESIS_API_ORIGIN?.trim().replace(/\/$/, '') ?? '';
const admissions = shallowRef<AdmissionsResponse>();
let pending: Promise<void> | undefined;
const emptyCopy = { ru: '', en: '' };

function loadAdmissions() {
  if (pending) return pending;
  pending = fetch(`${apiOrigin}/api/genesis/admissions/`, {
    credentials: 'omit',
    signal: AbortSignal.timeout(5000),
  })
    .then(async (response) => {
      if (!response.ok || !response.headers.get('content-type')?.includes('application/json'))
        return;
      const data: AdmissionsResponse = await response.json();
      if (data?.programmes && data.levels && data.documents) admissions.value = data;
    })
    .catch(() => {
      // Standalone previews keep the bundled programme data when Django is unavailable.
    })
    .finally(() => {
      pending = undefined;
    });
  return pending;
}

export function useGenesisAdmissions() {
  onMounted(loadAdmissions);
}

export function programmeAdmission(
  degree: DegreeId,
  subject: ProgrammeSubject
): ProgrammeAdmission {
  const programme = academicProgrammes[degree].find((item) => item.slug === subject);
  const managed = programme && admissions.value?.programmes[programme.code];
  if (managed) return managed;

  const { budget, paid, semesterTuition, correspondenceTuition, formatNote } =
    admissionExamples[degree][subject];
  const durations = studyOptions[degree];
  const fullTime = { months: durations.inPersonMonths, semesterTuition };
  const forms: ProgrammeAdmission['forms'] = { full_time: fullTime };
  if (durations.correspondenceMonths !== undefined) {
    forms.part_time = fullTime;
    forms.correspondence = {
      months: durations.correspondenceMonths,
      semesterTuition: correspondenceTuition ?? null,
    };
  }
  return {
    forms,
    budget,
    paid,
    exams: degree === 'bachelor' ? bachelorExams[subject] : graduateExams[degree],
    minimum: degree === 'bachelor' ? bachelorMinimum : emptyCopy,
    international: {
      ru: 'Паспорт, документ об образовании и заверенные переводы.',
      en: 'Passport, education certificate and certified translations.',
    },
    formatNote: formatNote ?? emptyCopy,
  };
}

export function degreeAdmission(degree: DegreeId): DegreeAdmission {
  return (
    admissions.value?.levels[degree] ?? {
      discount: studyOptions[degree].earlyPaymentDiscount,
      deadline: null,
      deadlineLabel: { ru: '13 августа', en: '13 August' },
      discountForms: studyForms,
      grant: {
        ru: 'Возможно обучение за счет вуза',
        en: 'University-funded study may be available',
      },
    }
  );
}

export function programmeDocuments(code: string) {
  const records = admissions.value?.documents[code] ?? [];
  return records.flatMap(({ kind, path }) =>
    path &&
    Object.prototype.hasOwnProperty.call(documentLabels, kind) &&
    /^\/api\/genesis\/documents\/\d+\/$/.test(path)
      ? [{ kind, label: documentLabels[kind], href: `${apiOrigin}${path}` }]
      : []
  );
}
