<div align="center">

# ⚡ Chat Overdrive Bridge

<p align="center"><a href="README-en.md">🇺🇸 English</a> · <a href="README.md">🇧🇷 Português (Brasil)</a></p>

![Chat Overdrive Bridge — ponte local entre assistente, Chrome e chats web](assets/brand/hero.webp)

<p align="center">
  <a href="https://github.com/samucamg/chat-bridge-overdrive"><img src="https://img.shields.io/badge/GitHub-chat--bridge--overdrive-181717?style=for-the-badge&logo=github&logoColor=white" alt="Repositório oficial"></a>
  <a href="#pt-estado"><img src="https://img.shields.io/badge/Status-Experimental%200.1.0-F59E0B?style=for-the-badge" alt="Experimental 0.1.0"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/Licen%C3%A7a-GPL--3.0--or--later-22C55E?style=for-the-badge&logo=gnu&logoColor=white" alt="GPL-3.0-or-later"></a>
  <a href="#pt-instalacao"><img src="https://img.shields.io/badge/Chrome-sess%C3%A3o%20pr%C3%B3pria-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Chrome com sessão própria"></a>
</p>

<p align="center"><a href="https://samucamg.github.io/chat-bridge-overdrive/"><img src="https://img.shields.io/badge/Experimentar-demonstra%C3%A7%C3%A3o%20did%C3%A1tica-7C3AED?style=for-the-badge" alt="Abrir demonstração didática"></a></p>

</div>

> [!IMPORTANT]
> Este projeto usa suas próprias contas de chat e as cotas que cada serviço já oferece. Não desbloqueia recursos pagos, não contorna limites e não transforma uma assinatura em API oficial.

---

# 🇧🇷 Português (Brasil)

Uma ponte local para usar seus chats web dentro do assistente, com sua própria sessão de navegador. [English version](README-en.md).

<p align="center">
  <a href="#pt-visao-geral">O que é</a> ·
  <a href="#pt-chats">Chats</a> ·
  <a href="#pt-instalacao">Instalação</a> ·
  <a href="#pt-uso">Como pedir</a> ·
  <a href="#pt-seguranca">Segurança</a> ·
  <a href="#pt-problemas">Problemas</a> ·
  <a href="#pt-programadores">Para programadores</a> ·
  <a href="README-en.md">English</a>
</p>

<a id="pt-visao-geral"></a>

## ✨ O que é e para que serve

Você já tem conta no Gemini, no ChatGPT, no Claude, no Perplexity, no DeepSeek, no Copilot, no Meta AI, no Groq ou no Grok? O `chat-overdrive-bridge` deixa o seu assistente (como o **Antigravity**) conversar com esses chats pelo seu navegador Chrome. A resposta aparece no próprio chat do seu assistente.

Sem copiar e colar entre janelas. Sem trocar de modelo no assistente. Sem extensão de navegador. Sem pagar à parte pelo uso.

> Use o Gemini web para revisar este erro e sugerir uma correção.

### Por que usar?

- ⚡ **Use a cota do seu plano de chat.** Modelos avançados, como o Gemini, funcionam com a cota da sua conta no site, sem pagar por chave de API.
- 🆓 **Chats gratuitos valem.** O DeepSeek, o Groq (iniciando em Qwen 3.8 27B) e o Grok (modos Fast e Build) na web são gratuitos e funcionam igual aos outros.
- 💻 **Planos como o ChatGPT Go também servem para programar**, em vez de depender só da cota do seu assistente de código. As regras de cota são de cada serviço e podem mudar.
- 🔌 **Fique no Antigravity.** Sem trocar de modelo nem de janela: basta o Chrome de teste aberto, com os chats logados.
- 🧭 **Peça uma segunda opinião.** Compare as respostas de vários chats com uma única pergunta.
- 💬 **Continue conversas.** Peça para seguir na mesma conversa do Gemini, do ChatGPT e dos outros.
- 🛡️ **Seguro por padrão.** O projeto confere o que você vai enviar e recusa senhas, chaves e dados pessoais.
- 🖥️ **Tudo no seu computador.** Não existe servidor na internet entre você e o chat.

> [!NOTE]
> Rodar no seu computador não significa funcionar sem internet. O que você envia a um chat é processado por esse serviço e continua sujeito aos termos, à política de privacidade, aos limites e às regras de assinatura dele.
>
> Os custos do seu assistente ou da sua ferramenta de programação são separados.

