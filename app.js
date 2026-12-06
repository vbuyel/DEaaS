/* DEaaS interactive controls and EN/RU localization across all pages
   Vanilla JS only; complements assets/system.js and assets/layout/layout.js */
(() => {
  'use strict';

  const TRANSLATIONS = {
    en: {
      _titles: {
        home: 'DEaaS — Trusted Data for Growing Businesses',
        architecture: 'DEaaS Architecture: Eight-stage data pipeline and engineering stack',
        quality: 'DEaaS Quality & Lineage: DQS scoring, publish blocks, and metric trace',
        compliance: 'DEaaS Compliance & SLA: Belarus Law 99-Z, GDPR, and 99.5% uptime'
      },
      skip: 'Skip to content',
      cta: 'Order Data Audit',
      'nav.services': 'Our Services',
      'nav.why': 'Why DEaaS',
      'nav.arch': 'Architecture',
      'nav.quality': 'Quality & Lineage',
      'nav.compliance': 'Compliance & SLA',
      'sub.back': 'Return to business overview',

      // Homepage Hero
      'hero.eyebrow': 'Minsk, Belarus / Independent Data Quality Operator',
      'hero.h1': 'Trusted Data for Growing Businesses',
      'hero.lead': 'We help companies verify revenue and analytics, meet regional data storage rules, and make reliable business decisions fast.',
      'hero.pause': 'Pause video',
      'hero.play': 'Play video',
      'hero.k1': 'Guaranteed uptime',
      'hero.k2v': '<15 min',
      'hero.k2': 'Error detection',
      'hero.k3': 'Unverified reports shipped',
      'hero.k4v': 'BY & EU',
      'hero.k4': 'Compliant data storage',

      // About Us
      'about.h2a': 'About Us.',
      'about.h2b': 'Continuous data quality and independent control for your business.',
      'about.p1': 'DEaaS provides continuous quality control, independent verification, and compliance oversight across your business data. By partnering with us, companies reduce manual spreadsheet work, stop revenue leaks from reporting errors, and keep leadership aligned on verified numbers.',
      'about.p2': 'Disciplined operational service and contractual accountability are at the core of our approach. Acting as an independent data quality operator, our team ensures your finance, marketing, and customer records stay accurate and legally compliant every day.',
      'about.s1': 'Pre-release data checks before reports reach executives',
      'about.s2': 'Operational monitoring with written monthly quality reports',

      // Our Services
      'srv.h2a': 'Our Services.',
      'srv.h2b': 'Full-cycle data quality control tailored to your business.',
      'srv.tag1': 'Entry',
      'srv.t1': 'Data Quality Audit',
      'srv.p1': 'We provide a full baseline review of your business data sources to identify reporting gaps, revenue mismatches, and compliance risks.',
      'srv.tag2': 'Control',
      'srv.t2': 'Pre-Release Verification',
      'srv.p2': 'We verify revenue, order, and billing totals across your systems before reports reach executives or affect customer pricing.',
      'srv.tag3': '24/7 Ops',
      'srv.t3': 'Continuous Monitoring',
      'srv.p3': 'We keep a constant watch over your business data flows, detecting anomalies in under 15 minutes and resolving incidents under a clear plan.',
      'srv.tag4': 'Legal',
      'srv.t4': 'Regional Data Compliance',
      'srv.p4': 'We help your company meet Belarus Law 99-Z and EU GDPR storage rules with isolated regional contours and clear legal responsibility.',
      'srv.tag5': 'Operations',
      'srv.t5': 'Dedicated Quality Team',
      'srv.p5': 'A single operational solution for growing companies that want reliable business data without recruiting and managing an internal data team.',
      'srv.tag6': 'Reporting',
      'srv.t6': 'Executive Reporting Control',
      'srv.p6': 'We ensure finance, marketing, and product leaders work from one verified set of figures, with every number traceable to its source.',

      // Tech bridge
      'bridge.label': 'For CTOs and engineering teams',
      'bridge.copy': 'Review our technical architecture, quality gates, lineage, and SLA specifications on dedicated pages.',
      'bridge.l1': 'View pipeline architecture',
      'bridge.l2': 'Inspect quality controls',
      'bridge.l3': 'Review compliance and SLA',

      // What Sets Us Apart
      'apart.h2a': 'What Sets Us Apart.',
      'apart.h2b': 'Why businesses choose DEaaS over internal teams or manual checks.',
      'apart.t1': 'Independent quality acceptance',
      'apart.p1': 'Separates data verification from internal IT teams that otherwise grade their own work.',
      'apart.t2': 'Hard pre-release blocking',
      'apart.p2': 'Stops faulty numbers before leadership or customers see them, unlike passive BI alerts.',
      'apart.t3': 'Virtual data quality team',
      'apart.p3': 'Guarantees a personal operational approach without months spent recruiting engineers.',
      'apart.t4': 'Written contractual SLA',
      'apart.p4': 'Commits to 99.5% uptime and under-15-minute detection, not informal internal best effort.',
      'apart.t5': 'Regional legal protection',
      'apart.p5': 'Built for Belarus Law 99-Z and EU residency rules without extra integrator fees.',
      'apart.t6': 'Audit-first onboarding',
      'apart.p6': 'Starts with a clear risk map of your live data instead of long discovery and build cycles.',

      // Potential Partners
      'part.h2a': 'Potential Partners.',
      'part.h2b': 'Where accurate data protects customer trust and revenue.',
      'part.s1': 'Preventing broken recommendations and catalog errors',
      'part.s2': 'Keeping delivery times, reviews, and regional data accurate',
      'part.s3': 'Local Belarus Law 99-Z compliant storage for customer records',
      'part.s4': 'Matching room availability with final checkout prices',
      'part.s5': 'Aligning quoted ride fares with actual customer billing',
      'part.s6': 'Keeping product specs, search results, and buyer reviews clean',

      // Contact Us / Audit
      'aud.h2a': 'Contact Us.',
      'aud.h2b': 'Order a Data Audit and get a clear baseline of your business data.',
      'aud.s1n': 'Step 01',
      'aud.s1': 'Source review',
      'aud.s2n': 'Step 02',
      'aud.s2': 'Risk and loss map',
      'aud.s3n': 'Step 03',
      'aud.s3': 'Quality baseline',
      'aud.l1': 'Your name',
      'aud.l2': 'Work email',
      'aud.l3': 'Company',
      'aud.l4': 'Primary business area',
      'aud.o1': 'Revenue and billing accuracy',
      'aud.o2': 'Marketing and product reporting',
      'aud.o3': 'Customer reviews and catalog',
      'aud.o4': 'Belarus 99-Z and GDPR storage',
      'aud.note': 'Our team in Minsk responds within one business day.',

      // Architecture subpage
      'arch.eyebrow': 'Data Engineering / Pipeline Architecture / 8 Stages',
      'arch.h1': 'Data pipeline architecture and operational stages',
      'arch.lead': 'DEaaS ingests raw Google Analytics, Mixpanel, review parser, and billing streams through immutable Bronze, Silver, and Gold layers with zero silent drops.',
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
      'stack.h2a': 'Connectors, storage layers, and delivery interfaces.',
      'stack.h2b': 'Standard open tooling without vendor lock-in.',
      'stack.m1': 'Layer 01 / Ingestion',
      'stack.t1': 'Immutable Bronze storage',
      'stack.p1': 'Every incoming batch from GA4, Mixpanel, parsers, and billing APIs receives a SHA-256 checksum.',
      'stack.m2': 'Layer 02 / Silver',
      'stack.t2': 'Normalized records',
      'stack.p2': 'Schemas are enforced, duplicate webhooks are removed, and faulty rows route to Quarantine.',
      'stack.m3': 'Layer 03 / Gold',
      'stack.t3': 'Certified business marts',
      'stack.p3': 'Versioned dbt models publish tables only after passing every hard reconciliation gate.',
      'stack.m4': 'Layer 04 / Consumption',
      'stack.t4': 'SQL, REST API, and ML',
      'stack.p4': 'Verified datasets feed PostgreSQL, Snowflake, Databricks, BI dashboards, and feature stores.',
      'stack.eco_h': 'Supported engineering ecosystem',
      'stack.eco_p': 'DEaaS connects directly to existing warehouses, clouds, and orchestration engines without forcing a full platform migration.',

      // Quality & Lineage subpage
      'qual.eyebrow': 'Data Engineering / Quality Control Layer / DQS 95 to 100 Trusted Tier',
      'qual.h1': 'Automated quality control and data lineage',
      'qual.lead': 'Every dataset is scored across seven dimensions, gated by hard publish rules, quarantined on failure, and traced from raw source to Gold tables.',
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

      // Compliance & SLA subpage
      'comp.eyebrow': 'Data Engineering / Belarus Law 99-Z & GDPR / 99.5% Platform SLA',
      'comp.h1': 'Legal data storage and measured SLA',
      'comp.lead': 'Isolated regional data residency, zero raw PII in Gold tables, signed compliance trails, and separate contractual targets for uptime, freshness, and response.',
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

      // Footer
      'ft.h2': 'Verify every number before leadership sees it.',
      'ft.lead': 'Independent data quality operations based in Minsk, Belarus.',
      'ft.lede': 'Independent data quality operator for businesses in Minsk, Belarus.',
      'ft.c1': 'Business',
      'ft.b1': 'About Us',
      'ft.b3': 'What Sets Us Apart',
      'ft.b4': 'Potential Partners',
      'ft.c2': 'Data Engineering',
      'ft.c3': 'Location',
      'ft.loc': 'Minsk, Belarus',
      'ft.cont': 'BY and EU contours',
      'ft.cred': 'Photographs via Unsplash. Product names and logos are trademarks of their owners.',
      'ft.cred_p': 'Editorial photography licensed under the Unsplash License. Background video from Mixkit. Third-party marks belong to their respective owners.',
      'ft.cred_tm': 'Product names and logos are trademarks of their owners.',
      'ft.cred_tm_p': 'Third-party marks belong to their respective owners.',
      'ft.cred_photo': 'Photographs via Unsplash. Product names and logos are trademarks of their owners.',
      'ft.cred_photo_p': 'Editorial photography licensed under the Unsplash License. Third-party marks belong to their respective owners.'
    },

    ru: {
      _titles: {
        home: 'DEaaS — Надёжные данные для растущего бизнеса',
        architecture: 'DEaaS Архитектура: 8 этапов пайплайна и инженерный стек',
        quality: 'DEaaS Качество и Lineage: DQS, блокировка публикаций и трассировка',
        compliance: 'DEaaS Комплаенс и SLA: Закон РБ № 99-З, GDPR и доступность 99,5%'
      },
      skip: 'Перейти к содержимому',
      cta: 'Заказать аудит данных',
      'nav.services': 'Услуги',
      'nav.why': 'Почему мы',
      'nav.arch': 'Архитектура',
      'nav.quality': 'Качество',
      'nav.compliance': 'Комплаенс и SLA',
      'sub.back': 'Вернуться к обзору для бизнеса',

      // Homepage Hero
      'hero.eyebrow': 'Минск, Беларусь / Независимый оператор качества данных',
      'hero.h1': 'Надёжные данные для растущего бизнеса',
      'hero.lead': 'Мы помогаем компаниям проверять выручку и аналитику, соблюдать требования хранения данных и принимать точные бизнес-решения быстрее.',
      'hero.pause': 'Пауза видео',
      'hero.play': 'Включить видео',
      'hero.k1': 'Гарантия доступности',
      'hero.k2v': '<15 мин',
      'hero.k2': 'Обнаружение ошибок',
      'hero.k3': 'Непроверенных отчётов',
      'hero.k4v': 'РБ и ЕС',
      'hero.k4': 'Законное хранение данных',

      // About Us
      'about.h2a': 'О нас.',
      'about.h2b': 'Непрерывный контроль качества и независимая проверка данных для вашего бизнеса.',
      'about.p1': 'DEaaS обеспечивает постоянный контроль качества, независимую сверку и юридический надзор за бизнес-данными. Работая с нами, компании сокращают ручную сверку таблиц, останавливают потери выручки из-за ошибок в отчётах и принимают решения на подтверждённых цифрах.',
      'about.p2': 'В основе нашего подхода — операционная дисциплина и договорная ответственность. Выступая независимым оператором качества данных, наша команда ежедневно следит за тем, чтобы финансовые, маркетинговые и клиентские данные оставались точными и соответствовали закону.',
      'about.s1': 'Проверка данных до того, как отчёты попадут к руководству',
      'about.s2': 'Круглосуточный мониторинг и ежемесячные отчёты о качестве',

      // Our Services
      'srv.h2a': 'Наши услуги.',
      'srv.h2b': 'Полный цикл контроля качества данных под задачи вашего бизнеса.',
      'srv.tag1': 'Старт',
      'srv.t1': 'Аудит качества данных',
      'srv.p1': 'Мы проводим полную базовую проверку источников данных, выявляя пробелы в отчётности, расхождения в выручке и юридические риски.',
      'srv.tag2': 'Контроль',
      'srv.t2': 'Проверка до публикации',
      'srv.p2': 'Мы сверяем выручку, заказы и биллинг между системами до того, как отчёты увидят руководители или ошибки затронут цены для клиентов.',
      'srv.tag3': '24/7 Ops',
      'srv.t3': 'Непрерывный мониторинг',
      'srv.p3': 'Мы постоянно отслеживаем потоки бизнес-данных, выявляя аномалии быстрее 15 минут и устраняя сбои по чёткому регламенту.',
      'srv.tag4': 'Право',
      'srv.t4': 'Региональный комплаенс',
      'srv.p4': 'Мы помогаем соблюдать Закон РБ № 99-З и GDPR с помощью изолированных региональных контуров хранения и чёткого распределения ответственности.',
      'srv.tag5': 'Команда',
      'srv.t5': 'Выделенная команда качества',
      'srv.p5': 'Единый операционный партнёр для растущих компаний, которым нужны точные данные без найма и управления собственным штатом инженеров.',
      'srv.tag6': 'Отчётность',
      'srv.t6': 'Контроль управленческих отчётов',
      'srv.p6': 'Мы обеспечиваем работу финансов, маркетинга и продукта по единым проверенным цифрам с прослеживаемостью каждого показателя до источника.',

      // Tech bridge
      'bridge.label': 'Для CTO и инженерных команд',
      'bridge.copy': 'Изучите техническую архитектуру, контуры контроля качества, трассировку данных и спецификации SLA на отдельных страницах.',
      'bridge.l1': 'Архитектура пайплайна',
      'bridge.l2': 'Контроль качества и Lineage',
      'bridge.l3': 'Комплаенс и SLA',

      // What Sets Us Apart
      'apart.h2a': 'Что отличает нас.',
      'apart.h2b': 'Почему бизнес выбирает DEaaS вместо внутренней команды или ручных сверок.',
      'apart.t1': 'Независимая приёмка данных',
      'apart.p1': 'Отделяет проверку качества от внутренней IT-команды, которая иначе оценивает собственную работу.',
      'apart.t2': 'Жёсткая блокировка до релиза',
      'apart.p2': 'Останавливает ошибочные цифры до попадания к руководству и клиентам, в отличие от пассивных BI-уведомлений.',
      'apart.t3': 'Виртуальная команда качества',
      'apart.p3': 'Обеспечивает персональное сопровождение без месяцев на поиск и найм редких специалистов.',
      'apart.t4': 'Договорной SLA',
      'apart.p4': 'Закрепляет доступность 99,5% и обнаружение сбоев до 15 минут вместо устных обещаний.',
      'apart.t5': 'Региональная правовая защита',
      'apart.p5': 'Готовность к требованиям Закона РБ № 99-З и ЕС без дополнительных затрат на интеграторов.',
      'apart.t6': 'Быстрый старт с аудита',
      'apart.p6': 'Начинаем с понятной карты рисков по живым данным вместо долгих циклов проектирования.',

      // Potential Partners
      'part.h2a': 'Потенциальные партнёры.',
      'part.h2b': 'Где точность данных напрямую защищает доверие клиентов и выручку.',
      'part.s1': 'Предотвращение сбоев рекомендаций и ошибок в каталоге',
      'part.s2': 'Точность времени доставки, отзывов и региональных данных',
      'part.s3': 'Локальное хранение клиентских данных по Закону РБ № 99-З',
      'part.s4': 'Соответствие наличия номеров итоговой цене при бронировании',
      'part.s5': 'Сверка расчётной стоимости поездки с фактическим списанием',
      'part.s6': 'Чистота характеристик товаров, поиска и отзывов покупателей',

      // Contact Us / Audit
      'aud.h2a': 'Связаться с нами.',
      'aud.h2b': 'Закажите аудит данных и получите понятную картину состояния ваших источников.',
      'aud.s1n': 'Шаг 01',
      'aud.s1': 'Обзор источников',
      'aud.s2n': 'Шаг 02',
      'aud.s2': 'Карта рисков и потерь',
      'aud.s3n': 'Шаг 03',
      'aud.s3': 'Базовая оценка качества',
      'aud.l1': 'Ваше имя',
      'aud.l2': 'Рабочий email',
      'aud.l3': 'Компания',
      'aud.l4': 'Ключевое направление',
      'aud.o1': 'Точность выручки и биллинга',
      'aud.o2': 'Маркетинговая и продуктовая отчётность',
      'aud.o3': 'Отзывы клиентов и каталог',
      'aud.o4': 'Хранение данных по 99-З и GDPR',
      'aud.note': 'Наша команда в Минске отвечает в течение одного рабочего дня.',

      // Architecture subpage
      'arch.eyebrow': 'Data Engineering / Архитектура пайплайна / 8 этапов',
      'arch.h1': 'Архитектура пайплайна данных и операционные этапы',
      'arch.lead': 'DEaaS принимает сырые потоки Google Analytics, Mixpanel, парсеров отзывов и биллинга через неизменяемые слои Bronze, Silver и Gold без скрытых потерь.',
      'pipe.h2a': 'Восемь этапов под контролем качества.',
      'pipe.h2b': 'От Bronze до Gold без скрытой потери данных.',
      'pipe.rail': 'Слой контроля качества активен на всех этапах с 01 по 08',
      'pipe.tag1': 'Вход',
      'pipe.t1': 'Обследование и аудит',
      'pipe.p1': 'Сканирование источников, карта рисков и первичная оценка качества данных.',
      'pipe.tag2': 'Право',
      'pipe.t2': 'Governance и безопасность',
      'pipe.p2': 'Резидентность данных, RBAC, маскирование ПДн и Паспорт управления.',
      'pipe.t3': 'Загрузка данных',
      'pipe.p3': 'Коннекторы Airflow и Python сохраняют неизменяемые оригиналы с контрольными суммами.',
      'pipe.tag4': 'Ядро',
      'pipe.t4': 'Слой контроля качества (QCL)',
      'pipe.p4': 'Семь измерений качества, рейтинг DQS 0–100 и жёсткие блокировки публикации.',
      'pipe.t5': 'Обработка и Карантин',
      'pipe.p5': 'Дедупликация и нормализация; ошибочные строки изолируются в Карантине.',
      'pipe.t6': 'Моделирование данных',
      'pipe.p6': 'Единые бизнес-витрины с утверждёнными формулами и документацией схем.',
      'pipe.tag7': 'Доставка',
      'pipe.t7': 'SQL, API, Feature Store',
      'pipe.p7': 'Проверенные таблицы передаются в BI-системы, аналитикам и ML-пайплайны.',
      'pipe.t8': 'Непрерывная эксплуатация',
      'pipe.p8': 'Живой мониторинг, реагирование на инциденты и ежемесячные отчёты о качестве.',
      'stack.h2a': 'Коннекторы, слои хранения и интерфейсы доставки.',
      'stack.h2b': 'Открытый промышленный стек без привязки к одному вендору.',
      'stack.m1': 'Слой 01 / Загрузка',
      'stack.t1': 'Неизменяемое хранилище Bronze',
      'stack.p1': 'Каждый входящий пакет из GA4, Mixpanel, парсеров и биллинга получает контрольную сумму SHA-256.',
      'stack.m2': 'Слой 02 / Silver',
      'stack.t2': 'Нормализованные записи',
      'stack.p2': 'Проверяются схемы, удаляются дубли вебхуков, а битые строки отправляются в Карантин.',
      'stack.m3': 'Слой 03 / Gold',
      'stack.t3': 'Сертифицированные витрины',
      'stack.p3': 'Версионированные модели dbt публикуются только после прохождения всех жёстких сверок.',
      'stack.m4': 'Слой 04 / Потребление',
      'stack.t4': 'SQL, REST API и ML',
      'stack.p4': 'Проверенные витрины питают PostgreSQL, Snowflake, Databricks, BI-дашборды и feature stores.',
      'stack.eco_h': 'Поддерживаемая инженерная экосистема',
      'stack.eco_p': 'DEaaS подключается напрямую к вашим текущим хранилищам, облакам и оркестраторам без принудительной миграции платформы.',

      // Quality & Lineage subpage
      'qual.eyebrow': 'Data Engineering / Слой контроля качества / Уровень доверия DQS 95–100',
      'qual.h1': 'Автоматический контроль качества и трассировка данных',
      'qual.lead': 'Каждый набор данных оценивается по семи параметрам, проверяется жёсткими правилами публикации, изолируется при ошибке и отслеживается от источника до Gold.',
      'qcl.h2a': 'Слой контроля качества и жёсткие блокировки.',
      'qcl.h2b': 'Одно критическое расхождение останавливает публикацию.',
      'qcl.dqs_label': 'Интегральный индекс качества (DQS)',
      'qcl.t_crit': '0–79 Критично',
      'qcl.t_ctrl': '80–94 Под контролем',
      'qcl.t_trust': '95–100 Доверенные',
      'qcl.d1': 'Полнота',
      'qcl.d2': 'Точность',
      'qcl.d3': 'Согласованность',
      'qcl.d4': 'Уникальность',
      'qcl.d5': 'Валидность',
      'qcl.d6': 'Своевременность',
      'qcl.d7': 'Целостность',
      'qcl.tab1': 'Жёсткая блокировка',
      'qcl.tab2': 'Журнал карантина (2)',
      'qcl.src1': 'Заказы Billing API',
      'qcl.src2': 'Закрытые заказы CRM',
      'qcl.halt_t': 'Публикация gold_net_revenue остановлена',
      'qcl.halt_s': 'Критическое расхождение сверки: не хватает 2 заказов',
      'qcl.blocked': 'Заблокировано',
      'qcl.note1': 'Средний DQS остаётся 94, но жёсткое правило сверки перекрывает общий балл, пока 2 расходящиеся записи не будут разобраны.',
      'qcl.th1': 'ID записи',
      'qcl.th2': 'Источник',
      'qcl.th3': 'Нарушенное правило',
      'qcl.th4': 'Действие',
      'qcl.r1': 'Нет совпадения в CRM',
      'qcl.r2': 'Дубликат вебхука',
      'qcl.act': 'В карантине',
      'qcl.note2': 'Ошибочные записи никогда не удаляются тихо. Каждая строка в карантине сохраняет исходный Bronze payload, хеш SHA-256 и историю аудита.',
      'lin.h2a': 'Трассировка метрик от источника до витрины.',
      'lin.h2b': 'Выберите Gold-метрику, чтобы проследить её путь.',
      'lin.b1': 'Чистая выручка',
      'lin.b2': 'Индекс тональности отзывов',
      'lin.b3': 'Когорты активных пользователей',
      'lin.c1': '01 Источники',
      'lin.c2': '02 Сырой Bronze',
      'lin.c3': '03 Quality Gate + Silver',
      'lin.c4': '04 Gold / Feature Store',
      'lin.n1': 'События и атрибуция',
      'lin.n2': 'Продуктовые воронки',
      'lin.n3t': 'Парсер отзывов',
      'lin.n3': 'Отзывы и комментарии',
      'lin.n4': 'Счета и возвраты',
      'lin.n5': 'Неизменяемый SHA-256',
      'lin.n6': 'JSON-снимки парсера',
      'lin.n7': 'Синхронизация Airflow 15 мин',
      'lin.n8t': 'Кросс-сверка источников',
      'lin.n8': 'Жёсткое правило dbt + Soda',
      'lin.n9t': 'Дедупликация и маскирование ПДн',
      'lin.n10t': 'Свежесть и схема',
      'lin.n10': 'Контракт OpenLineage',
      'lin.n11': 'BI и финансовый SQL',
      'lin.n12': 'Витрина голоса клиента',

      // Compliance & SLA subpage
      'comp.eyebrow': 'Data Engineering / Закон РБ № 99-З и GDPR / SLA платформы 99,5%',
      'comp.h1': 'Юридическое хранение данных и измеримый SLA',
      'comp.lead': 'Изолированная региональная резидентность, ноль сырых ПДн в Gold-витринах, подписанные журналы аудита и раздельные SLA по доступности, свежести и реакции.',
      'leg.h2a': 'Юридическая архитектура хранения персональных данных.',
      'leg.h2b': 'Спроектировано под Закон РБ № 99-З и трансграничный комплаенс.',
      'leg.head': 'Паспорт безопасности и управления данными',
      'leg.t1': 'Закон РБ № 99-З',
      'leg.t2': 'Резидентность данных',
      'leg.t3': 'Маскирование ПДн и RBAC',
      'leg.t4': 'Журнал аудита',
      'leg.p1_h': 'Закон Республики Беларусь № 99-З',
      'leg.p1_b': 'Чёткое разделение ролей между Оператором ПДн (клиент) и Уполномоченным лицом (DEaaS) по официальному договору обработки данных.',
      'leg.p1_f1': 'Правовая база',
      'leg.p1_v1': 'Закон № 99-З (Беларусь)',
      'leg.p1_f2': 'Граница ролей',
      'leg.p1_v2': 'Оператор / Уполномоченное лицо (DPA)',
      'leg.p1_f3': 'Удаление по запросу субъекта',
      'leg.p1_v3': 'Распространяется на Bronze и Silver',
      'leg.p2_h': 'Изолированное хранение по юрисдикции',
      'leg.p2_b': 'Данные остаются внутри требуемого правового периметра в Беларуси или ЕС без неконтролируемой трансграничной передачи.',
      'leg.p2_f1': 'Основной контур',
      'leg.p2_v1': 'Изолированный VPC в РБ / ЕС',
      'leg.p2_f2': 'Трансграничная передача',
      'leg.p2_v2': 'Заблокирована сетевой политикой',
      'leg.p2_f3': 'Шифрование хранения',
      'leg.p3_h': 'Минимизация ПДн до аналитики',
      'leg.p3_b': 'Идентификаторы пользователей из GA4, Mixpanel и парсеров отзывов хешируются или токенизируются до публикации в Silver и Gold.',
      'leg.p3_f1': 'Сырые ПДн в Gold-витринах',
      'leg.p3_v1': '0 открытых полей',
      'leg.p3_f2': 'Модель доступа',
      'leg.p3_v2': 'RBAC с минимальными правами',
      'leg.p3_f3': 'Управление ключами',
      'leg.p3_v3': 'Поддержка клиентского KMS',
      'leg.p4_h': 'Неизменяемый журнал соответствия',
      'leg.p4_b': 'Каждое изменение схемы, событие доступа и помещение в карантин подписывается и хранится для внутренней безопасности или проверки регулятора.',
      'leg.p4_f1': 'Целостность Bronze',
      'leg.p4_v1': 'Контрольные суммы пакетов SHA-256',
      'leg.p4_f2': 'Хранение журналов',
      'leg.p4_v2': 'Настраиваемо от 12 до 60 месяцев',
      'leg.p4_f3': 'Итоговый документ',
      'leg.p4_v3': 'Паспорт безопасности и управления',
      'sla.h2a': 'Измеримый SLA и ежемесячные отчёты о качестве.',
      'sla.h2b': 'Доступность, свежесть и качество отслеживаются раздельно.',
      'sla.c1': 'Доступность',
      'sla.l1': 'Обязательство по аптайму платформы',
      'sla.c2': 'Свежесть',
      'sla.l2': 'Успешность плановых запусков пайплайнов',
      'sla.c3': 'Обнаружение ошибок',
      'sla.v3': '<15 мин',
      'sla.l3': 'Окно выявления критических аномалий',
      'sla.c4': 'Реакция на инцидент',
      'sla.v4': '<30 мин',
      'sla.l4': 'Время реакции дежурного инженера',
      'sla.rep': 'Ежемесячный отчёт о качестве: динамика DQS, инциденты карантина и выполнение SLA.',

      // Footer
      'ft.h2': 'Проверяйте каждую цифру до того, как её увидит руководство.',
      'ft.lead': 'Независимые операции по качеству данных в Минске, Беларусь.',
      'ft.lede': 'Независимый оператор качества данных для бизнеса в Минске, Беларусь.',
      'ft.c1': 'Для бизнеса',
      'ft.b1': 'О нас',
      'ft.b3': 'Что отличает нас',
      'ft.b4': 'Потенциальные партнёры',
      'ft.c2': 'Data Engineering',
      'ft.c3': 'Локация',
      'ft.loc': 'Минск, Беларусь',
      'ft.cont': 'Контуры РБ и ЕС',
      'ft.cred': 'Фотографии с Unsplash. Названия и логотипы продуктов принадлежат их правообладателям.',
      'ft.cred_p': 'Редакционные фотографии лицензированы по Unsplash License. Фоновое видео с Mixkit. Товарные знаки принадлежат их владельцам.',
      'ft.cred_tm': 'Названия и логотипы продуктов принадлежат их правообладателям.',
      'ft.cred_tm_p': 'Товарные знаки третьих сторон принадлежат их владельцам.',
      'ft.cred_photo': 'Фотографии с Unsplash. Названия и логотипы продуктов принадлежат их правообладателям.',
      'ft.cred_photo_p': 'Редакционные фотографии лицензированы по Unsplash License. Товарные знаки принадлежат их владельцам.'
    }
  };

  const LINEAGE_PATHS = {
    revenue: {
      nodes: ['src-billing', 'src-ga4', 'brz-orders', 'qcl-reconcile', 'gld-revenue'],
      summary: {
        en: 'Billing API + GA4 -> bronze_orders -> Quality Gate (120 vs 118 rule) -> gold_net_revenue',
        ru: 'Billing API + GA4 -> bronze_orders -> Quality Gate (правило 120 vs 118) -> gold_net_revenue'
      },
      status: { en: 'DQS 98 / Trusted', ru: 'DQS 98 / Доверенные' }
    },
    sentiment: {
      nodes: ['src-reviews', 'brz-reviews', 'qcl-schema', 'gld-sentiment'],
      summary: {
        en: 'Review Parser -> bronze_reviews_raw -> Quality Gate (Dedup + PII mask) -> gold_review_sentiment',
        ru: 'Парсер отзывов -> bronze_reviews_raw -> Quality Gate (Дедупликация + ПДн) -> gold_review_sentiment'
      },
      status: { en: 'DQS 96 / Trusted', ru: 'DQS 96 / Доверенные' }
    },
    cohorts: {
      nodes: ['src-mixpanel', 'src-ga4', 'brz-events', 'qcl-freshness', 'gld-cohorts'],
      summary: {
        en: 'Mixpanel + GA4 -> bronze_product_events -> Quality Gate (Timeliness + Dedup) -> feature_active_cohorts',
        ru: 'Mixpanel + GA4 -> bronze_product_events -> Quality Gate (Свежесть + Дедупликация) -> feature_active_cohorts'
      },
      status: { en: 'DQS 97 / Trusted', ru: 'DQS 97 / Доверенные' }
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

  /* 3. EN / RU Language Switcher with cross-page persistence */
  const langButtons = Array.from(document.querySelectorAll('[data-lang]'));

  const applyLang = (lang) => {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    const pageKey = document.documentElement.dataset.page || 'home';
    document.documentElement.lang = lang;
    if (dict._titles && dict._titles[pageKey]) {
      document.title = dict._titles[pageKey];
    }
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });
    langButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
    if (lineageRoot) {
      selectMetric(activeMetric);
    }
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

  if (lineageRoot) {
    selectMetric('revenue');
  }
  if (savedLang !== 'en') {
    applyLang(savedLang);
  }
})();
