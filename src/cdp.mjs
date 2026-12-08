import fs from 'node:fs';
import path from 'node:path';
import { BridgeError, ERROR_CODES } from './errors.mjs';

export const DEFAULT_CDP_PORTS = Object.freeze([9222, 9224, 9225, 9226]);

/**
 * Retorna o caminho padrao do arquivo cdp-endpoint.json no perfil isolado do Chrome.
 * @param {NodeJS.ProcessEnv} [env=process.env]
 * @param {string} [platform=process.platform]
 * @returns {string|null}
 */
export function getDefaultCdpStateFilePath(env = process.env, platform = process.platform) {
  if (!env) return null;
  if (platform === 'win32' && env.LOCALAPPDATA) {
    return path.join(env.LOCALAPPDATA, 'Google', 'Chrome-Overdrive-Bridge-Profile', 'cdp-endpoint.json');
  }
  const home = env.HOME || env.USERPROFILE;
  if (home) {
    return path.join(home, '.chrome-overdrive-bridge-profile', 'cdp-endpoint.json');
  }
  return null;
}

/**
 * Le e valida o endpoint CDP salvo em cdp-endpoint.json, se existir e for valido.
 * Retorna null se o arquivo nao existir, estiver corrompido ou violar a politica 127.0.0.1.
 * @param {string|null|undefined} stateFilePath
 * @returns {string|null}
 */
export function readStateFileEndpoint(stateFilePath) {
  if (!stateFilePath || typeof stateFilePath !== 'string') return null;
  try {
    if (!fs.existsSync(stateFilePath)) return null;
    const raw = fs.readFileSync(stateFilePath, 'utf8');
    if (!raw || !raw.trim()) return null;
    const data = JSON.parse(raw);
    let candidate = null;
    if (typeof data?.endpointUrl === 'string' && data.endpointUrl.trim()) {
      candidate = data.endpointUrl.trim();
    } else if (Number.isInteger(data?.port) && data.port >= 1 && data.port <= 65535) {
      candidate = `http://127.0.0.1:${data.port}`;
    }
    if (!candidate) return null;
    return validateCdpEndpoint(candidate);
  } catch {
    return null;
  }
}

/**
 * Resolve endpoint explicito a partir de CHAT_BRIDGE_CDP_URL ou CHAT_BRIDGE_CDP_PORT.
 * Lanca BridgeError(BLOCKED_BY_POLICY) se definido com valor invalido ou host nao-loopback.
 * @param {NodeJS.ProcessEnv} [env=process.env]
 * @returns {string|null}
 */
export function resolveExplicitEnvEndpoint(env = process.env) {
  if (!env || typeof env !== 'object') return null;
  if (typeof env.CHAT_BRIDGE_CDP_URL === 'string' && env.CHAT_BRIDGE_CDP_URL.trim() !== '') {
    return validateCdpEndpoint(env.CHAT_BRIDGE_CDP_URL.trim());
  }
  if (typeof env.CHAT_BRIDGE_CDP_PORT === 'string' && env.CHAT_BRIDGE_CDP_PORT.trim() !== '') {
    const rawPort = env.CHAT_BRIDGE_CDP_PORT.trim();
    if (!/^\d+$/.test(rawPort)) {
      throw new BridgeError(
        ERROR_CODES.BLOCKED_BY_POLICY,
        'Porta do CDP endpoint invalida'
      );
    }
    return validateCdpEndpoint(`http://127.0.0.1:${rawPort}`);
  }
  return null;
}

/**
 * Valida se o endpoint CDP aponta estritamente para o host local 127.0.0.1.
 * Rejeita qualquer outro host (0.0.0.0, localhost, IPs externos, tuneis).
 * @param {string} endpointUrl
 * @returns {string} endpointUrl validado
 */
