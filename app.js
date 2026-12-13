/* DEaaS — EN / RU bilingual switcher and hero video pause control.
   Preserves system.js, motion.js, layout.js, and moments.js behavior. */
(() => {
  const RU = {
    skip: 'Перейти к содержимому',
    cta: 'Заказать консультацию',
    'nav.services': 'Услуги',
    'nav.approach': 'Подход',
    'nav.about': 'О нас',
    'nav.process': 'Процесс',
    'nav.audit': 'Аудит',
    'nav.m_prac': 'Продукты',
    'nav.m_de': 'Инженерия и качество данных',
    'nav.m_gov': 'Управление данными и приватность',
    'nav.m_leg': 'Правовой консалтинг по данным',
    'nav.m_eng': 'Форматы работы',
    'nav.m_aud': 'Аудит данных и права за 2 недели',
    'nav.m_imp': 'Спринты внедрения',
    'nav.m_ret': 'Сопровождение',
    'nav.m_meth': 'Экспертиза',
    'nav.m_arch': 'Архитектура пайплайнов и ПДн',
    'nav.m_law': 'Закон 99-З и GDPR',
    'nav.m_bnd': 'Границы и ограничения',

    'hero.kicker': 'Минск, Беларусь / Инженерия данных и правовой консалтинг',
    'hero.h1': 'Ваши данные. Построены. Управляемы. Защищены.',
    'hero.lead': 'Помогаем растущему бизнесу выстроить надежную инфраструктуру данных с соблюдением требований приватности и права.',
    'hero.pause': 'Пауза видео',
    'hero.play': 'Включить видео',
    'hero.k2': 'Размер целевых компаний',
    'hero.k_exp': 'Экспертов',
    'hero.k_prj': 'Проектов',
    'hero.k3v': 'РБ и ЕС',
    'hero.k3': 'Закон 99-З и GDPR',

    'prob.h2': 'Три риска данных, которые тормозят рост',
    'prob.p1t': 'Разные цифры в отчетах',
    'prob.p1d': 'CRM, биллинг и BI показывают разную выручку из-за ручных выгрузок и отсутствия проверок.',
    'prob.p2t': 'Открытые персональные данные',
    'prob.p2d': 'Телефоны и email клиентов попадают напрямую в дашборды и рабочие таблицы.',
    'prob.p3t': 'Комплаенс только на бумаге',
    'prob.p3d': 'Политики и договоры DPA не совпадают с тем, что реально хранится в базах.',

    'srv.h2': 'Три основных продукта',
    'srv.p1t': 'Инженерия и качество данных',
    'srv.p1d': 'Автоматические ETL-пайплайны, хранилище на PostgreSQL и сверенная отчетность.',
    'srv.p2t': 'Управление данными и приватность',
    'srv.p2d': 'Карта ПДн, ролевой доступ, маскирование до BI и регламенты хранения в базах.',
    'srv.p3t': 'Правовой консалтинг по данным',
    'srv.p3d': 'Пакет по Закону РБ 99-З, договоры DPA, ИТ-контракты и готовность к GDPR.',
    'srv.stack': 'Рабочий стек',
    'srv.more': 'Подробнее об услугах',

    'exp.h2': 'Отзывы экспертов и результаты проектов',
    'exp.before': 'До',
    'exp.after': 'После',
    'exp.g1': 'Расхождения в отчетах',
    'exp.u1': 'ч/нед / % дельта',
    'exp.n1': 'Разница выручки между CRM и биллингом плюс часы ручной сверки.',
    'exp.g2': 'Открытые ПДн в BI',
    'exp.u2': 'полей ПДн',
    'exp.n2': 'Незамаскированные email, телефоны и ID в аналитических таблицах.',
    'exp.g3': 'Пробелы 99-З и DPA',
    'exp.u3': 'рисков / дней',
    'exp.n3': 'Отсутствующие DPA, пробелы согласий и срок удаления данных до 15 дней.',

    'audov.h2': 'Как мы работаем за две недели',
    'audov.s1t': 'Шаг 1: Аудит в режиме чтения (Дни 1–3)',
    'audov.s1p': 'Проверяем CRM, биллинг, схемы хранилища и действующие договоры без вмешательства в работу.',
    'audov.s2t': 'Шаг 2: Карта рисков и ПДн (Дни 4–7)',
    'audov.s2p': 'Находим расхождения отчетности, открытые ПДн в BI и пробелы по Закону 99-З и GDPR.',
    'audov.s3t': 'Шаг 3: План действий и спринт (Дни 8–10)',
    'audov.s3p': 'Вы получаете карту потоков ПДн, реестр рисков и план исправлений для вашей команды или нашего спринта.',

    'int.label': 'Почему DEaaS',
    'int.text': 'Инженеры строят пайплайны без оглядки на закон. Юристы пишут политики, не видя баз данных. DEaaS объединяет ваш <strong>код и договоры</strong> в одном спринте.',
    'int.c1t': 'Инженерия + Право',
    'int.c1p': 'Одна команда синхронизирует SQL-схемы, маскирование и документы по 99-З / GDPR.',
    'int.c2t': 'Для SMB-компаний',
    'int.c2p': 'Для бизнеса от 15 до 150 человек без собственного отдела данных.',
    'int.c3t': 'Четкие границы',
    'int.c3p': 'Фиксированные спринты в рабочие часы без пустых обещаний 24/7.',

    'form.h2': 'Заказать консультацию',
    'form.sub': 'Начните с 30-минутного созвона или двухнедельного аудита данных и комплаенса.',
    'form.l1': 'Ваше имя',
    'form.l2': 'Рабочий email',
    'form.l3': 'Компания',
    'form.l4': 'Основной запрос',
    'form.o1': 'Аудит данных и комплаенса за 2 недели',
    'form.o2': 'Пайплайны аналитики и отчетность',
    'form.o3': 'Закон РБ 99-З и договоры DPA',
    'form.o4': 'Маскирование ПДн и готовность к GDPR',
    'form.e1': 'Укажите ваше имя.',
    'form.e2': 'Укажите корректный рабочий email.',
    'form.e3': 'Укажите название компании.',
    'form.e4': 'Выберите основной запрос.',
    'form.note': 'Ответ в течение одного рабочего дня.',

    'fit.h3': 'Формат работы',
    'fit.r1t': 'Аудит за 2 недели',
    'fit.r1d': 'Карта потоков ПДн, разбор пайплайнов, реестр рисков и план исправлений.',
    'fit.r2t': 'Спринт внедрения',
    'fit.r2d': 'Построение ETL/DWH, маскирование ПДн, RBAC и пакет документов по 99-З.',
    'fit.r3t': 'Юрисдикции и график',
    'fit.r3d': 'Закон РБ 99-З и готовность к GDPR. Работаем в рабочие часы.',
    'fit.r2v': 'РБ и ЕС',

    'ft.h2': 'Получите понятную карту данных и правовых рисков',
    'ft.lead': 'Независимая консалтинговая команда в Минске, Беларусь.',
    'ft.lede': 'Data Engineering & Advisory Services в Минске, Беларусь.',
    'ft.c1': 'Практика',
    'ft.c2': 'Экспертиза',
    'ft.c3': 'Агентство',
    'ft.l_aud': 'Аудит за 2 недели',
    'ft.l_eng': 'Пайплайны и ПДн',
    'ft.l_law': 'Закон 99-З и GDPR',
    'ft.l_bnd': 'Ограничения',
    'ft.l_con': 'Контакты',
    'ft.loc': 'Минск, Беларусь',
    'ft.cred': 'Фотографии с Unsplash. Названия продуктов и логотипы принадлежат их владельцам.',
    'ft.cred_p': 'Редакционные фотографии используются по лицензии Unsplash. Фоновое видео с Mixkit. Товарные знаки инструментов принадлежат их правообладателям.',

    'sp.kicker': 'Услуги и флагманский аудит',
    'sp.h1': 'Услуги и двухнедельный аудит данных',
    'sp.lead': 'Три продукта для компаний от 15 до 150 человек, начиная с 10-дневной диагностики пайплайнов и комплаенса.',
    'sp.sec': 'Смотреть результаты',
    'sp.fl1': 'Точка входа',
    'sp.fl2': '10 рабочих дней',
    'sp.fl3': 'Аудит данных и комплаенса от $1 500',
    'sp.p_h2': 'Три продукта с четким результатом',
    'sp.p_sub': 'Без корпоративных Lakehouse-миграций, круглосуточной поддержки 24/7 и шаблонных документов.',
    'sp.p1d': 'Устраняем расхождения в выручке между таблицами, CRM и биллингом.',
    'sp.p1a': 'ETL/ELT-пайплайны (Python, SQL, Airflow, dbt)',
    'sp.p1b': 'Аналитическое хранилище на PostgreSQL или в облаке',
    'sp.p1c': 'Сверка источников и автопроверки качества данных',
    'sp.p1d2': 'Документация схем для вашей команды',
    'sp.p2d': 'Внедряем требования приватности напрямую в базы данных и BI.',
    'sp.p2a': 'Инвентаризация и карта потоков ПДн',
    'sp.p2b': 'RBAC и маскирование ПДн до попадания в BI',
    'sp.p2c': 'Регламенты хранения и 15-дневного удаления по 99-З',
    'sp.p2d2': 'Privacy by Design для новых CRM и аналитики',
    'sp.p3d': 'Договоры и документы по ПДн на основе реальных потоков данных.',
    'sp.p3a': 'Реестры, политики и согласия по Закону РБ 99-З',
    'sp.p3b': 'Договоры DPA и проверка подрядчиков',
    'sp.p3c': 'ИТ-договоры и SaaS-контракты',
    'sp.p3d2': 'Оценка пробелов GDPR и структура RoPA',
    'sp.d_h2': 'Четыре артефакта за 10 рабочих дней',
    'sp.d_sub': 'Письменные технические и правовые документы плюс 60-минутный разбор с командой.',
    'sp.d1t': 'Карта потоков данных и ПДн',
    'sp.d1d': 'Источники, таблицы хранилища, выгрузки BI и движение ПДн.',
    'sp.d1v': 'Карта',
    'sp.d2t': 'Оценка пайплайнов и качества',
    'sp.d2d': 'Причины расхождений в отчетах и открытые ПДн в аналитике.',
    'sp.d2v': 'Аудит',
    'sp.d3t': 'Правовой разбор и реестр рисков',
    'sp.d3d': 'Риски по Закону 99-З, GDPR и договорам DPA по приоритету.',
    'sp.d3v': 'Право',
    'sp.d4t': 'План исправлений на 30 / 60 / 90 дней',
    'sp.d4d': 'Конкретные шаги для вашей команды или совместного спринта.',
    'sp.d4v': 'План',
    'sp.m_h2': 'Форматы работы и цены',
    'sp.m_sub': 'Ориентиры для SMB в Беларуси и регионе. Итоговый объем фиксируется до старта.',
    'sp.m1t': 'Аудит данных и права за 2 недели',
    'sp.m1d': '10 рабочих дней, анализ в режиме чтения, 4 артефакта.',
    'sp.m1v': '$1 500–$3 000',
    'sp.m2t': 'Спринт внедрения',
    'sp.m2d': '3–6 недель: ETL/DWH, маскирование ПДн, RBAC и пакет 99-З.',
    'sp.m2v': '$3 000–$8 000',
    'sp.m3t': 'Регулярное сопровождение',
    'sp.m3d': 'Контроль пайплайнов, новые источники и проверка DPA в рабочие часы.',
    'sp.m3v': '$800–$1 800/мес',
    'sp.m_note': 'Результаты аудита носят консультационный характер и не являются официальной сертификацией.',

    'ap.kicker': 'Подход и экспертиза',
    'ap.h1': 'Как инженерия и право работают вместе',
    'ap.lead': 'Проверяем реальные базы, ETL и BI одновременно с договорами, чтобы код и документы совпадали.',
    'ap.sec': 'Смотреть архитектуру',
    'ap.fl1': 'Открытый стек',
    'ap.fl2': 'Без привязки к вендору',
    'ap.fl3': 'Python, SQL, PostgreSQL, Airflow и dbt',
    'ap.a_h2': 'Чистые пайплайны с маскированием ПДн до BI',
    'ap.a_sub': 'Разделяем сырую загрузку и аналитические витрины, чтобы персональные данные не утекали в отчеты.',
    'ap.a1t': 'Сбор из источников',
    'ap.a1d': 'Выгрузки на Python и Airflow из CRM, биллинга и GA4.',
    'ap.a2t': 'Слой качества и ПДн',
    'ap.a2d': 'Тесты dbt проверяют полноту строк и маскируют ПДн до аналитики.',
    'ap.a3t': 'Отчетность и реестр',
    'ap.a3d': 'BI читает чистые витрины; реестр 99-З отражает реальные поля.',
    'ap.t_h2': 'Технические контроли',
    'ap.t_sub': 'Проверки на открытом стеке, которым ваша команда владеет полностью.',
    'ap.t1t': 'Сверка источников',
    'ap.t1d': 'Автопроверки совпадения счетов биллинга и сделок в CRM.',
    'ap.t2t': 'Тесты схем и свежести',
    'ap.t2d': 'Уведомления при изменении полей API или задержке данных.',
    'ap.t3t': 'RBAC и маскирование ПДн',
    'ap.t3d': 'Ролевой доступ и хэширование контактов до BI.',
    'ap.l_h2': 'Правовая методология',
    'ap.l_sub': 'Практика Закона РБ 99-З и подготовка к требованиям GDPR.',
    'ap.l1t': 'Закон РБ № 99-З',
    'ap.l1d': 'Согласия, реестры оператора и удаление данных в срок до 15 дней.',
    'ap.l1v': 'НЦЗПД',
    'ap.l2t': 'Договоры DPA',
    'ap.l2d': 'Соглашения с облачными провайдерами, CRM и аналитикой.',
    'ap.l3t': 'Готовность к GDPR',
    'ap.l3d': 'Карта RoPA и выверка документов (адвокатура в ЕС — через партнеров).',

    'ab.kicker': 'О DEaaS / Минск, Беларусь',
    'ab.h1': 'Выделенная команда для данных и права',
    'ab.lead': 'Бутиковая команда, объединяющая практическую инженерию данных для SMB и ИТ-право Беларуси.',
    'ab.sec': 'Наши границы',
    'ab.fl1': 'Бутиковая загрузка',
    'ab.fl2': '1–2 клиента в месяц',
    'ab.fl3': 'Прямая работа специалистов без передачи на аутсорс',
    'ab.b_h2': 'Что мы делаем напрямую',
    'ab.b_sub': 'Ограничиваем число проектов, чтобы инженеры и юристы лично работали с вашими системами.',
    'ab.f1t': 'Инженерия данных',
    'ab.f1d': 'Python, SQL, PostgreSQL, Airflow, dbt, сверка BI и маскирование ПДн.',
    'ab.f1v': 'Инженерия',
    'ab.f2t': 'Право и комплаенс',
    'ab.f2d': 'Закон РБ 99-З, договоры DPA, ИТ-контракты и готовность к GDPR.',
    'ab.f2v': 'Право',
    'ab.f3t': 'Пилотные аудиты',
    'ab.f3d': 'Специальные условия на двухнедельный аудит для ранних SMB-клиентов.',
    'ab.f3v': 'Открыто',
    'ab.n_h2': 'Что мы не делаем',
    'ab.n_sub': 'Четкие границы защищают ваши сроки. При необходимости рекомендуем профильных партнеров.',
    'ab.n1t': 'Поддержка 24/7',
    'ab.n1d': 'Работаем в рабочие часы в формате спринтов и сопровождения.',
    'ab.n2t': 'Корпоративные Lakehouse и ML',
    'ab.n2d': 'Петабайтная инфраструктура и пентесты требуют отдельных senior-команд.',
    'ab.n3t': 'Сертификация и суды в ЕС',
    'ab.n3d': 'Не выдаем сертификаты ISO; судебное представительство в ЕС — через партнеров.',
    'ab.no': 'Исключено',
    'ab.ref': 'Через партнеров',
    'ab.cf_sub': 'Опишите вашу задачу по отчетности или Закону 99-З / GDPR. Ответим за 1 рабочий день.'
  };

  const RU_TITLES = {
    home: 'DEaaS: Ваши данные. Построены. Управляемы. Защищены.',
    services: 'Услуги DEaaS: Инженерия данных, приватность и аудит за 2 недели',
    approach: 'Подход DEaaS: Архитектура пайплайнов и Закон РБ 99-З',
    about: 'О DEaaS: Независимая команда по данным и праву в Минске'
  };

  const enCache = new Map();
  const enHtmlCache = new Map();
  let enTitle = '';
  let enFormSent = '';
  let currentLang = 'en';

  function cleanMomentHtml(el) {
    const clone = el.cloneNode(true);
    clone.querySelectorAll('.mo-w, .mo-w-i').forEach((span) => {
      span.replaceWith(document.createTextNode(span.textContent));
    });
    return clone.innerHTML;
  }

  function captureEnglish() {
    enTitle = document.title;
    const form = document.querySelector('form[data-sent]');
    if (form) enFormSent = form.getAttribute('data-sent') || '';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (!enCache.has(k)) enCache.set(k, el.textContent);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (!enHtmlCache.has(k)) enHtmlCache.set(k, cleanMomentHtml(el));
    });
  }

  function remountWordHighlight(el) {
    const host = el.closest('[data-moment="word-highlight"]');
    if (!host) return;
    if (host.__moment && typeof host.__moment.destroy === 'function') {
      host.__moment.destroy();
    }
    delete host.__moment;
    delete host.__momentP;
    delete host.dataset.momentMounted;
    import('./assets/moments/moments.js')
      .then((m) => m.mount(host))
      .catch(() => {});
  }

  function updatePauseLabel(btn, video) {
    if (!btn || !video) return;
    const paused = video.paused;
    btn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    if (currentLang === 'ru') {
      btn.textContent = paused ? RU['hero.play'] : RU['hero.pause'];
    } else {
      btn.textContent = paused ? 'Play video' : 'Pause video';
    }
  }

  function applyLang(lang) {
    currentLang = lang === 'ru' ? 'ru' : 'en';
    const isRu = currentLang === 'ru';
    document.documentElement.lang = currentLang;
    const pageKey = document.documentElement.getAttribute('data-page');
    if (isRu && pageKey && RU_TITLES[pageKey]) {
      document.title = RU_TITLES[pageKey];
    } else if (!isRu && enTitle) {
      document.title = enTitle;
    }
    document.querySelectorAll('form[data-sent]').forEach((form) => {
      form.setAttribute(
        'data-sent',
        isRu
          ? 'Заявка на консультацию отправлена. Наша команда ответит в течение одного рабочего дня.'
          : enFormSent
      );
    });
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      const val = isRu ? RU[k] : enCache.get(k);
      if (typeof val === 'string') {
        const inner = el.querySelector('.mo-pc__p-in');
        if (inner) {
          inner.textContent = val;
        } else {
          el.textContent = val;
        }
      }
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      const val = isRu ? RU[k] : enHtmlCache.get(k);
      if (typeof val === 'string') {
        el.innerHTML = val;
        remountWordHighlight(el);
      }
    });
    document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.lang === currentLang ? 'true' : 'false');
    });
    const video = document.querySelector('[data-hero-video]');
    const pauseBtn = document.querySelector('[data-hero-pause]');
    updatePauseLabel(pauseBtn, video);
    try {
      localStorage.setItem('deaas_lang', currentLang);
    } catch (_) {}
  }

  document.addEventListener('DOMContentLoaded', () => {
    captureEnglish();

    const video = document.querySelector('[data-hero-video]');
    const pauseBtn = document.querySelector('[data-hero-pause]');
    if (video && pauseBtn) {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        video.pause();
        updatePauseLabel(pauseBtn, video);
      }
      pauseBtn.addEventListener('click', () => {
        if (video.paused) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
        updatePauseLabel(pauseBtn, video);
      });
    }

    document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLang(btn.dataset.lang));
    });

    let saved = 'en';
    try {
      saved = localStorage.getItem('deaas_lang') || 'en';
    } catch (_) {}
    if (saved === 'ru') applyLang('ru');
  });
})();
