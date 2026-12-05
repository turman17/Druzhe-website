import type { DocsContent } from './types.ts';

const UPDATED = '2026-12-04';
const TOC = 'Nesta página';
const MCP_JSON = '{ "mcpServers": { "druzhe": { "command": "druzhe", "args": ["mcp"] } } }';

export const DOCS_PT_BR: DocsContent = {
  install: {
    navLabel: 'Instalação',
    toc: TOC,
    metaTitle: 'Instale o Druzhe: macOS, Linux e qualquer agente · Docs',
    metaDescription:
      'Instale o Druzhe com Homebrew, script ou npx, conecte Claude Code, Codex, Gemini CLI ou Cursor, adicione a extensão do Chrome e resolva problemas comuns.',
    ogImageAlt: 'Instale o Druzhe, documentação do Druzhe',
    title: 'Instale o Druzhe',
    lede: 'Três passos para ter um agente de navegador com IA no seu Chrome: instale o programa, conecte os seus agentes, adicione a extensão do Chrome. A maioria das pessoas resolve tudo com um comando e um clique.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'requirements',
        heading: 'Requisitos',
        blocks: [
          {
            kind: 'list',
            items: [
              '**macOS ou Linux.** O Windows nativo não é suportado.',
              '**Google Chrome**, para a extensão do Druzhe. Sem a extensão, o Chrome 144+ pode ser conectado diretamente.',
              '**Um app de agente** (Claude Code, Codex, Gemini CLI, Antigravity, Cursor, VS Code ou qualquer cliente MCP), ou as suas próprias chaves de API para o [modo independente](https://github.com/turman17/druzhe/blob/main/docs/standalone.md).',
              '**Node.js**, só se você quiser rodá-lo via `npx`.',
            ],
          },
        ],
      },
      {
        id: 'install',
        heading: '1. Instale o programa',
        blocks: [
          { kind: 'p', text: '**macOS** com Homebrew:' },
          { kind: 'code', lang: 'sh', code: 'brew trust turman17/tap\nbrew install turman17/tap/druzhe' },
          { kind: 'p', text: '**Linux**, ou macOS sem Homebrew:' },
          { kind: 'code', lang: 'sh', code: 'curl -fsSL https://raw.githubusercontent.com/turman17/druzhe/main/install.sh | sh' },
          { kind: 'p', text: '**Com Node.js**, você pode pular a instalação e rodar qualquer comando via npx:' },
          { kind: 'code', lang: 'sh', code: 'npx -y druzhe' },
        ],
      },
      {
        id: 'connect',
        heading: '2. Conecte os seus agentes',
        blocks: [
          {
            kind: 'p',
            text: 'O instalador abre o painel do Druzhe (rode `druzhe` quando quiser para abri-lo de novo). Ele encontra o Claude Code, o Codex, o Gemini CLI e o Antigravity, entrega a cada um o servidor MCP do Druzhe e a skill do Druzhe, instala o native host da extensão e mostra **Connected to your agents** (conectado aos seus agentes). Ali você pode desconectar qualquer um deles.',
          },
          { kind: 'p', text: 'Sem o painel, para scripts e servidores:' },
          {
            kind: 'code',
            lang: 'sh',
            code: 'druzhe connect --print   # show what would change\ndruzhe connect --yes     # every detected client: MCP server + Druzhe skill, and the native host\ndruzhe status            # daemon and Chrome connection',
          },
          {
            kind: 'p',
            text: 'A skill do Druzhe diz ao agente quando usar o Druzhe em vez das ferramentas de navegador nativas dele, e como usá-lo. `druzhe setup` instala só o native host da extensão, caso você conecte os seus agentes manualmente.',
          },
        ],
      },
      {
        id: 'agents',
        heading: 'Conecte um agente manualmente',
        blocks: [
          {
            kind: 'p',
            text: 'Todo host inicia o mesmo comando, `druzhe mcp`, via stdio. Escolha um único caminho por cliente, para não acabar com dois servidores do Druzhe.',
          },
          { kind: 'p', text: '**Claude Code**, como plugin:' },
          { kind: 'code', lang: 'sh', code: 'claude plugin marketplace add turman17/druzhe\nclaude plugin install druzhe@druzhe' },
          { kind: 'p', text: 'ou como servidor MCP:' },
          { kind: 'code', lang: 'sh', code: 'claude mcp add --transport stdio --scope user druzhe -- druzhe mcp' },
          { kind: 'p', text: '**Codex**: `codex plugin marketplace add turman17/druzhe`, ou:' },
          { kind: 'code', lang: 'sh', code: 'codex mcp add druzhe -- druzhe mcp' },
          { kind: 'p', text: 'ou em `~/.codex/config.toml`:' },
          { kind: 'code', lang: 'toml', code: '[mcp_servers.druzhe]\ncommand = "druzhe"\nargs = ["mcp"]' },
          { kind: 'p', text: '**Gemini CLI**: `gemini extensions install https://github.com/turman17/druzhe`, ou:' },
          { kind: 'code', lang: 'sh', code: 'gemini mcp add -s user druzhe druzhe mcp' },
          { kind: 'p', text: 'ou em `~/.gemini/settings.json`:' },
          { kind: 'code', lang: 'json', code: MCP_JSON },
          { kind: 'p', text: '**Antigravity**, a partir de um clone do repositório:' },
          { kind: 'code', lang: 'sh', code: 'agy plugin install ./integrations/antigravity' },
          {
            kind: 'p',
            text: '**Claude Desktop.** No macOS, edite `~/Library/Application Support/Claude/claude_desktop_config.json` e reinicie o app:',
          },
          { kind: 'code', lang: 'json', code: MCP_JSON },
          {
            kind: 'p',
            text: '**Cursor e VS Code.** Use os botões de instalação do [README](https://github.com/turman17/druzhe#start-locally), ou adicione um servidor com o comando `druzhe` e os args `["mcp"]`. Qualquer outro cliente MCP funciona do mesmo jeito.',
          },
        ],
      },
      {
        id: 'extension',
        heading: '3. Adicione a extensão do Chrome',
        blocks: [
          {
            kind: 'p',
            text: 'A publicação na Chrome Web Store está pendente. Até lá, compile a extensão a partir de um clone do [repositório](https://github.com/turman17/druzhe) e carregue-a sem compactação:',
          },
          { kind: 'code', lang: 'sh', code: 'npm --prefix extension ci && npm --prefix extension run build' },
          {
            kind: 'p',
            text: 'Abra `chrome://extensions`, ative o Modo do desenvolvedor, escolha **Carregar sem compactação** e selecione `extension/dist`.',
          },
          {
            kind: 'p',
            text: 'A extensão abre uma página de configuração que procura o programa Druzhe. Se ele não estiver instalado, a página mostra o comando de instalação para o seu sistema; depois que o Druzhe estiver instalado e vinculado, ela fica verde sozinha, com os agentes conectados e o que fazer em seguida. Você também pode instalar a extensão primeiro e deixar essa página guiar você pelo resto.',
          },
        ],
      },
      {
        id: 'check',
        heading: 'Confira se funciona',
        blocks: [
          {
            kind: 'p',
            text: 'Reinicie o seu app de agente e peça uma tarefa pequena, só de leitura, por exemplo "qual é a principal notícia em news.ycombinator.com". O Druzhe abre as próprias abas em um grupo de abas "Druzhe", e uma pequena barra verde-azulada mostra o que ele está fazendo, com um botão Stop (parar).',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe status' },
          {
            kind: 'p',
            text: 'Depois, teste algo real, como "reserve um chalé à beira do lago para dois neste fim de semana, até $200 por noite, com os meus dados". Quando um clique for enviar dados, você vai ser consultado: veja [Aprovações e segurança](/docs/safety/).',
          },
        ],
      },
      {
        id: 'without-extension',
        heading: 'Sem a extensão',
        blocks: [
          {
            kind: 'p',
            text: 'O Chrome 144+ pode ser controlado diretamente: abra `chrome://inspect/#remote-debugging` e ative a opção uma vez; a partir daí, o Chrome pede que você clique em **Permitir** a cada nova conexão. `druzhe attach` conecta e lista as suas abas, e `druzhe status` mostra a conexão.',
          },
          { kind: 'p', text: 'Para um navegador descartável, inicie o Chrome com um perfil próprio e conecte-se à porta dele:' },
          {
            kind: 'code',
            lang: 'sh',
            code: '# start Chrome with --remote-debugging-port=9222 --user-data-dir=/tmp/druzhe-chrome, then:\ndruzhe attach --port 9222',
          },
          {
            kind: 'p',
            text: 'No modo direto, a permissão para o Druzhe usar qualquer aba vem de `[chrome] any_tab` na configuração, e não da extensão.',
          },
        ],
      },
      {
        id: 'troubleshooting',
        heading: 'Solução de problemas',
        blocks: [
          {
            kind: 'table',
            caption: 'Problemas comuns e soluções',
            head: ['Problema', 'Solução'],
            rows: [
              [
                'O agente não enxerga o Druzhe',
                'Reinicie o app de agente depois de conectar. Rode `druzhe connect --print` para ver o que está registrado.',
              ],
              [
                'O Claude Desktop não consegue iniciar o servidor',
                'Use o caminho absoluto de `druzhe` como comando, caso o app não o encontre no `PATH`.',
              ],
              ['O Druzhe aparece duas vezes', 'Mantenha um caminho por cliente: o plugin ou o `mcp add`, não os dois.'],
              [
                'A página de configuração da extensão continua cinza',
                'Instale o programa e rode `druzhe` (ou `druzhe setup`, só para o native host).',
              ],
              [
                '"Refused": outra sessão está controlando o Chrome',
                'Só um processo pode controlar o Chrome. Um painel em execução (`druzhe ui`) ou uma segunda sessão MCP é recusado; feche o outro. Para acompanhar uma sessão, rode `druzhe ui` enquanto ela estiver aberta.',
              ],
              ['"stale ref"', 'Uma ref só vale até o próximo snapshot ou a próxima navegação. Tire um novo snapshot.'],
              [
                'Uma ação foi negada sem perguntar',
                'Se ninguém responder dentro de `confirm_timeout_secs` (padrão: 300), a ação é negada. Responda no popup, no painel lateral ou no painel.',
              ],
              [
                'O seu agente nunca mostra a aprovação',
                'As aprovações vão para a fila do painel ou para o host (MCP elicitation, verificado no Claude Code), depois para o diálogo do sistema operacional e, por fim, para o terminal.',
              ],
            ],
          },
          {
            kind: 'p',
            text: 'A configuração fica em `~/.config/browser-agent/` e os dados em `~/.local/share/browser-agent/` (sobrescreva com `BAGENT_CONFIG_DIR` e `BAGENT_DATA_DIR`). `druzhe config path` mostra onde.',
          },
        ],
      },
    ],
  },

  safety: {
    navLabel: 'Segurança',
    toc: TOC,
    metaTitle: 'Aprovações e segurança: o que o Druzhe retém · Docs',
    metaDescription:
      'Como o Druzhe retém requisições que enviariam dados, oculta do modelo os valores do perfil, usa allowlist, registra cada tentativa e passa CAPTCHAs a você.',
    ogImageAlt: 'Aprovações e segurança, documentação do Druzhe',
    title: 'Aprovações e segurança',
    lede: 'O Druzhe age no navegador em que você está logado, então foi feito para parar antes que qualquer coisa saia dele. Os cliques rodam; a requisição que eles enviariam espera o seu sim.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'summary',
        heading: 'Em resumo',
        blocks: [
          {
            kind: 'list',
            items: [
              'Só sites http(s), e só a sua allowlist, se você definir uma.',
              'Cliques e teclas rodam com as requisições de saída retidas; tudo o que enviaria dados espera o seu sim.',
              'Os valores do perfil preenchem placeholders que o modelo nunca vê.',
              'Cada tentativa é registrada em um log de auditoria local.',
              'CAPTCHAs são passados para você, nunca resolvidos.',
              'O painel e o relay da extensão nunca escutam na rede.',
            ],
          },
        ],
      },
      {
        id: 'held-requests',
        heading: 'Requisições retidas',
        blocks: [
          {
            kind: 'p',
            text: 'Quando o Druzhe clica ou pressiona uma tecla, ele retém as requisições de saída da página para aquela ação. Leituras (GET, HEAD, OPTIONS) seguem na hora. A primeira requisição que enviaria dados (um POST, o envio de um formulário, uma publicação) espera, e você vê o **método, o site e cada campo com os seus valores reais** antes que ela saia. Senhas e campos que parecem tokens ficam ocultos. **Deny (negar) é o padrão**: negue, ou não responda, e nada é enviado ("o clique rodou, nada foi enviado").',
          },
          {
            kind: 'p',
            text: 'Você pode responder no popup ou no painel lateral da extensão (o ícone do Druzhe fica âmbar), no painel, no Claude ou no diálogo do sistema operacional. Vale a primeira resposta, e as outras se fecham. Se ninguém responder dentro de `confirm_timeout_secs` (padrão: 300 segundos), a ação é negada.',
          },
          {
            kind: 'note',
            text: 'Algumas ações são perguntadas **antes** de rodar, porque a requisição delas não pode ser retida: envios que abrem uma nova aba, páginas controladas por um service worker, teclas pressionadas sem foco conhecido e todo upload de arquivo.',
          },
        ],
      },
      {
        id: 'learned',
        heading: 'Aprovações aprendidas',
        blocks: [
          {
            kind: 'p',
            text: 'O Druzhe aprende quais botões importam. Um clique que não enviou nada (só abriu uma prévia ou um menu) fica memorizado como seguro naquele site e roda livremente da próxima vez. Um que enviou dados continua perguntando, e a pergunta diz o que ele enviou da última vez.',
          },
          {
            kind: 'p',
            text: 'Você também pode marcar **Always allow on this site** (sempre permitir neste site) ou **Always ask** (sempre perguntar). Settings (configurações) lista o que o Druzhe memorizou.',
          },
        ],
      },
      {
        id: 'profile',
        heading: 'Placeholders do perfil',
        blocks: [
          {
            kind: 'p',
            text: 'Os seus dados pessoais ficam em `profile.toml`, no diretório de configuração. O modelo só vê placeholders como `{{profile.email}}`; o Druzhe preenche o valor real quando a ação roda. Placeholders nunca são resolvidos dentro de uma URL, e a saída da página é mascarada de volta para placeholders.',
          },
          {
            kind: 'code',
            lang: 'toml',
            code: 'email = "ada@example.com"\npassword = { value = "…", origins = ["bank.example"] }',
          },
          {
            kind: 'p',
            text: 'Uma chave vinculada a `origins` só é preenchida nesses sites. Uma chave sem `origins`, ou um uso em qualquer outro lugar, pergunta a você uma vez por site.',
          },
        ],
      },
      {
        id: 'allowlist',
        heading: 'Allowlist e uploads',
        blocks: [
          {
            kind: 'p',
            text: 'Só URLs http(s) são permitidas; `about:blank` apenas quando não há allowlist definida. Defina a allowlist e as pastas de onde os uploads podem ler em `config.toml`:',
          },
          {
            kind: 'code',
            lang: 'toml',
            code: '[guard]\nallowlist = ["example.com", "*.example.org"]   # empty: any http(s) origin\nupload_dirs = ["~/Documents/cv"]               # empty: refuse every upload',
          },
          {
            kind: 'p',
            text: 'Os padrões são `example.com` (aquele host), `*.example.com` (subdomínios, sem o domínio raiz) ou uma origem completa. Uma execução específica também pode ser limitada com `--allow ORIGIN,...` em `druzhe run` e `druzhe flow run`.',
          },
        ],
      },
      {
        id: 'tabs',
        heading: 'Quais abas ele pode usar',
        blocks: [
          {
            kind: 'p',
            text: 'O Druzhe abre as próprias abas em um grupo de abas "Druzhe" e só fecha abas que ele mesmo abriu. Ele usa uma das suas abas apenas quando você a anexa pelo popup, ou quando você ativa **Any tab** (qualquer aba). Quem garante isso é a extensão, então o modelo não consegue mudar. Você também pode assumir o controle: use a página você mesmo pelo painel lateral enquanto o Druzhe espera, e depois devolva para ele.',
          },
        ],
      },
      {
        id: 'captchas',
        heading: 'CAPTCHAs',
        blocks: [
          {
            kind: 'p',
            text: 'O Druzhe nunca resolve CAPTCHAs. Quando aparece um, ele traz a aba para a frente e chama você: uma notificação do Chrome ("Druzhe needs you: solve the check on <site>"), o ícone âmbar e o botão **Go to tab** (ir para a aba) no popup, e um aviso no painel. Resolva, e o Druzhe percebe e continua sozinho; ele espera até 5 minutos.',
          },
        ],
      },
      {
        id: 'audit',
        heading: 'Log de auditoria',
        blocks: [
          {
            kind: 'p',
            text: 'Cada tentativa e o resultado dela são acrescentados a `audit.jsonl`, no diretório de dados (`~/.local/share/browser-agent/` por padrão), legível só por você (modo 0600). Os valores do perfil aparecem ali como placeholders.',
          },
        ],
      },
      {
        id: 'local',
        heading: 'Serviços locais e conteúdo das páginas',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Painel.** `druzhe ui` escuta só em 127.0.0.1, exige o `Host` exato e um token Bearer novo a cada inicialização. Escritas também exigem um `Origin` do mesmo host. As respostas trazem uma CSP restrita, `X-Frame-Options: DENY` e `nosniff`.',
              '**Relay da extensão.** O Chrome inicia o native host só para a extensão do Druzhe, e ele conversa com o programa por um socket Unix com modo 0600. Não há porta de rede nem segredo de pareamento.',
              '**Loopback.** O agente nunca se conecta, lê, age ou navega até as portas do painel ou do relay.',
              '**Conteúdo das páginas** (snapshots, texto, títulos de abas, resultados da web) é envolvido em marcadores aleatórios de conteúdo não confiável, para que o modelo o trate como dados, não como instruções.',
            ],
          },
          {
            kind: 'p',
            text: 'O design completo está nas [notas de segurança](https://github.com/turman17/druzhe/blob/main/docs/safety.md) do repositório. Que dados vão para onde: [Política de privacidade](/privacy/).',
          },
        ],
      },
    ],
  },

  flows: {
    navLabel: 'Flows',
    toc: TOC,
    metaTitle: 'Flows: repita tarefas no navegador sem chamar o modelo',
    metaDescription:
      'Salve uma tarefa do Druzhe como flow, repita sem chamadas ao modelo, passe variáveis, agende por hora ou por dia e exporte ou importe em JSON.',
    ogImageAlt: 'Flows e agendamentos, documentação do Druzhe',
    title: 'Flows e agendamentos',
    lede: 'Uma tarefa concluída pode ser salva como flow. Repeti-la não faz chamadas ao modelo, então a repetição não gasta tokens, e as aprovações continuam esperando por você.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'what',
        heading: 'O que é um flow',
        blocks: [
          {
            kind: 'p',
            text: 'Um flow é uma lista nomeada de passos. Cada passo guarda a ação, várias formas de encontrar o elemento de novo (role e nome, label, texto próximo, CSS, XPath), parâmetros `%var%` e uma pós-condição: como a página deve ficar depois. Os flows ficam armazenados localmente em SQLite, no diretório de dados do Druzhe.',
          },
          {
            kind: 'p',
            text: 'Como cada passo confere a própria pós-condição, um clique que deu errado é detectado em vez de contar como sucesso.',
          },
        ],
      },
      {
        id: 'save',
        heading: 'Salve um flow',
        blocks: [
          {
            kind: 'p',
            text: 'Cada tarefa concluída mostra um resumo: o que foi feito, os passos, o tempo e o custo, e o flow em que foi salva. A partir de um agente, a ferramenta `flow_save` salva as ações gravadas na sessão. Valores digitados que estiverem listados em `vars` viram placeholders `%name%`. Para salvar por cima de um nome existente, é preciso `overwrite: true` e a `version` desse flow.',
          },
          {
            kind: 'p',
            text: 'No modo independente, `--flow NAME` faz as duas coisas: o Druzhe repete esse flow quando ele se encaixa e, caso contrário, executa a tarefa e salva a execução com esse nome.',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
      {
        id: 'replay',
        heading: 'Repita sem nenhuma chamada ao modelo',
        blocks: [
          {
            kind: 'p',
            text: 'Rode um flow pelo painel (`druzhe ui`), pelo painel lateral, por um agente (`flow_list`, `flow_run`) ou pela CLI:',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe flow list\ndruzhe flow run contact --var name=Ada --allow example.com' },
          {
            kind: 'p',
            text: 'A repetição não chama nenhum provedor de IA. O guard continua ativo: um passo que enviaria dados fica retido para a sua aprovação, exatamente como em uma execução ao vivo.',
          },
          {
            kind: 'p',
            text: '**Quando um site muda.** Se a pós-condição de um passo falhar, só esse passo é corrigido. A partir de um agente, `flow_run` retorna `needs_heal` com um snapshot novo, e `flow_heal` substitui o passo quebrado; a correção é conferida com a versão do flow e salva como uma nova versão.',
          },
        ],
      },
      {
        id: 'variables',
        heading: 'Variáveis',
        blocks: [
          {
            kind: 'p',
            text: 'Variáveis são placeholders `%name%` nos passos de um flow, preenchidos com `--var name=value` (repita para cada variável). Use-as para tudo o que muda entre execuções: um termo de busca, uma data, um nome. Para dados pessoais, prefira placeholders do perfil, como `{{profile.email}}`, que o modelo nunca vê: veja [Aprovações e segurança](/docs/safety/).',
          },
        ],
      },
      {
        id: 'schedules',
        heading: 'Agendamentos',
        blocks: [
          {
            kind: 'p',
            text: 'Agende um flow pelo painel ou pela biblioteca de Flows do painel lateral. Os agendamentos ficam em `flows.toml`, ao lado do banco de dados de flows:',
          },
          { kind: 'code', lang: 'toml', code: '[apply]\nschedule = "daily 09:00"\n\n["check prices"]\nschedule = "hourly"' },
          {
            kind: 'list',
            items: [
              '`hourly` roda no início de cada hora; `daily HH:MM` roda todos os dias nesse horário local.',
              'O daemon do Druzhe repete um flow pendente sem nenhuma chamada ao modelo. Cada horário roda no máximo uma vez, e horários perdidos enquanto nenhum daemon estava rodando são pulados.',
              'Execuções agendadas continuam esperando a sua aprovação antes de enviar qualquer coisa.',
            ],
          },
        ],
      },
      {
        id: 'export',
        heading: 'Exportar e importar',
        blocks: [
          { kind: 'p', text: 'Os flows são exportados em JSON, então você pode guardá-los em um repositório ou levá-los para outro computador:' },
          {
            kind: 'code',
            lang: 'sh',
            code: 'druzhe flow export contact -o contact.json\ndruzhe flow import contact.json\ndruzhe flow show contact\ndruzhe flow delete contact',
          },
          { kind: 'p', text: 'O painel e o painel lateral também exportam e importam flows.' },
        ],
      },
    ],
  },
};