export function validateCdpEndpoint(endpointUrl) {
  if (!endpointUrl || typeof endpointUrl !== 'string') {
    throw new BridgeError(
      ERROR_CODES.BLOCKED_BY_POLICY,
      'CDP endpoint deve ser uma string valida'
    );
  }

  let parsed;
  try {
    parsed = new URL(endpointUrl);
  } catch (err) {
    throw new BridgeError(
      ERROR_CODES.BLOCKED_BY_POLICY,
      'CDP endpoint com formato invalido: ' + endpointUrl
    );
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'ws:') {
    throw new BridgeError(
      ERROR_CODES.BLOCKED_BY_POLICY,
      'Protocolo do CDP endpoint deve ser http ou ws'
    );
  }

  if (parsed.hostname !== '127.0.0.1') {
    throw new BridgeError(
      ERROR_CODES.BLOCKED_BY_POLICY,
      'CDP endpoint deve usar exclusivamente 127.0.0.1'
    );
  }

  const port = parsed.port ? parseInt(parsed.port, 10) : 9222;
  if (isNaN(port) || port < 1 || port > 65535) {
    throw new BridgeError(
      ERROR_CODES.BLOCKED_BY_POLICY,
      'Porta do CDP endpoint invalida'
    );
  }

  return endpointUrl;
}

/**
 * Gerenciador de conexao CDP com o Google Chrome via playwright-core.
 */
export class CdpManager {
  /**
   * @param {object} [options]
   * @param {string} [options.endpointUrl]
   * @param {Function|null} [options.connector=null] Injetor de mock para testes
   * @param {NodeJS.ProcessEnv} [options.env]
   * @param {string|null} [options.stateFilePath]
   * @param {number[]} [options.fallbackPorts]
   */
  constructor({
    endpointUrl = undefined,
    connector = null,
    env = undefined,
    stateFilePath = undefined,
    fallbackPorts = DEFAULT_CDP_PORTS
  } = {}) {
    this.connector = connector;
    this.browser = null;

    const isHermeticMock =
      Boolean(connector) &&
      endpointUrl === undefined &&
      env === undefined &&
      stateFilePath === undefined;

    if (isHermeticMock) {
      this.endpointUrl = 'http://127.0.0.1:9222';
      this.explicitEndpoint = true;
      this.stateFilePath = null;
      this.fallbackPorts = [9222];
      return;
    }

    const runtimeEnv = env ?? process.env;
    if (endpointUrl !== undefined) {
      this.endpointUrl = validateCdpEndpoint(endpointUrl);
      this.explicitEndpoint = true;
      this.stateFilePath = null;
    } else {
      const envEndpoint = resolveExplicitEnvEndpoint(runtimeEnv);
      if (envEndpoint) {
        this.endpointUrl = envEndpoint;
        this.explicitEndpoint = true;
        this.stateFilePath = null;
      } else {
        this.explicitEndpoint = false;
        this.stateFilePath =
          stateFilePath !== undefined ? stateFilePath : getDefaultCdpStateFilePath(runtimeEnv);
        const fromState = readStateFileEndpoint(this.stateFilePath);
        this.endpointUrl = fromState || 'http://127.0.0.1:9222';
      }
    }

    this.fallbackPorts =
      Array.isArray(fallbackPorts) && fallbackPorts.length > 0 ? fallbackPorts : DEFAULT_CDP_PORTS;
  }

  /**
   * Lista ordenada e deduplicada de endpoints 127.0.0.1 candidatos para conexao CDP.
   * @returns {string[]}
   */
  getCandidateEndpoints() {
    if (this.explicitEndpoint) {
      return [this.endpointUrl];
    }

    const candidates = [];
    const seen = new Set();
    const addCandidate = (url) => {
      if (!url || seen.has(url)) return;
      seen.add(url);
      candidates.push(url);
    };

    addCandidate(readStateFileEndpoint(this.stateFilePath));
    for (const port of this.fallbackPorts) {
      try {
        addCandidate(validateCdpEndpoint(`http://127.0.0.1:${port}`));
      } catch {
        // Ignora porta invalida
      }
    }

    if (candidates.length === 0) {
      addCandidate(this.endpointUrl || 'http://127.0.0.1:9222');
    }
    return candidates;
  }

