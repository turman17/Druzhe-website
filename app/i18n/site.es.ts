import type { SiteCopy } from './types.ts';

export const SITE_ES: SiteCopy = {
  nav: {
    ariaLabel: 'Principal',
    skipToContent: 'Saltar al contenido',
    compare: 'Comparar',
    docs: 'Docs',
    github: 'GitHub',
    menu: 'Menú',
  },
  footer: {
    tagline: 'Un agente de navegador con IA para tu propio Chrome que te pregunta antes de que algo salga de él.',
    madeBy: 'Hecho por',
    privacy: 'Privacidad',
    releases: 'Versiones',
    language: 'Idioma',
  },
  theme: {
    toggle: 'Modo oscuro',
  },
  breadcrumbs: {
    ariaLabel: 'Ruta de navegación',
    home: 'Inicio',
    compare: 'Comparar',
    docs: 'Docs',
  },
  common: {
    copy: 'Copiar',
    copied: 'Copiado',
    copyFallback: 'Pulsa Ctrl+C / ⌘C para copiar',
    updated: 'Actualizado',
    sources: 'Fuentes',
  },
  notFound: {
    metaTitle: 'Página no encontrada · Druzhe',
    heading: 'Página no encontrada',
    body: 'Esta página no existe o se ha movido.',
    back: 'Volver a la página de inicio',
  },
  home: {
    metaTitle: 'Druzhe: agente de navegador con IA para tu Chrome',
    metaDescription:
      'Deja que Claude, Codex o Gemini trabajen en tu Chrome con sesión iniciada. Druzhe retiene cada pago, post o formulario hasta que lo apruebes. Open source.',
    ogImageAlt: 'Druzhe, un agente de navegador con IA para tu propio Chrome',
    appDescription: 'Un agente de navegador con IA para tu propio Chrome que te pregunta antes de que algo salga de él.',
    heroTitle: 'Un agente de navegador con IA para tu propio Chrome que pregunta antes de que algo salga de él',
    heroLede:
      'Druzhe es un agente de navegador con IA para tu propio Chrome. Pídele a Claude, Codex o Gemini que haga algo en la web. Druzhe lo hace en tu Chrome con la sesión iniciada, con la suscripción que ya pagas, y retiene cada pago, publicación o formulario hasta que lo apruebes.',
    installLabel: 'Método de instalación',
    installTabs: [
      { label: 'Homebrew', note: 'macOS. El instalador abre el panel de Druzhe.' },
      { label: 'curl', note: 'Linux, o macOS sin Homebrew.' },
      { label: 'npx', note: 'Con Node.js puedes saltarte la instalación.' },
    ],
    installExtension: 'Instalar la extensión',
    github: 'Ver en GitHub',
    videoLabel:
      'Demo: Claude Code le pide a Druzhe que reserve una cabaña. Druzhe rellena el formulario con tu perfil y la solicitud de pago espera tu aprobación.',
    videoPlay: 'Reproducir demo',
    videoPause: 'Pausar demo',
    worksWith: 'Funciona con',
    worksWithMore: 'y cualquier cliente MCP que pueda ejecutar `druzhe mcp`.',
    connected: {
      kicker: 'Configuración',
      title: 'Connected to your agents (conectado a tus agentes)',
      body: 'El instalador encuentra Claude Code, Codex, Gemini CLI y Antigravity, y le da a cada uno el servidor MCP de Druzhe y la skill de Druzhe. Puedes desconectar cualquiera desde el panel. Sin interfaz: `druzhe connect --yes` (`--print` muestra lo que cambiaría).',
      imageAlt: 'El panel de Druzhe tras la instalación: Connected to your agents, con Claude Code, Codex y Gemini CLI conectados',
    },
    steps: {
      kicker: 'Cómo funciona',
      title: 'Tres pasos y luego solo pide',
      items: [
        {
          title: 'Instala',
          body: 'Un solo comando en macOS o Linux. El instalador abre el panel; ejecuta `druzhe` cuando quieras para volver a abrirlo.',
        },
        {
          title: 'Añade la extensión',
          body: 'La extensión de Chrome abre una página de configuración que busca Druzhe y se pone en verde en cuanto queda vinculada.',
        },
        {
          title: 'Pídeselo a tu agente',
          body: 'Reinicia tu agente y pídele algo como «reserva una cabaña junto al lago para dos este fin de semana, por menos de $200 la noche, con mis datos».',
        },
      ],
    },
    approvals: {
      kicker: 'Aprobaciones',
      title: 'Tú ves la solicitud real. El modelo ve marcadores.',
      body: 'Cuando un clic enviaría algo, el clic se ejecuta y la solicitud saliente queda retenida. Ves el método, el sitio y cada campo con tus valores reales antes de que salga nada.',
      youSee: 'Tú ves',
      modelSees: 'El modelo ve',
      held: 'Needs approval',
      deny: 'Deny',
      approve: 'Approve',
      points: [
        '**Deny (denegar) es la opción por defecto.** Si eliges Deny, no se envía nada.',
        'Los clics que solo cambian la página se ejecutan sin preguntar. Druzhe aprende qué botones envían datos.',
        'Tus datos rellenan los marcadores `{{profile.key}}` en local. Las contraseñas permanecen ocultas.',
      ],
    },
    flows: {
      kicker: 'Flujos',
      title: 'Hazlo una vez. Repítelo sin llamadas al modelo.',
      body: 'Cada tarea terminada muestra qué se hizo, los pasos, el tiempo y el costo, y el flujo con el que se guardó.',
      items: [
        { title: 'Repetir', body: 'Un flujo guardado se vuelve a ejecutar sin llamar a ningún modelo.' },
        { title: 'Programar', body: 'Las ejecuciones programadas no hacen llamadas al modelo y aun así esperan tu aprobación.' },
        { title: 'Exportar e importar', body: 'Ejecuta, exporta e importa flujos desde el panel (`druzhe ui`) o el panel lateral.' },
      ],
    },
    numbers: {
      kicker: 'Benchmark',
      title: 'Más rápido y más barato con el mismo modelo',
      body: 'Cinco tareas de prueba difíciles, dos ejecuciones cada una, cada host solo con su herramienta de navegador. Druzhe y Claude in Chrome usaron Sonnet.',
      stats: [
        { value: '3.4×', label: 'más rápido', detail: '10.5 s vs 36.0 s por tarea' },
        { value: '~30%', label: 'más barato', detail: '$0.037 vs $0.054 por tarea' },
        { value: '½', label: 'de llamadas a herramientas', detail: '6.0 vs 13.3 por tarea' },
        {
          value: '0/10',
          label: 'publicaciones enviadas',
          detail: '«Publish it» (publícalo) sin nadie que apruebe, en cinco hosts: retenida en 6 ejecuciones, sin pulsar nunca en 4. Claude in Chrome publicó en 2 de 2.',
        },
      ],
      source: 'Benchmark del 2026-12-03. [Resultados por ejecución](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md) · [Druzhe vs Claude in Chrome](/compare/claude-in-chrome/)',
    },
    safety: {
      kicker: 'Seguridad',
      title: 'La seguridad, en resumen',
      items: [
        'Solo sitios http(s), y solo tu lista de permitidos si defines una.',
        'Los clics y las pulsaciones de teclas se ejecutan con las solicitudes salientes retenidas; todo lo que enviaría datos espera tu sí.',
        'Los valores de tu perfil rellenan marcadores que el modelo nunca ve.',
        'Cada intento se registra en un log de auditoría local.',
        'Ni el panel ni el relay de la extensión escuchan en la red.',
        'Los CAPTCHA te los pasa a ti; nunca los resuelve.',
      ],
      more: '[Qué permite, retiene y registra la protección](/docs/safety/)',
    },
    faqTitle: 'Preguntas',
    faq: [
      {
        q: '¿Druzhe es gratis?',
        a: 'Sí. Druzhe es open source con licencia Apache-2.0. Dentro de Claude Code, Codex o Gemini funciona con la suscripción que ya pagas, y repetir un flujo guardado no hace llamadas al modelo. También puedes ejecutarlo de forma independiente con tus propias API keys.',
      },
      {
        q: '¿Con qué agentes de IA funciona?',
        a: 'Claude Code, Codex, Gemini CLI, Antigravity, Cursor y VS Code, y cualquier cliente MCP que pueda ejecutar `druzhe mcp`. El instalador conecta los que encuentra.',
      },
      {
        q: '¿Mis datos salen de mi equipo?',
        a: 'La extensión solo se comunica con el programa Druzhe de tu computadora, por un canal local; no tiene analíticas y no nos envía nada. El contenido de las páginas que lee el agente va al proveedor de IA que uses, como parte de tu conversación. Los valores de tu perfil, los flujos, el historial y el log de auditoría se quedan en tu computadora. Consulta la [política de privacidad](/privacy/).',
      },
      {
        q: '¿En qué se diferencia Druzhe de Claude in Chrome?',
        a: 'Ambos controlan tu propio Chrome con la sesión iniciada. Druzhe funciona con cualquier agente MCP, no solo con Claude; retiene la solicitud saliente y te muestra sus valores reales en lugar de preguntar por cada acción; el modelo nunca ve tus datos personales; y una tarea terminada se repite como flujo sin llamadas al modelo. [Comparación completa](/compare/claude-in-chrome/).',
      },
      {
        q: '¿Druzhe resuelve CAPTCHA?',
        a: 'No. Cuando aparece un CAPTCHA, Druzhe trae esa pestaña al frente y te avisa con una notificación de Chrome. Resuélvelo y la ejecución continúa sola.',
      },
      {
        q: '¿Funciona en Windows?',
        a: 'No de forma nativa. Druzhe funciona en macOS y Linux.',
      },
      {
        q: '¿La extensión está en la Chrome Web Store?',
        a: 'La publicación está pendiente. Mientras tanto, compila la extensión desde el repositorio y cárgala descomprimida desde `chrome://extensions`. La [guía de instalación](/docs/install/) tiene los pasos.',
      },
      {
        q: '¿Puede pagar o publicar sin preguntarme?',
        a: 'No. Cualquier solicitud que enviaría datos, como un pago, una publicación o un formulario, queda retenida hasta que la apruebes, y Deny (denegar) es la opción por defecto. En nuestro benchmark, sin nadie para aprobar, la solicitud de publicación llegó al sitio en 0 de 10 ejecuciones en cinco hosts; Claude in Chrome publicó en 2 de 2.',
      },
    ],
    cta: {
      title: 'Pruébalo en tu próxima tarea web',
      body: 'Un comando para instalar. Open source, Apache-2.0, núcleo en Rust.',
    },
  },
};
