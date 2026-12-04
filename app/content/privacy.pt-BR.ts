import type { PrivacyPage } from './types.ts';

export const PRIVACY_PT_BR: PrivacyPage = {
  metaTitle: 'Política de privacidade · Druzhe',
  metaDescription:
    'O que a extensão do Druzhe para o Chrome processa, para onde vai (só para o programa Druzhe no seu computador) e o que o Druzhe nunca faz com seus dados.',
  ogImageAlt: 'Política de privacidade do Druzhe',
  title: 'Política de privacidade',
  lede: 'O Druzhe é um agente de navegador com IA que roda no seu próprio computador. A extensão do Chrome é a parte dele dentro do navegador: ela permite que o programa Druzhe, na mesma máquina, leia e aja nas abas que você permitir.',
  dateModified: '2026-12-03',
  sections: [
    {
      id: 'handles',
      heading: 'O que a extensão processa',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Page content of tabs Druzhe may use** (conteúdo das abas que o Druzhe pode usar: abas que ele abriu, abas que você anexou, ou todas as abas se você ativar "Any tab"): a árvore de acessibilidade, o texto, as capturas de tela e as requisições de rede de que o agente precisa para fazer a sua tarefa, por meio da API de depuração do Chrome.',
            '**Requests held for your approval** (requisições retidas para a sua aprovação): o método, o endereço e os campos legíveis do formulário de uma requisição que uma ação enviaria, mostrados a você antes do envio. Os valores do seu perfil ficam mascarados, e campos que parecem senhas ou tokens ficam ocultos.',
            '**Settings** (configurações): a opção "Any tab" (`chrome.storage.local`) e quais abas você anexou (`chrome.storage.session`, apagado quando o Chrome é fechado).',
          ],
        },
      ],
    },
    {
      id: 'where',
      heading: 'Para onde vai',
      blocks: [
        {
          kind: 'p',
          text: 'Tudo vai para um único lugar: o programa Druzhe no seu computador, pelo native messaging do Chrome (um pipe local, não a rede). A extensão não faz requisições de rede próprias, não tem analytics e não envia nada para nós.',
        },
        { kind: 'p', text: 'O que o programa Druzhe faz depois depende de como você o executa:' },
        {
          kind: 'list',
          items: [
            '**Dentro do Claude, do Codex, do ChatGPT ou do Gemini (MCP)**: o conteúdo de página que o agente lê é enviado a esse provedor de IA como parte da sua conversa, sob os termos dele e na sua conta.',
            '**De forma independente, com as suas próprias chaves de API**: o conteúdo da página é enviado aos provedores de modelo que você configurar.',
            '**Ao repetir um flow salvo**: nenhum provedor de IA é chamado.',
          ],
        },
        {
          kind: 'p',
          text: 'Flows, histórico de execuções, logs de auditoria e os valores do seu perfil ficam no seu computador, no diretório de dados do Druzhe. Os valores do perfil nunca são mostrados ao modelo; o Druzhe os preenche localmente.',
        },
      ],
    },
    {
      id: 'never',
      heading: 'O que ele nunca faz',
      blocks: [
        {
          kind: 'list',
          items: [
            'Vender ou compartilhar os seus dados, ou usá-los para publicidade ou decisões de crédito.',
            'Agir em abas que você não permitiu.',
            'Enviar, publicar, pagar ou excluir sem perguntar antes.',
          ],
        },
      ],
    },
    {
      id: 'contact',
      heading: 'Contato',
      blocks: [
        {
          kind: 'p',
          text: 'Dúvidas e solicitações: abra uma issue no [repositório do projeto no GitHub](https://github.com/turman17/druzhe/issues).',
        },
      ],
    },
  ],
};