  /**
   * Conecta ao Chrome ou reutiliza conexao ativa.
   * @returns {Promise<any>}
   */
  async connect() {
    if (this.browser) {
      try {
        if (typeof this.browser.isConnected !== 'function' || this.browser.isConnected()) {
          return this.browser;
        }
      } catch (e) {
        this.browser = null;
      }
    }

    const candidates = this.getCandidateEndpoints();
    let connectFn;

    if (this.connector) {
      connectFn = this.connector;
    } else {
      let pw;
      try {
        pw = await import('playwright-core');
      } catch (err) {
        throw new BridgeError(
          ERROR_CODES.CDP_UNAVAILABLE,
          'playwright-core indisponivel: ' + err.message
        );
      }
      const chromium = pw.chromium || pw.default?.chromium;
      if (!chromium || typeof chromium.connectOverCDP !== 'function') {
        throw new BridgeError(
          ERROR_CODES.CDP_UNAVAILABLE,
          'chromium.connectOverCDP nao disponivel no playwright-core'
        );
      }
      const timeoutMs = candidates.length > 1 ? 3000 : 5000;
      connectFn = (url) => chromium.connectOverCDP(url, { timeout: timeoutMs });
    }

    const failures = [];
    let firstErr = null;

    for (const candidate of candidates) {
      try {
        this.browser = await connectFn(candidate);
        this.endpointUrl = candidate;
        return this.browser;
      } catch (err) {
        if (err instanceof BridgeError) {
          throw err;
        }
        if (!firstErr) firstErr = err;
        failures.push({ endpoint: candidate, error: err?.message || String(err) });
      }
    }

    throw new BridgeError(
      ERROR_CODES.CDP_UNAVAILABLE,
      'Chrome debug indisponivel em ' + this.endpointUrl,
      {
        originalError: firstErr?.message || 'falha de conexao CDP',
        triedEndpoints: failures
      }
    );
  }

  /**
   * Retorna o contexto padrao do navegador.
   * @returns {any}
   */
  getContext() {
    if (!this.browser) {
      throw new BridgeError(
        ERROR_CODES.CDP_UNAVAILABLE,
        'Navegador nao conectado ao CDP. Execute connect() antes.'
      );
    }
    const contexts = typeof this.browser.contexts === 'function' ? this.browser.contexts() : [];
    if (!contexts || contexts.length === 0) {
      throw new BridgeError(
        ERROR_CODES.CDP_UNAVAILABLE,
        'Nenhum contexto de navegador disponivel'
      );
    }
    return contexts[0];
  }

  /**
   * Obtem o targetId unico da pagina via sessao CDP ou fallback seguro.
   * @param {any} page
   * @returns {Promise<string|null>}
   */
  async getTargetId(page) {
    if (!page) return null;
    if (page._targetId) return page._targetId;

    try {
      if (typeof page.context === 'function') {
        const ctx = page.context();
        if (ctx && typeof ctx.newCDPSession === 'function') {
          const session = await ctx.newCDPSession(page);
          try {
            const info = await session.send('Target.getTargetInfo');
            if (info?.targetInfo?.targetId) {
              return info.targetInfo.targetId;
            }
          } finally {
            if (typeof session.detach === 'function') {
              await session.detach().catch(() => {});
            }
          }
        }
      }
    } catch (err) {
      // Fallback silencioso para propriedades locais
    }

    if (page._guid) return page._guid;
    if (typeof page.url === 'function') {
      return 'target-' + page.url();
    }
    return 'target-default';
  }

