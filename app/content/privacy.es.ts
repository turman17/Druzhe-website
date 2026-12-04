import type { PrivacyPage } from './types.ts';

export const PRIVACY_ES: PrivacyPage = {
  metaTitle: 'Política de privacidad · Druzhe',
  metaDescription:
    'Qué maneja la extensión de Chrome de Druzhe, adónde va (solo al programa Druzhe de tu equipo) y qué nunca hace Druzhe con tus datos.',
  ogImageAlt: 'Política de privacidad de Druzhe',
  title: 'Política de privacidad',
  lede: 'Druzhe es un agente de navegador con IA que se ejecuta en tu propia computadora. La extensión de Chrome es su parte en Chrome: permite que el programa Druzhe del mismo equipo lea y actúe en las pestañas que autorices.',
  dateModified: '2026-12-03',
  sections: [
    {
      id: 'handles',
      heading: 'Qué maneja la extensión',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Page content of tabs Druzhe may use** (contenido de las pestañas que Druzhe puede usar: pestañas que abrió, pestañas que adjuntaste o todas si activas «Any tab»): el árbol de accesibilidad, el texto, las capturas de pantalla y las solicitudes de red que el agente necesita para hacer tu tarea, a través de la API de depuración de Chrome.',
            '**Requests held for your approval** (solicitudes retenidas para tu aprobación): el método, la dirección y los campos legibles del formulario de una solicitud que enviaría una acción, que se te muestran antes de enviarla. Los valores de tu perfil aparecen enmascarados y los campos con aspecto de contraseña o token se ocultan.',
            '**Settings** (configuración): el interruptor «Any tab» (`chrome.storage.local`) y qué pestañas adjuntaste (`chrome.storage.session`, que se borra al cerrar Chrome).',
          ],
        },
      ],
    },
    {
      id: 'where',
      heading: 'Adónde va',
      blocks: [
        {
          kind: 'p',
          text: 'Todo va a un solo lugar: el programa Druzhe de tu computadora, mediante la mensajería nativa de Chrome (un canal local, no la red). La extensión no hace solicitudes de red propias, no tiene analíticas y no nos envía nada.',
        },
        { kind: 'p', text: 'Lo que el programa Druzhe hace después depende de cómo lo ejecutes:' },
        {
          kind: 'list',
          items: [
            '**Dentro de Claude, Codex, ChatGPT o Gemini (MCP)**: el contenido de las páginas que lee el agente se envía a ese proveedor de IA como parte de tu conversación, bajo sus condiciones y con tu cuenta.',
            '**De forma independiente con tus propias API keys**: el contenido de las páginas se envía a los proveedores de modelos que configures.',
            '**Al repetir un flujo guardado**: no se llama a ningún proveedor de IA.',
          ],
        },
        {
          kind: 'p',
          text: 'Los flujos, el historial de ejecuciones, los logs de auditoría y los valores de tu perfil se quedan en tu computadora, en el directorio de datos de Druzhe. Los valores del perfil nunca se muestran al modelo; Druzhe los rellena en local.',
        },
      ],
    },
    {
      id: 'never',
      heading: 'Lo que nunca hace',
      blocks: [
        {
          kind: 'list',
          items: [
            'Vender o compartir tus datos, ni usarlos para publicidad o decisiones de crédito.',
            'Actuar en pestañas que no hayas autorizado.',
            'Enviar, publicar, pagar o borrar sin preguntarte antes.',
          ],
        },
      ],
    },
    {
      id: 'contact',
      heading: 'Contacto',
      blocks: [
        {
          kind: 'p',
          text: 'Preguntas y solicitudes: abre un issue en el [repositorio de GitHub](https://github.com/turman17/druzhe/issues) del proyecto.',
        },
      ],
    },
  ],
};
