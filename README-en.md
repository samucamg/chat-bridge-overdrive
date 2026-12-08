<div align="center">

# ⚡ Chat Overdrive Bridge

<p align="center"><a href="README-en.md">🇺🇸 English</a> · <a href="README.md">🇧🇷 Português (Brasil)</a></p>

![Chat Overdrive Bridge — a local bridge between your assistant, Chrome and web chats](assets/brand/hero.webp)

<p align="center">
  <a href="https://github.com/samucamg/chat-bridge-overdrive"><img src="https://img.shields.io/badge/GitHub-chat--bridge--overdrive-181717?style=for-the-badge&logo=github&logoColor=white" alt="Official repository"></a>
  <a href="#en-status"><img src="https://img.shields.io/badge/Status-Experimental%200.1.0-F59E0B?style=for-the-badge" alt="Experimental 0.1.0"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0--or--later-22C55E?style=for-the-badge&logo=gnu&logoColor=white" alt="GPL-3.0-or-later"></a>
  <a href="#en-install"><img src="https://img.shields.io/badge/Chrome-dedicated%20session-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Chrome with a dedicated session"></a>
</p>

<p align="center"><a href="https://samucamg.github.io/chat-bridge-overdrive/"><img src="https://img.shields.io/badge/Try%20it-interactive%20demo-7C3AED?style=for-the-badge" alt="Open interactive demo"></a></p>

</div>

> [!IMPORTANT]
> This project uses your own web-chat accounts and their existing quotas. It does not unlock paid features, bypass usage limits, or turn a subscription into an official API.

---

# 🇺🇸 English

A local bridge for using your web chats from your assistant through your own browser session. [Versão em português](README.md).

<p align="center">
  <a href="#en-overview">What it is</a> ·
  <a href="#en-chats">Chats</a> ·
  <a href="#en-install">Installation</a> ·
  <a href="#en-usage">How to ask</a> ·
  <a href="#en-security">Security</a> ·
  <a href="#en-problems">Problems</a> ·
  <a href="#en-developers">For programmers</a> ·
  <a href="README.md">Português</a>
</p>

<a id="en-overview"></a>

## ✨ What it is and what it is for

Do you already have an account on Gemini, ChatGPT, Claude, Perplexity, DeepSeek, Copilot, Meta AI, Groq or Grok? `chat-overdrive-bridge` lets your assistant (such as **Antigravity**) talk to those chats through your Chrome browser. The answer shows up in your assistant's own chat.

No copying and pasting between windows. No switching models in your assistant. No browser extension. No separate usage bill.

> Use Gemini web to review this error and suggest a fix.

### Why use it?

- ⚡ **Use your chat plan's quota.** Advanced models such as Gemini run on the quota of your website account, with no API key bill.
- 🆓 **Free chats count.** DeepSeek, Groq (starting on Qwen 3.8 27B) and Grok (Fast and Build modes) on the web are free and work like the others.
- 💻 **Plans such as ChatGPT Go work for programming too**, instead of depending only on your coding assistant's quota. Quota rules belong to each service and may change.
- 🔌 **Stay in Antigravity.** No switching models or windows: just keep the test Chrome open with your chats signed in.
- 🧭 **Get a second opinion.** Compare the answers of several chats with a single question.
- 💬 **Continue conversations.** Ask to keep going in the same Gemini, ChatGPT or other conversation.
- 🛡️ **Safe by default.** The project checks what you are about to send and refuses passwords, keys and personal data.
- 🖥️ **Everything on your computer.** There is no internet server between you and the chat.

> [!NOTE]
> Running on your computer does not mean working offline. What you send to a chat is processed by that service and remains subject to its terms, privacy policy, limits and subscription rules.
>
> The costs of your assistant or coding tool are separate.

---

<a id="en-chats"></a>

## 🌐 Chats that work