---

<a id="pt-chats"></a>

## 🌐 Chats que funcionam

| Chat | Site | Como pedir |
| :--- | :--- | :--- |
| Perplexity | [perplexity.ai](https://www.perplexity.ai/) | “Pergunte ao Perplexity…” |
| Google Gemini | [gemini.google.com](https://gemini.google.com/) | “Use o Gemini web…” |
| ChatGPT (inclusive o Go) | [chatgpt.com](https://chatgpt.com/) | “Pergunte ao ChatGPT…” |
| Claude | [claude.ai](https://claude.ai/) | “Consulte o Claude web…” |
| DeepSeek (gratuito) | [chat.deepseek.com](https://chat.deepseek.com/) | “Peça ao DeepSeek…” |
| Microsoft Copilot | [copilot.cloud.microsoft](https://copilot.cloud.microsoft/) | “Pergunte ao Copilot…” |
| Meta AI | [meta.ai](https://www.meta.ai/) | “Pergunte ao Meta AI…” |
| Groq | [chat.groq.com](https://chat.groq.com/?model=qwen/qwen3.8-27b) | “Pergunte ao Groq…” (inicia no Qwen 3.8 27B evitando o árabe padrão; troca automática de modelo se bater 429) |
| Grok (xAI) | [grok.com](https://grok.com/) | “Pergunte ao Grok…” (opera nos modos gratuitos Fast e Build, com busca web e citações) |

Os nove chats foram testados pelo autor no Windows 10, com o Chrome e o Antigravity.

No ChatGPT Go, no Plus e nos demais planos, os modelos, os recursos e as cotas dependem da sua conta no site. O projeto não concede acesso adicional a modelos.

### Assistentes e sistemas

| Item | Situação atual |
| :--- | :--- |
| Google Antigravity IDE | Testado pelo autor no Windows 10 (suporta também execução com extensão/agente Claude Code dentro da Antigravity IDE) |
| Claude Code (CLI e extensão em IDEs como Antigravity / VS Code) | Testado pelo autor no Windows 10 (`claude mcp add`) |
| OpenAI Codex (CLI / Desktop) | Compatível e testado pelo autor no Windows 10 (`config.toml` → `[mcp_servers.chat-overdrive-bridge]`) |
| DeepSeek Harness (DSH) | Compatível e testado pelo autor no Windows 10 (`@deepseek-ai/dsh-mcp-client` em `cordis.patch.yml`) |
| Claude Desktop | Registro automático no instalador (`claude_desktop_config.json`) |
| Outras IDEs e clientes MCP (`stdio`) (Cursor, Windsurf, Cline, Continue, Zed) | Compatíveis via configuração padrão (`command: "node"` + `args: [".../src/server.mjs"]`) |
| Windows 10 | Testado pelo autor |
| Windows 11 | Incluído nas instruções de instalação; compatível |
| macOS e Linux | Instruções manuais disponíveis; ainda não testados pelo autor |

> [!IMPORTANT]
> “Previsto” e “testado” são coisas diferentes. Trate o que ainda não foi testado como experimental.

---

## ⚖️ Ponte web ou API oficial?

| Aspecto | chat-bridge-overdrive | API oficial do serviço |
| :--- | :--- | :--- |
| Acesso | A sua conta logada no navegador | Credenciais da API |
| Limites de uso | Regras da sua conta e do seu plano no site | Regras de cota e cobrança da API |
| Como funciona | Usa a página do chat no seu Chrome | Pedidos feitos por programa à API |
| Mudanças no serviço | Uma atualização do site pode quebrar o funcionamento | Regida pelo contrato da API |
| Escolha do modelo | Usa o modelo que o site está mostrando; a troca automática não existe | Depende da API |
| Indicado para | Uso pessoal e supervisionado, e experimentação | Aplicações que precisam de uma interface documentada |

A ponte complementa as APIs oficiais; não é um substituto delas.

---

## 🏗️ Como funciona

```mermaid
flowchart TD
    subgraph Local["Seu computador"]
        Assistente["Seu assistente<br/>Antigravity / Claude Desktop / Claude Code"]
        Ponte["chat-overdrive-bridge"]
        Seguranca["Verificação de segurança<br/>Pedidos, arquivos e anexos"]
        Fila["Fila por chat<br/>Uma conversa de cada vez em cada chat"]
        Chrome["Chrome de teste<br/>Perfil separado, com os seus logins"]

        Assistente <-->|"Pedido e resposta"| Ponte
        Ponte --> Seguranca
        Seguranca -->|"Conteúdo liberado"| Fila
        Fila <-->|"Abre a página do chat"| Chrome
    end

    subgraph Remoto["Serviços de chat na internet"]
        Chats["Perplexity · Gemini · ChatGPT<br/>Claude · DeepSeek · Copilot<br/>Meta AI · Groq · Grok"]
    end

    Chrome <-->|"Sua conta e suas cotas"| Chats
```

Chats diferentes podem responder ao mesmo tempo. No mesmo chat, os pedidos vão um de cada vez. Se o site pedir uma verificação (como "sou humano"), a ponte para e espera você resolver.

---

<a id="pt-instalacao"></a>

## 🚀 Instalação

### Passo 1 — O que você precisa

- Windows 10 ou 11.
- Google Chrome.
- As suas contas nos chats que quiser usar.

O instalador confere o resto e oferece instalar o que faltar (como o Node.js), sempre pedindo a sua permissão.

### Passo 2 — Baixe o projeto

Nesta página do GitHub, clique em **Code** e depois em **Download ZIP**. Extraia numa pasta permanente, por exemplo:

```text
C:\chat-bridge-overdrive
```

Se preferir usar o Git:

```bash
git clone https://github.com/samucamg/chat-bridge-overdrive.git
```

> [!IMPORTANT]
> Não apague nem mova a pasta depois da instalação. O seu assistente usa os arquivos que estão nela.

### Passo 3 — Execute o instalador

Dê dois cliques em:

```text
Instalar.bat
```

O instalador:

1. Confere se o Chrome e o Node.js estão instalados.
2. Instala o que o projeto precisa e roda os testes de verificação.
3. Cria na Área de Trabalho o atalho **Chrome Debug - Overdrive Bridge**.
4. Pergunta em qual assistente deve registrar a ponte (Antigravity, Claude Desktop ou Claude Code): responda **s** para o que você usa.
5. Faz uma cópia de segurança da configuração do assistente antes de alterá-la.

Para só ver o que ele faria, sem mudar nada:

```powershell
.\Instalar.bat -DryRun
```

> [!TIP]
> Se o Windows avisar sobre um arquivo desconhecido, confira a origem. O instalador é um texto aberto: você pode lê-lo antes em `scripts/install.ps1`.

### Passo 4 — Abra o Chrome de teste

Abra o atalho **Chrome Debug - Overdrive Bridge** (ou `_ferramentas\start-chrome-debug.bat`). Se a porta `9222` já estiver ocupada no seu computador (por exemplo pelo seu Chrome normal com `chrome://inspect/#remote-debugging` ligado ou por outro programa), o atalho muda automaticamente para uma porta livre (`127.0.0.1:9224` e seguintes) e o bridge encontra a nova porta sozinho. A primeira aba abre `/json/version` nessa porta (ex.: `http://127.0.0.1:9222/json/version` ou `:9224/json/version`) e deve mostrar um texto em JSON com a versão do Chrome: isso é o esperado e confirma que o modo debug está ativo. Se você abrir manualmente `9222` e aparecer **HTTP ERROR 404** ou "página não encontrada", veja `CDP_UNAVAILABLE` em **Códigos de erro**, no fim desta página. Nessa janela:

1. Abra os chats que você quer usar.
2. Entre nas suas contas (só na primeira vez).
3. Resolva à mão qualquer verificação que o site pedir.
4. Deixe a janela aberta enquanto usa a ponte.

É um Chrome separado do seu, com perfil próprio: os seus logins do dia a dia não são usados. Os logins feitos nele ficam guardados à parte.

### Passo 5 — Reinicie o assistente e teste

1. Feche e abra o Antigravity (ou o assistente que você registrou).
2. Peça: **“Verifique se os meus chats web estão logados.”**
3. Depois peça: **“Pergunte ao Perplexity: responda apenas OK.”**

### Desinstalar

Dê dois cliques em `Desinstalar.bat`. Ele remove o atalho e o registro no assistente, e não apaga a pasta do projeto. Antes de usar a opção que apaga o perfil do Chrome de teste, leia o [guia](docs/INSTALL.pt-BR.md): apagar o perfil também desloga os chats.

Mais detalhes, Mac e Linux: [guia de instalação](docs/INSTALL.pt-BR.md).

---


---

<a id="pt-simulacao"></a>

## 🧪 Simulação didática: quatro chats e custos

Este exemplo usa quatro dos nove provedores suportados — Gemini, ChatGPT, Claude e DeepSeek — para comparar respostas à mesma pergunta. A chamada passa pela sua sessão autenticada no Chrome dedicado, em seu próprio computador. Cada site pode exigir login ou verificação manual.

![Diagrama da sessão CDP local e do perfil separado do Chrome](assets/sims/sessao-cdp.svg)

![Rotas locais entre a ponte e quatro chats web](assets/sims/rotas-de-chat.svg)

| Chat | Entrada hipotética | Saída hipotética | Preço de API usado somente no exemplo |
| :--- | ---: | ---: | ---: |
| Gemini | 10.000 tokens | 2.000 tokens | US$ 2 / 1 milhão de entrada; US$ 8 / 1 milhão de saída |
| ChatGPT | 10.000 tokens | 2.000 tokens | US$ 2 / 1 milhão de entrada; US$ 8 / 1 milhão de saída |
| Claude | 10.000 tokens | 2.000 tokens | US$ 2 / 1 milhão de entrada; US$ 8 / 1 milhão de saída |
| DeepSeek | 10.000 tokens | 2.000 tokens | US$ 2 / 1 milhão de entrada; US$ 8 / 1 milhão de saída |

Com esses números inventados, quatro chamadas somariam **US$ 0,144** numa conta de API hipotética (40.000 tokens de entrada e 8.000 de saída). O exemplo não representa preços reais nem prevê a cobrança de nenhum provedor. Usando a ponte web, não há cobrança por token via API feita pelo bridge; continuam valendo o plano, os limites e eventuais custos do seu assistente.

![Comparação ilustrativa entre ponte web e API](assets/sims/comparativo-api.svg)

Arte complementar: [detalhe visual](assets/brand/detail.webp). Para explorar um simulador interativo, use a [demonstração](https://samucamg.github.io/chat-bridge-overdrive/); ela é didática e não envia prompts aos provedores.

O projeto conversa naturalmente com o [gemini-chat-overdrive](https://github.com/samucamg/gemini-chat-overdrive), outra ponte local focada no ecossistema Gemini. Para síntese de voz em um fluxo separado, veja o [multivozes_br_engine](https://github.com/samucamg/multivozes_br_engine), motor gratuito que usa as vozes gratuitas do Microsoft Edge.


<a id="pt-uso"></a>

## 💬 Como pedir

Cite o nome do chat no pedido, para o assistente escolher o chat certo.

| Objetivo | Exemplo de pedido |
| :--- | :--- |
| Pesquisar com fontes | “Pergunte ao Perplexity qual é a versão mais recente do Playwright e inclua as fontes.” |
| Revisar código | “Use o Gemini web para revisar esta função e explicar possíveis erros.” |
| Entender um trecho | “Peça ao DeepSeek para explicar este código em linguagem simples.” |
| Comparar opiniões | “Compare o ChatGPT e o Claude nesta decisão de arquitetura.” |
| Continuar uma conversa | “Continue a mesma conversa do Gemini e pergunte se a solução funciona no Windows.” |

> [!TIP]
> Se você disser só “pesquise na web”, o assistente pode usar a busca dele em vez do seu chat. Diga “Pergunte ao Perplexity” ou “Use o Gemini web” quando quiser usar a ponte.

---

<a id="pt-seguranca"></a>

## 🔐 Segurança e uso responsável

| Ponto | O que o projeto faz / regra de uso |
| :--- | :--- |
| Acesso ao navegador | A ponte só conversa com o Chrome no seu próprio computador. |
| Perfil separado | O Chrome de teste tem perfil próprio; não use o seu perfil do dia a dia. |
| Conferência do que você envia | Pedidos, arquivos e anexos passam por uma verificação de segurança antes do envio. |
| Registros (logs) | Guardam só informações de funcionamento, nunca o texto dos pedidos nem das respostas. |
| Logins e verificações | Você resolve à mão, no Chrome de teste. |
| Uso das contas | Use as suas próprias contas e respeite as regras de cada serviço. |

> [!CAUTION]
> Não escreva senhas, chaves, dados de terceiros, dados pessoais nem conteúdo confidencial nos pedidos. A verificação de segurança ajuda, mas não garante que todo dado sensível seja reconhecido.
>
> Nunca deixe o Chrome de teste acessível pela internet ou pela rede local.

A ponte não controla como cada serviço guarda os seus dados nem a política de privacidade dele.

Automatizar um chat pode ir contra os termos de uso de um serviço. Leia as regras antes de usar. O projeto não promete proteção contra restrições na sua conta.

Leia a [política de segurança](SECURITY.md).

---

<a id="pt-problemas"></a>

## 🩺 Algo deu errado?

| O que aconteceu | O que fazer |
| :--- | :--- |
| O assistente não usa o chat que eu pedi | Confira se o Chrome de teste está aberto e se você está logado no chat. Cite o nome do chat no pedido. |
| O chat pediu login ou verificação (“sou humano”) | Resolva à mão na janela do Chrome de teste e peça de novo. |
| Aparece “aba ocupada” | O chat está respondendo a outra coisa (talvez você, à mão). Espere terminar e peça de novo. |
| Demorou e deu “tempo esgotado” | Confira no site se o chat ainda está respondendo antes de repetir o pedido. |
| O pedido foi bloqueado | Havia algo sensível (senha, chave, dado pessoal) ou um arquivo proibido. Remova e tente de novo. |
| Recebi um aviso sobre “modelo” ou “modo” | A troca de modelo pelo site ainda não existe; o chat respondeu com o modelo que estava selecionado. |
| Um chat parou de funcionar | Os sites mudam sem aviso. Veja o [guia de problemas](docs/INSTALL.pt-BR.md#6-solução-de-problemas) e abra uma *issue* aqui no GitHub. |

Ao relatar um problema, diga o sistema, a versão do Chrome, o assistente, o chat e a mensagem de erro. Remova dados pessoais, endereços de conversas e senhas.

[Abrir issue](https://github.com/samucamg/chat-bridge-overdrive/issues) · [Guia de instalação e problemas](docs/INSTALL.pt-BR.md)

---

<a id="pt-estado"></a>

## 🧪 Estado do projeto e limitações

Versão atual: `0.1.0` — experimental.

- Fluxo testado: Windows 10, Google Chrome, Antigravity e os nove chats listados.
- Testado no Windows 10 com Google Antigravity IDE, Claude Code, OpenAI Codex e DeepSeek Harness; Claude Desktop possui registro preparado.
- As instruções para Mac e Linux estão escritas, mas ainda não foram testadas pelo autor.
- Mudanças nos sites podem quebrar o funcionamento.
- Disponibilidade, cotas e recursos dependem de cada conta e serviço.
- A troca de modelo e de modo pelo site ainda não existe.
- Ver a resposta aparecendo aos poucos depende de o seu assistente exibir esse recurso.
- Os testes automáticos usam páginas de exemplo e não substituem o teste real em cada chat.
- Este projeto não é um serviço de produção nem garante funcionamento ininterrupto.

---

<a id="pt-programadores"></a>

## 👩‍💻 Para programadores

Esta parte é para quem programa ou quer entender o projeto por dentro. Para usar, o que está acima basta.

<details>
<summary><strong>Ferramentas que o servidor oferece (MCP)</strong></summary>

&nbsp;

`chat-overdrive-bridge` é um servidor local de Model Context Protocol (MCP), em Node.js, que fala por `stdio`. Ele conecta ao Chrome pelo Chrome DevTools Protocol (CDP) em `127.0.0.1:9222`, com Playwright Core. São 15 ferramentas:

| Ferramenta | Função |
| :--- | :--- |
| `ask_perplexity` | Envia uma solicitação ao Perplexity web. |
| `ask_gemini` | Envia uma solicitação ao Gemini web. |
| `ask_chatgpt` | Envia uma solicitação ao ChatGPT web. |
| `ask_claude` | Envia uma solicitação ao Claude web. |
| `ask_deepseek` | Envia uma solicitação ao DeepSeek web. |
| `ask_copilot` | Envia uma solicitação ao Microsoft Copilot web. |
| `ask_meta` | Envia uma solicitação ao Meta AI web. |
| `ask_groq` | Envia uma solicitação ao Groq web (Qwen 3.8 27B / fallback automático em 429). |
| `ask_grok` | Envia uma solicitação ao Grok web (xAI, modos Fast/Build com citações). |
| `compare_web_chats` | Consulta vários provedores em paralelo e retorna os resultados individuais. |
| `ask_web_chat` | Consulta um provedor explicitamente pela interface genérica. |
| `list_chat_sessions` | Consulta sessões ativas, abas ocupadas e reservas de uso. |
| `cancel_chat` | Interrompe uma geração em andamento. |
| `chat_bridge_status` | Consulta CDP e filas; com `doctor: true`, diagnostica seletores. |
| `preview_payload` | Simula as verificações do sanitizador antes do envio. |

Exemplo explícito, `ask_web_chat`:

```json
{
  "provider": "perplexity",
  "prompt": "Responda apenas OK."
}
```

Continuidade de conversa, `ask_gemini`:

```json
{
  "prompt": "Explique as vantagens e limitações de SQLite e PostgreSQL para uma aplicação pequena.",
  "session": "revisao-banco",
  "new_chat": true,
  "timeout_s": 120
}
```

```json
{
  "prompt": "Agora foque em backup e recuperação.",
  "session": "revisao-banco",
  "new_chat": false,
  "timeout_s": 120
}
```

| Opção | Função |
| :--- | :--- |
| `prompt` | Texto enviado ao chat selecionado. |
| `provider` | Identificador do provedor em `ask_web_chat`. |
| `session` | Chave de conversa para continuidade. |
| `new_chat` | Inicia uma conversa; o padrão depende da presença de uma sessão. |
| `timeout_s` | Tempo máximo de espera, em segundos; padrão: `120`. |
| `context_files` | Arquivos de contexto, sujeitos às verificações de política. |
| `attachments` | Arquivos enviados pelo mecanismo de anexos do site. |
| `model`, `mode` | Modelo ou modo solicitado; a seleção automática ainda não está implementada. |

> [!WARNING]
> Informar `model` ou `mode` não altera a seleção no site nesta versão. A ponte usa a seleção atual e pode retornar os avisos `MODEL_NOT_APPLIED` ou `MODE_NOT_APPLIED`.

</details>

<details>
<summary><strong>Verificação técnica e instalação manual</strong></summary>

&nbsp;

Conferir o endpoint do CDP:

```powershell
Invoke-RestMethod -Uri "http://127.0.0.1:9222/json/version"
```

Deve retornar informações do navegador em JSON. Para conferir a conexão e os seletores dos provedores sem enviar prompt, chame `chat_bridge_status` com `{"doctor": true}`.

Instalação manual para desenvolvimento, na raiz do projeto:

```bash
node --version
npm ci
npm run check
npm test
```

O `npm test` usa páginas de exemplo. Ele não consulta chats reais e não comprova o funcionamento do layout atual dos sites.

Requisitos para o registro manual: Node.js 20 ou superior e um cliente MCP capaz de iniciar um servidor `stdio`. O servidor fala MCP `stdio` padrão (JSON-RPC 2.0), funcionando nativamente no Google Antigravity IDE, Claude Code (`claude mcp add`), OpenAI Codex (`config.toml` → `[mcp_servers.chat-overdrive-bridge]`), DeepSeek Harness (`@deepseek-ai/dsh-mcp-client` em `cordis.patch.yml`) e Claude Desktop. Registro manual, comandos do Chrome no macOS e no Linux e opções do instalador: [guia de instalação](docs/INSTALL.pt-BR.md).

</details>

<details>
<summary><strong>Arquitetura técnica e limites</strong></summary>

&nbsp;

```mermaid
flowchart TD
    subgraph Local["Seu computador"]
        Client["Cliente MCP<br/>Antigravity / Claude Desktop / Claude Code"]
        Bridge["chat-overdrive-bridge<br/>Node.js + MCP SDK"]
        Policy["Sanitizador<br/>Prompts, contexto e anexos"]
        Queue["Filas por provedor<br/>Sessões e leases de abas"]
        Drivers["Drivers dos provedores<br/>Playwright Core"]
        Chrome["Google Chrome<br/>Perfil dedicado autenticado"]

        Client <-->|"MCP · stdio"| Bridge
        Bridge --> Policy
        Policy -->|"Conteúdo permitido"| Queue
        Queue --> Drivers
        Drivers <-->|"CDP local · 127.0.0.1:9222"| Chrome
    end

    subgraph Remote["Serviços externos de chat"]
        Chats["Perplexity · Gemini · ChatGPT<br/>Claude · DeepSeek · Copilot<br/>Meta AI · Groq · Grok"]
    end

    Chrome <-->|"HTTPS · sua conta e suas cotas"| Chats
```

- Transporte MCP: `stdio`.
- Automação do navegador: Playwright Core sobre CDP, endpoint `127.0.0.1:9222`.
- Perfil do navegador: dedicado ao bridge, separado do uso cotidiano.
- Provedores diferentes: podem executar em paralelo.
- Solicitações ao mesmo provedor: serializadas, com reserva de uso da aba.
- Desafios de autenticação: exigem intervenção manual.
- Sem servidor HTTP adicional da aplicação, túnel ou extensão de navegador.
- A avaliação interna do navegador não é exposta como ferramenta MCP de uso geral.

</details>

<details>
<summary><strong>Códigos de erro</strong></summary>

&nbsp;

| Código | Primeira ação |
| :--- | :--- |
| `CDP_UNAVAILABLE` | Abra o atalho **Chrome Debug - Overdrive Bridge** e confira `/json/version` na porta mostrada na janela (por padrão `9222`, ou `9224`/`9225`/`9226` quando `9222` está ocupada). Se ao abrir manualmente `http://127.0.0.1:9222/json/version` der **HTTP ERROR 404**, outro programa está usando a porta `9222`, o Chrome normal está com `chrome://inspect/#remote-debugging` ligado (que responde 404 em `/json/version` mesmo sendo `chrome.exe`) ou o Chrome de teste estava aberto sem debug: baixe a versão atual do atalho ou desative o *remote debugging* no Chrome pessoal, feche todas as janelas do Chrome de teste e abra o atalho de novo (para diagnosticar à mão: `netstat -ano \| findstr :9222` + `tasklist /fi "PID eq <PID>"`). |
| `AUTH_REQUIRED` | Resolva login, CAPTCHA ou verificação manualmente no Chrome. |
| `BLOCKED_BY_POLICY` | Remova conteúdo sensível ou arquivos proibidos; não desative proteções para forçar o envio. |
| `TAB_BUSY` | Aguarde a geração atual; consulte as sessões antes de cancelar uma operação do bridge. |
| `PROMPT_TIMEOUT` | Confira o site e veja se a geração continua antes de repetir a solicitação. |
| `ATTACHMENT_FAILED` | Confira o arquivo e o fluxo de upload; o prompt não foi enviado. |
| `MODEL_NOT_APPLIED` / `MODE_NOT_APPLIED` | Utilize a seleção atual do site; a troca automática não está implementada. |
| Extração vazia ou incorreta | Execute `chat_bridge_status` com `doctor: true` e consulte o mapa de seletores. |
| Assistente ignora o provedor | Cite o provedor explicitamente e confira se a ferramenta MCP está habilitada. |

</details>

### 📚 Documentação

| Documento | Conteúdo |
| :--- | :--- |
| [Guia de instalação](docs/INSTALL.pt-BR.md) | Instalação, registro manual e solução de problemas. |
| [Referência técnica](docs/REFERENCIA.pt-BR.md) | Ferramentas, opções, respostas, avisos e erros. |
| [Arquitetura](docs/ARQUITETURA.md) | Componentes e desenho arquitetural. |
| [Mapa de seletores](docs/SELETORES.md) | Seletores dos provedores e validação ao vivo. |
| [Política de segurança](SECURITY.md) | Orientações e comunicação de problemas de segurança. |

---

## 📄 Licença e autor

Distribuído sob a GNU General Public License v3.0 ou posterior (`GPL-3.0-or-later`). Consulte [LICENSE](LICENSE).

- Autor e mantenedor: [Samuel Santos — @samucamg](https://github.com/samucamg).
- Repositório oficial: [samucamg/chat-bridge-overdrive](https://github.com/samucamg/chat-bridge-overdrive).

Projeto independente, sem afiliação, patrocínio ou endosso de Google, OpenAI, Anthropic, Perplexity, DeepSeek, Microsoft, Meta, Groq ou xAI (Grok). Nomes de produtos e marcas pertencem aos respectivos titulares.

<p align="center">
  Desenvolvido para experimentação prática e para a comunidade open-source.<br>
  Se este projeto foi útil para você, considere deixar uma estrela no repositório.
</p>

---
