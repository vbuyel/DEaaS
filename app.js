/* DEaaS interactive controls and EN/RU localization
   Vanilla JS only; complements assets/system.js and assets/layout/layout.js */
(() => {
  'use strict';

  const TRANSLATIONS = {
    en: {
      _title: 'DEaaS: Data quality operations for digital product teams',
      skip: 'Skip to content',
      cta: 'Order Data Quality Audit',
      'nav.arch': 'Architecture',
      'nav.m1': 'Control layers',
      'nav.m1a': 'Four guarantees',
      'nav.m1a_s': 'Accuracy, lineage, reliability, accountability',
      'nav.m1b': 'Operational stages',
      'nav.m1b_s': 'Eight steps from audit to ops',
      'nav.m1c': 'Quality Control Layer',
      'nav.m1c_s': 'Seven dimensions and hard publish blocks',
      'nav.m2': 'Governance',
      'nav.m2a': 'Data Lineage',
      'nav.m2a_s': 'Source to warehouse metric traceability',
      'nav.m2b': 'Storage compliance',
      'nav.m2b_s': 'Belarus Law 99-Z and GDPR residency',
      'nav.m2c': 'Measured SLA',
      'nav.m2c_s': 'Availability, freshness, and quality targets',
      'nav.quality': 'Quality',
      'nav.compliance': 'Compliance',
      'nav.partners': 'Partners',
      'nav.sla': 'SLA',
      'hero.eyebrow': 'Minsk, Belarus / 99.5% platform availability',
      'hero.h1': 'Data quality control for tech teams',
      'hero.lead': 'DEaaS verifies Google Analytics, Mixpanel, review parsers, and billing streams before broken numbers reach BI or ML.',
      'hero.pause': 'Pause video',
      'hero.play': 'Play video',
      'hero.k1': 'Platform SLA',
      'hero.k2v': '95 to 100',
      'hero.k2': 'Trusted DQS tier',
      'hero.k3v': '<15 min',
      'hero.k3': 'Failure detection',
      'hero.k4v': 'BY 99-Z',
      'hero.k4': 'Local data residency',
      'pillars.h2a': 'Four guarantees behind every dataset.',
      'pillars.h2b': 'Independent quality operations, not another warehouse build.',
      'pillars.m1': '100% pre-publish checks',
      'pillars.t1': 'Verified accuracy',
      'pillars.p1': 'Every batch is reconciled across sources before dashboards or ML models read it.',
      'pillars.m2': 'Source to BI/ML trace',
      'pillars.t2': 'Full data lineage',
      'pillars.p2': 'Track every metric back to raw GA4, Mixpanel, parser, or billing records.',
      'pillars.m3': 'Under 15 min detection',
      'pillars.t3': 'Operational reliability',
      'pillars.p3': 'Pipeline failures trigger incident playbooks before leadership spots a broken report.',
      'pillars.m4': 'Monthly Quality Report',
      'pillars.t4': 'Contract accountability',
      'pillars.p4': 'Written SLA commitments with independent acceptance separated from engineering.',
      'pipe.h2a': 'Eight stages wrapped in quality control.',
      'pipe.h2b': 'Bronze to Gold with zero silent data loss.',
      'pipe.rail': 'Quality Control Layer active across stages 01 to 08',
      'pipe.tag1': 'Entry',
      'pipe.t1': 'Discovery and Audit',
      'pipe.p1': 'Source scan, risk map, and initial Data Quality Assessment.',
      'pipe.tag2': 'Legal',
      'pipe.t2': 'Governance and Security',
      'pipe.p2': 'Jurisdiction residency, RBAC, PII masking, and Governance Passport.',
      'pipe.t3': 'Data Ingestion',
      'pipe.p3': 'Airflow and Python connectors save immutable originals with checksums.',
      'pipe.tag4': 'Core Gate',
      'pipe.t4': 'Quality Control Layer',
      'pipe.p4': 'Seven DQ dimensions, DQS 0 to 100 scoring, and hard publish blocks.',
      'pipe.t5': 'Processing and Quarantine',
      'pipe.p5': 'Deduplication and normalization; failed rows move to Quarantine.',
      'pipe.t6': 'Data Modeling',
      'pipe.p6': 'Unified business marts with approved formulas and schema docs.',
      'pipe.tag7': 'Delivery',
      'pipe.t7': 'SQL, API, Feature Store',
      'pipe.p7': 'Verified tables delivered to BI tools, analysts, and ML pipelines.',
      'pipe.t8': 'Continuous Quality Ops',
      'pipe.p8': 'Live monitoring, incident response, and monthly Quality Reports.',
      'qcl.h2a': 'Quality Control Layer and hard publish blocks.',
      'qcl.h2b': 'One critical mismatch stops release.',
      'qcl.dqs_label': 'Composite Data Quality Score',
      'qcl.t_crit': '0 to 79 Critical',
      'qcl.t_ctrl': '80 to 94 Controlled',
      'qcl.t_trust': '95 to 100 Trusted',
      'qcl.d1': 'Completeness',
      'qcl.d2': 'Accuracy',
      'qcl.d3': 'Consistency',
      'qcl.d4': 'Uniqueness',
      'qcl.d5': 'Validity',
      'qcl.d6': 'Timeliness',
      'qcl.d7': 'Integrity',
      'qcl.tab1': 'Hard Publish Block',
      'qcl.tab2': 'Quarantine Log (2)',
      'qcl.src1': 'Billing API orders',
      'qcl.src2': 'CRM closed orders',
      'qcl.halt_t': 'Publication halted on gold_net_revenue',
      'qcl.halt_s': 'Critical reconciliation delta: 2 missing orders',
      'qcl.blocked': 'Blocked',
      'qcl.note1': 'Average DQS stays at 94, yet the hard reconciliation rule overrides the composite score until the 2 mismatched records are resolved.',
      'qcl.th1': 'Record ID',
      'qcl.th2': 'Source',
      'qcl.th3': 'Rule failed',
      'qcl.th4': 'Action',
      'qcl.r1': 'Missing CRM match',
      'qcl.r2': 'Duplicate webhook',
      'qcl.act': 'Quarantined',
      'qcl.note2': 'Faulty records are never silently dropped. Each quarantined row retains its Bronze payload, SHA-256 checksum, and audit history.',
      'lin.h2a': 'Metric lineage from source to warehouse.',
      'lin.h2b': 'Select a Gold metric to trace its path.',
      'lin.b1': 'Net Revenue',
      'lin.b2': 'Review Sentiment Index',
      'lin.b3': 'Active User Cohorts',
      'lin.c1': '01 Sources',
      'lin.c2': '02 Bronze Raw',
      'lin.c3': '03 Quality Gate + Silver',
      'lin.c4': '04 Gold / Feature Store',
      'lin.n1': 'Events and attribution',
      'lin.n2': 'Product funnels',
      'lin.n3t': 'Review Parser',
      'lin.n3': 'Reviews and comments',
      'lin.n4': 'Invoices and refunds',
      'lin.n5': 'SHA-256 immutable',
      'lin.n6': 'Parser JSON snapshots',
      'lin.n7': 'Airflow 15 min sync',
      'lin.n8t': 'Cross-source reconcile',
      'lin.n8': 'dbt + Soda hard rule',
      'lin.n9t': 'Dedup and PII mask',
      'lin.n10t': 'Freshness and schema',
      'lin.n10': 'OpenLineage contract',
      'lin.n11': 'BI and Finance SQL',
      'lin.n12': 'Product Voice Mart',
      'leg.h2a': 'Legal architecture for personal data storage.',
      'leg.h2b': 'Built for Belarus Law 99-Z and cross-border compliance.',
      'leg.head': 'Security and Governance Passport',
      'leg.t1': 'Belarus Law 99-Z',
      'leg.t2': 'Data Residency',
      'leg.t3': 'PII Masking and RBAC',
      'leg.t4': 'Audit Trail',
      'leg.p1_h': 'Law of the Republic of Belarus No. 99-Z',
      'leg.p1_b': 'Clear separation between Data Controller (client) and Authorized Processor (DEaaS) under a formal Data Processing Agreement.',
      'leg.p1_f1': 'Statutory framework',
      'leg.p1_v1': 'Law No. 99-Z (Belarus)',
      'leg.p1_f2': 'Legal role boundary',
      'leg.p1_v2': 'Controller / Processor DPA',
      'leg.p1_f3': 'Subject rights deletion',
      'leg.p1_v3': 'Propagated to Bronze and Silver',
      'leg.p2_h': 'Isolated jurisdiction storage',
      'leg.p2_b': 'Data stays inside the legal perimeter required by client jurisdiction in Belarus or EU without uncontrolled cross-border transfers.',
      'leg.p2_f1': 'Primary deployment',
      'leg.p2_v1': 'Belarus / EU isolated VPC',
      'leg.p2_f2': 'Cross-border transfer',
      'leg.p2_v2': 'Blocked by network policy',
      'leg.p2_f3': 'Encryption at rest',
      'leg.p3_h': 'PII minimization before analytics',
      'leg.p3_b': 'User identifiers from GA4, Mixpanel, and review parsers are hashed or tokenized before Silver and Gold tables are exposed.',
      'leg.p3_f1': 'Raw PII in Gold marts',
      'leg.p3_v1': '0 fields exposed',
      'leg.p3_f2': 'Access model',
      'leg.p3_v2': 'Least-privilege RBAC',
      'leg.p3_f3': 'Key management',
      'leg.p3_v3': 'Client-owned KMS ready',
      'leg.p4_h': 'Immutable compliance log',
      'leg.p4_b': 'Every schema change, access event, and quarantine action is signed and stored for internal security or regulatory inspection.',
      'leg.p4_f1': 'Bronze integrity',
      'leg.p4_v1': 'SHA-256 batch checksums',
      'leg.p4_f2': 'Log retention',
      'leg.p4_v2': 'Configurable 12 to 60 months',
      'leg.p4_f3': 'Deliverable',
      'leg.p4_v3': 'Security and Governance Passport',
      'part.h2a': 'Potential partners.',
      'part.h2b': 'Where data quality fixes unexpected app results.',
      'part.s1': 'Recommendation drift and track metadata quality',
      'part.s2': 'Delivery ETA, catalog reviews, and regional cloud',
      'part.s3': 'Belarus Law 99-Z compliant local storage contour',
      'part.s4': 'Listing availability and checkout price reconciliation',
      'part.s5': 'Fare quote vs billing checks and ETA timeliness',
      'part.s6': 'SKU specs, search relevance, and review parser hygiene',
      'sla.h2a': 'Measured SLA and monthly quality reports.',
      'sla.h2b': 'Availability, freshness, and quality tracked separately.',
      'sla.c1': 'Availability',
      'sla.l1': 'Platform uptime commitment',
      'sla.c2': 'Freshness',
      'sla.l2': 'Scheduled pipeline run success',
      'sla.c3': 'Quality detection',
      'sla.v3': '<15 min',
      'sla.l3': 'Critical anomaly detection window',
      'sla.c4': 'Incident response',
      'sla.v4': '<30 min',
      'sla.l4': 'On-call engineer reaction time',
      'sla.rep': 'Monthly Quality Report: DQS trend, quarantine incidents, and SLA compliance score.',
      'aud.h2a': 'Order a Data Quality Audit.',
      'aud.h2b': 'Start with a baseline assessment of your live sources.',
      'aud.s1n': 'Step 01',
      'aud.s1': 'Source scan',
      'aud.s2n': 'Step 02',
      'aud.s2': 'Risk map',
      'aud.s3n': 'Step 03',
      'aud.s3': 'DQS baseline',
      'aud.l1': 'Full name',
      'aud.l2': 'Work email',
      'aud.l3': 'Company',
      'aud.l4': 'Primary data sources',
      'aud.o1': 'GA4 and Mixpanel',
      'aud.o2': 'Review and comment parsers',
      'aud.o3': 'Billing, CRM, and API',
      'aud.o4': 'Partner integration inquiry',
      'aud.note': 'Our engineering team in Minsk responds within one business day.',
      'ft.h2': 'Verify every number before publication.',
      'ft.lead': 'Independent data quality operations built in Minsk, Belarus.',
      'ft.lede': 'Trusted data quality infrastructure for digital teams in Minsk, Belarus.',
      'ft.c1': 'Platform',
      'ft.l2': 'Eight stages',
      'ft.l8': 'Data Quality Audit',
      'ft.c3': 'Location',
      'ft.loc': 'Minsk, Belarus',
      'ft.cont': 'BY and EU contours',
      'ft.cred': 'Photographs via Unsplash. Product names and logos are trademarks of their owners.',
      'ft.cred_p': 'Editorial photography licensed under the Unsplash License. Background video from Mixkit. Third-party marks belong to their respective owners.'
    },
    ru: {
      _title: 'DEaaS: контроль качества данных для технологических команд',
      skip: 'Перейти к содержанию',
      cta: 'Заказать Data Quality Audit',
      'nav.arch': 'Архитектура',
      'nav.m1': 'Слои контроля',
      'nav.m1a': 'Четыре гарантии',
      'nav.m1a_s': 'Достоверность, прослеживаемость, надёжность, SLA',
      'nav.m1b': 'Операционные этапы',
      'nav.m1b_s': 'Восемь шагов от аудита до 24/7 контроля',
      'nav.m1c': 'Quality Control Layer',
      'nav.m1c_s': 'Семь измерений и жёсткая блокировка витрин',
      'nav.m2': 'Комплаенс',
      'nav.m2a': 'Data Lineage',
      'nav.m2a_s': 'Прослеживаемость метрик от источника до BI/ML',
      'nav.m2b': 'Хранение данных',
      'nav.m2b_s': 'Закон РБ № 99-З и изоляция юрисдикций',
      'nav.m2c': 'Измеримый SLA',
      'nav.m2c_s': 'Доступность, свежесть и качество отдельно',
      'nav.quality': 'Качество',
      'nav.compliance': 'Право и ПДн',
      'nav.partners': 'Партнёры',
      'nav.sla': 'SLA',
      'hero.eyebrow': 'Минск, Беларусь / доступность платформы 99,5%',
      'hero.h1': 'Контроль качества данных для tech-команд',
      'hero.lead': 'DEaaS проверяет Google Analytics, Mixpanel, парсеры отзывов и биллинг до того, как ошибочные цифры попадут в BI или ML.',
      'hero.pause': 'Пауза видео',
      'hero.play': 'Включить видео',
      'hero.k1': 'SLA платформы',
      'hero.k2v': '95 до 100',
      'hero.k2': 'Уровень Trusted DQS',
      'hero.k3v': '<15 мин',
      'hero.k3': 'Обнаружение сбоя',
      'hero.k4v': '99-З РБ',
      'hero.k4': 'Локальное хранение',
      'pillars.h2a': 'Четыре гарантии для каждого датасета.',
      'pillars.h2b': 'Независимый оператор качества, а не ещё один интегратор DWH.',
      'pillars.m1': '100% проверок до публикации',
      'pillars.t1': 'Достоверность',
      'pillars.p1': 'Каждая загрузка сверяется между источниками до передачи в дашборды и ML-модели.',
      'pillars.m2': 'Путь от источника до BI/ML',
      'pillars.t2': 'Полный Data Lineage',
      'pillars.p2': 'Прослеживаемость каждой цифры до сырых событий GA4, Mixpanel, парсера или биллинга.',
      'pillars.m3': 'Обнаружение до 15 мин',
      'pillars.t3': 'Операционная надёжность',
      'pillars.p3': 'Сбои отрабатываются по регламенту раньше, чем бизнес увидит кривой отчёт.',
      'pillars.m4': 'Ежемесячный Quality Report',
      'pillars.t4': 'Ответственность по SLA',
      'pillars.p4': 'Фиксированные обязательства и независимая приёмка, отделённая от разработки.',
      'pipe.h2a': 'Восемь этапов под сквозным контролем качества.',
      'pipe.h2b': 'От Bronze до Gold без молчаливой потери записей.',
      'pipe.rail': 'Quality Control Layer работает на каждом этапе с 01 по 08',
      'pipe.tag1': 'Вход',
      'pipe.t1': 'Discovery и аудит',
      'pipe.p1': 'Аудит источников, карта рисков и первичный Data Quality Assessment.',
      'pipe.tag2': 'Право',
      'pipe.t2': 'Governance и безопасность',
      'pipe.p2': 'Локализация по юрисдикции, RBAC, обезличивание и Governance Passport.',
      'pipe.t3': 'Загрузка данных',
      'pipe.p3': 'Коннекторы Airflow и Python сохраняют неизменяемые оригиналы с контрольными суммами.',
      'pipe.tag4': 'Ядро',
      'pipe.t4': 'Quality Control Layer',
      'pipe.p4': 'Семь измерений качества, индекс DQS 0–100 и жёсткая блокировка публикации.',
      'pipe.t5': 'Обработка и Quarantine',
      'pipe.p5': 'Очистка и дедупликация; ошибочные строки уходят в Quarantine с историей.',
      'pipe.t6': 'Моделирование витрин',
      'pipe.p6': 'Единые бизнес-витрины с утверждёнными формулами метрик и документацией.',
      'pipe.tag7': 'Выдача',
      'pipe.t7': 'SQL, API и Feature Store',
      'pipe.p7': 'Проверенные таблицы и фичи для аналитиков, BI-систем и ML-пайплайнов.',
      'pipe.t8': 'Непрерывный контроль 24/7',
      'pipe.p8': 'Круглосуточный мониторинг, реакция на инциденты и ежемесячный Quality Report.',
      'qcl.h2a': 'Quality Control Layer и жёсткая блокировка витрин.',
      'qcl.h2b': 'Одно критическое расхождение останавливает релиз.',
      'qcl.dqs_label': 'Единый индекс Data Quality Score',
      'qcl.t_crit': '0–79 Critical',
      'qcl.t_ctrl': '80–94 Controlled',
      'qcl.t_trust': '95–100 Trusted',
      'qcl.d1': 'Полнота',
      'qcl.d2': 'Точность',
      'qcl.d3': 'Согласованность',
      'qcl.d4': 'Уникальность',
      'qcl.d5': 'Валидность',
      'qcl.d6': 'Своевременность',
      'qcl.d7': 'Целостность',
      'qcl.tab1': 'Жёсткая блокировка',
      'qcl.tab2': 'Журнал Quarantine (2)',
      'qcl.src1': 'Заказы в Billing API',
      'qcl.src2': 'Закрытые сделки в CRM',
      'qcl.halt_t': 'Публикация витрины gold_net_revenue остановлена',
      'qcl.halt_s': 'Критическое расхождение сверки: не хватает 2 заказов',
      'qcl.blocked': 'Заблокировано',
      'qcl.note1': 'Даже при среднем DQS 94 критическое расхождение блокирует публикацию витрины, пока 2 спорные записи не разобраны.',
      'qcl.th1': 'ID записи',
      'qcl.th2': 'Источник',
      'qcl.th3': 'Нарушенное правило',
      'qcl.th4': 'Статус',
      'qcl.r1': 'Нет пары в CRM',
      'qcl.r2': 'Дубль вебхука',
      'qcl.act': 'В карантине',
      'qcl.note2': 'Ошибочные записи никогда не удаляются молча. Каждая строка в Quarantine хранит сырой Bronze-пакет, SHA-256 и историю.',
      'lin.h2a': 'Прослеживаемость метрик от источника до витрины.',
      'lin.h2b': 'Выберите Gold-метрику, чтобы подсветить её путь.',
      'lin.b1': 'Чистая выручка',
      'lin.b2': 'Индекс тональности отзывов',
      'lin.b3': 'Активные когорты',
      'lin.c1': '01 Источники',
      'lin.c2': '02 Сырой слой Bronze',
      'lin.c3': '03 Quality Gate и Silver',
      'lin.c4': '04 Gold и Feature Store',
      'lin.n1': 'События и атрибуция',
      'lin.n2': 'Продуктовые воронки',
      'lin.n3t': 'Парсер отзывов',
      'lin.n3': 'Отзывы и комментарии',
      'lin.n4': 'Счета и возвраты',
      'lin.n5': 'Неизменяемый SHA-256',
      'lin.n6': 'JSON-снимки парсера',
      'lin.n7': 'Airflow синк 15 мин',
      'lin.n8t': 'Кросс-сверка источников',
      'lin.n8': 'Жёсткое правило dbt + Soda',
      'lin.n9t': 'Дедупликация и маскинг ПДн',
      'lin.n10t': 'Свежесть и схема',
      'lin.n10': 'Контракт OpenLineage',
      'lin.n11': 'Витрина BI и финансов',
      'lin.n12': 'Витрина голоса клиентов',
      'leg.h2a': 'Юридическая архитектура хранения персональных данных.',
      'leg.h2b': 'Соответствие Закону РБ № 99-З и трансграничным требованиям.',
      'leg.head': 'Security and Governance Passport',
      'leg.t1': 'Закон РБ № 99-З',
      'leg.t2': 'Локализация данных',
      'leg.t3': 'Маскинг ПДн и RBAC',
      'leg.t4': 'Журнал аудита',
      'leg.p1_h': 'Закон Республики Беларусь № 99-З «О защите персональных данных»',
      'leg.p1_b': 'Чёткое юридическое разграничение ролей оператора ПДн (клиент) и уполномоченного лица (DEaaS) по договору поручения (DPA).',
      'leg.p1_f1': 'Правовая база',
      'leg.p1_v1': 'Закон № 99-З (Беларусь)',
      'leg.p1_f2': 'Граница ролей',
      'leg.p1_v2': 'Оператор / Уполномоченное лицо',
      'leg.p1_f3': 'Удаление по запросу субъекта',
      'leg.p1_v3': 'Каскадно в Bronze и Silver',
      'leg.p2_h': 'Изолированное хранение в юрисдикции',
      'leg.p2_b': 'Данные остаются внутри правового контура клиента в Беларуси или ЕС без неконтролируемой трансграничной передачи.',
      'leg.p2_f1': 'Основной контур',
      'leg.p2_v1': 'Изолированный VPC (РБ / ЕС)',
      'leg.p2_f2': 'Трансграничная передача',
      'leg.p2_v2': 'Запрещена сетевой политикой',
      'leg.p2_f3': 'Шифрование',
      'leg.p3_h': 'Минимизация ПДн до аналитики',
      'leg.p3_b': 'Идентификаторы из GA4, Mixpanel и парсеров отзывов хэшируются или токенизируются до публикации в Silver и Gold.',
      'leg.p3_f1': 'Открытые ПДн в Gold',
      'leg.p3_v1': '0 открытых полей',
      'leg.p3_f2': 'Модель доступа',
      'leg.p3_v2': 'Ролевой доступ RBAC',
      'leg.p3_f3': 'Управление ключами',
      'leg.p3_v3': 'Поддержка KMS клиента',
      'leg.p4_h': 'Неизменяемый журнал аудита',
      'leg.p4_b': 'Каждое изменение схемы, доступ к данным и запись в карантин подписываются и хранятся для проверок безопасности и регуляторов.',
      'leg.p4_f1': 'Целостность Bronze',
      'leg.p4_v1': 'Контрольные суммы SHA-256',
      'leg.p4_f2': 'Срок хранения логов',
      'leg.p4_v2': 'Настраивается от 12 до 60 мес.',
      'leg.p4_f3': 'Документ клиенту',
      'leg.p4_v3': 'Security and Governance Passport',
      'part.h2a': 'Потенциальные партнёры.',
      'part.h2b': 'Где качество данных устраняет ошибки в работе приложений.',
      'part.s1': 'Точность рекомендаций и метаданных треков',
      'part.s2': 'Сроки доставки, отзывы каталога и облачный контур',
      'part.s3': 'Локальный контур хранения по Закону РБ № 99-З',
      'part.s4': 'Сверка наличия номеров и финальной цены бронирования',
      'part.s5': 'Сверка расчётной и итоговой цены, актуальность ETA',
      'part.s6': 'Характеристики карточек, релевантность поиска и отзывы',
      'sla.h2a': 'Измеримый SLA и ежемесячный Quality Report.',
      'sla.h2b': 'Доступность, свежесть и качество разделены как три обязательства.',
      'sla.c1': 'Доступность',
      'sla.l1': 'Доступность платформы по SLA',
      'sla.c2': 'Свежесть',
      'sla.l2': 'Успешность плановых загрузок',
      'sla.c3': 'Обнаружение сбоя',
      'sla.v3': '<15 мин',
      'sla.l3': 'Время фиксации критической аномалии',
      'sla.c4': 'Реакция инженера',
      'sla.v4': '<30 мин',
      'sla.l4': 'Время реакции дежурной команды',
      'sla.rep': 'Ежемесячный Quality Report: динамика DQS, инциденты карантина и выполнение SLA.',
      'aud.h2a': 'Заказать Data Quality Audit.',
      'aud.h2b': 'Начните с базовой оценки ваших текущих источников данных.',
      'aud.s1n': 'Шаг 01',
      'aud.s1': 'Аудит источников',
      'aud.s2n': 'Шаг 02',
      'aud.s2': 'Карта рисков',
      'aud.s3n': 'Шаг 03',
      'aud.s3': 'Базовый DQS',
      'aud.l1': 'Имя и фамилия',
      'aud.l2': 'Рабочий email',
      'aud.l3': 'Компания',
      'aud.l4': 'Основные источники данных',
      'aud.o1': 'GA4 и Mixpanel',
      'aud.o2': 'Парсеры отзывов и комментариев',
      'aud.o3': 'Биллинг, CRM и API',
      'aud.o4': 'Запрос на партнёрство',
      'aud.note': 'Инженерная команда в Минске отвечает в течение одного рабочего дня.',
      'ft.h2': 'Проверяйте каждую цифру до публикации.',
      'ft.lead': 'Независимый оператор качества данных в Минске, Беларусь.',
      'ft.lede': 'Доверенная инфраструктура качества данных для tech-команд в Минске, Беларусь.',
      'ft.c1': 'Платформа',
      'ft.l2': 'Восемь этапов',
      'ft.l8': 'Data Quality Audit',
      'ft.c3': 'Локация',
      'ft.loc': 'Минск, Беларусь',
      'ft.cont': 'Контуры РБ и ЕС',
      'ft.cred': 'Фотографии через Unsplash. Названия продуктов и логотипы принадлежат их правообладателям.',
      'ft.cred_p': 'Редакционные фотографии по лицензии Unsplash License. Фоновое видео Mixkit. Товарные знаки принадлежат их правообладателям.'
    }
  };

  const LINEAGE_PATHS = {
    revenue: {
      nodes: ['src-billing', 'src-ga4', 'brz-orders', 'qcl-reconcile', 'gld-revenue'],
      summary: {
        en: 'Billing API + GA4 -> bronze_orders -> Quality Gate (120 vs 118 rule) -> gold_net_revenue',
        ru: 'Billing API + GA4 -> bronze_orders -> Quality Gate (сверка 120 vs 118) -> gold_net_revenue'
      },
      status: { en: 'DQS 98 / Trusted', ru: 'DQS 98 / Trusted' }
    },
    sentiment: {
      nodes: ['src-reviews', 'brz-reviews', 'qcl-schema', 'gld-sentiment'],
      summary: {
        en: 'Review Parser -> bronze_reviews_raw -> Quality Gate (Uniqueness + PII Mask) -> gold_review_sentiment',
        ru: 'Парсер отзывов -> bronze_reviews_raw -> Quality Gate (Уникальность + Маскинг ПДн) -> gold_review_sentiment'
      },
      status: { en: 'DQS 96 / Trusted', ru: 'DQS 96 / Trusted' }
    },
    cohorts: {
      nodes: ['src-mixpanel', 'src-ga4', 'brz-events', 'qcl-freshness', 'gld-cohorts'],
      summary: {
        en: 'Mixpanel + GA4 -> bronze_product_events -> Quality Gate (Timeliness + Dedup) -> feature_active_cohorts',
        ru: 'Mixpanel + GA4 -> bronze_product_events -> Quality Gate (Свежесть + Дедупликация) -> feature_active_cohorts'
      },
      status: { en: 'DQS 97 / Trusted', ru: 'DQS 97 / Trusted' }
    }
  };

  let currentLang = 'en';
  let activeMetric = 'revenue';

  /* 0. Hero background video pause/play control */
  const heroVideo = document.querySelector('[data-hero-video]');
  const pauseBtn = document.querySelector('[data-hero-pause]');

  const syncPauseLabel = () => {
    if (!heroVideo || !pauseBtn) return;
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    const paused = heroVideo.paused;
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.textContent = paused ? dict['hero.play'] : dict['hero.pause'];
  };

  if (heroVideo && pauseBtn) {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      heroVideo.pause();
    }
    syncPauseLabel();
    pauseBtn.addEventListener('click', () => {
      if (heroVideo.paused) {
        heroVideo.play().catch(() => {});
      } else {
        heroVideo.pause();
      }
      syncPauseLabel();
    });
  }

  /* 1. Accessible tablist controller */
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const tabs = Array.from(group.querySelectorAll('[role="tab"]'));
    const panels = Array.from(group.querySelectorAll('[role="tabpanel"]'));

    const activate = (targetTab) => {
      const panelId = targetTab.getAttribute('aria-controls');
      tabs.forEach((tab) => {
        const active = tab === targetTab;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== panelId;
      });
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          const next = tabs[(index + 1) % tabs.length];
          next.focus();
          activate(next);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = tabs[(index - 1 + tabs.length) % tabs.length];
          prev.focus();
          activate(prev);
        }
      });
    });
  });

  /* 2. Interactive Data Lineage path highlighter */
  const lineageRoot = document.querySelector('[data-lineage]');
  const lineageButtons = lineageRoot ? Array.from(lineageRoot.querySelectorAll('[data-lineage-metric]')) : [];
  const lineageNodes = lineageRoot ? Array.from(lineageRoot.querySelectorAll('[data-node]')) : [];
  const summaryEl = lineageRoot ? lineageRoot.querySelector('[data-lineage-summary]') : null;
  const badgeEl = lineageRoot ? lineageRoot.querySelector('[data-lineage-badge]') : null;

  const selectMetric = (key) => {
    const cfg = LINEAGE_PATHS[key];
    if (!cfg || !lineageRoot) return;
    activeMetric = key;
    lineageButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lineageMetric === key));
    });
    lineageNodes.forEach((node) => {
      const active = cfg.nodes.includes(node.dataset.node);
      node.classList.toggle('is-active', active);
      node.classList.toggle('is-dim', !active);
    });
    if (summaryEl) summaryEl.textContent = cfg.summary[currentLang] || cfg.summary.en;
    if (badgeEl) badgeEl.textContent = cfg.status[currentLang] || cfg.status.en;
  };

  lineageButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectMetric(btn.dataset.lineageMetric));
  });

  /* 3. EN / RU Language Switcher */
  const langButtons = Array.from(document.querySelectorAll('[data-lang]'));

  const applyLang = (lang) => {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang;
    document.title = dict._title;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });
    langButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
    selectMetric(activeMetric);
    syncPauseLabel();
    try {
      localStorage.setItem('deaas_lang', lang);
    } catch (_) {}
  };

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  let savedLang = 'en';
  try {
    const stored = localStorage.getItem('deaas_lang');
    if (stored === 'ru' || stored === 'en') savedLang = stored;
  } catch (_) {}

  selectMetric('revenue');
  if (savedLang !== 'en') {
    applyLang(savedLang);
  }
})();