| Chat | Website | How to ask |
| :--- | :--- | :--- |
| Perplexity | [perplexity.ai](https://www.perplexity.ai/) | “Ask Perplexity…” |
| Google Gemini | [gemini.google.com](https://gemini.google.com/) | “Use Gemini web…” |
| ChatGPT (including Go) | [chatgpt.com](https://chatgpt.com/) | “Ask ChatGPT…” |
| Claude | [claude.ai](https://claude.ai/) | “Consult Claude web…” |
| DeepSeek (free) | [chat.deepseek.com](https://chat.deepseek.com/) | “Ask DeepSeek…” |
| Microsoft Copilot | [copilot.cloud.microsoft](https://copilot.cloud.microsoft/) | “Ask Copilot…” |
| Meta AI | [meta.ai](https://meta.ai/) | “Ask Meta AI…” |
| Groq | [chat.groq.com](https://chat.groq.com/?model=qwen/qwen3.8-27b) | “Ask Groq…” (starts on Qwen 3.8 27B avoiding default Arabic model; automatic model fallback on 429) |
| Grok (xAI) | [grok.com](https://grok.com/) | “Ask Grok…” (operates in free Fast and Build modes, with web search and citations) |

All nine chats were tested by the author on Windows 10, with Chrome and Antigravity.

On ChatGPT Go, Plus and other plans, models, features and quotas depend on your website account. The project does not grant extra model access.

### Assistants and systems

| Item | Current status |
| :--- | :--- |
| Google Antigravity IDE | Tested by the author on Windows 10 (also supports execution with Claude Code extension/agent inside Antigravity IDE) |
| Claude Code (CLI and IDE extension in Antigravity / VS Code) | Tested by the author on Windows 10 (`claude mcp add`) |
| OpenAI Codex (CLI / Desktop) | Compatible and tested by the author on Windows 10 (`config.toml` → `[mcp_servers.chat-overdrive-bridge]`) |
| DeepSeek Harness (DSH) | Compatible and tested by the author on Windows 10 (`@deepseek-ai/dsh-mcp-client` in `cordis.patch.yml`) |
| Claude Desktop | Automatic registration in the installer (`claude_desktop_config.json`) |
| Other IDEs and MCP clients (`stdio`) (Cursor, Windsurf, Cline, Continue, Zed) | Compatible via standard configuration (`command: "node"` + `args: [".../src/server.mjs"]`) |
| Windows 10 | Tested by the author |
| Windows 11 | Included in the installation instructions; compatible |
| macOS and Linux | Manual instructions available; not yet tested by the author |

> [!IMPORTANT]
> “Planned” and “tested” are different things. Treat anything not yet tested as experimental.

---

## ⚖️ Web bridge or official API?

| Aspect | chat-overdrive-bridge | Official service API |
| :--- | :--- | :--- |
| Access | Your signed-in account in the browser | API credentials |
| Usage limits | Your account and plan rules on the website | API quota and billing rules |
| How it works | Uses the chat page in your Chrome | Requests made by a program to the API |
| Service changes | A website update may break it | Governed by the API contract |
| Model choice | Uses the model the website is showing; automatic switching does not exist | Depends on the API |
| Best for | Personal, supervised use and experimentation | Applications that need a documented interface |

The bridge complements official APIs; it is not a replacement for them.

---

## 🏗️ How it works

```mermaid
flowchart TD
    subgraph Local["Your computer"]
        Assistant["Your assistant<br/>Antigravity / Claude Desktop / Claude Code"]
        Bridge["chat-overdrive-bridge"]
        Safety["Safety check<br/>Requests, files and attachments"]
        Queue["Queue per chat<br/>One conversation at a time in each chat"]
        Chrome["Test Chrome<br/>Separate profile, with your logins"]

        Assistant <-->|"Request and answer"| Bridge
        Bridge --> Safety
        Safety -->|"Approved content"| Queue
        Queue <-->|"Opens the chat page"| Chrome
    end

    subgraph Remote["Chat services on the internet"]
        Chats["Perplexity · Gemini · ChatGPT<br/>Claude · DeepSeek · Copilot<br/>Meta AI · Groq · Grok"]
    end

    Chrome <-->|"Your account and your quotas"| Chats
```

Different chats can answer at the same time. Within one chat, requests go one at a time. If the website asks for a verification (such as "I am human"), the bridge stops and waits for you to solve it.

---

<a id="en-install"></a>

## 🚀 Installation

### Step 1 — What you need

- Windows 10 or 11.
- Google Chrome.
- Your accounts on the chats you want to use.

The installer checks the rest and offers to install anything missing (such as Node.js), always asking your permission.

### Step 2 — Download the project

On this GitHub page, click **Code** and then **Download ZIP**. Extract it to a permanent folder, for example:

```text
C:\chat-bridge-overdrive
```

If you prefer Git:

```bash
git clone https://github.com/samucamg/chat-bridge-overdrive.git
```

> [!IMPORTANT]
> Do not delete or move the folder after installing. Your assistant uses the files in it.

### Step 3 — Run the installer

Double-click:

```text
Instalar.bat
```

The installer:

1. Checks that Chrome and Node.js are installed.
2. Installs what the project needs and runs the verification tests.
3. Creates the **Chrome Debug - Overdrive Bridge** shortcut on your desktop.
4. Asks which assistant should get the bridge (Antigravity, Claude Desktop or Claude Code): answer **y** for the one you use.
5. Makes a safety copy of the assistant's configuration before changing it.

To only see what it would do, without changing anything:

```powershell
.\Instalar.bat -DryRun
```

> [!TIP]
> If Windows warns about an unknown file, check the source. The installer is open text: you can read it first in `scripts/install.ps1`.

### Step 4 — Open the test Chrome

Open the **Chrome Debug - Overdrive Bridge** shortcut (or `_ferramentas\start-chrome-debug.bat`). If port `9222` is already occupied on your machine (for instance by your regular Chrome with `chrome://inspect/#remote-debugging` enabled or another tool), the shortcut automatically switches to a free local port (`127.0.0.1:9224` and above) and the bridge discovers it on its own. The first tab opens `/json/version` on that port (e.g. `http://127.0.0.1:9222/json/version` or `:9224/json/version`) and should show JSON text with the Chrome version: that is expected and confirms debug mode is on. If you manually open `9222` and see **HTTP ERROR 404** or "page not found", see `CDP_UNAVAILABLE` in **Error codes**, at the end of this page. In that window:

1. Open the chats you want to use.
2. Sign in to your accounts (only the first time).
3. Solve by hand any verification the website asks for.
4. Leave the window open while you use the bridge.

It is a Chrome separate from yours, with its own profile: your everyday logins are not used. Logins made in it are stored separately.

### Step 5 — Restart your assistant and test

1. Close and reopen Antigravity (or the assistant you registered).
2. Ask: **“Check whether my web chats are signed in.”**
3. Then ask: **“Ask Perplexity: reply with OK only.”**

### Uninstall

Double-click `Desinstalar.bat`. It removes the shortcut and the registration in the assistant, and does not delete the project folder. Before using the option that deletes the test Chrome profile, read the [guide](docs/INSTALL.en.md): deleting the profile also signs you out of the chats.

More details, Mac and Linux: [installation guide](docs/INSTALL.en.md).

---


---

<a id="en-simulation"></a>

## 🧪 A teaching example: four chats and hypothetical costs

This example compares responses from four of the nine supported providers — Gemini, ChatGPT, Claude and DeepSeek — to the same question. Requests travel through your authenticated session in a dedicated Chrome profile on your own computer. Each site may require a manual sign-in or verification.

![Diagram of the local CDP session and separate Chrome profile](assets/sims/sessao-cdp.svg)

![Local routes between the bridge and four web chats](assets/sims/rotas-de-chat.svg)

| Chat | Hypothetical input | Hypothetical output | API price used only for this example |
| :--- | ---: | ---: | ---: |
| Gemini | 10,000 tokens | 2,000 tokens | US$2 / 1 million input; US$8 / 1 million output |
| ChatGPT | 10,000 tokens | 2,000 tokens | US$2 / 1 million input; US$8 / 1 million output |
| Claude | 10,000 tokens | 2,000 tokens | US$2 / 1 million input; US$8 / 1 million output |
| DeepSeek | 10,000 tokens | 2,000 tokens | US$2 / 1 million input; US$8 / 1 million output |

With these invented figures, four calls would total **US$0.144** on a hypothetical API account (40,000 input tokens and 8,000 output tokens). This does not represent real prices or predict any provider's charges. The web bridge makes no per-token API charge; your assistant plan, each site's quotas and any other costs still apply.

![Illustrative comparison between the web bridge and an API](assets/sims/comparativo-api.svg)

Additional artwork: [visual detail](assets/brand/detail.webp). Explore the interactive [demo](https://samucamg.github.io/chat-bridge-overdrive/); it is educational and does not send prompts to providers.

This project pairs naturally with [gemini-chat-overdrive](https://github.com/samucamg/gemini-chat-overdrive), another local bridge focused on the Gemini ecosystem. For a separate speech-synthesis workflow, see [multivozes_br_engine](https://github.com/samucamg/multivozes_br_engine), a free engine using Microsoft Edge's free voices.


<a id="en-usage"></a>

## 💬 How to ask

Name the chat in your request so the assistant picks the right one.

| Goal | Example request |
| :--- | :--- |
| Research with sources | “Ask Perplexity for the latest Playwright version and include its sources.” |
| Review code | “Use Gemini web to review this function and explain possible bugs.” |
| Understand a snippet | “Ask DeepSeek to explain this code in plain language.” |
| Compare opinions | “Compare ChatGPT and Claude on this architecture decision.” |
| Continue a conversation | “Continue the same Gemini conversation and ask whether the solution works on Windows.” |

> [!TIP]
> If you only say “search the web”, the assistant may use its own search instead of your chat. Say “Ask Perplexity” or “Use Gemini web” when you want the bridge.

---

<a id="en-security"></a>

## 🔐 Security and responsible use

| Point | What the project does / usage rule |
| :--- | :--- |
| Browser access | The bridge only talks to the Chrome on your own computer. |
| Separate profile | The test Chrome has its own profile; do not use your everyday profile. |
| Check before sending | Requests, files and attachments pass through a safety check before being sent. |
| Records (logs) | They keep only operating information, never the text of requests or answers. |
| Logins and verifications | You solve them by hand, in the test Chrome. |
| Account use | Use your own accounts and respect each service's rules. |

> [!CAUTION]
> Do not type passwords, keys, third-party data, personal data or confidential material in your requests. The safety check helps, but it does not guarantee that every sensitive value is recognized.
>
> Never leave the test Chrome reachable from the internet or the local network.

The bridge does not control how each service stores your data or its privacy policy.

Automating a chat may go against a service's terms of use. Read the rules before using it. The project does not promise protection against restrictions on your account.

Read the [security policy](SECURITY.md).

---

<a id="en-problems"></a>

## 🩺 Something went wrong?

| What happened | What to do |
| :--- | :--- |
| The assistant does not use the chat I asked for | Check that the test Chrome is open and that you are signed in to the chat. Name the chat in your request. |
| The chat asked for a login or verification (“I am human”) | Solve it by hand in the test Chrome window and ask again. |
| “Tab busy” appears | The chat is answering something else (maybe you, by hand). Wait for it to finish and ask again. |
| It took long and showed “timeout” | Check on the website whether the chat is still answering before repeating the request. |
| The request was blocked | It contained something sensitive (password, key, personal data) or a forbidden file. Remove it and try again. |
| I got a warning about “model” or “mode” | Switching the model through the website does not exist yet; the chat answered with the model that was selected. |
| A chat stopped working | Websites change without notice. See the [problems guide](docs/INSTALL.en.md#6-troubleshooting) and open an *issue* here on GitHub. |

When reporting a problem, say the system, the Chrome version, the assistant, the chat and the error message. Remove personal data, conversation addresses and passwords.

[Open an issue](https://github.com/samucamg/chat-bridge-overdrive/issues) · [Installation and problems guide](docs/INSTALL.en.md)

---

<a id="en-status"></a>

## 🧪 Project status and limitations

Current version: `0.1.0` — experimental.

- Tested workflow: Windows 10, Google Chrome, Antigravity and the nine listed chats.
- Tested on Windows 10 with Google Antigravity IDE, Claude Code, OpenAI Codex, and DeepSeek Harness; Claude Desktop has prepared registration.
- Mac and Linux instructions are written but not yet tested by the author.
- Website changes can break it.
- Availability, quotas and features depend on each account and service.
- Switching the model or mode through the website does not exist yet.
- Seeing the answer appear gradually depends on your assistant supporting that feature.
- The automatic tests use sample pages and do not replace real testing on each chat.
- This project is not a production service and does not guarantee uninterrupted operation.

---

<a id="en-developers"></a>

## 👩‍💻 For programmers

This part is for people who program or want to understand the project from the inside. To use it, everything above is enough.

<details>
<summary><strong>Tools the server offers (MCP)</strong></summary>

&nbsp;

`chat-overdrive-bridge` is a local Model Context Protocol (MCP) server, in Node.js, that talks over `stdio`. It connects to Chrome through the Chrome DevTools Protocol (CDP) on `127.0.0.1:9222`, using Playwright Core. It offers 15 tools:

| Tool | Purpose |
| :--- | :--- |
| `ask_perplexity` | Send a request to Perplexity web. |
| `ask_gemini` | Send a request to Gemini web. |
| `ask_chatgpt` | Send a request to ChatGPT web. |
| `ask_claude` | Send a request to Claude web. |
| `ask_deepseek` | Send a request to DeepSeek web. |
| `ask_copilot` | Send a request to Microsoft Copilot web. |
| `ask_meta` | Send a request to Meta AI web. |
| `ask_groq` | Send a request to Groq web (Qwen 3.8 27B / automatic 429 fallback). |
| `ask_grok` | Send a request to Grok web (xAI, Fast/Build modes with citations). |
| `compare_web_chats` | Query multiple providers in parallel and return their individual results. |
| `ask_web_chat` | Query a provider explicitly through the generic interface. |
| `list_chat_sessions` | Inspect active sessions, busy tabs and leases. |
| `cancel_chat` | Interrupt an active generation. |
| `chat_bridge_status` | Inspect CDP and queue status; use `doctor: true` to diagnose selectors. |
| `preview_payload` | Preview sanitizer policy checks before sending content. |

Explicit request example, `ask_web_chat`:

```json
{
  "provider": "perplexity",
  "prompt": "Reply with OK only."
}
```

Conversation continuity, `ask_gemini`:

```json
{
  "prompt": "Explain the trade-offs between SQLite and PostgreSQL for a small application.",
  "session": "database-review",
  "new_chat": true,
  "timeout_s": 120
}
```

```json
{
  "prompt": "Now focus on backup and recovery.",
  "session": "database-review",
  "new_chat": false,
  "timeout_s": 120
}
```

| Option | Purpose |
| :--- | :--- |
| `prompt` | Text sent to the selected web chat. |
| `provider` | Provider identifier for `ask_web_chat`. |
| `session` | Conversation key for continuity. |
| `new_chat` | Start a new conversation; defaults depend on whether a session was supplied. |
| `timeout_s` | Response timeout in seconds; default: `120`. |
| `context_files` | Context files, subject to policy checks. |
| `attachments` | Files uploaded through the website's attachment interface. |
| `model`, `mode` | Requested model or mode; automatic selection is not implemented yet. |

> [!WARNING]
> Supplying `model` or `mode` does not switch the website selection in the current version. The bridge uses the current selection and may return `MODEL_NOT_APPLIED` or `MODE_NOT_APPLIED` warnings.

</details>

<details>
<summary><strong>Technical check and manual setup</strong></summary>

&nbsp;

Check the CDP endpoint:

```powershell
Invoke-RestMethod -Uri "http://127.0.0.1:9222/json/version"
```

It should return browser information as JSON. To check the connection and the providers' selectors without sending a prompt, call `chat_bridge_status` with `{"doctor": true}`.

Manual development setup, from the project root:

```bash
node --version
npm ci
npm run check
npm test
```

`npm test` uses sample pages. It does not contact real web chats and does not prove that a provider's current website layout works.

Requirements for manual registration: Node.js 20 or later and an MCP client capable of starting a `stdio` server. The server speaks standard MCP `stdio` (JSON-RPC 2.0), working natively in Google Antigravity IDE, Claude Code (`claude mcp add`), OpenAI Codex (`config.toml` → `[mcp_servers.chat-overdrive-bridge]`), DeepSeek Harness (`@deepseek-ai/dsh-mcp-client` in `cordis.patch.yml`), and Claude Desktop. Manual registration, Chrome launch commands on macOS/Linux and installer options: [installation guide](docs/INSTALL.en.md).

</details>

<details>
<summary><strong>Technical architecture and boundaries</strong></summary>

&nbsp;

```mermaid
flowchart TD
    subgraph Local["Your computer"]
        Client["MCP client<br/>Antigravity / Claude Desktop / Claude Code"]
        Bridge["chat-overdrive-bridge<br/>Node.js + MCP SDK"]
        Policy["Sanitizer<br/>Prompts, context and attachments"]
        Queue["Provider queues<br/>Sessions and tab leases"]
        Drivers["Provider drivers<br/>Playwright Core"]
        Chrome["Google Chrome<br/>Dedicated authenticated profile"]

        Client <-->|"MCP · stdio"| Bridge
        Bridge --> Policy
        Policy -->|"Allowed payload"| Queue
        Queue --> Drivers
        Drivers <-->|"Local CDP · 127.0.0.1:9222"| Chrome
    end

    subgraph Remote["External web-chat services"]
        Chats["Perplexity · Gemini · ChatGPT<br/>Claude · DeepSeek · Copilot<br/>Meta AI · Groq · Grok"]
    end

    Chrome <-->|"HTTPS · your account and quotas"| Chats
```

- MCP transport: `stdio`.
- Browser automation: Playwright Core over CDP, endpoint `127.0.0.1:9222`.
- Browser profile: dedicated to the bridge, separate from everyday browsing.
- Different providers: may run concurrently.
- Requests to the same provider: serialized, with tab leases.
- Authentication challenges: require manual intervention.
- No additional HTTP application server, tunnel or browser extension.
- Internal browser evaluation is not exposed as a general-purpose MCP tool.

</details>

<details>
<summary><strong>Error codes</strong></summary>

&nbsp;

| Code | First action |
| :--- | :--- |
| `CDP_UNAVAILABLE` | Open the **Chrome Debug - Overdrive Bridge** shortcut and check `/json/version` on the port shown in the console window (default `9222`, or `9224`/`9225`/`9226` when `9222` is busy). If manually opening `http://127.0.0.1:9222/json/version` returns **HTTP ERROR 404**, another program is using port `9222`, your regular Chrome has `chrome://inspect/#remote-debugging` enabled (whose approval-only mode returns 404 on `/json/version` even though the PID belongs to `chrome.exe`), or the test Chrome was already open without debug mode: update/run the shortcut again or turn off remote debugging in your everyday Chrome, close every test Chrome window and reopen the shortcut (manual check: `netstat -ano \| findstr :9222` + `tasklist /fi "PID eq <PID>"`). |
| `AUTH_REQUIRED` | Resolve login, CAPTCHA or verification manually in Chrome. |
| `BLOCKED_BY_POLICY` | Remove sensitive content or prohibited files; do not disable safeguards to force submission. |
| `TAB_BUSY` | Wait for the current generation to finish; inspect sessions before cancelling bridge work. |
| `PROMPT_TIMEOUT` | Check the website and whether it is still generating before retrying. |
| `ATTACHMENT_FAILED` | Inspect the attachment and website upload flow; the prompt was not sent. |
| `MODEL_NOT_APPLIED` / `MODE_NOT_APPLIED` | Use the current website selection; automatic switching is not implemented. |
| Empty or broken extraction | Run `chat_bridge_status` with `doctor: true` and inspect the selector documentation. |
| Assistant ignores the provider | Name the provider explicitly and confirm that its MCP tool is enabled. |

</details>

### 📚 Documentation

| Document | Contents |
| :--- | :--- |
| [Installation guide](docs/INSTALL.en.md) | Setup, manual registration and troubleshooting. |
| [Technical reference](docs/REFERENCE.en.md) | Tools, options, responses, warnings and errors. |
| [Architecture](docs/ARCHITECTURE.en.md) | Components and architectural design. |
| [Selector map](docs/SELECTORS.en.md) | Provider selectors and live validation. |
| [Security policy](SECURITY.md) | Security guidance and reporting. |

---

## 📄 License and author

Licensed under GNU General Public License v3.0 or later (`GPL-3.0-or-later`). See [LICENSE](LICENSE).

- Author and maintainer: [Samuel Santos — @samucamg](https://github.com/samucamg).
- Official repository: [samucamg/chat-bridge-overdrive](https://github.com/samucamg/chat-bridge-overdrive).

Independent project. It is not affiliated with, sponsored by or endorsed by Google, OpenAI, Anthropic, Perplexity, DeepSeek, Microsoft, Meta, Groq or xAI (Grok). Product names and trademarks belong to their respective owners.

<p align="center">
  Built for practical experimentation and the open-source community.<br>
  If this project helps you, consider starring the repository.
</p>
