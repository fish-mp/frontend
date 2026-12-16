import { degreeIds } from './genesis';

export type DegreeId = (typeof degreeIds)[number];
export type ProgrammeSubject = 'economics' | 'ai' | 'law';
type LocalisedText = { ru: string; en: string };

export interface AcademicProgramme {
  slug: ProgrammeSubject;
  code: string;
  title: LocalisedText;
  field?: LocalisedText;
  documentUrl: string;
  overview: LocalisedText;
  topics: LocalisedText[];
}

const text = (ru: string, en: string): LocalisedText => ({ ru, en });
const computing = text('Информатика и вычислительная техника', 'Computer Science and Engineering');
const informationLaw = text('Информационное право', 'Information Law');
const jurisprudence = text('Юриспруденция', 'Law');
const publicLaw = text('Публично-правовые (государственно-правовые) науки', 'Public Law');

export function isDegreeId(value: unknown): value is DegreeId {
  return degreeIds.some((level) => level === value);
}

export const academicProgrammes: Record<DegreeId, AcademicProgramme[]> = {
  bachelor: [
    {
      slug: 'economics',
      code: '38.03.01',
      title: text('Экономика', 'Economics'),
      documentUrl: 'https://base.garant.ru/74547939/',
      overview: text(
        'Как работают рынки, почему компании меняют цены и что говорит отчётность о состоянии бизнеса. Направление объединяет экономическую теорию, количественные методы и анализ решений компаний.',
        'Explore how markets work, why companies change prices and what financial statements tell us. Economics brings together economic theory, quantitative methods and business analysis.'
      ),
      topics: [
        text('Микроэкономика и макроэкономика', 'Microeconomics and macroeconomics'),
        text('Статистика и интерпретация данных', 'Statistics and data interpretation'),
        text('Финансы и анализ деятельности компаний', 'Finance and business analysis'),
      ],
    },
    {
      slug: 'ai',
      code: '09.03.01',
      title: text('Технологии искусственного интеллекта', 'Artificial Intelligence Technologies'),
      field: computing,
      documentUrl: 'https://www.consultant.ru/document/cons_doc_LAW_280311/',
      overview: text(
        'От программирования и математики к первой модели машинного обучения. В центре направления — работа с данными, разработка алгоритмов и проверка того, насколько хорошо они решают поставленную задачу.',
        'Go from programming and mathematics to a first machine learning model. The focus is on working with data, developing algorithms and evaluating how well they solve a problem.'
      ),
      topics: [
        text('Программирование и алгоритмы', 'Programming and algorithms'),
        text('Математика и инженерия данных', 'Mathematics and data engineering'),
        text('Машинное обучение и оценка моделей', 'Machine learning and model evaluation'),
      ],
    },
    {
      slug: 'law',
      code: '40.03.01',
      title: informationLaw,
      field: jurisprudence,
      documentUrl: 'https://unecon.ru/sveden/files/012664.pdf',
      overview: text(
        'Правовые основы работы с данными и цифровыми сервисами. Вы изучите, как применять нормы о персональных данных, защищать информационные права и обосновывать правовую позицию.',
        'Study the legal foundations of data and digital services. Learn how to apply personal data rules, protect information rights and build a reasoned legal argument.'
      ),
      topics: [
        text('Теория государства и права', 'Theory of state and law'),
        text('Персональные данные и цифровые сервисы', 'Personal data and digital services'),
        text('Судебная практика и правовая аргументация', 'Case law and legal reasoning'),
      ],
    },
  ],
  masters: [
    {
      slug: 'economics',
      code: '38.04.01',
      title: text('Экономика', 'Economics'),
      documentUrl: 'https://www.consultant.ru/document/cons_doc_LAW_361321/',
      overview: text(
        'Углублённый экономический анализ для задач бизнеса и государственной политики. В центре внимания — проверка гипотез, оценка последствий решений и объяснение результатов на основе данных.',
        'Advanced economic analysis for business and public policy, with an emphasis on hypothesis testing, assessing the effects of decisions and communicating results with data.'
      ),
      topics: [
        text('Прикладная эконометрика и прогнозирование', 'Applied econometrics and forecasting'),
        text('Корпоративные финансы и оценка решений', 'Corporate finance and decision analysis'),
        text('Исследование рынков и экономической политики', 'Market and economic policy research'),
      ],
    },
    {
      slug: 'ai',
      code: '09.04.01',
      title: text(
        'Искусственный интеллект и анализ данных',
        'Artificial Intelligence and Data Analysis'
      ),
      field: computing,
      documentUrl: 'https://www.consultant.ru/document/cons_doc_LAW_279930/',
      overview: text(
        'Проектирование интеллектуальных систем для задач, где важны качество данных, надёжность моделей и воспроизводимость экспериментов. Подходит тем, кто хочет развивать инженерную или исследовательскую практику.',
        'Design intelligent systems for problems where data quality, model reliability and reproducible experiments matter. A direction for developing engineering or research practice.'
      ),
      topics: [
        text(
          'Глубокое обучение и интеллектуальные системы',
          'Deep learning and intelligent systems'
        ),
        text('Эксперименты и сравнение моделей', 'Experiments and model comparison'),
        text('Развёртывание и мониторинг моделей', 'Model deployment and monitoring'),
      ],
    },
    {
      slug: 'law',
      code: '40.04.01',
      title: informationLaw,
      field: jurisprudence,
      documentUrl: 'https://base.garant.ru/400419890/',
      overview: text(
        'Углублённая работа с правовыми вопросами, в которых пересекаются интересы бизнеса, государства и граждан. Акцент на исследовании практики, правовой экспертизе и обосновании решений.',
        'Explore advanced legal questions at the intersection of business, government and individual interests, with an emphasis on research, legal review and reasoned decisions.'
      ),
      topics: [
        text('Методология юридического исследования', 'Legal research methods'),
        text('Правовое регулирование цифровой среды', 'Regulation of digital environments'),
        text('Правовая экспертиза и оценка рисков', 'Legal review and risk assessment'),
      ],
    },
  ],
  postgraduate: [
    {
      slug: 'economics',
      code: '5.2.3',
      title: text('Региональная и отраслевая экономика', 'Regional and Sectoral Economics'),
      documentUrl:
        'https://mse.msu.ru/wp-content/uploads/2024/03/7.2-%D0%9F%E2%80%A0%D0%B1%D0%B3%CC%81%D0%93%CC%81%D0%B0%D0%B2-%E2%89%A0%E2%80%A0%D0%B3%D0%B7%E2%89%A0%D0%93%CC%81%C2%A9-%D0%B3%CC%81%E2%80%A2%D0%B6%C2%AE%E2%80%A0%D0%82%D0%BC%E2%89%A0%D0%B2%C2%AE.pdf',
      overview: text(
        'Исследование различий между регионами и отраслями, факторов роста и влияния мер поддержки. Основной фокус — постановка научного вопроса и проверка гипотез на экономических данных.',
        'Study differences across regions and industries, drivers of growth and the impact of policy support. The focus is on framing research questions and testing hypotheses with economic data.'
      ),
      topics: [
        text(
          'Развитие регионов и пространственная экономика',
          'Regional development and spatial economics'
        ),
        text('Производительность и структура отраслей', 'Productivity and industry structure'),
        text(
          'Оценка мер региональной и отраслевой политики',
          'Evaluation of regional and sectoral policies'
        ),
      ],
    },
    {
      slug: 'ai',
      code: '1.2.1',
      title: text(
        'Искусственный интеллект и машинное обучение',
        'Artificial Intelligence and Machine Learning'
      ),
      documentUrl:
        'https://www.susu.ru/sites/default/files/book/1.2.1._iskusstvennyy_intellekt_i_mashinnoe_obuchenie_0.pdf',
      overview: text(
        'Научные исследования моделей и методов машинного обучения. Работа строится вокруг оригинального вопроса, сравнения с существующими подходами и воспроизводимой экспериментальной проверки.',
        'Conduct research into machine learning models and methods by asking an original question, comparing existing approaches and running reproducible experiments.'
      ),
      topics: [
        text('Теория и методы машинного обучения', 'Theory and methods of machine learning'),
        text('Робастность и интерпретируемость моделей', 'Model robustness and interpretability'),
        text('Дизайн и воспроизводимость экспериментов', 'Experimental design and reproducibility'),
      ],
    },
    {
      slug: 'law',
      code: '5.1.2',
      title: informationLaw,
      field: publicLaw,
      documentUrl: 'https://law.vsu.ru/science/dis_council/docs/passport5.1.2.pdf',
      overview: text(
        'Исследования публичного регулирования данных и цифровых сервисов, защиты информационных прав и применения административных норм.',
        'Research public regulation of data and digital services, the protection of information rights and the application of administrative law.'
      ),
      topics: [
        text('Конституционное и административное право', 'Constitutional and administrative law'),
        text('Публичное управление и защита прав', 'Public administration and rights protection'),
        text(
          'Сравнительное правоведение и цифровое регулирование',
          'Comparative law and digital regulation'
        ),
      ],
    },
  ],
};