  /**
   * Insere texto usando sessao CDP Input.insertText com fallback para page.evaluate.
   * @param {any} page
   * @param {string} text
   * @returns {Promise<void>}
   */
  async insertTextViaCDP(page, text) {
    if (!page) {
      throw new Error('Pagina invalida para insercao de texto');
    }
    let cdpSuccess = false;
    try {
      if (typeof page.context === 'function') {
        const ctx = page.context();
        if (ctx && typeof ctx.newCDPSession === 'function') {
          const session = await ctx.newCDPSession(page);
          try {
            await session.send('Input.insertText', { text });
            cdpSuccess = true;
          } finally {
            if (typeof session.detach === 'function') {
              await session.detach().catch(() => {});
            }
          }
        }
      }
    } catch (err) {
      cdpSuccess = false;
    }

    if (!cdpSuccess) {
      if (typeof page.evaluate === 'function') {
        await page.evaluate((val) => {
          const el = document.activeElement;
          if (!el) return;
          if (el.isContentEditable || el.getAttribute('contenteditable') === 'true') {
            const ok = document.execCommand('insertText', false, val);
            if (!ok) {
              el.textContent = (el.textContent || '') + val;
              el.dispatchEvent(new Event('input', { bubbles: true }));
            }
          } else if ('value' in el) {
            el.value = (el.value || '') + val;
            el.dispatchEvent(new Event('input', { bubbles: true }));
          }
        }, text);
      }
    }
  }

  /**
   * Define arquivos em um elemento input[type="file"] via sessao CDP DOM.setFileInputFiles
   * com fallbacks para page.setInputFiles ou manipulacao em memoria nos testes.
   * @param {any} page
   * @param {string} selector
   * @param {string|string[]} filePaths
   * @returns {Promise<boolean>}
   */
  async setFileInputFiles(page, selector, filePaths) {
    if (!page || !filePaths) return false;
    const files = Array.isArray(filePaths) ? filePaths : [filePaths];
    if (files.length === 0) return false;

    const fileSelector = selector || 'input[type="file"]';
    let cdpSuccess = false;

    // 1. Tenta via sessao CDP: DOM.getDocument -> DOM.querySelector -> DOM.setFileInputFiles
    try {
      let session = null;
      if (typeof page.newCDPSession === 'function') {
        session = await page.newCDPSession();
      } else if (typeof page.context === 'function') {
        const ctx = page.context();
        if (ctx && typeof ctx.newCDPSession === 'function') {
          session = await ctx.newCDPSession(page);
        }
      }

      if (session) {
        try {
          const doc = await session.send('DOM.getDocument');
          const rootNodeId = doc?.root?.nodeId;
          if (rootNodeId) {
            const queryRes = await session.send('DOM.querySelector', {
              nodeId: rootNodeId,
              selector: fileSelector
            });
            const nodeId = queryRes?.nodeId;
            if (nodeId) {
              await session.send('DOM.setFileInputFiles', {
                files,
                nodeId
              });
              cdpSuccess = true;
            }
          }
        } finally {
          if (typeof session.detach === 'function') {
            await session.detach().catch(() => {});
          }
        }
      }
    } catch (err) {
      cdpSuccess = false;
    }

    if (cdpSuccess) return true;

    // 2. Fallback Playwright page.setInputFiles
    if (typeof page.setInputFiles === 'function') {
      try {
        await page.setInputFiles(fileSelector, files);
        return true;
      } catch (err) {
        // Sem outra via de upload real
      }
    }

    // Sem upload real nao ha sucesso: nunca simula o anexo no DOM.

    return false;
  }

  /**
   * Testa a conexao sem travar e retorna status.
   * @returns {Promise<{ cdpConnected: boolean, endpointUrl: string }>}
   */
  async getStatus() {
    let isConnected = false;
    try {
      if (this.browser && typeof this.browser.isConnected === 'function') {
        isConnected = this.browser.isConnected();
      }
      if (!isConnected) {
        const b = await this.connect();
        isConnected = Boolean(b && (typeof b.isConnected !== 'function' || b.isConnected()));
      }
    } catch (err) {
      isConnected = false;
    }
    return {
      cdpConnected: isConnected,
      endpointUrl: this.endpointUrl
    };
  }

  /**
   * Desconecta de forma limpa sem encerrar o processo do Chrome.
   * @returns {Promise<void>}
   */
  async close() {
    if (this.browser) {
      try {
        if (typeof this.browser.close === 'function') {
          await this.browser.close();
        }
      } catch (err) {
        // Ignora erro no fechamento
      } finally {
        this.browser = null;
      }
    }
  }
}
