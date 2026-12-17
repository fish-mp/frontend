import { degreeIds } from './genesis';

export type DegreeId = (typeof degreeIds)[number];
export type ProgrammeSubject = 'economics' | 'ai' | 'law';
type LocalisedText = { ru: string; en: string };

export interface AcademicProgramme {
  slug: ProgrammeSubject;
  code: string;
  title: LocalisedText;
  field?: LocalisedText;
  overview: LocalisedText;
  description: LocalisedText;
  details: LocalisedText[];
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
      overview: text(
        'Как работают рынки, почему компании меняют цены и что говорит отчётность о состоянии бизнеса. Направление объединяет экономическую теорию, количественные методы и анализ решений компаний.',
        'Explore how markets work, why companies change prices and what financial statements tell us. Economics brings together economic theory, quantitative methods and business analysis.'
      ),
      description: text(
        'На программе разбирают, как люди и компании принимают экономические решения и как эти решения влияют на рынки. Вы научитесь читать финансовую отчётность, рассчитывать показатели бизнеса и проверять выводы с помощью статистики. Например, сможете оценить, как рост издержек отразится на цене продукта и прибыли компании.',
        'The programme examines how people and companies make economic decisions and how those decisions shape markets. You will learn to read financial statements, calculate business metrics and test conclusions using statistics. For example, you can assess how rising costs could affect a product’s price and a company’s profit.'
      ),
      details: [
        text(
          "В микроэкономике вы разберётесь, от чего зависит спрос, как компания выбирает объём выпуска и почему у конкурентов могут быть разные цены. Макроэкономика связывает эти решения с инфляцией, занятостью и процентными ставками. На занятиях по статистике вы потренируетесь собирать данные из открытых источников, читать графики и отличать изменение показателя от случайного колебания.",
          "Microeconomics explores what drives demand, how firms choose how much to produce and why competitors charge different prices. Macroeconomics connects those decisions to inflation, employment and interest rates. In statistics you will practise gathering open data, reading charts and distinguishing a change in a measure from random fluctuation."
        ),
        text(
          "В учебном кейсе можно оценить, стоит ли небольшой компании открывать новую точку. Для этого нужно посчитать выручку и расходы, найти точку безубыточности и проверить, что произойдёт при падении спроса. Результат можно оформить как расчёт и короткую аналитическую записку с рекомендацией и её обоснованием.",
          "A case study might ask whether a small firm should open a new location. You would estimate revenue and costs, calculate the break-even point and test what happens if demand falls. The outcome could be a financial model and a short memo explaining your recommendation."
        ),
      ],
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
      overview: text(
        'От программирования и математики к первой модели машинного обучения. В центре направления — работа с данными, разработка алгоритмов и проверка того, насколько хорошо они решают поставленную задачу.',
        'Go from programming and mathematics to a first machine learning model. The focus is on working with data, developing algorithms and evaluating how well they solve a problem.'
      ),
      description: text(
        'Программа знакомит с тем, как устроены системы искусственного интеллекта. Вы разберётесь, как подготовить данные, подобрать алгоритм, обучить модель и проверить её на новых примерах. На таких задачах, как распознавание изображений или прогнозирование спроса, можно проследить весь путь от постановки задачи до оценки результата.',
        'The programme explains how artificial intelligence systems work. You will learn to prepare data, choose an algorithm, train a model and test it on new examples. Problems such as image recognition or demand forecasting illustrate the whole process from defining a task to evaluating the result.'
      ),
      details: [
        text(
          "Подготовка начинается с программирования, алгоритмов, линейной алгебры и теории вероятностей. Эти основы помогают понять, как модель обучается и откуда берутся ошибки. Затем можно перейти к работе с таблицами и текстами: очистить данные, подобрать признаки, разделить выборку на части и сравнить простой алгоритм с более сложным.",
          "The foundations are programming, algorithms, linear algebra and probability. They help explain how models learn and where errors come from. You can then move on to tabular and text data: clean a dataset, select features, split it for training and evaluation, and compare a simple algorithm with a more complex one."
        ),
        text(
          "Один из вариантов учебного проекта — распределение обращений пользователей по категориям. Вы можете составить набор примеров, обучить классификатор и проверить, с какими категориями он чаще ошибается. К прототипу пригодится короткий отчёт с результатами тестирования и примерами, на которых модель пока работает ненадёжно.",
          "One possible project is classifying user enquiries by topic. You could assemble a set of examples, train a classifier and find which categories it struggles with. A short report can accompany the prototype, with test results and examples the model still handles unreliably."
        ),
      ],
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
      overview: text(
        'Правовые основы работы с данными и цифровыми сервисами. Вы изучите, как применять нормы о персональных данных, защищать информационные права и обосновывать правовую позицию.',
        'Study the legal foundations of data and digital services. Learn how to apply personal data rules, protect information rights and build a reasoned legal argument.'
      ),
      description: text(
        'Программа даёт базовую юридическую подготовку и показывает, как право применяется в цифровой среде. Вы будете разбирать, на каких основаниях сервис может собирать данные пользователей, кто отвечает за их обработку и как защищаются права при споре. Для подготовки правовой позиции пригодятся работа с нормативными актами и анализ судебной практики.',
        'The programme covers the foundations of law and how they apply in digital environments. You will examine when a service can collect user data, who is responsible for processing it and how rights are protected in a dispute. Working with legislation and case law helps you build a reasoned legal position.'
      ),
      details: [
        text(
          "Общее юридическое ядро включает основы гражданского, конституционного и административного права. В профильных задачах эти знания применяются к персональным данным, интеллектуальной собственности и работе интернет-площадок. Вы будете учиться искать действующие нормы, читать судебные решения и выделять факты, от которых зависит правовая оценка ситуации.",
          "The legal foundations include civil, constitutional and administrative law. In specialist cases, you apply those concepts to personal data, intellectual property and online platforms. You will practise finding applicable rules, reading court decisions and identifying the facts that matter for legal analysis."
        ),
        text(
          "В учебном кейсе вы можете разобрать запуск сервиса, который собирает сведения о пользователях. Нужно выяснить, какие сведения действительно нужны, кто получит к ним доступ и на каком основании их можно обрабатывать. На этой основе можно подготовить правовое заключение или предложить изменения в пользовательских документах.",
          "A case might involve launching a service that collects user information. You would determine what information it needs, who will access it and what grounds justify processing it. From there, you could prepare a legal opinion or propose changes to the documents users see."
        ),
      ],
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
      overview: text(
        'Углублённый экономический анализ для задач бизнеса и государственной политики. В центре внимания — проверка гипотез, оценка последствий решений и объяснение результатов на основе данных.',
        'Advanced economic analysis for business and public policy, with an emphasis on hypothesis testing, assessing the effects of decisions and communicating results with data.'
      ),
      description: text(
        'На программе экономические модели используют для оценки решений бизнеса и государства. Вы будете работать с данными компаний и рынков, строить прогнозы, сравнивать сценарии и оценивать, насколько выводы зависят от исходных предположений. Один из примеров такой задачи — отделить эффект меры поддержки бизнеса от общего изменения спроса.',
        'The programme uses economic models to assess business and government decisions. You will work with company and market data, produce forecasts, compare scenarios and assess how sensitive your conclusions are to assumptions. One example is separating the effect of a business support policy from a broader change in demand.'
      ),
      details: [
        text(
          "Здесь важно уметь выбирать метод под экономический вопрос. Для прогноза можно работать с временными рядами, для сравнения компаний или регионов — с панельными данными. В каждой задаче вы будете проверять, какие переменные нужно учесть, откуда возникли данные и в каких пределах можно доверять оценке.",
          "Choosing a method to match the economic question is central to this programme. Time series can be used for forecasting and panel data can help compare firms or regions. In each case, you examine which variables matter, where the data came from and how far the estimates can be trusted."
        ),
        text(
          "Для исследовательской работы можно взять вопрос о том, привела ли программа поддержки малого бизнеса к росту занятости. Один из подходов — сравнить похожие регионы до и после запуска меры и проверить, сохраняется ли результат при другом выборе регионов. В итоговой работе важно показать расчёты и объяснить, где остаётся неопределённость.",
          "A research project could ask whether a small-business support scheme increased employment. One approach is to compare similar regions before and after the policy began and test whether the result holds with a different set of regions. The final work should show the estimates and explain where uncertainty remains."
        ),
      ],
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
      overview: text(
        'Проектирование интеллектуальных систем для задач, где важны качество данных, надёжность моделей и воспроизводимость экспериментов. Подходит тем, кто хочет развивать инженерную или исследовательскую практику.',
        'Design intelligent systems for problems where data quality, model reliability and reproducible experiments matter. A direction for developing engineering or research practice.'
      ),
      description: text(
        'Программа углубляет подготовку в машинном обучении и анализе данных. Вы будете сравнивать модели в воспроизводимых экспериментах, разбирать причины ошибок и оценивать качество результатов при изменении входных данных. Отдельное внимание уделяется тому, как внедрять модели и следить за их работой после запуска.',
        'The programme builds on machine learning and data analysis. You will compare models in reproducible experiments, investigate errors and assess how performance changes as inputs shift. It also covers how to deploy models and monitor them once they are in use.'
      ),
      details: [
        text(
          "Вы будете работать с задачами, в которых одного высокого показателя качества недостаточно. В зависимости от задачи приходится учитывать скорость ответа, стоимость обработки и цену ошибки для пользователя. На примерах из анализа текстов и изображений можно сравнить разные архитектуры, способы подготовки данных и методы оценки качества.",
          "You will work on problems where a high aggregate score alone tells you too little. Depending on the application, you may need to consider response time, processing cost and the consequences of an error for the user. Text and image examples let you compare architectures, data preparation methods and evaluation approaches."
        ),
        text(
          "В качестве проекта можно собрать систему поиска по архиву документов. Сначала полезно настроить поиск по ключевым словам, затем сравнить его с поиском по смыслу на одних и тех же запросах. В отчёте можно показать, какие документы система пропускает, сколько времени занимает ответ и как проверять качество после пополнения архива.",
          "A project could build a search system for a document archive. Start with keyword search, then compare it with semantic search using the same queries. A report can show which documents the system misses, how long it takes to respond and how to check quality as the archive grows."
        ),
      ],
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
      overview: text(
        'Углублённая работа с правовыми вопросами, в которых пересекаются интересы бизнеса, государства и граждан. Акцент на исследовании практики, правовой экспертизе и обосновании решений.',
        'Explore advanced legal questions at the intersection of business, government and individual interests, with an emphasis on research, legal review and reasoned decisions.'
      ),
      description: text(
        'Программа посвящена правовой экспертизе цифровых продуктов и процессов. Вы будете сопоставлять нормы и судебную практику, чтобы оценивать риски и предлагать решения для сложных ситуаций. Например, разберёте, какие требования надо учесть при передаче данных между организациями и как распределить юридическую ответственность.',
        'The programme focuses on legal review of digital products and processes. You will compare legislation and court decisions to assess risks and propose solutions to complex cases. For example, you can examine the requirements for exchanging data between organisations and how legal responsibility can be assigned.'
      ),
      details: [
        text(
          "Углублённая работа строится вокруг ситуаций, где к одному продукту применимы требования из нескольких областей права. При разборе цифрового сервиса можно сопоставить правила обработки данных, договорные обязательства и права на программный код. Вы будете сравнивать толкования и проверять, как формулировка закона применяется в судебной и административной практике.",
          "Advanced work centres on situations where rules from several areas of law apply to a single product. Reviewing a digital service might involve reconciling data-processing requirements, contractual obligations and rights in software. You will compare interpretations and examine how legislation is applied by courts and regulators."
        ),
        text(
          "В выпускном исследовании можно рассмотреть передачу части функций цифрового сервиса внешнему подрядчику. Такая задача включает изучение договора и схемы обмена данными, оценку рисков и подготовку вариантов решения. Результат можно представить в виде юридического заключения с аргументами для каждого варианта.",
          "A final research project could examine outsourcing some of a digital service’s functions. This involves studying the contract and the flow of data, assessing the risks and preparing possible solutions. The outcome can be a legal opinion that sets out the reasoning for each option."
        ),
      ],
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
      overview: text(
        'Исследование различий между регионами и отраслями, факторов роста и влияния мер поддержки. Основной фокус — постановка научного вопроса и проверка гипотез на экономических данных.',
        'Study differences across regions and industries, drivers of growth and the impact of policy support. The focus is on framing research questions and testing hypotheses with economic data.'
      ),
      description: text(
        'Аспиранты исследуют, почему территории и отрасли развиваются разными темпами и какую роль играют инвестиции, производительность и государственная политика. Работа над диссертацией включает выбор исследовательского вопроса, анализ региональной или отраслевой статистики и проверку гипотез. Темой может стать влияние инфраструктуры на развитие предприятий в регионе.',
        'Doctoral researchers study why regions and industries develop at different rates and how investment, productivity and public policy contribute. A dissertation involves defining a research question, analysing regional or industry statistics and testing hypotheses. One possible topic is how infrastructure shapes business development in a region.'
      ),
      details: [
        text(
          "Одна из задач аспиранта — превратить общий вопрос о развитии территории в проверяемую гипотезу. Для этого нужно выбрать сопоставимые показатели и учесть отраслевую структуру, миграцию и различия в доступности инфраструктуры. В зависимости от темы можно использовать пространственный анализ, сравнение муниципалитетов или модели на данных за несколько лет.",
          "One doctoral task is turning a broad question about regional development into a testable hypothesis. This requires selecting comparable measures and taking account of industry structure, migration and differences in access to infrastructure. Depending on the topic, methods might include spatial analysis, municipal comparisons or models using several years of data."
        ),
        text(
          "Например, можно исследовать, меняется ли структура занятости после открытия транспортного узла. Такой проект требует обосновать выбор территорий, собрать данные и проверить, нельзя ли объяснить эффект другими событиями. В диссертации вы формулируете вклад работы в исследования региональной экономики и описываете ограничения выводов.",
          "A possible topic is whether employment patterns change after a transport hub opens. The project requires justifying the choice of areas, gathering data and testing whether other events might explain the result. The dissertation sets out the contribution to regional economics and the limits of its conclusions."
        ),
      ],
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
      overview: text(
        'Научные исследования моделей и методов машинного обучения. Работа строится вокруг оригинального вопроса, сравнения с существующими подходами и воспроизводимой экспериментальной проверки.',
        'Conduct research into machine learning models and methods by asking an original question, comparing existing approaches and running reproducible experiments.'
      ),
      description: text(
        'Аспирантура посвящена исследованию методов искусственного интеллекта. Вы выберете научную задачу, изучите опубликованные подходы, предложите свой метод или способ проверки и обоснуете выводы экспериментами. Например, можно исследовать, насколько устойчиво модели работают на данных, которые отличаются от обучающей выборки.',
        'Doctoral study focuses on artificial intelligence methods. You will define a research problem, review published approaches, propose a method or evaluation and support your conclusions with experiments. For example, you could study how reliably models perform on data that differs from their training sets.'
      ),
      details: [
        text(
          "В начале исследования важно сузить вопрос, изучить научные статьи и воспроизвести несколько базовых методов. Это помогает увидеть, где результаты зависят от состава данных, выбранных метрик или настроек эксперимента. Затем можно сформулировать собственную гипотезу и определить, по каким тестам удастся её проверить.",
          "Early research involves narrowing the question, reviewing papers and reproducing a few baseline methods. This helps reveal when results depend on the dataset, metrics or experimental settings. You can then formulate your own hypothesis and decide which tests would assess it."
        ),
        text(
          "Одна из возможных тем — надёжность модели распознавания изображений при смене условий съёмки. Вы можете сравнить несколько методов обучения при одинаковых ограничениях, отдельно разобрать сложные случаи и опубликовать описание экспериментов. Для диссертации важно показать, при каких условиях метод даёт улучшение и где его преимущества исчезают.",
          "One possible topic is the reliability of an image recognition model when capture conditions change. You could compare training methods under the same constraints, examine difficult cases separately and publish a description of the experiments. The dissertation should show when the method improves results and where its advantages disappear."
        ),
      ],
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
      overview: text(
        'Исследования публичного регулирования данных и цифровых сервисов, защиты информационных прав и применения административных норм.',
        'Research public regulation of data and digital services, the protection of information rights and the application of administrative law.'
      ),
      description: text(
        'Аспиранты исследуют, как нормы публичного права действуют в цифровой среде. В работе над диссертацией можно сравнивать законодательство и судебные решения, оценивать практику госорганов и обосновывать предложения по регулированию. Возможная тема — защита прав граждан при обработке данных в государственных информационных системах.',
        'Doctoral researchers examine how public law applies in digital environments. A dissertation can compare legislation and court decisions, assess regulatory practice and develop proposals. One possible topic is protecting citizens’ rights when their data is processed in government information systems.'
      ),
      details: [
        text(
          "В основе работы — анализ конституционных гарантий, административных процедур и полномочий органов власти. Аспирант сопоставляет нормы с судебной и административной практикой, изучает, как регулируются похожие ситуации в разных правовых системах, и обосновывает, какой подход подходит для выбранной проблемы.",
          "The research is grounded in constitutional guarantees, administrative procedures and the powers of public authorities. Doctoral researchers compare rules with court and administrative practice, examine how other legal systems handle similar cases and justify which approach suits the problem under study."
        ),
        text(
          "Возможная тема диссертации — обжалование решений, принятых с использованием государственных информационных систем. В такой работе можно изучить, какую информацию получает гражданин, доступны ли основания решения и как устроена процедура его пересмотра. Результатом могут стать предложения по уточнению требований к уведомлениям или порядку рассмотрения жалоб.",
          "A dissertation might examine appeals against decisions made using government information systems. You could investigate what information citizens receive, whether the reasons for a decision are available and how review procedures work. The research could lead to proposals for clearer notification requirements or complaints procedures."
        ),
      ],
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
