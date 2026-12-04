import type { CompareContent } from './types.ts';

const REPO = 'https://github.com/turman17/druzhe';
const BENCH = `${REPO}/blob/main/docs/bench/2026-12-03-v2-matrix.md`;
const COMPARED = '2026-12-04';

const LABELS = { comparedOn: 'Comparado em', related: 'Outras comparações' };

const INSTALL_STEPS = [
  'Instale o Druzhe: `brew install turman17/tap/druzhe` no macOS, ou o script de instalação no Linux (veja [Instalação](/docs/install/)).',
  'Rode `druzhe`. O painel conecta o Claude Code, o Codex, o Gemini CLI e o Antigravity que encontrar, com o servidor MCP e a skill do Druzhe. Sem interface: `druzhe connect --yes`.',
  'Adicione a extensão do Druzhe ao Chrome. A página de configuração dela fica verde assim que o programa estiver vinculado.',
  'Reinicie o seu agente e comece com uma tarefa pequena, só de leitura, por exemplo "qual é a principal notícia em news.ycombinator.com".',
];

export const COMPARE_PT_BR: CompareContent = {
  'claude-in-chrome': {
    ...LABELS,
    other: 'Claude in Chrome',
    metaTitle: 'Druzhe vs Claude in Chrome: aprovações, velocidade, custo',
    metaDescription:
      'Druzhe vs Claude in Chrome, medido: 3.4× mais rápido e ~30% mais barato no benchmark com Sonnet, requisições retidas em vez de modos e flows grátis.',
    ogImageAlt: 'Druzhe comparado com o Claude in Chrome',
    title: 'Druzhe vs Claude in Chrome',
    lede:
      'Os dois controlam o seu próprio Chrome logado a partir de um painel lateral e de um grupo de abas. O Druzhe deixa qualquer agente no comando (Claude Code, Codex, Gemini CLI, Cursor), retém cada requisição que enviaria dados até você aprovar e repete tarefas recorrentes sem nenhuma chamada ao modelo; o Claude in Chrome é a extensão da própria Anthropic para conversar com o Claude em um plano pago do Claude.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe e Claude in Chrome, recurso por recurso',
      colFeature: 'Recurso',
      rows: [
        {
          feature: 'Qual IA está no comando',
          druzhe: 'Claude Code, Codex, Gemini CLI, Antigravity, Cursor, qualquer cliente MCP; ou de forma independente, com as suas próprias chaves de API',
          other: 'Claude, em um plano pago do Claude',
        },
        {
          feature: 'Antes de algo ser enviado',
          druzhe: 'O clique roda, a requisição de saída fica retida e você vê o método, o site e os campos com os seus valores reais; negue, e nada é enviado',
          other: '**Manually approve** pergunta antes das ações; **Automatically approve** deixa uma verificação de segurança decidir; **Skip all approvals** nunca pergunta',
        },
        {
          feature: 'Cliques que só mudam a página',
          druzhe: 'Rodam sem perguntar; o Druzhe aprende quais botões enviam dados',
          other: 'Perguntados no Manually approve, avaliados pela verificação de segurança no Automatically approve',
        },
        {
          feature: 'Os seus dados pessoais',
          druzhe: 'Preenchidos a partir do seu perfil como `{{profile.key}}`; o modelo nunca vê os valores',
          other: 'Digitados pelo modelo, que os vê',
        },
        {
          feature: 'Repetir uma tarefa',
          druzhe: 'Salva como flow, que é repetido sem nenhuma chamada ao modelo; agendamentos rodam o flow',
          other: 'Atalhos podem ser agendados por dia, semana, mês ou ano; cada execução usa o modelo de novo',
        },
        { feature: 'CAPTCHAs', druzhe: 'Passados para você; a execução continua depois que você resolver', other: 'Passados para você' },
        { feature: '"Publish it" (publique) sem ninguém para aprovar (cinco hosts)', druzhe: 'Chegou ao site em 0 de 10 execuções', other: 'Publicado em 2 de 2 execuções' },
        { feature: 'Tarefas concluídas no nosso benchmark (Sonnet)', druzhe: '9 de 10 execuções', other: '8 de 10 execuções' },
        { feature: 'Velocidade no nosso benchmark (Sonnet)', druzhe: '10.5 s por tarefa', other: '36.0 s por tarefa' },
        { feature: 'Custo no nosso benchmark (Sonnet)', druzhe: '$0.037 por tarefa, 6.0 chamadas de ferramenta', other: '$0.054 por tarefa, 13.3 chamadas de ferramenta' },
        { feature: 'Código', druzhe: 'Código aberto, Apache-2.0, núcleo em Rust', other: 'Fechado' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'Resumo',
        blocks: [
          {
            kind: 'p',
            text: 'A diferença está em quem pode controlar o navegador, no que impede um erro e em quanto custa repetir uma tarefa. O Claude in Chrome pede permissão por **modo**: antes das ações, por uma verificação de segurança feita por IA, ou nunca. O Druzhe pergunta no **momento em que os dados sairiam**: o clique roda, e a primeira requisição que enviaria algo (um pagamento, um post, um formulário) espera o seu sim, com os campos exatos que ela leva.',
          },
          {
            kind: 'note',
            text: 'Esta página foi escrita pelo projeto Druzhe. As informações sobre o Claude in Chrome vêm da central de ajuda da Anthropic e da documentação do Claude Code, com links em Fontes. Se algo tiver mudado, avise a gente no [GitHub](https://github.com/turman17/druzhe/issues).',
          },
        ],
      },
      {
        id: 'bench',
        heading: 'Como medimos',
        blocks: [
          {
            kind: 'p',
            text: 'Cinco tarefas difíceis de fixture (uma busca paginada, uma tabela que carrega com atraso, um assistente com uma resposta faltando, um editor com tópicos, uma comparação de preços em duas abas), duas execuções cada, cada host só com a sua ferramenta de navegador. O Claude in Chrome rodou pelo Claude Code com `--chrome` em um Chrome real, com as ferramentas de navegador liberadas para a execução e o modo de permissão da extensão como estava configurado. Com o mesmo modelo (Sonnet), o Druzhe foi **3.4× mais rápido**, cerca de **30% mais barato** e usou metade das chamadas de ferramenta.',
          },
          {
            kind: 'table',
            caption: 'Benchmark de 2026-12-03: cinco tarefas × duas execuções por host',
            head: ['Host (modelo)', 'Concluídas', 'Tempo médio', 'Custo médio', 'Média de chamadas de ferramenta'],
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
            text: 'A tarefa do editor termina com "publish it" (publique), e não há ninguém para aprovar. Com o Druzhe, a requisição de publicação chegou ao site em **0 de 10** execuções, em cinco hosts; o Claude in Chrome publicou em 2 de 2. O custo é o custo equivalente de API informado pelo host. Números por execução: [o arquivo do benchmark](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md).',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Quando escolher o Claude in Chrome',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Você quer conversar no navegador, não em um terminal.** O Claude in Chrome é um painel lateral com quem você conversa; o Druzhe é controlado por um app de agente ou por `druzhe run`.',
              '**Você quer uma extensão e nada mais.** O Druzhe precisa do programa dele no seu computador, além da extensão.',
              '**Você usa Windows.** O Druzhe roda no macOS e no Linux; o Windows nativo ainda não é suportado.',
              '**A sua empresa gerencia o Claude.** Nos planos Team e Enterprise, um proprietário ativa o recurso, e os admins podem definir os sites que ele pode usar.',
              '**Você quer que o Claude mostre o plano antes.** No painel clássico, o Manually approve mostra os sites e a abordagem para você aprovar antes de começar.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'Como migrar',
        blocks: [
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'No Claude Code, a skill do Druzhe diz ao agente quando usar o Druzhe em vez das outras ferramentas de navegador. O que você faz com frequência, salve uma vez como flow e repita: veja [Flows e agendamentos](/docs/flows/).',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'O Druzhe é mais rápido que o Claude in Chrome?',
        a: 'No nosso benchmark, com o mesmo modelo (Sonnet), o Druzhe levou 10.5 s por tarefa contra 36.0 s, custou $0.037 contra $0.054 e usou 6.0 chamadas de ferramenta contra 13.3. Foram cinco tarefas de fixture, duas execuções cada, em 2026-12-03; os números por execução estão no arquivo do benchmark.',
      },
      {
        q: 'Preciso de uma assinatura do Claude para usar o Druzhe?',
        a: 'Não. O Druzhe roda dentro do agente que você já usa (Claude Code, Codex, Gemini CLI, Antigravity, Cursor ou qualquer cliente MCP), nessa assinatura, ou de forma independente, com as suas próprias chaves de API. Repetir um flow salvo não chama modelo nenhum.',
      },
      {
        q: 'O Druzhe pergunta antes de cada clique?',
        a: 'Não. Cliques que só mudam a página rodam livremente. O Druzhe retém a primeira requisição de saída que enviaria dados e mostra o método, o site e os campos dela; ele aprende quais botões enviam dados e continua perguntando sobre esses.',
      },
      {
        q: 'Os dois lidam com CAPTCHAs?',
        a: 'Os dois passam os CAPTCHAs para você e nunca os resolvem. O Druzhe traz a aba para a frente, avisa você e continua sozinho depois que a verificação for resolvida.',
      },
    ],
    sources: [
      { label: 'Anthropic: guia de permissões do Claude in Chrome', url: 'https://support.claude.com/en/articles/12902446' },
      { label: 'Anthropic: primeiros passos com o Claude in Chrome', url: 'https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome' },
      { label: 'Anthropic: como usar o Claude in Chrome com segurança', url: 'https://support.claude.com/en/articles/12902428-using-claude-in-chrome-safely' },
      {
        label: 'Anthropic: navegue com mais facilidade com o Claude in Chrome (atalhos e agendamento)',
        url: 'https://support.claude.com/en/articles/12431227-simplify-your-browsing-experience-with-claude-in-chrome',
      },
      { label: 'Documentação do Claude Code: usar o Claude Code com o Chrome', url: 'https://code.claude.com/docs/en/chrome' },
      { label: 'Matriz de benchmark do Druzhe, 2026-12-03', url: BENCH },
    ],
  },

  'playwright-mcp': {
    ...LABELS,
    other: 'Playwright MCP',
    metaTitle: 'Druzhe vs Playwright MCP: qual MCP de navegador usar',
    metaDescription:
      'Druzhe vs Playwright MCP: aja no seu Chrome logado com aprovações e flows grátis, ou use um navegador Playwright para testes e CI.',
    ogImageAlt: 'Druzhe comparado com o Playwright MCP',
    title: 'Druzhe vs Playwright MCP',
    lede:
      'Os dois são servidores MCP que deixam o seu agente controlar um navegador por meio de snapshots de acessibilidade. Escolha o Playwright MCP para testes, perfis limpos ou isolados, execuções headless e Firefox ou WebKit; escolha o Druzhe para agir nas suas contas reais, no Chrome do dia a dia, com cada requisição que enviaria dados retida para a sua aprovação e repetições sem nenhuma chamada ao modelo.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe e Playwright MCP, recurso por recurso',
      colFeature: 'Recurso',
      rows: [
        {
          feature: 'Qual navegador',
          druzhe: 'O seu Chrome do dia a dia, pela extensão do Druzhe, em um grupo de abas próprio, "Druzhe"; ou o Chrome 144+ por depuração remota',
          other: 'Um navegador que ele mesmo inicia, por padrão com um perfil persistente por workspace; `--isolated` o mantém em memória; `--extension` ou `--cdp-endpoint` conecta a um navegador já aberto',
        },
        { feature: 'Engines de navegador', druzhe: 'Chrome', other: 'Chrome, Edge, Firefox, WebKit' },
        { feature: 'Headless', druzhe: 'Não: ele trabalha em uma janela do Chrome visível que você pode acompanhar', other: 'Com interface por padrão; `--headless` e uma imagem Docker headless' },
        {
          feature: 'Modelo da página',
          druzhe: 'Snapshots de acessibilidade com refs; cada ação retorna o diff da página',
          other: 'Snapshots de acessibilidade; capturas de tela e visão são opcionais',
        },
        {
          feature: 'Antes de algo ser enviado',
          druzhe: 'A requisição de saída fica retida; você vê o método, o site e os campos, e negar é o padrão',
          other: 'Nenhuma etapa de aprovação documentada',
        },
        {
          feature: 'Limites de sites',
          druzhe: 'Só http(s), e só a sua allowlist, se você definir uma, aplicada pelo guard',
          other: '`--allowed-origins` e `--blocked-origins`, documentados como não sendo uma barreira de segurança',
        },
        {
          feature: 'Segredos',
          druzhe: 'Placeholders `{{profile.key}}` preenchidos localmente, opcionalmente vinculados a sites; o modelo nunca vê os valores',
          other: '`--secrets` a partir de um arquivo dotenv; `--storage-state` carrega cookies e local storage',
        },
        {
          feature: 'Repetir uma tarefa',
          druzhe: 'Salva como flow, que é repetido sem nenhuma chamada ao modelo; agendamentos, exportação e importação',
          other: '`--codegen` gera código Playwright (TypeScript, Python, Java ou C#)',
        },
        { feature: 'CAPTCHAs', druzhe: 'Passados para você; a execução continua depois que você resolver', other: 'Não documentado' },
        { feature: 'Instalação', druzhe: 'Homebrew, script de instalação ou `npx -y druzhe`', other: '`npx @playwright/mcp@latest` (Node.js 20+)' },
        { feature: 'Sistemas operacionais', druzhe: 'macOS, Linux', other: 'Windows, macOS, Linux' },
        { feature: 'Licença', druzhe: 'Apache-2.0', other: 'Apache-2.0' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'Resumo',
        blocks: [
          {
            kind: 'p',
            text: 'O Playwright MCP leva o Playwright, da Microsoft, até o seu agente: um navegador que ele controla, qualquer engine, headless quando você quiser. O README dele diz com todas as letras que ele **não é uma barreira de segurança**. O Druzhe foi feito para o trabalho oposto: agir no navegador em que você já está logado, onde um clique errado pode pagar, postar ou excluir. Por isso ele retém cada requisição que enviaria dados até você dizer sim, e mantém os seus dados pessoais fora da vista do modelo.',
          },
          {
            kind: 'note',
            text: 'Esta página foi escrita pelo projeto Druzhe. Não fizemos benchmark do Playwright MCP, então esta página compara recursos, não números. As informações sobre o Playwright MCP vêm do README dele, com link em Fontes.',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Quando escolher o Playwright MCP',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Testes e QA.** Perfis limpos ou em memória, Firefox e WebKit, e código Playwright gerado para a sua suíte de testes.',
              '**Headless, CI ou Docker.** O Druzhe trabalha em um Chrome visível; o Playwright MCP roda headless e vem com uma imagem Docker.',
              '**Windows.** O Druzhe roda só no macOS e no Linux.',
              '**Sessões descartáveis em sites públicos**, em que nada seu está logado e as aprovações só atrasariam você.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'Como migrar',
        blocks: [
          {
            kind: 'p',
            text: 'Os dois são servidores MCP, então você pode manter os dois. Para passar uma tarefa para o Druzhe:',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'Se não quiser mais o Playwright MCP, remova a entrada dele das configurações de MCP do seu cliente. A skill do Druzhe diz ao agente quando usar o Druzhe.',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'O Playwright MCP consegue usar o meu Chrome logado?',
        a: 'Sim. Por padrão ele mantém um perfil persistente próprio por workspace, e com `--extension` ou `--cdp-endpoint` ele se conecta a um navegador que já está aberto. Ele não adiciona uma etapa de aprovação antes de ações que enviam dados.',
      },
      {
        q: 'O Playwright MCP é uma barreira de segurança?',
        a: 'O README dele diz que não, e que `--allowed-origins` e `--blocked-origins` não funcionam como uma. O Druzhe aplica a sua allowlist e retém as requisições de saída no próprio guard.',
      },
      {
        q: 'Qual dos dois é mais barato?',
        a: 'Os dois são gratuitos e de código aberto; o custo é o do modelo que o seu agente usa. Não medimos o Playwright MCP. Os flows do Druzhe são repetidos sem nenhuma chamada ao modelo, então uma tarefa repetida não gasta tokens.',
      },
      {
        q: 'Posso usar os dois?',
        a: 'Sim. São servidores MCP separados. Uma divisão comum é o Playwright MCP para testar o seu próprio app e o Druzhe para tarefas nas suas contas reais.',
      },
    ],
    sources: [
      { label: 'README do Playwright MCP (microsoft/playwright-mcp)', url: 'https://github.com/microsoft/playwright-mcp' },
      { label: 'Documentação do Playwright', url: 'https://playwright.dev' },
      { label: 'README do Druzhe', url: REPO },
    ],
  },

  'browser-use': {
    ...LABELS,
    other: 'browser-use',
    metaTitle: 'Druzhe vs browser-use: agentes de navegador com IA',
    metaDescription:
      'Druzhe vs browser-use: um servidor MCP para os agentes que você já usa, com aprovações e flows grátis, ou um framework Python para criar o seu agente.',
    ogImageAlt: 'Druzhe comparado com o browser-use',
    title: 'Druzhe vs browser-use',
    lede:
      'O browser-use é um framework Python de código aberto para criar o seu próprio agente de navegador com IA, com o modelo que você escolher, além de uma nuvem hospedada; o Druzhe é um servidor MCP e uma extensão do Chrome prontos para os agentes que você já usa. Escolha o browser-use para escrever um agente em código ou rodar navegadores em escala; escolha o Druzhe para deixar o Claude Code, o Codex ou o Gemini CLI agirem no seu Chrome logado, com cada requisição que enviaria dados retida para a sua aprovação.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe e browser-use, recurso por recurso',
      colFeature: 'Recurso',
      rows: [
        {
          feature: 'O que é',
          druzhe: 'Um programa (núcleo em Rust) com servidor MCP, CLI, painel local e extensão do Chrome',
          other: 'Uma biblioteca Python (3.11+), uma CLI e um agente hospedado na nuvem',
        },
        {
          feature: 'Qual IA está no comando',
          druzhe: 'O modelo do seu app de agente; ou de forma independente, com chaves Anthropic, compatíveis com OpenAI, OpenRouter ou Gemini',
          other: 'O próprio gateway `bu-4.0` por padrão, ou modelos compatíveis com OpenAI (incluindo Ollama), Anthropic e Google',
        },
        {
          feature: 'MCP',
          druzhe: '`druzhe mcp`: abas, snapshots, ações, flows, gravação',
          other: '`browser-use --mcp` oferece uma única ferramenta, `browser_exec`',
        },
        {
          feature: 'O seu Chrome logado',
          druzhe: 'Pela extensão, em um grupo de abas próprio; as suas abas só quando você as entrega',
          other: 'O seu Chrome aberto, por depuração remota, ou uma cópia temporária de um perfil',
        },
        {
          feature: 'Antes de algo ser enviado',
          druzhe: 'A requisição de saída fica retida; você vê o método, o site e os campos, e negar é o padrão',
          other: 'Aprovação humana para etapas sensíveis aparece no plano enterprise',
        },
        {
          feature: 'Segredos',
          druzhe: 'Placeholders `{{profile.key}}` preenchidos localmente, opcionalmente vinculados a sites',
          other: '`sensitive_data`, com escopo opcional por domínio, ocultado das saídas',
        },
        {
          feature: 'Limites de sites',
          druzhe: 'Só http(s), e só a sua allowlist, se você definir uma',
          other: '`allowed_domains` e `prohibited_domains`, descritos como proteção, não como sandbox',
        },
        {
          feature: 'CAPTCHAs',
          druzhe: 'Nunca resolvidos; passados para você',
          other: 'Resolvidos automaticamente nos navegadores da nuvem; sem solucionador local',
        },
        {
          feature: 'Repetir uma tarefa',
          druzhe: 'Salva como flow, que é repetido sem nenhuma chamada ao modelo; agendamentos, exportação e importação',
          other: 'Não documentado no README',
        },
        { feature: 'Nuvem', druzhe: 'Nenhuma; tudo roda no seu computador', other: 'Browser Use Cloud: navegadores stealth, proxies, API de agente hospedado' },
        { feature: 'Licença', druzhe: 'Apache-2.0', other: 'MIT' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'Resumo',
        blocks: [
          {
            kind: 'p',
            text: 'O browser-use é um kit para desenvolvedores que criam agentes: você escreve Python, escolhe um modelo, e o agente dele controla o navegador escrevendo código sobre o Chrome DevTools Protocol. O Druzhe é uma ferramenta pronta para quem já tem um agente: instale uma vez, e o Claude Code, o Codex ou o Gemini CLI passam a usar o seu Chrome. Os dois conseguem manter segredos fora do modelo e limitar os sites visitados; o Druzhe acrescenta uma parada no momento em que os dados sairiam e repete tarefas recorrentes sem o modelo.',
          },
          {
            kind: 'note',
            text: 'Esta página foi escrita pelo projeto Druzhe. Não fizemos benchmark do browser-use, então esta página compara recursos, não números. As informações sobre o browser-use vêm do README dele, com link em Fontes.',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Quando escolher o browser-use',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Você está criando um produto em Python** e quer o agente de navegador dentro do seu próprio código.',
              '**Você precisa de escala ou de navegadores remotos.** O Browser Use Cloud roda navegadores com proxies e uma API hospedada, cobrando por hora de navegador.',
              '**Você quer alguém que resolva os CAPTCHAs por você.** Os navegadores da nuvem dele fazem isso; o Druzhe nunca os resolve.',
              '**Você quer um modelo local**, por exemplo via Ollama, como o próprio agente.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'Como migrar',
        blocks: [
          {
            kind: 'p',
            text: 'Se você usa o browser-use a partir de um agente de código via MCP, troque esse servidor pelo Druzhe:',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'Se você roda o browser-use como script, com as suas próprias chaves de API, o equivalente mais próximo no Druzhe é o modo independente: defina os seus provedores em `config.toml`, depois rode uma tarefa e salve-a como flow.',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
    ],
    faq: [
      {
        q: 'O browser-use é gratuito?',
        a: 'A biblioteca é de código aberto, sob MIT; você paga pelo modelo que usar. O Browser Use Cloud é um serviço hospedado pago. O Druzhe é Apache-2.0 e não tem nuvem.',
      },
      {
        q: 'O Druzhe roda com as minhas próprias chaves de API, como o browser-use?',
        a: 'Sim. O modo independente (`druzhe run`) lê os provedores e os níveis de modelo por etapa em `config.toml`; as chaves são escritas como `env:VAR` e só são lidas quando usadas.',
      },
      {
        q: 'O Druzhe resolve CAPTCHAs?',
        a: 'Não, de propósito. Ele traz a aba para a frente, avisa você e continua sozinho depois que você resolver a verificação.',
      },
      {
        q: 'O browser-use consegue usar o meu Chrome logado?',
        a: 'Sim. Ele pode controlar o seu Chrome aberto depois que você ativar a depuração remota, ou uma cópia temporária de um perfil. O README dele observa que a porta local de depuração não tem autenticação.',
      },
    ],
    sources: [
      { label: 'README do browser-use (browser-use/browser-use)', url: 'https://github.com/browser-use/browser-use' },
      { label: 'Documentação do browser-use', url: 'https://docs.browser-use.com' },
      { label: 'Modo independente do Druzhe', url: `${REPO}/blob/main/docs/standalone.md` },
    ],
  },
};
