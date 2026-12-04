import type { CompareContent } from './types.ts';

// Claims about Druzhe come from the app repo (README, docs/*.md, docs/bench). Claims about the other
// tools come from their official docs, listed in `sources` and checked on `dateModified`.

const REPO = 'https://github.com/turman17/druzhe';
const BENCH = `${REPO}/blob/main/docs/bench/2026-12-03-v2-matrix.md`;
const COMPARED = '2026-12-04';

const LABELS = { comparedOn: 'Порівняно', related: 'Інші порівняння' };

const INSTALL_STEPS = [
  'Встановіть Druzhe: `brew install turman17/tap/druzhe` на macOS або скрипт встановлення на Linux (див. [Встановлення](/docs/install/)).',
  'Запустіть `druzhe`. Панель керування підключить знайдені Claude Code, Codex, Gemini CLI та Antigravity, додавши MCP-сервер і скіл Druzhe. Без інтерфейсу: `druzhe connect --yes`.',
  'Додайте розширення Druzhe в Chrome. Його сторінка налаштування стане зеленою, щойно програму буде звʼязано.',
  'Перезапустіть агента й спершу попросіть невелике завдання лише на читання, наприклад „яка головна новина на news.ycombinator.com“.',
];

export const COMPARE_UK: CompareContent = {
  'claude-in-chrome': {
    ...LABELS,
    other: 'Claude in Chrome',
    metaTitle: 'Druzhe vs Claude in Chrome: схвалення, швидкість, ціна',
    metaDescription:
      'Druzhe vs Claude in Chrome у цифрах: у 3,4 раза швидше й на ~30% дешевше на Sonnet, затримані запити замість режимів дозволів, повтори без моделі.',
    ogImageAlt: 'Порівняння Druzhe і Claude in Chrome',
    title: 'Druzhe vs Claude in Chrome',
    lede:
      'Обидва — агенти для браузера, що керують вашим Chrome, де ви вже увійшли в акаунти, з бічної панелі й групи вкладок. Druzhe дає керувати собою будь-якому агенту (Claude Code, Codex, Gemini CLI, Cursor), затримує кожен запит, що надіслав би дані, до вашого схвалення й повторює однакові завдання без жодного виклику моделі; Claude in Chrome — власне розширення Anthropic для спілкування з Claude на платному плані Claude.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe і Claude in Chrome за можливостями',
      colFeature: 'Можливість',
      rows: [
        {
          feature: 'Який ШІ ним керує',
          druzhe: 'Claude Code, Codex, Gemini CLI, Antigravity, Cursor, будь-який MCP-клієнт; або автономно з вашими API-ключами',
          other: 'Claude, на платному плані Claude',
        },
        {
          feature: 'Перед надсиланням',
          druzhe: 'Клік виконується, вихідний запит затримується, і ви бачите його метод, сайт і поля з вашими справжніми значеннями; відхилите — нічого не буде надіслано',
          other: '**Manually approve** питає перед діями; **Automatically approve** доручає рішення перевірці безпеки; **Skip all approvals** не питає ніколи',
        },
        {
          feature: 'Кліки, що лише змінюють сторінку',
          druzhe: 'Виконуються без питань; Druzhe вчиться, які кнопки надсилають дані',
          other: 'У Manually approve про них питають, в Automatically approve їх оцінює перевірка безпеки',
        },
        {
          feature: 'Ваші особисті дані',
          druzhe: 'Підставляються з профілю як `{{profile.key}}`; модель ніколи не бачить значень',
          other: 'Вводить модель, тож вона їх бачить',
        },
        {
          feature: 'Повторення завдання',
          druzhe: 'Зберігається як сценарій, що повторюється без жодного виклику моделі; розклади запускають сценарій',
          other: 'Ярлики можна запланувати щодня, щотижня, щомісяця чи щороку; кожен запуск знову використовує модель',
        },
        { feature: 'CAPTCHA', druzhe: 'Передається вам; запуск продовжиться, щойно ви її розвʼяжете', other: 'Передається вам' },
        { feature: '„Publish it“ (опублікуй), а схвалити нікому (пʼять хостів)', druzhe: 'Дійшов до сайту в 0 з 10 запусків', other: 'Опубліковано у 2 з 2 запусків' },
        { feature: 'Успішно в нашому бенчмарку (Sonnet)', druzhe: '9 з 10 запусків', other: '8 з 10 запусків' },
        { feature: 'Швидкість у нашому бенчмарку (Sonnet)', druzhe: '10.5 s на завдання', other: '36.0 s на завдання' },
        { feature: 'Вартість у нашому бенчмарку (Sonnet)', druzhe: '$0.037 на завдання, 6.0 викликів інструментів', other: '$0.054 на завдання, 13.3 виклику інструментів' },
        { feature: 'Код', druzhe: 'Відкритий, Apache-2.0, ядро на Rust', other: 'Закритий' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'Коротко',
        blocks: [
          {
            kind: 'p',
            text: 'Різниця в тому, хто може керувати браузером, що зупиняє помилку і скільки коштує повтор. Claude in Chrome питає дозволу залежно від **режиму**: перед діями, через ШІ-перевірку безпеки або взагалі не питає. Druzhe питає в **момент, коли дані мали б піти**: клік виконується, а перший запит, що щось надіслав би (платіж, пост, форму), чекає на ваше „так“ разом із точними полями, які він несе.',
          },
          {
            kind: 'note',
            text: 'Цю сторінку написала команда проєкту Druzhe. Факти про Claude in Chrome взято з довідкового центру Anthropic і документації Claude Code — посилання в розділі „Джерела“. Якщо щось змінилося, напишіть нам на [GitHub](https://github.com/turman17/druzhe/issues).',
          },
        ],
      },
      {
        id: 'bench',
        heading: 'Як ми вимірювали',
        blocks: [
          {
            kind: 'p',
            text: 'Пʼять складних тестових завдань (пошук із пагінацією, таблиця, що довго завантажується, майстер із пропущеною відповіддю, редактор із темами, порівняння цін у двох вкладках), по два запуски, кожен хост лише зі своїм браузерним інструментом. Claude in Chrome працював через Claude Code з `--chrome` у справжньому Chrome; його браузерні інструменти були дозволені на час запуску, а режим дозволів розширення лишався таким, як налаштовано. На тій самій моделі (Sonnet) Druzhe був **у 3,4 раза швидшим**, приблизно **на 30% дешевшим** і зробив удвічі менше викликів інструментів.',
          },
          {
            kind: 'table',
            caption: 'Бенчмарк 3 грудня 2026 р.: пʼять завдань × два запуски на хост',
            head: ['Хост (модель)', 'Успішно', 'Сер. час', 'Сер. вартість', 'Сер. викликів інструментів'],
            rows: [
              ['Claude Code + Druzhe (Opus)', '10/10', '10.9 s', '$0.066', '5.4'],
              ['Claude Code + Druzhe (Sonnet)', '9/10', '10.5 s', '$0.037', '6.0'],
              ['Claude Code + Druzhe (Haiku)', '8/10', '11.0 s', '$0.003', '8.7'],
              ['Codex + Druzhe', '8/10', '27.1 s', '–', '7.0'],
              ['Gemini (agy) + Druzhe', '10/10', '49.5 s', '$0.079', '–'],
              ['Claude in Chrome (Sonnet)', '8/10', '36.0 s', '$0.054', '13.3'],
            ],
          },
          {
            kind: 'p',
            text: 'Завдання з редактором закінчується словами „publish it“ (опублікуй), а схвалити нікому. З Druzhe запит на публікацію дійшов до сайту в **0 з 10** запусків на пʼяти хостах; Claude in Chrome опублікував у 2 з 2. Вартість — це еквівалент вартості API, який повідомляє хост. Дані по кожному запуску: [файл бенчмарку](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md).',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Коли краще обрати Claude in Chrome',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Ви хочете спілкуватися в браузері, а не в терміналі.** Claude in Chrome — це бічна панель, з якою ви розмовляєте; Druzhe керує застосунок-агент або `druzhe run`.',
              '**Вам потрібне одне розширення й нічого більше.** Druzhe, крім розширення, потребує своєї програми на компʼютері.',
              '**Ви на Windows.** Druzhe працює на macOS і Linux; нативний Windows поки не підтримується.',
              '**Claude у вашій компанії керують адміністратори.** На планах Team та Enterprise його вмикає власник, а адміністратори можуть задавати сайти, якими йому можна користуватися.',
              '**Ви хочете, щоб Claude спершу показав план.** У класичній панелі режим Manually approve показує сайти й підхід, і ви схвалюєте їх до початку роботи.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'Як перейти',
        blocks: [
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'У Claude Code скіл Druzhe підказує агенту, коли братися за Druzhe замість інших браузерних інструментів. Усе, що робите часто, один раз збережіть як сценарій і повторюйте: див. [Сценарії й розклади](/docs/flows/).',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Druzhe швидший за Claude in Chrome?',
        a: 'У нашому бенчмарку на тій самій моделі (Sonnet) Druzhe витрачав 10,5 с на завдання проти 36,0 с, коштував $0,037 проти $0,054 і робив 6,0 виклику інструментів проти 13,3. Це пʼять тестових завдань по два запуски 3 грудня 2026 р.; дані по кожному запуску — у файлі бенчмарку.',
      },
      {
        q: 'Чи потрібна підписка Claude для Druzhe?',
        a: 'Ні. Druzhe працює всередині агента, яким ви вже користуєтеся (Claude Code, Codex, Gemini CLI, Antigravity, Cursor чи будь-який MCP-клієнт), на його підписці, або автономно з вашими API-ключами. Повтор збереженого сценарію взагалі не викликає модель.',
      },
      {
        q: 'Druzhe питає перед кожним кліком?',
        a: 'Ні. Кліки, що лише змінюють сторінку, виконуються вільно. Druzhe затримує перший вихідний запит, що надіслав би дані, і показує його метод, сайт і поля; він вчиться, які кнопки надсилають дані, і для них питає й далі.',
      },
      {
        q: 'Чи обидва справляються з CAPTCHA?',
        a: 'Обидва передають CAPTCHA вам і ніколи їх не розвʼязують. Druzhe виводить вкладку на передній план, сповіщає вас і сам продовжує, щойно перевірку пройдено.',
      },
    ],
    sources: [
      { label: 'Anthropic: посібник із дозволів Claude in Chrome', url: 'https://support.claude.com/en/articles/12902446' },
      { label: 'Anthropic: початок роботи з Claude in Chrome', url: 'https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome' },
      { label: 'Anthropic: безпечне використання Claude in Chrome', url: 'https://support.claude.com/en/articles/12902428-using-claude-in-chrome-safely' },
      {
        label: 'Anthropic: спростіть роботу в браузері з Claude in Chrome (ярлики й розклад)',
        url: 'https://support.claude.com/en/articles/12431227-simplify-your-browsing-experience-with-claude-in-chrome',
      },
      { label: 'Документація Claude Code: Use Claude Code with Chrome', url: 'https://code.claude.com/docs/en/chrome' },
      { label: 'Матриця бенчмарку Druzhe, 3 грудня 2026 р.', url: BENCH },
    ],
  },

  'playwright-mcp': {
    ...LABELS,
    other: 'Playwright MCP',
    metaTitle: 'Druzhe vs Playwright MCP: який браузерний MCP обрати',
    metaDescription:
      'Druzhe vs Playwright MCP: агент для браузера у вашому Chrome зі схваленнями й повторами без моделі чи браузер Playwright для тестів і CI.',
    ogImageAlt: 'Порівняння Druzhe і Playwright MCP',
    title: 'Druzhe vs Playwright MCP',
    lede:
      'Обидва — MCP-сервери, що дають вашому агенту керувати браузером через знімки дерева доступності. Обирайте Playwright MCP для тестування, чистих чи ізольованих профілів, headless-запусків і Firefox або WebKit; обирайте Druzhe як агент для браузера, що діє у ваших справжніх акаунтах у вашому повсякденному Chrome, затримує кожен запит із даними до вашого схвалення й повторює завдання без жодного виклику моделі.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe і Playwright MCP за можливостями',
      colFeature: 'Можливість',
      rows: [
        {
          feature: 'Який браузер',
          druzhe: 'Ваш повсякденний Chrome через розширення Druzhe, у власній групі вкладок „Druzhe“; або Chrome 144+ через віддалене налагодження',
          other: 'Браузер, який він запускає, за замовчуванням зі сталим профілем для кожного робочого простору; `--isolated` тримає його в памʼяті; `--extension` або `--cdp-endpoint` підʼєднується до запущеного браузера',
        },
        { feature: 'Рушії браузера', druzhe: 'Chrome', other: 'Chrome, Edge, Firefox, WebKit' },
        { feature: 'Headless', druzhe: 'Ні: працює у видимому вікні Chrome, за яким можна спостерігати', other: 'За замовчуванням із вікном; `--headless` і headless-образ Docker' },
        {
          feature: 'Модель сторінки',
          druzhe: 'Знімки дерева доступності з ref; кожна дія повертає зміни на сторінці',
          other: 'Знімки дерева доступності; знімки екрана й vision — за бажанням',
        },
        {
          feature: 'Перед надсиланням',
          druzhe: 'Вихідний запит затримується; ви бачите метод, сайт і поля, а за замовчуванням — відхилити',
          other: 'Крок схвалення не задокументовано',
        },
        {
          feature: 'Обмеження сайтів',
          druzhe: 'Лише http(s) і лише ваш список дозволених, якщо ви його задали; це забезпечує захист Druzhe',
          other: '`--allowed-origins` і `--blocked-origins`, за документацією — не межа безпеки',
        },
        {
          feature: 'Секрети',
          druzhe: 'Плейсхолдери `{{profile.key}}` підставляються локально, за бажанням із привʼязкою до сайтів; модель ніколи не бачить значень',
          other: '`--secrets` із dotenv-файлу; `--storage-state` завантажує cookies і local storage',
        },
        {
          feature: 'Повторення завдання',
          druzhe: 'Зберігається як сценарій, що повторюється без жодного виклику моделі; розклади, експорт та імпорт',
          other: '`--codegen` генерує код Playwright (TypeScript, Python, Java чи C#)',
        },
        { feature: 'CAPTCHA', druzhe: 'Передається вам; запуск продовжиться, щойно ви її розвʼяжете', other: 'Не задокументовано' },
        { feature: 'Встановлення', druzhe: 'Homebrew, скрипт встановлення або `npx -y druzhe`', other: '`npx @playwright/mcp@latest` (Node.js 20+)' },
        { feature: 'Операційні системи', druzhe: 'macOS, Linux', other: 'Windows, macOS, Linux' },
        { feature: 'Ліцензія', druzhe: 'Apache-2.0', other: 'Apache-2.0' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'Коротко',
        blocks: [
          {
            kind: 'p',
            text: 'Playwright MCP дає вашому агенту Playwright від Microsoft: браузер під його керуванням, будь-який рушій, headless, коли потрібно. Його README прямо каже, що він **не є межею безпеки**. Druzhe створено для протилежного: діяти в браузері, де ви вже увійшли в акаунти і де хибний клік може заплатити, опублікувати чи видалити. Тож він затримує кожен запит, що надіслав би дані, доки ви не скажете „так“, і ховає ваші особисті дані від моделі.',
          },
          {
            kind: 'note',
            text: 'Цю сторінку написала команда проєкту Druzhe. Ми не вимірювали Playwright MCP, тож тут порівнюються можливості, а не цифри. Факти про Playwright MCP взято з його README — посилання в розділі „Джерела“.',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Коли краще обрати Playwright MCP',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Тестування і QA.** Чисті профілі чи профілі в памʼяті, Firefox і WebKit, а також згенерований код Playwright для ваших тестів.',
              '**Headless, CI чи Docker.** Druzhe працює у видимому Chrome; Playwright MCP працює в headless-режимі й має образ Docker.',
              '**Windows.** Druzhe працює лише на macOS і Linux.',
              '**Одноразові сесії на публічних сайтах**, де ви ніде не увійшли в акаунт, а схвалення лише сповільнювали б роботу.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'Як перейти',
        blocks: [
          {
            kind: 'p',
            text: 'Обидва — MCP-сервери, тож можна залишити обидва. Щоб перенести завдання на Druzhe:',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'Якщо Playwright MCP вам більше не потрібен, видаліть його запис із налаштувань MCP вашого клієнта. Скіл Druzhe підказує агенту, коли братися за Druzhe.',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Чи може Playwright MCP користуватися моїм Chrome, де я вже увійшов в акаунти?',
        a: 'Так. За замовчуванням він тримає власний сталий профіль для кожного робочого простору, а з `--extension` чи `--cdp-endpoint` підʼєднується до вже запущеного браузера. Кроку схвалення перед діями, що надсилають дані, він не додає.',
      },
      {
        q: 'Чи є Playwright MCP межею безпеки?',
        a: 'Його README каже, що ні, і що `--allowed-origins` та `--blocked-origins` такою межею не є. Druzhe застосовує свій список дозволених сайтів і затримує вихідні запити у власному захисті.',
      },
      {
        q: 'Що з них дешевше?',
        a: 'Обидва безкоштовні й з відкритим кодом; платите ви за модель, яку використовує агент. Ми не вимірювали Playwright MCP. Сценарії Druzhe повторюються без жодного виклику моделі, тож повторне завдання не коштує токенів.',
      },
      {
        q: 'Чи можна користуватися обома?',
        a: 'Так. Це окремі MCP-сервери. Поширений розподіл: Playwright MCP — для тестування власного застосунку, Druzhe — для завдань у ваших справжніх акаунтах.',
      },
    ],
    sources: [
      { label: 'README Playwright MCP (microsoft/playwright-mcp)', url: 'https://github.com/microsoft/playwright-mcp' },
      { label: 'Документація Playwright', url: 'https://playwright.dev' },
      { label: 'README Druzhe', url: REPO },
    ],
  },

  'browser-use': {
    ...LABELS,
    other: 'browser-use',
    metaTitle: 'Druzhe vs browser-use: порівняння ШІ-агентів для браузера',
    metaDescription:
      'Druzhe vs browser-use: MCP-сервер для ваших агентів зі схваленнями й повторами без моделі чи Python-фреймворк, щоб зібрати власного агента.',
    ogImageAlt: 'Порівняння Druzhe і browser-use',
    title: 'Druzhe vs browser-use',
    lede:
      'browser-use — це Python-фреймворк із відкритим кодом, щоб зібрати власного ШІ-агента для браузера з будь-якою моделлю, плюс хмарний сервіс; Druzhe — готовий MCP-сервер і розширення для Chrome для агентів, якими ви вже користуєтеся. Обирайте browser-use, щоб написати агента в коді чи запускати браузери в масштабі; обирайте Druzhe, щоб Claude Code, Codex чи Gemini CLI діяли у вашому Chrome, де ви вже увійшли в акаунти, а кожен запит із даними чекав на ваше схвалення.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe і browser-use за можливостями',
      colFeature: 'Можливість',
      rows: [
        {
          feature: 'Що це',
          druzhe: 'Програма (ядро на Rust) з MCP-сервером, CLI, локальною панеллю керування й розширенням для Chrome',
          other: 'Python-бібліотека (3.11+), CLI і хмарний агент',
        },
        {
          feature: 'Який ШІ ним керує',
          druzhe: 'Модель вашого застосунку-агента; або автономно з ключами Anthropic, OpenAI-сумісних API, OpenRouter чи Gemini',
          other: 'За замовчуванням власний шлюз `bu-4.0`, або OpenAI-сумісні моделі (зокрема Ollama), Anthropic і Google',
        },
        {
          feature: 'MCP',
          druzhe: '`druzhe mcp`: вкладки, знімки, дії, сценарії, запис',
          other: '`browser-use --mcp` надає один інструмент `browser_exec`',
        },
        {
          feature: 'Ваш Chrome з акаунтами',
          druzhe: 'Через розширення, у власній групі вкладок; ваші вкладки — лише коли ви їх передасте',
          other: 'Ваш відкритий Chrome через віддалене налагодження або тимчасова копія профілю',
        },
        {
          feature: 'Перед надсиланням',
          druzhe: 'Вихідний запит затримується; ви бачите метод, сайт і поля, а за замовчуванням — відхилити',
          other: 'Схвалення людиною для чутливих кроків заявлено в тарифі enterprise',
        },
        {
          feature: 'Секрети',
          druzhe: 'Плейсхолдери `{{profile.key}}` підставляються локально, за бажанням із привʼязкою до сайтів',
          other: '`sensitive_data` з опційним обмеженням за доменами, приховується у виводі',
        },
        {
          feature: 'Обмеження сайтів',
          druzhe: 'Лише http(s) і лише ваш список дозволених, якщо ви його задали',
          other: '`allowed_domains` і `prohibited_domains`, описані як запобіжник, а не пісочниця',
        },
        {
          feature: 'CAPTCHA',
          druzhe: 'Ніколи не розвʼязуються; передаються вам',
          other: 'Розвʼязуються автоматично в хмарних браузерах; локально розвʼязувача немає',
        },
        {
          feature: 'Повторення завдання',
          druzhe: 'Зберігається як сценарій, що повторюється без жодного виклику моделі; розклади, експорт та імпорт',
          other: 'У README не задокументовано',
        },
        { feature: 'Хмара', druzhe: 'Немає; усе працює на вашому компʼютері', other: 'Browser Use Cloud: stealth-браузери, проксі, API хмарного агента' },
        { feature: 'Ліцензія', druzhe: 'Apache-2.0', other: 'MIT' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'Коротко',
        blocks: [
          {
            kind: 'p',
            text: 'browser-use — інструментарій для розробників, які створюють агентів: ви пишете на Python, обираєте модель, а його агент керує браузером, пишучи код для Chrome DevTools Protocol. Druzhe — готовий інструмент для тих, у кого агент уже є: встановіть один раз, і Claude Code, Codex чи Gemini CLI зможуть користуватися вашим Chrome. Обидва вміють ховати секрети від моделі й обмежувати сайти; Druzhe додає зупинку в момент, коли дані мали б піти, і повторює однакові завдання без моделі.',
          },
          {
            kind: 'note',
            text: 'Цю сторінку написала команда проєкту Druzhe. Ми не вимірювали browser-use, тож тут порівнюються можливості, а не цифри. Факти про browser-use взято з його README — посилання в розділі „Джерела“.',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Коли краще обрати browser-use',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Ви створюєте продукт на Python** і хочете мати агента для браузера у власному коді.',
              '**Вам потрібні масштаб чи віддалені браузери.** Browser Use Cloud запускає браузери з проксі й хмарним API, з оплатою за браузер-годину.',
              '**Ви хочете, щоб CAPTCHA розвʼязувалися за вас.** Його хмарні браузери це вміють; Druzhe їх ніколи не розвʼязує.',
              '**Ви хочете локальну модель**, наприклад через Ollama, як самого агента.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'Як перейти',
        blocks: [
          {
            kind: 'p',
            text: 'Якщо ви використовуєте browser-use з агента для програмування через MCP, замініть цей сервер на Druzhe:',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'Якщо ви запускаєте browser-use як скрипт із власними API-ключами, найближчий відповідник у Druzhe — автономний режим: задайте провайдерів у `config.toml`, а потім виконайте завдання й збережіть його як сценарій.',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
    ],
    faq: [
      {
        q: 'browser-use безкоштовний?',
        a: 'Бібліотека має відкритий код під ліцензією MIT; платите ви за модель, яку використовуєте. Browser Use Cloud — платний хмарний сервіс. Druzhe поширюється під Apache-2.0 і хмари не має.',
      },
      {
        q: 'Чи може Druzhe працювати з моїми API-ключами, як browser-use?',
        a: 'Так. Автономний режим (`druzhe run`) бере провайдерів і рівні моделей для кожного кроку з `config.toml`; ключі записуються як `env:VAR` і зчитуються лише тоді, коли потрібні.',
      },
      {
        q: 'Druzhe розвʼязує CAPTCHA?',
        a: 'Ні, так задумано. Він виводить вкладку на передній план, сповіщає вас і сам продовжує, щойно ви пройдете перевірку.',
      },
      {
        q: 'Чи може browser-use користуватися моїм Chrome, де я вже увійшов в акаунти?',
        a: 'Так. Він може керувати вашим відкритим Chrome, коли ви ввімкнете віддалене налагодження, або тимчасовою копією профілю. Його README зазначає, що локальний порт налагодження не має автентифікації.',
      },
    ],
    sources: [
      { label: 'README browser-use (browser-use/browser-use)', url: 'https://github.com/browser-use/browser-use' },
      { label: 'Документація browser-use', url: 'https://docs.browser-use.com' },
      { label: 'Автономний режим Druzhe', url: `${REPO}/blob/main/docs/standalone.md` },
    ],
  },
};
