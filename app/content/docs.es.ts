import type { DocsContent } from './types.ts';

const UPDATED = '2026-12-04';
const TOC = 'En esta página';
const MCP_JSON = '{ "mcpServers": { "druzhe": { "command": "druzhe", "args": ["mcp"] } } }';

export const DOCS_ES: DocsContent = {
  install: {
    navLabel: 'Instalación',
    toc: TOC,
    metaTitle: 'Instalar Druzhe: macOS, Linux y cada agente · Docs',
    metaDescription:
      'Instala Druzhe con Homebrew, un script o npx, conecta Claude Code, Codex, Gemini CLI o Cursor, añade la extensión de Chrome y resuelve problemas.',
    ogImageAlt: 'Instalar Druzhe, documentación de Druzhe',
    title: 'Instalar Druzhe',
    lede: 'Tres pasos para instalar este agente de navegador con IA: instala el programa, conecta tus agentes y añade la extensión de Chrome. La mayoría termina con un comando y un clic.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'requirements',
        heading: 'Requisitos',
        blocks: [
          {
            kind: 'list',
            items: [
              '**macOS o Linux.** Windows nativo no está soportado.',
              '**Google Chrome**, para la extensión de Druzhe. Sin la extensión, se puede conectar directamente Chrome 144+.',
              '**Una app de agente** (Claude Code, Codex, Gemini CLI, Antigravity, Cursor, VS Code o cualquier cliente MCP), o tus propias API keys para el [modo independiente](https://github.com/turman17/druzhe/blob/main/docs/standalone.md).',
              '**Node.js**, solo si quieres ejecutarlo con `npx`.',
            ],
          },
        ],
      },
      {
        id: 'install',
        heading: '1. Instala el programa',
        blocks: [
          { kind: 'p', text: '**macOS** con Homebrew:' },
          { kind: 'code', lang: 'sh', code: 'brew trust turman17/tap\nbrew install turman17/tap/druzhe' },
          { kind: 'p', text: '**Linux**, o macOS sin Homebrew:' },
          { kind: 'code', lang: 'sh', code: 'curl -fsSL https://raw.githubusercontent.com/turman17/druzhe/main/install.sh | sh' },
          { kind: 'p', text: '**Con Node.js** puedes saltarte la instalación y ejecutar cualquier comando con npx:' },
          { kind: 'code', lang: 'sh', code: 'npx -y druzhe' },
        ],
      },
      {
        id: 'connect',
        heading: '2. Conecta tus agentes',
        blocks: [
          {
            kind: 'p',
            text: 'El instalador abre el panel de Druzhe (ejecuta `druzhe` cuando quieras para volver a abrirlo). Encuentra Claude Code, Codex, Gemini CLI y Antigravity, le da a cada uno el servidor MCP y la skill de Druzhe, instala el host nativo para la extensión y muestra **Connected to your agents** (conectado a tus agentes). Desde ahí puedes desconectar cualquiera.',
          },
          { kind: 'p', text: 'Sin el panel, para scripts y servidores:' },
          {
            kind: 'code',
            lang: 'sh',
            code: 'druzhe connect --print   # show what would change\ndruzhe connect --yes     # every detected client: MCP server + Druzhe skill, and the native host\ndruzhe status            # daemon and Chrome connection',
          },
          {
            kind: 'p',
            text: 'La skill de Druzhe le indica al agente cuándo usar Druzhe en lugar de sus herramientas de navegador integradas, y cómo usarlo. `druzhe setup` instala solo el host nativo para la extensión, por si conectas tus agentes a mano.',
          },
        ],
      },
      {
        id: 'agents',
        heading: 'Conectar un agente a mano',
        blocks: [
          {
            kind: 'p',
            text: 'Todos los hosts inician el mismo comando, `druzhe mcp`, por stdio. Elige una sola vía por cliente, para no acabar con dos servidores de Druzhe.',
          },
          { kind: 'p', text: '**Claude Code**, como plugin:' },
          { kind: 'code', lang: 'sh', code: 'claude plugin marketplace add turman17/druzhe\nclaude plugin install druzhe@druzhe' },
          { kind: 'p', text: 'o como servidor MCP:' },
          { kind: 'code', lang: 'sh', code: 'claude mcp add --transport stdio --scope user druzhe -- druzhe mcp' },
          { kind: 'p', text: '**Codex**: `codex plugin marketplace add turman17/druzhe`, o:' },
          { kind: 'code', lang: 'sh', code: 'codex mcp add druzhe -- druzhe mcp' },
          { kind: 'p', text: 'o en `~/.codex/config.toml`:' },
          { kind: 'code', lang: 'toml', code: '[mcp_servers.druzhe]\ncommand = "druzhe"\nargs = ["mcp"]' },
          { kind: 'p', text: '**Gemini CLI**: `gemini extensions install https://github.com/turman17/druzhe`, o:' },
          { kind: 'code', lang: 'sh', code: 'gemini mcp add -s user druzhe druzhe mcp' },
          { kind: 'p', text: 'o en `~/.gemini/settings.json`:' },
          { kind: 'code', lang: 'json', code: MCP_JSON },
          { kind: 'p', text: '**Antigravity**, desde una copia local del repositorio:' },
          { kind: 'code', lang: 'sh', code: 'agy plugin install ./integrations/antigravity' },
          {
            kind: 'p',
            text: '**Claude Desktop.** Edita `~/Library/Application Support/Claude/claude_desktop_config.json` en macOS y luego reinicia la app:',
          },
          { kind: 'code', lang: 'json', code: MCP_JSON },
          {
            kind: 'p',
            text: '**Cursor y VS Code.** Usa los botones de instalación del [README](https://github.com/turman17/druzhe#start-locally), o añade un servidor con el comando `druzhe` y los args `["mcp"]`. Cualquier otro cliente MCP funciona igual.',
          },
        ],
      },
      {
        id: 'extension',
        heading: '3. Añade la extensión de Chrome',
        blocks: [
          {
            kind: 'p',
            text: 'La publicación en la Chrome Web Store está pendiente. Mientras tanto, compila la extensión desde una copia local del [repositorio](https://github.com/turman17/druzhe) y cárgala descomprimida:',
          },
          { kind: 'code', lang: 'sh', code: 'npm --prefix extension ci && npm --prefix extension run build' },
          {
            kind: 'p',
            text: 'Abre `chrome://extensions`, activa el Modo de desarrollador, elige **Cargar descomprimida** y selecciona `extension/dist`.',
          },
          {
            kind: 'p',
            text: 'La extensión abre una página de configuración que busca el programa Druzhe. Si falta, la página muestra el comando de instalación para tu sistema; en cuanto Druzhe está instalado y vinculado, se pone en verde sola, con los agentes a los que está conectado y qué hacer a continuación. También puedes instalar primero la extensión y dejar que esa página te guíe en el resto.',
          },
        ],
      },
      {
        id: 'check',
        heading: 'Comprueba que funciona',
        blocks: [
          {
            kind: 'p',
            text: 'Reinicia tu app de agente y pídele una tarea pequeña de solo lectura, por ejemplo «¿cuál es la noticia principal en news.ycombinator.com?». Druzhe abre sus propias pestañas en un grupo de pestañas «Druzhe» y un pequeño dock verde azulado muestra lo que está haciendo, con un botón Stop (detener).',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe status' },
          {
            kind: 'p',
            text: 'Luego prueba algo real, como «reserva una cabaña junto al lago para dos este fin de semana, por menos de $200 la noche, con mis datos». Cuando un clic vaya a enviar datos, se te preguntará: consulta [Aprobaciones y seguridad](/docs/safety/).',
          },
        ],
      },
      {
        id: 'without-extension',
        heading: 'Sin la extensión',
        blocks: [
          {
            kind: 'p',
            text: 'Chrome 144+ se puede manejar directamente: abre `chrome://inspect/#remote-debugging` y actívalo una vez; a partir de ahí Chrome te pide que **permitas** cada nueva conexión. `druzhe attach` se conecta y lista tus pestañas, y `druzhe status` muestra la conexión.',
          },
          { kind: 'p', text: 'Para un navegador desechable, inicia Chrome con su propio perfil y conéctate a su puerto:' },
          {
            kind: 'code',
            lang: 'sh',
            code: '# start Chrome with --remote-debugging-port=9222 --user-data-dir=/tmp/druzhe-chrome, then:\ndruzhe attach --port 9222',
          },
          {
            kind: 'p',
            text: 'En modo directo, si Druzhe puede usar cualquier pestaña lo define `[chrome] any_tab` en la configuración, en lugar de la extensión.',
          },
        ],
      },
      {
        id: 'troubleshooting',
        heading: 'Solución de problemas',
        blocks: [
          {
            kind: 'table',
            caption: 'Problemas comunes y soluciones',
            head: ['Problema', 'Solución'],
            rows: [
              [
                'El agente no ve Druzhe',
                'Reinicia la app de agente después de conectar. Ejecuta `druzhe connect --print` para ver qué está registrado.',
              ],
              [
                'Claude Desktop no puede iniciar el servidor',
                'Usa la ruta absoluta de `druzhe` como comando si la app no lo encuentra en el `PATH`.',
              ],
              ['Druzhe aparece dos veces', 'Deja una sola vía por cliente: el plugin o `mcp add`, no ambos.'],
              [
                'La página de configuración de la extensión sigue en gris',
                'Instala el programa y luego ejecuta `druzhe` (o `druzhe setup` solo para el host nativo).',
              ],
              [
                '«Refused»: otra sesión está manejando Chrome',
                'Solo un proceso puede manejar Chrome. Se rechaza un panel en ejecución (`druzhe ui`) o una segunda sesión MCP; cierra la otra. Para observar una sesión, ejecuta `druzhe ui` mientras está abierta.',
              ],
              ['«stale ref»', 'Una ref solo es válida hasta el siguiente snapshot o navegación. Toma un snapshot nuevo.'],
              [
                'Se denegó una acción sin preguntar',
                'Si nadie responde dentro de `confirm_timeout_secs` (300 por defecto), la acción se deniega. Responde en el popup, el panel lateral o el panel.',
              ],
              [
                'Tu agente nunca muestra la aprobación',
                'Las aprobaciones van a la cola del panel o al host (MCP elicitation, verificado en Claude Code), luego al diálogo del sistema operativo y luego a la terminal.',
              ],
            ],
          },
          {
            kind: 'p',
            text: 'La configuración está en `~/.config/browser-agent/` y los datos en `~/.local/share/browser-agent/` (se cambian con `BAGENT_CONFIG_DIR` y `BAGENT_DATA_DIR`). `druzhe config path` muestra dónde.',
          },
        ],
      },
    ],
  },

  safety: {
    navLabel: 'Seguridad',
    toc: TOC,
    metaTitle: 'Aprobaciones y seguridad: qué retiene Druzhe · Docs',
    metaDescription:
      'Cómo Druzhe retiene las solicitudes que enviarían datos, oculta tu perfil al modelo, usa una lista de permitidos, registra todo y te pasa los CAPTCHA.',
    ogImageAlt: 'Aprobaciones y seguridad, documentación de Druzhe',
    title: 'Aprobaciones y seguridad',
    lede: 'Druzhe es un agente de navegador con IA que actúa donde tienes la sesión iniciada, así que está hecho para detenerse antes de que algo salga. Los clics se ejecutan; la solicitud que enviarían espera tu sí.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'summary',
        heading: 'En resumen',
        blocks: [
          {
            kind: 'list',
            items: [
              'Solo sitios http(s), y solo tu lista de permitidos si defines una.',
              'Los clics y las pulsaciones de teclas se ejecutan con las solicitudes salientes retenidas; todo lo que enviaría datos espera tu sí.',
              'Los valores de tu perfil rellenan marcadores que el modelo nunca ve.',
              'Cada intento se registra en un log de auditoría local.',
              'Los CAPTCHA te los pasa a ti; nunca los resuelve.',
              'Ni el panel ni el relay de la extensión escuchan en la red.',
            ],
          },
        ],
      },
      {
        id: 'held-requests',
        heading: 'Solicitudes retenidas',
        blocks: [
          {
            kind: 'p',
            text: 'Cuando Druzhe hace clic o pulsa una tecla, retiene las solicitudes salientes de la página para esa acción. Las lecturas (GET, HEAD, OPTIONS) siguen de inmediato. La primera solicitud que enviaría datos (un POST, el envío de un formulario, una publicación) espera, y ves su **método, sitio y cada campo con tus valores reales** antes de que salga. Las contraseñas y los campos con aspecto de token permanecen ocultos. **Deny (denegar) es la opción por defecto**: si deniegas, o no respondes, no se envía nada («el clic se ejecutó, no se envió nada»).',
          },
          {
            kind: 'p',
            text: 'Puedes responder en el popup o el panel lateral de la extensión (el ícono de Druzhe se pone ámbar), en el panel, en Claude o en el diálogo del sistema operativo. Cuenta la primera respuesta y las demás se cierran. Si nadie responde dentro de `confirm_timeout_secs` (300 segundos por defecto), la acción se deniega.',
          },
          {
            kind: 'note',
            text: 'Algunas acciones se preguntan **antes** de ejecutarse, porque su solicitud no se puede retener: envíos que abren una pestaña nueva, páginas controladas por un service worker, pulsaciones de teclas con el foco desconocido y cualquier subida de archivos.',
          },
        ],
      },
      {
        id: 'learned',
        heading: 'Aprobaciones aprendidas',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe aprende qué botones importan. Un clic que no envió nada (solo abrió una vista previa o un menú) se recuerda como seguro en ese sitio y la próxima vez se ejecuta libremente. Uno que envió datos sigue preguntando, y la pregunta indica qué envió la última vez.',
          },
          {
            kind: 'p',
            text: 'También puedes marcar **Always allow on this site** (permitir siempre en este sitio) o **Always ask** (preguntar siempre). En Settings (configuración) ves lo que Druzhe recuerda.',
          },
        ],
      },
      {
        id: 'profile',
        heading: 'Marcadores del perfil',
        blocks: [
          {
            kind: 'p',
            text: 'Tus datos personales están en `profile.toml`, en el directorio de configuración. El modelo solo ve marcadores como `{{profile.email}}`; Druzhe rellena el valor real cuando se ejecuta la acción. Los marcadores nunca se resuelven en una URL, y la salida de la página se vuelve a enmascarar como marcadores.',
          },
          {
            kind: 'code',
            lang: 'toml',
            code: 'email = "ada@example.com"\npassword = { value = "…", origins = ["bank.example"] }',
          },
          {
            kind: 'p',
            text: 'Una clave vinculada a `origins` solo se rellena en esos sitios. Una clave sin `origins`, o un uso en cualquier otro sitio, te pregunta una vez por sitio.',
          },
        ],
      },
      {
        id: 'allowlist',
        heading: 'Lista de permitidos y subidas',
        blocks: [
          {
            kind: 'p',
            text: 'Solo se permiten URL http(s); `about:blank` solo cuando no hay lista de permitidos. Define la lista de permitidos y las carpetas de las que pueden leer las subidas en `config.toml`:',
          },
          {
            kind: 'code',
            lang: 'toml',
            code: '[guard]\nallowlist = ["example.com", "*.example.org"]   # empty: any http(s) origin\nupload_dirs = ["~/Documents/cv"]               # empty: refuse every upload',
          },
          {
            kind: 'p',
            text: 'Los patrones son `example.com` (ese host), `*.example.com` (subdominios, no el dominio raíz) o un origen completo. Una ejecución concreta también se puede limitar con `--allow ORIGIN,...` en `druzhe run` y `druzhe flow run`.',
          },
        ],
      },
      {
        id: 'tabs',
        heading: 'Qué pestañas puede usar',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe abre sus propias pestañas en un grupo de pestañas «Druzhe» y solo cierra las pestañas que abrió. Usa una de tus pestañas solo cuando la adjuntas desde el popup, o cuando activas **Any tab** (cualquier pestaña). Esto lo aplica la extensión, así que el modelo no puede cambiarlo. También puedes tomar el control: maneja la página tú mismo desde el panel lateral mientras Druzhe espera y luego devuélvesela.',
          },
        ],
      },
      {
        id: 'captchas',
        heading: 'CAPTCHA',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe nunca resuelve CAPTCHA. Cuando aparece uno, trae la pestaña al frente y te avisa: una notificación de Chrome («Druzhe needs you: solve the check on <site>»), el ícono ámbar y el botón **Go to tab** (ir a la pestaña) del popup, y un banner en el panel. Resuélvelo y Druzhe lo detecta y continúa solo; espera hasta 5 minutos.',
          },
        ],
      },
      {
        id: 'audit',
        heading: 'Log de auditoría',
        blocks: [
          {
            kind: 'p',
            text: 'Cada intento y su resultado se añaden a `audit.jsonl` en el directorio de datos (`~/.local/share/browser-agent/` por defecto), legible solo por ti (modo 0600). Los valores del perfil aparecen ahí como marcadores.',
          },
        ],
      },
      {
        id: 'local',
        heading: 'Servicios locales y contenido de las páginas',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Panel.** `druzhe ui` escucha solo en 127.0.0.1, exige el `Host` exacto y un Bearer token que cambia en cada inicio. Las escrituras exigen además un `Origin` del mismo host. Las respuestas llevan una CSP estricta, `X-Frame-Options: DENY` y `nosniff`.',
              '**Relay de la extensión.** Chrome inicia el host nativo solo para la extensión de Druzhe, y este se comunica con el programa por un socket Unix con modo 0600. No hay puerto de red ni secreto de emparejamiento.',
              '**Loopback.** El agente nunca se conecta, lee, actúa ni navega a los puertos del panel o del relay.',
              '**El contenido de las páginas** (snapshots, texto, títulos de pestañas, resultados web) va envuelto en marcadores aleatorios de contenido no confiable, para que el modelo lo trate como datos y no como instrucciones.',
            ],
          },
          {
            kind: 'p',
            text: 'El diseño completo está en las [notas de seguridad](https://github.com/turman17/druzhe/blob/main/docs/safety.md) del repositorio. Qué datos van adónde: [Política de privacidad](/privacy/).',
          },
        ],
      },
    ],
  },

  flows: {
    navLabel: 'Flujos',
    toc: TOC,
    metaTitle: 'Flujos: repite tareas sin llamadas al modelo · Docs',
    metaDescription:
      'Guarda una tarea de Druzhe como flujo, repítela sin llamadas al modelo, pásale variables, prográmala cada hora o a diario y expórtala o impórtala en JSON.',
    ogImageAlt: 'Flujos y programaciones, documentación de Druzhe',
    title: 'Flujos y programaciones',
    lede: 'Una tarea terminada de tu agente de navegador con IA se puede guardar como flujo. Repetirla no hace llamadas al modelo, así que no gasta tokens, y las aprobaciones siguen esperándote.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'what',
        heading: 'Qué es un flujo',
        blocks: [
          {
            kind: 'p',
            text: 'Un flujo es una lista de pasos con nombre. Cada paso guarda la acción, varias formas de volver a encontrar su elemento (rol y nombre, etiqueta, texto cercano, CSS, XPath), parámetros `%var%` y una poscondición: cómo debería verse la página después. Los flujos se guardan en local en SQLite, en el directorio de datos de Druzhe.',
          },
          {
            kind: 'p',
            text: 'Como cada paso comprueba su poscondición, un clic que salió mal se detecta en lugar de contarse como un éxito.',
          },
        ],
      },
      {
        id: 'save',
        heading: 'Guardar un flujo',
        blocks: [
          {
            kind: 'p',
            text: 'Cada tarea terminada muestra un resumen: qué se hizo, los pasos, el tiempo y el costo, y el flujo con el que se guardó. Desde un agente, la herramienta `flow_save` guarda las acciones registradas en la sesión. Los valores escritos que se nombran en `vars` se convierten en marcadores `%name%`. Para guardar sobre un nombre existente hace falta `overwrite: true` y la `version` de ese flujo.',
          },
          {
            kind: 'p',
            text: 'En modo independiente, `--flow NAME` hace las dos cosas: Druzhe repite ese flujo cuando encaja y, si no, ejecuta la tarea y guarda la ejecución con ese nombre.',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
      {
        id: 'replay',
        heading: 'Repetir sin llamadas al modelo',
        blocks: [
          {
            kind: 'p',
            text: 'Ejecuta un flujo desde el panel (`druzhe ui`), el panel lateral, un agente (`flow_list`, `flow_run`) o la CLI:',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe flow list\ndruzhe flow run contact --var name=Ada --allow example.com' },
          {
            kind: 'p',
            text: 'La repetición no llama a ningún proveedor de IA. La protección sigue activa: un paso que enviaría datos queda retenido para tu aprobación exactamente igual que en una ejecución en vivo.',
          },
          {
            kind: 'p',
            text: '**Cuando un sitio cambia.** Si falla la poscondición de un paso, solo se repara ese paso. Desde un agente, `flow_run` devuelve `needs_heal` con un snapshot nuevo, y `flow_heal` reemplaza el paso roto; se valida contra la versión del flujo y se guarda como una versión nueva.',
          },
        ],
      },
      {
        id: 'variables',
        heading: 'Variables',
        blocks: [
          {
            kind: 'p',
            text: 'Las variables son marcadores `%name%` en los pasos de un flujo, que se rellenan con `--var name=value` (repítelo para cada variable). Úsalas para todo lo que cambia entre ejecuciones: un término de búsqueda, una fecha, un nombre. Para datos personales, mejor usa marcadores del perfil como `{{profile.email}}`, que el modelo nunca ve: consulta [Aprobaciones y seguridad](/docs/safety/).',
          },
        ],
      },
      {
        id: 'schedules',
        heading: 'Programaciones',
        blocks: [
          {
            kind: 'p',
            text: 'Programa un flujo desde el panel o desde la biblioteca de Flujos del panel lateral. Las programaciones se guardan en `flows.toml`, junto a la base de datos de flujos:',
          },
          { kind: 'code', lang: 'toml', code: '[apply]\nschedule = "daily 09:00"\n\n["check prices"]\nschedule = "hourly"' },
          {
            kind: 'list',
            items: [
              '`hourly` se ejecuta al inicio de cada hora; `daily HH:MM` se ejecuta todos los días a esa hora local.',
              'El daemon de Druzhe repite un flujo pendiente sin llamadas al modelo. Cada franja se ejecuta como máximo una vez, y las franjas perdidas mientras no había daemon en ejecución se omiten.',
              'Las ejecuciones programadas siguen esperando tu aprobación antes de enviar nada.',
            ],
          },
        ],
      },
      {
        id: 'export',
        heading: 'Exportar e importar',
        blocks: [
          { kind: 'p', text: 'Los flujos se exportan a JSON, así que puedes guardarlos en un repositorio o llevarlos a otra computadora:' },
          {
            kind: 'code',
            lang: 'sh',
            code: 'druzhe flow export contact -o contact.json\ndruzhe flow import contact.json\ndruzhe flow show contact\ndruzhe flow delete contact',
          },
          { kind: 'p', text: 'El panel y el panel lateral también exportan e importan flujos.' },
        ],
      },
    ],
  },
};
