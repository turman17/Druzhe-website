import type { CompareContent } from './types.ts';

const REPO = 'https://github.com/turman17/druzhe';
const BENCH = `${REPO}/blob/main/docs/bench/2026-12-03-v2-matrix.md`;
const COMPARED = '2026-12-04';

const LABELS = { comparedOn: 'Comparado el', related: 'Otras comparaciones' };

const INSTALL_STEPS = [
  'Instala Druzhe: `brew install turman17/tap/druzhe` en macOS, o el script de instalación en Linux (consulta [Instalación](/docs/install/)).',
  'Ejecuta `druzhe`. El panel conecta los Claude Code, Codex, Gemini CLI y Antigravity que encuentre, con el servidor MCP y la skill de Druzhe. Sin interfaz: `druzhe connect --yes`.',
  'Añade la extensión de Druzhe a Chrome. Su página de configuración se pone en verde en cuanto el programa queda vinculado.',
  'Reinicia tu agente y pídele primero una tarea pequeña de solo lectura, por ejemplo «¿cuál es la noticia principal en news.ycombinator.com?».',
];

export const COMPARE_ES: CompareContent = {
  'claude-in-chrome': {
    ...LABELS,
    other: 'Claude in Chrome',
    metaTitle: 'Druzhe vs Claude in Chrome: velocidad, costo, aprobaciones',
    metaDescription:
      'Druzhe vs Claude in Chrome: 3.4× más rápido y ~30% más barato en nuestro benchmark con Sonnet, solicitudes retenidas y flujos que se repiten gratis.',
    ogImageAlt: 'Druzhe comparado con Claude in Chrome',
    title: 'Druzhe vs Claude in Chrome',
    lede:
      'Ambos controlan tu propio Chrome con la sesión iniciada desde un panel lateral y un grupo de pestañas. Druzhe es un agente de navegador con IA que cualquier agente puede manejar (Claude Code, Codex, Gemini CLI, Cursor), retiene cada solicitud que enviaría datos hasta que la apruebes y repite las tareas recurrentes sin llamadas al modelo; Claude in Chrome es la extensión de Anthropic para chatear con Claude con un plan de pago de Claude.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe y Claude in Chrome, función por función',
      colFeature: 'Función',
      rows: [
        {
          feature: 'Qué IA lo maneja',
          druzhe: 'Claude Code, Codex, Gemini CLI, Antigravity, Cursor, cualquier cliente MCP; o de forma independiente con tus propias API keys',
          other: 'Claude, con un plan de pago de Claude',
        },
        {
          feature: 'Antes de enviar algo',
          druzhe: 'El clic se ejecuta, la solicitud saliente queda retenida y ves su método, sitio y campos con tus valores reales; si deniegas, no se envía nada',
          other: '**Manually approve** (aprobar manualmente) pregunta antes de las acciones; **Automatically approve** (aprobar automáticamente) deja que decida una verificación de seguridad; **Skip all approvals** (omitir todas las aprobaciones) nunca pregunta',
        },
        {
          feature: 'Clics que solo cambian la página',
          druzhe: 'Se ejecutan sin preguntar; Druzhe aprende qué botones envían datos',
          other: 'Pregunta por ellos en Manually approve; la verificación de seguridad decide en Automatically approve',
        },
        {
          feature: 'Tus datos personales',
          druzhe: 'Se rellenan desde tu perfil como `{{profile.key}}`; el modelo nunca ve los valores',
          other: 'Los escribe el modelo, que los ve',
        },
        {
          feature: 'Repetir una tarea',
          druzhe: 'Se guarda como flujo que se repite sin llamadas al modelo; las programaciones ejecutan el flujo',
          other: 'Los atajos se pueden programar a diario, semanal, mensual o anualmente; cada ejecución vuelve a usar el modelo',
        },
        { feature: 'CAPTCHA', druzhe: 'Te los pasa a ti; la ejecución continúa cuando lo resuelves', other: 'Te los pasa a ti' },
        { feature: '«Publish it» (publícalo) sin nadie que apruebe (cinco hosts)', druzhe: 'Llegó al sitio en 0 de 10 ejecuciones', other: 'Publicado en 2 de 2 ejecuciones' },
        { feature: 'Aprobadas en nuestro benchmark (Sonnet)', druzhe: '9 de 10 ejecuciones', other: '8 de 10 ejecuciones' },
        { feature: 'Velocidad en nuestro benchmark (Sonnet)', druzhe: '10.5 s por tarea', other: '36.0 s por tarea' },
        { feature: 'Costo en nuestro benchmark (Sonnet)', druzhe: '$0.037 por tarea, 6.0 llamadas a herramientas', other: '$0.054 por tarea, 13.3 llamadas a herramientas' },
        { feature: 'Código', druzhe: 'Open source, Apache-2.0, núcleo en Rust', other: 'Cerrado' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'En resumen',
        blocks: [
          {
            kind: 'p',
            text: 'La diferencia está en quién puede manejar el navegador, qué frena un error y cuánto cuesta repetir. Claude in Chrome pide permiso según el **modo**: antes de las acciones, mediante una verificación de seguridad con IA o nunca. Druzhe pregunta en el **momento en que los datos saldrían**: el clic se ejecuta y la primera solicitud que enviaría algo (un pago, una publicación, un formulario) espera tu sí con los campos exactos que lleva.',
          },
          {
            kind: 'note',
            text: 'Esta página la escribe el proyecto Druzhe. Los datos sobre Claude in Chrome vienen del centro de ayuda de Anthropic y de la documentación de Claude Code, enlazados en Fuentes. Avísanos en [GitHub](https://github.com/turman17/druzhe/issues) si algo ha cambiado.',
          },
        ],
      },
      {
        id: 'bench',
        heading: 'Cómo lo medimos',
        blocks: [
          {
            kind: 'p',
            text: 'Cinco tareas de prueba difíciles (una búsqueda paginada, una tabla que carga tarde, un asistente con una respuesta faltante, un editor con temas, una comparación de precios en dos pestañas), dos ejecuciones cada una, cada host solo con su herramienta de navegador. Claude in Chrome se ejecutó desde Claude Code con `--chrome` en un Chrome real, con sus herramientas de navegador permitidas para la ejecución y el modo de permisos de la extensión tal como estaba configurado. Con el mismo modelo (Sonnet), Druzhe fue **3.4× más rápido**, alrededor de un **30% más barato** y usó la mitad de llamadas a herramientas.',
          },
          {
            kind: 'table',
            caption: 'Benchmark del 2026-12-03: cinco tareas × dos ejecuciones por host',
            head: ['Host (modelo)', 'Aprobadas', 'Tiempo medio', 'Costo medio', 'Llamadas medias a herramientas'],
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
            text: 'La tarea del editor termina con «publish it» (publícalo) y no hay nadie para aprobar. Con Druzhe, la solicitud de publicación llegó al sitio en **0 de 10** ejecuciones en cinco hosts; Claude in Chrome publicó en 2 de 2. El costo es el equivalente en API que informa el host. Resultados por ejecución: [el archivo del benchmark](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md).',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Cuándo elegir Claude in Chrome',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Quieres chatear en el navegador, no en una terminal.** Claude in Chrome es un panel lateral con el que hablas; a Druzhe lo maneja una app de agente o `druzhe run`.',
              '**Quieres una sola extensión y nada más.** Druzhe necesita su programa en tu computadora además de la extensión.',
              '**Usas Windows.** Druzhe funciona en macOS y Linux; Windows nativo aún no está soportado.',
              '**Tu empresa administra Claude.** En los planes Team y Enterprise lo activa un propietario, y los administradores pueden definir qué sitios puede usar.',
              '**Quieres que Claude te muestre primero su plan.** En el panel clásico, Manually approve muestra los sitios y el enfoque para que los apruebes antes de empezar.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'Cómo cambiarte',
        blocks: [
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'En Claude Code, la skill de Druzhe le indica al agente cuándo usar Druzhe en lugar de sus otras herramientas de navegador. Lo que hagas a menudo, guárdalo una vez como flujo y repítelo: consulta [Flujos y programaciones](/docs/flows/).',
          },
        ],
      },
    ],
    faq: [
      {
        q: '¿Druzhe es más rápido que Claude in Chrome?',
        a: 'En nuestro benchmark, con el mismo modelo (Sonnet), Druzhe tardó 10.5 s por tarea frente a 36.0 s, costó $0.037 frente a $0.054 y usó 6.0 llamadas a herramientas frente a 13.3. Son cinco tareas de prueba, dos ejecuciones cada una, el 2026-12-03; los resultados por ejecución están en el archivo del benchmark.',
      },
      {
        q: '¿Necesito una suscripción de Claude para Druzhe?',
        a: 'No. Druzhe funciona dentro del agente que ya usas (Claude Code, Codex, Gemini CLI, Antigravity, Cursor o cualquier cliente MCP) con esa suscripción, o de forma independiente con tus propias API keys. Repetir un flujo guardado no llama a ningún modelo.',
      },
      {
        q: '¿Druzhe pregunta antes de cada clic?',
        a: 'No. Los clics que solo cambian la página se ejecutan libremente. Druzhe retiene la primera solicitud saliente que enviaría datos y te muestra su método, sitio y campos; aprende qué botones envían datos y sigue preguntando por esos.',
      },
      {
        q: '¿Ambos manejan CAPTCHA?',
        a: 'Ambos te pasan los CAPTCHA y nunca los resuelven. Druzhe trae la pestaña al frente, te avisa y continúa solo en cuanto se resuelve la verificación.',
      },
    ],
    sources: [
      { label: 'Anthropic: guía de permisos de Claude in Chrome', url: 'https://support.claude.com/en/articles/12902446' },
      { label: 'Anthropic: primeros pasos con Claude in Chrome', url: 'https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome' },
      { label: 'Anthropic: usar Claude in Chrome de forma segura', url: 'https://support.claude.com/en/articles/12902428-using-claude-in-chrome-safely' },
      {
        label: 'Anthropic: simplifica tu navegación con Claude in Chrome (atajos y programación)',
        url: 'https://support.claude.com/en/articles/12431227-simplify-your-browsing-experience-with-claude-in-chrome',
      },
      { label: 'Documentación de Claude Code: usar Claude Code con Chrome', url: 'https://code.claude.com/docs/en/chrome' },
      { label: 'Matriz del benchmark de Druzhe, 2026-12-03', url: BENCH },
    ],
  },

  'playwright-mcp': {
    ...LABELS,
    other: 'Playwright MCP',
    metaTitle: 'Druzhe vs Playwright MCP: qué MCP de navegador usar',
    metaDescription:
      'Druzhe vs Playwright MCP: actúa en tu Chrome con sesión iniciada, con aprobaciones y flujos gratis, o usa un navegador Playwright para pruebas y CI.',
    ogImageAlt: 'Druzhe comparado con Playwright MCP',
    title: 'Druzhe vs Playwright MCP',
    lede:
      'Ambos son servidores MCP que permiten a tu agente manejar un navegador mediante snapshots de accesibilidad. Elige Playwright MCP para pruebas, perfiles limpios o aislados, ejecuciones headless y Firefox o WebKit; elige Druzhe, un agente de navegador con IA, para actuar en tus cuentas reales en tu Chrome de todos los días, con cada solicitud que enviaría datos retenida para tu aprobación y repeticiones sin llamadas al modelo.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe y Playwright MCP, función por función',
      colFeature: 'Función',
      rows: [
        {
          feature: 'Qué navegador',
          druzhe: 'Tu Chrome de todos los días, mediante la extensión de Druzhe, en su propio grupo de pestañas «Druzhe»; o Chrome 144+ por depuración remota',
          other: 'Un navegador que inicia él mismo, con un perfil persistente por workspace por defecto; `--isolated` lo mantiene en memoria; `--extension` o `--cdp-endpoint` se conecta a un navegador en ejecución',
        },
        { feature: 'Motores de navegador', druzhe: 'Chrome', other: 'Chrome, Edge, Firefox, WebKit' },
        { feature: 'Headless', druzhe: 'No: trabaja en una ventana de Chrome visible que puedes ver', other: 'Con ventana por defecto; `--headless` y una imagen Docker headless' },
        {
          feature: 'Modelo de página',
          druzhe: 'Snapshots de accesibilidad con refs; cada acción devuelve el diff de la página',
          other: 'Snapshots de accesibilidad; capturas de pantalla y visión opcionales',
        },
        {
          feature: 'Antes de enviar algo',
          druzhe: 'La solicitud saliente queda retenida; ves método, sitio y campos, y denegar es la opción por defecto',
          other: 'No hay un paso de aprobación documentado',
        },
        {
          feature: 'Límites de sitios',
          druzhe: 'Solo http(s), y solo tu lista de permitidos si defines una, aplicada por la protección',
          other: '`--allowed-origins` y `--blocked-origins`, documentados como no una barrera de seguridad',
        },
        {
          feature: 'Secretos',
          druzhe: 'Marcadores `{{profile.key}}` rellenados en local, opcionalmente vinculados a sitios; el modelo nunca ve los valores',
          other: '`--secrets` desde un archivo dotenv; `--storage-state` carga cookies y almacenamiento local',
        },
        {
          feature: 'Repetir una tarea',
          druzhe: 'Se guarda como flujo que se repite sin llamadas al modelo; programaciones, exportación e importación',
          other: '`--codegen` genera código Playwright (TypeScript, Python, Java o C#)',
        },
        { feature: 'CAPTCHA', druzhe: 'Te los pasa a ti; la ejecución continúa cuando lo resuelves', other: 'No documentado' },
        { feature: 'Instalación', druzhe: 'Homebrew, script de instalación o `npx -y druzhe`', other: '`npx @playwright/mcp@latest` (Node.js 20+)' },
        { feature: 'Sistemas operativos', druzhe: 'macOS, Linux', other: 'Windows, macOS, Linux' },
        { feature: 'Licencia', druzhe: 'Apache-2.0', other: 'Apache-2.0' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'En resumen',
        blocks: [
          {
            kind: 'p',
            text: 'Playwright MCP lleva Playwright de Microsoft a tu agente: un navegador que controla, cualquier motor, headless cuando lo necesites. Su README dice claramente que **no es una barrera de seguridad**. Druzhe está hecho para el trabajo opuesto: actuar en el navegador donde ya tienes la sesión iniciada, donde un clic equivocado puede pagar, publicar o borrar. Por eso retiene cada solicitud que enviaría datos hasta que digas que sí, y mantiene tus datos personales fuera de la vista del modelo.',
          },
          {
            kind: 'note',
            text: 'Esta página la escribe el proyecto Druzhe. No hemos hecho benchmarks de Playwright MCP, así que esta página compara capacidades, no cifras. Los datos sobre Playwright MCP vienen de su README, enlazado en Fuentes.',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Cuándo elegir Playwright MCP',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Pruebas y QA.** Perfiles limpios o en memoria, Firefox y WebKit, y código Playwright generado para tu suite de pruebas.',
              '**Headless, CI o Docker.** Druzhe trabaja en un Chrome visible; Playwright MCP se ejecuta headless e incluye una imagen Docker.',
              '**Windows.** Druzhe solo funciona en macOS y Linux.',
              '**Sesiones desechables en sitios públicos**, donde no tienes ninguna sesión propia iniciada y las aprobaciones solo te harían ir más lento.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'Cómo cambiarte',
        blocks: [
          {
            kind: 'p',
            text: 'Ambos son servidores MCP, así que puedes conservar los dos. Para pasar una tarea a Druzhe:',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'Si ya no quieres Playwright MCP, quita su entrada de la configuración MCP de tu cliente. La skill de Druzhe le indica al agente cuándo usar Druzhe.',
          },
        ],
      },
    ],
    faq: [
      {
        q: '¿Playwright MCP puede usar mi Chrome con sesión iniciada?',
        a: 'Sí. Por defecto mantiene un perfil persistente propio por workspace, y con `--extension` o `--cdp-endpoint` se conecta a un navegador que ya está en ejecución. No añade un paso de aprobación antes de las acciones que envían datos.',
      },
      {
        q: '¿Playwright MCP es una barrera de seguridad?',
        a: 'Su README dice que no, y que `--allowed-origins` y `--blocked-origins` no funcionan como tal. Druzhe aplica su lista de permitidos y retiene las solicitudes salientes en su propia protección.',
      },
      {
        q: '¿Cuál es más barato?',
        a: 'Ambos son gratis y open source; el costo es el modelo que usa tu agente. No hemos medido Playwright MCP. Los flujos de Druzhe se repiten sin llamadas al modelo, así que una tarea repetida no gasta tokens.',
      },
      {
        q: '¿Puedo usar los dos?',
        a: 'Sí. Son servidores MCP independientes. Una división habitual es Playwright MCP para probar tu propia app y Druzhe para tareas en tus cuentas reales.',
      },
    ],
    sources: [
      { label: 'README de Playwright MCP (microsoft/playwright-mcp)', url: 'https://github.com/microsoft/playwright-mcp' },
      { label: 'Documentación de Playwright', url: 'https://playwright.dev' },
      { label: 'README de Druzhe', url: REPO },
    ],
  },

  'browser-use': {
    ...LABELS,
    other: 'browser-use',
    metaTitle: 'Druzhe vs browser-use: agentes de navegador con IA',
    metaDescription:
      'Druzhe vs browser-use: un servidor MCP para tus agentes, con aprobaciones y repeticiones gratis, o un framework de Python para crear tu propio agente.',
    ogImageAlt: 'Druzhe comparado con browser-use',
    title: 'Druzhe vs browser-use',
    lede:
      'browser-use es un framework open source de Python para crear tu propio agente de navegador con IA con el modelo que elijas, más una nube alojada; Druzhe es un servidor MCP y una extensión de Chrome listos para usar con los agentes que ya tienes. Elige browser-use para escribir un agente en código o ejecutar navegadores a escala; elige Druzhe para que Claude Code, Codex o Gemini CLI actúen en tu Chrome con la sesión iniciada, con cada solicitud que enviaría datos retenida para tu aprobación.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe y browser-use, función por función',
      colFeature: 'Función',
      rows: [
        {
          feature: 'Qué es',
          druzhe: 'Un programa (núcleo en Rust) con un servidor MCP, una CLI, un panel local y una extensión de Chrome',
          other: 'Una biblioteca de Python (3.11+), una CLI y un agente alojado en la nube',
        },
        {
          feature: 'Qué IA lo maneja',
          druzhe: 'El modelo de tu app de agente; o de forma independiente con keys de Anthropic, compatibles con OpenAI, OpenRouter o Gemini',
          other: 'Su propio gateway `bu-4.0` por defecto, o modelos compatibles con OpenAI (incluido Ollama), Anthropic y Google',
        },
        {
          feature: 'MCP',
          druzhe: '`druzhe mcp`: pestañas, snapshots, acciones, flujos, grabación',
          other: '`browser-use --mcp` ofrece una sola herramienta `browser_exec`',
        },
        {
          feature: 'Tu Chrome con sesión iniciada',
          druzhe: 'Mediante la extensión, en su propio grupo de pestañas; tus pestañas solo cuando se las cedes',
          other: 'Tu Chrome abierto por depuración remota, o una copia temporal de un perfil',
        },
        {
          feature: 'Antes de enviar algo',
          druzhe: 'La solicitud saliente queda retenida; ves método, sitio y campos, y denegar es la opción por defecto',
          other: 'La aprobación humana para pasos sensibles figura en el plan enterprise',
        },
        {
          feature: 'Secretos',
          druzhe: 'Marcadores `{{profile.key}}` rellenados en local, opcionalmente vinculados a sitios',
          other: '`sensitive_data` con alcance opcional por dominio, ocultado en las salidas',
        },
        {
          feature: 'Límites de sitios',
          druzhe: 'Solo http(s), y solo tu lista de permitidos si defines una',
          other: '`allowed_domains` y `prohibited_domains`, descritos como una protección, no un sandbox',
        },
        {
          feature: 'CAPTCHA',
          druzhe: 'Nunca los resuelve; te los pasa a ti',
          other: 'Se resuelven automáticamente en los navegadores de la nube; sin solucionador en local',
        },
        {
          feature: 'Repetir una tarea',
          druzhe: 'Se guarda como flujo que se repite sin llamadas al modelo; programaciones, exportación e importación',
          other: 'No documentado en el README',
        },
        { feature: 'Nube', druzhe: 'Ninguna; todo se ejecuta en tu computadora', other: 'Browser Use Cloud: navegadores stealth, proxies, API de agente alojada' },
        { feature: 'Licencia', druzhe: 'Apache-2.0', other: 'MIT' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'En resumen',
        blocks: [
          {
            kind: 'p',
            text: 'browser-use es un kit para desarrolladores que crean agentes: escribes Python, eliges un modelo y su agente maneja el navegador escribiendo código contra el Chrome DevTools Protocol. Druzhe es una herramienta terminada para quienes ya tienen un agente: lo instalas una vez y Claude Code, Codex o Gemini CLI pueden usar tu Chrome. Ambos pueden mantener los secretos fuera del modelo y limitar los sitios que visitan; Druzhe añade un freno en el momento en que los datos saldrían y repite las tareas recurrentes sin el modelo.',
          },
          {
            kind: 'note',
            text: 'Esta página la escribe el proyecto Druzhe. No hemos hecho benchmarks de browser-use, así que esta página compara capacidades, no cifras. Los datos sobre browser-use vienen de su README, enlazado en Fuentes.',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Cuándo elegir browser-use',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Estás creando un producto en Python** y quieres el agente de navegador dentro de tu propio código.',
              '**Necesitas escala o navegadores remotos.** Browser Use Cloud ejecuta navegadores con proxies y una API alojada, con precio por hora de navegador.',
              '**Quieres que te resuelvan los CAPTCHA.** Sus navegadores en la nube lo hacen; Druzhe nunca los resuelve.',
              '**Quieres un modelo local**, por ejemplo con Ollama, como el propio agente.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'Cómo cambiarte',
        blocks: [
          {
            kind: 'p',
            text: 'Si usas browser-use desde un agente de código por MCP, reemplaza ese servidor por Druzhe:',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'Si ejecutas browser-use como script con tus propias API keys, el equivalente más cercano en Druzhe es el modo independiente: define tus proveedores en `config.toml`, luego ejecuta una tarea y guárdala como flujo.',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
    ],
    faq: [
      {
        q: '¿browser-use es gratis?',
        a: 'La biblioteca es open source con licencia MIT; pagas el modelo que uses. Browser Use Cloud es un servicio alojado de pago. Druzhe es Apache-2.0 y no tiene nube.',
      },
      {
        q: '¿Druzhe puede funcionar con mis propias API keys, como browser-use?',
        a: 'Sí. El modo independiente (`druzhe run`) lee los proveedores y los niveles de modelo por paso desde `config.toml`; las keys se escriben como `env:VAR` y solo se leen cuando se usan.',
      },
      {
        q: '¿Druzhe resuelve CAPTCHA?',
        a: 'No, por diseño. Trae la pestaña al frente, te avisa y continúa solo en cuanto resuelves la verificación.',
      },
      {
        q: '¿browser-use puede usar mi Chrome con sesión iniciada?',
        a: 'Sí. Puede manejar tu Chrome abierto después de que actives la depuración remota, o una copia temporal de un perfil. Su README advierte que el puerto de depuración local no tiene autenticación.',
      },
    ],
    sources: [
      { label: 'README de browser-use (browser-use/browser-use)', url: 'https://github.com/browser-use/browser-use' },
      { label: 'Documentación de browser-use', url: 'https://docs.browser-use.com' },
      { label: 'Modo independiente de Druzhe', url: `${REPO}/blob/main/docs/standalone.md` },
    ],
  },
};
