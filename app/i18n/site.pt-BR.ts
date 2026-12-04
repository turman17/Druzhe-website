import type { SiteCopy } from './types.ts';

export const SITE_PT_BR: SiteCopy = {
  nav: {
    ariaLabel: 'Principal',
    skipToContent: 'Pular para o conteúdo',
    compare: 'Comparar',
    docs: 'Docs',
    github: 'GitHub',
    menu: 'Menu',
  },
  footer: {
    tagline: 'Um agente de navegador com IA para o seu próprio Chrome, que pergunta antes de qualquer coisa sair dele.',
    madeBy: 'Feito por',
    privacy: 'Privacidade',
    releases: 'Versões',
    language: 'Idioma',
  },
  theme: {
    toggle: 'Modo escuro',
  },
  breadcrumbs: {
    ariaLabel: 'Trilha de navegação',
    home: 'Início',
    compare: 'Comparar',
    docs: 'Docs',
  },
  common: {
    copy: 'Copiar',
    copied: 'Copiado',
    copyFallback: 'Pressione Ctrl+C / ⌘C para copiar',
    updated: 'Atualizado em',
    sources: 'Fontes',
  },
  notFound: {
    metaTitle: 'Página não encontrada · Druzhe',
    heading: 'Página não encontrada',
    body: 'Esta página não existe ou mudou de endereço.',
    back: 'Voltar para a página inicial',
  },
  home: {
    metaTitle: 'Druzhe: agente de navegador com IA no seu Chrome',
    metaDescription:
      'Deixe o Claude, o Codex ou o Gemini agirem no seu Chrome logado. O Druzhe segura cada pagamento, post ou formulário até você aprovar. Código aberto.',
    ogImageAlt: 'Druzhe, um agente de navegador com IA para o seu próprio Chrome',
    appDescription: 'Um agente de navegador com IA para o seu próprio Chrome, que pergunta antes de qualquer coisa sair dele.',
    heroTitle: 'Um agente de navegador com IA para o seu Chrome, que pergunta antes de qualquer coisa sair dele',
    heroLede:
      'O Druzhe é um agente de navegador com IA para o seu próprio Chrome. Peça ao Claude, ao Codex ou ao Gemini para fazer algo na web. O Druzhe faz isso no seu Chrome logado, na assinatura que você já paga, e segura cada pagamento, post ou formulário até você aprovar.',
    installLabel: 'Forma de instalação',
    installTabs: [
      { label: 'Homebrew', note: 'macOS. O instalador abre o painel do Druzhe.' },
      { label: 'curl', note: 'Linux, ou macOS sem Homebrew.' },
      { label: 'npx', note: 'Com Node.js, você pode pular a instalação.' },
    ],
    installExtension: 'Instalar a extensão',
    github: 'Ver no GitHub',
    videoLabel:
      'Demo: o Claude Code pede ao Druzhe para reservar um chalé. O Druzhe preenche o formulário com os dados do seu perfil, e a solicitação de pagamento aguarda a sua aprovação.',
    videoPlay: 'Reproduzir demo',
    videoPause: 'Pausar demo',
    worksWith: 'Funciona com',
    worksWithMore: 'e qualquer cliente MCP que consiga rodar `druzhe mcp`.',
    connected: {
      kicker: 'Configuração',
      title: 'Connected to your agents (conectado aos seus agentes)',
      body: 'O instalador encontra o Claude Code, o Codex, o Gemini CLI e o Antigravity, e entrega a cada um o servidor MCP do Druzhe e a skill do Druzhe. Desconecte qualquer um deles pelo painel. Sem interface: `druzhe connect --yes` (`--print` mostra o que seria alterado).',
      imageAlt: 'O painel do Druzhe após a instalação: Connected to your agents, com Claude Code, Codex e Gemini CLI conectados',
    },
    steps: {
      kicker: 'Como funciona',
      title: 'Três passos, e depois é só pedir',
      items: [
        {
          title: 'Instale',
          body: 'Um comando no macOS ou no Linux. O instalador abre o painel; rode `druzhe` quando quiser para abri-lo de novo.',
        },
        {
          title: 'Adicione a extensão',
          body: 'A extensão do Chrome abre uma página de configuração que procura o Druzhe e fica verde assim que ele estiver vinculado.',
        },
        {
          title: 'Peça ao seu agente',
          body: 'Reinicie o seu agente e peça algo como “reserve um chalé à beira do lago para dois neste fim de semana, até $200 por noite, com os meus dados”.',
        },
      ],
    },
    approvals: {
      kicker: 'Aprovações',
      title: 'Você vê a requisição real. O modelo vê placeholders.',
      body: 'Quando um clique enviaria algo, o clique é executado e a requisição de saída fica retida. Você vê o método, o site e cada campo com os seus valores reais antes que qualquer coisa saia.',
      youSee: 'Você vê',
      modelSees: 'O modelo vê',
      held: 'Needs approval',
      deny: 'Deny',
      approve: 'Approve',
      points: [
        '**Deny (negar) é o padrão.** Escolha Deny, e nada é enviado.',
        'Cliques que só mudam a página rodam sem perguntar. O Druzhe aprende quais botões enviam dados.',
        'Os seus dados preenchem placeholders `{{profile.key}}` localmente. Senhas ficam ocultas.',
      ],
    },
    flows: {
      kicker: 'Flows',
      title: 'Faça uma vez. Repita sem nenhuma chamada ao modelo.',
      body: 'Cada tarefa concluída mostra o que foi feito, os passos, o tempo e o custo, e o flow em que foi salva.',
      items: [
        { title: 'Repetir', body: 'Um flow salvo roda de novo sem chamar nenhum modelo.' },
        { title: 'Agendar', body: 'Execuções agendadas não fazem chamadas ao modelo e ainda esperam a sua aprovação.' },
        { title: 'Exportar e importar', body: 'Rode, exporte e importe flows pelo painel (`druzhe ui`) ou pelo painel lateral.' },
      ],
    },
    numbers: {
      kicker: 'Benchmark',
      title: 'Mais rápido e mais barato com o mesmo modelo',
      body: 'Cinco tarefas difíceis de fixture, duas execuções cada, cada host só com a sua ferramenta de navegador. O Druzhe e o Claude in Chrome rodaram com Sonnet.',
      stats: [
        { value: '3.4×', label: 'mais rápido', detail: '10.5 s vs 36.0 s por tarefa' },
        { value: '~30%', label: 'mais barato', detail: '$0.037 vs $0.054 por tarefa' },
        { value: '½', label: 'das chamadas de ferramenta', detail: '6.0 vs 13.3 por tarefa' },
        {
          value: '0/10',
          label: 'publicações enviadas',
          detail: '"Publish it" (publique) sem ninguém para aprovar, em cinco hosts: retida em 6 execuções, nunca clicada em 4. O Claude in Chrome publicou em 2 de 2.',
        },
      ],
      source: 'Benchmark de 2026-12-03. [Números por execução](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md) · [Druzhe vs Claude in Chrome](/compare/claude-in-chrome/)',
    },
    safety: {
      kicker: 'Segurança',
      title: 'Segurança em resumo',
      items: [
        'Só sites http(s), e só a sua allowlist, se você definir uma.',
        'Cliques e teclas rodam com as requisições de saída retidas; tudo o que enviaria dados espera o seu sim.',
        'Os valores do perfil preenchem placeholders que o modelo nunca vê.',
        'Cada tentativa é registrada em um log de auditoria local.',
        'O painel e o relay da extensão nunca escutam na rede.',
        'CAPTCHAs são passados para você, nunca resolvidos.',
      ],
      more: '[O que o guard permite, retém e registra](/docs/safety/)',
    },
    faqTitle: 'Perguntas',
    faq: [
      {
        q: 'O Druzhe é gratuito?',
        a: 'Sim. O Druzhe é código aberto, sob Apache-2.0. Dentro do Claude Code, do Codex ou do Gemini, ele roda na assinatura que você já paga, e repetir um flow salvo não faz chamadas ao modelo. Você também pode rodá-lo de forma independente, com as suas próprias chaves de API.',
      },
      {
        q: 'Com quais agentes de IA ele funciona?',
        a: 'Claude Code, Codex, Gemini CLI, Antigravity, Cursor e VS Code, e qualquer cliente MCP que consiga rodar `druzhe mcp`. O instalador conecta os que encontrar.',
      },
      {
        q: 'Os meus dados saem da minha máquina?',
        a: 'A extensão conversa só com o programa Druzhe no seu computador, por um pipe local; ela não tem analytics e não envia nada para nós. O conteúdo de página que o agente lê vai para o provedor de IA que você usa, como parte da sua conversa. Os valores do seu perfil, flows, histórico e log de auditoria ficam no seu computador. Veja a [política de privacidade](/privacy/).',
      },
      {
        q: 'Qual a diferença entre o Druzhe e o Claude in Chrome?',
        a: 'Os dois controlam o seu próprio Chrome logado. O Druzhe funciona com qualquer agente MCP, não só com o Claude; ele retém a requisição de saída e mostra os valores reais, em vez de perguntar sobre cada ação; o modelo nunca vê os seus dados pessoais; e uma tarefa concluída é repetida como flow, sem nenhuma chamada ao modelo. [Comparação completa](/compare/claude-in-chrome/).',
      },
      {
        q: 'O Druzhe resolve CAPTCHAs?',
        a: 'Não. Quando aparece um CAPTCHA, o Druzhe traz aquela aba para a frente e avisa você com uma notificação do Chrome. Resolva, e a execução continua sozinha.',
      },
      {
        q: 'Funciona no Windows?',
        a: 'Não nativamente. O Druzhe roda no macOS e no Linux.',
      },
      {
        q: 'A extensão está na Chrome Web Store?',
        a: 'A publicação está pendente. Até lá, compile a extensão a partir do repositório e carregue-a sem compactação em `chrome://extensions`. O [guia de instalação](/docs/install/) tem o passo a passo.',
      },
      {
        q: 'Ele pode pagar ou postar sem me perguntar?',
        a: 'Não. Qualquer requisição que enviaria dados, como um pagamento, um post ou um formulário, fica retida até você aprovar, e Deny (negar) é o padrão. No nosso benchmark, sem ninguém para aprovar, a requisição de publicação chegou ao site em 0 de 10 execuções, em cinco hosts; o Claude in Chrome publicou em 2 de 2.',
      },
    ],
    cta: {
      title: 'Teste na sua próxima tarefa na web',
      body: 'Um comando para instalar. Código aberto, Apache-2.0, núcleo em Rust.',
    },
  },
};
