import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  CdpManager,
  DEFAULT_CDP_PORTS,
  getDefaultCdpStateFilePath,
  readStateFileEndpoint,
  resolveExplicitEnvEndpoint
} from '../src/cdp.mjs';
import { ERROR_CODES, isBridgeError } from '../src/errors.mjs';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function withTempDir(fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'chat-bridge-cdp-'));
  try {
    return await fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test('resolveExplicitEnvEndpoint aceita 127.0.0.1 e bloqueia hosts inseguros', () => {
  assert.equal(resolveExplicitEnvEndpoint({}), null);
  assert.equal(
    resolveExplicitEnvEndpoint({ CHAT_BRIDGE_CDP_URL: 'http://127.0.0.1:9224' }),
    'http://127.0.0.1:9224'
  );
  assert.equal(
    resolveExplicitEnvEndpoint({ CHAT_BRIDGE_CDP_PORT: '9225' }),
    'http://127.0.0.1:9225'
  );

  for (const badEnv of [
    { CHAT_BRIDGE_CDP_URL: 'http://localhost:9224' },
    { CHAT_BRIDGE_CDP_URL: 'http://0.0.0.0:9224' },
    { CHAT_BRIDGE_CDP_URL: 'http://192.168.1.10:9222' },
    { CHAT_BRIDGE_CDP_PORT: 'abc' },
    { CHAT_BRIDGE_CDP_PORT: '99999' }
  ]) {
    assert.throws(
      () => resolveExplicitEnvEndpoint(badEnv),
      (err) => isBridgeError(err) && err.code === ERROR_CODES.BLOCKED_BY_POLICY
    );
  }
});

test('getDefaultCdpStateFilePath e readStateFileEndpoint validam cdp-endpoint.json com seguranca', () => {
  const winPath = getDefaultCdpStateFilePath({ LOCALAPPDATA: 'C:\\Users\\demo\\AppData\\Local' }, 'win32');
  assert.match(winPath, /Chrome-Overdrive-Bridge-Profile[\\/]cdp-endpoint\.json$/);

  const linuxPath = getDefaultCdpStateFilePath({ HOME: '/home/demo' }, 'linux');
  assert.match(linuxPath, /\.chrome-overdrive-bridge-profile[\\/]cdp-endpoint\.json$/);

  withTempDir((dir) => {
    const file = path.join(dir, 'cdp-endpoint.json');
    assert.equal(readStateFileEndpoint(file), null);

    fs.writeFileSync(file, JSON.stringify({ endpointUrl: 'http://127.0.0.1:9224', port: 9224 }), 'utf8');
    assert.equal(readStateFileEndpoint(file), 'http://127.0.0.1:9224');

    fs.writeFileSync(file, JSON.stringify({ port: 9225 }), 'utf8');
    assert.equal(readStateFileEndpoint(file), 'http://127.0.0.1:9225');

    // JSON corrompido ou host proibido deve retornar null sem lancar erro
    fs.writeFileSync(file, '{invalid json', 'utf8');
    assert.equal(readStateFileEndpoint(file), null);

    fs.writeFileSync(file, JSON.stringify({ endpointUrl: 'http://localhost:9224' }), 'utf8');
    assert.equal(readStateFileEndpoint(file), null);

    fs.writeFileSync(file, JSON.stringify({ endpointUrl: 'http://0.0.0.0:9224' }), 'utf8');
    assert.equal(readStateFileEndpoint(file), null);
  });
});

test('CdpManager - fallback automatico de 9222 ocupada/404 para 9224 livre', async () => {
  await withTempDir(async (dir) => {
    const missingState = path.join(dir, 'cdp-endpoint.json');
    const attempts = [];
    const cdp = new CdpManager({
      env: {},
      stateFilePath: missingState,
      fallbackPorts: DEFAULT_CDP_PORTS,
      connector: async (url) => {
        attempts.push(url);
        if (url === 'http://127.0.0.1:9222') {
          throw new Error('Unexpected server response: 404');
        }
        return { isConnected: () => true, close: async () => {} };
      }
    });

    await cdp.connect();
    assert.deepEqual(attempts, ['http://127.0.0.1:9222', 'http://127.0.0.1:9224']);
    assert.equal(cdp.endpointUrl, 'http://127.0.0.1:9224');

    const status = await cdp.getStatus();
    assert.deepEqual(status, { cdpConnected: true, endpointUrl: 'http://127.0.0.1:9224' });
  });
});

test('CdpManager - prioriza cdp-endpoint.json atualizado dinamicamente sem reiniciar MCP', async () => {
  await withTempDir(async (dir) => {
    const stateFile = path.join(dir, 'cdp-endpoint.json');
    const cdp = new CdpManager({
      env: {},
      stateFilePath: stateFile,
      fallbackPorts: [9222, 9224],
      connector: async (url) => {
        if (url === 'http://127.0.0.1:9227') {
          return { isConnected: () => true, close: async () => {} };
        }
        throw new Error('Port closed: ' + url);
      }
    });

    // Antes do atalho ser clicado, nenhum endpoint da lista padrao responde
    await assert.rejects(
      () => cdp.connect(),
      (err) => isBridgeError(err) && err.code === ERROR_CODES.CDP_UNAVAILABLE
    );

    // Usuario abre o atalho em porta fora da lista estatica depois que o MCP ja esta rodando
    fs.writeFileSync(
      stateFile,
      JSON.stringify({ endpointUrl: 'http://127.0.0.1:9227', port: 9227 }),
      'utf8'
    );

    await cdp.connect();
    assert.equal(cdp.endpointUrl, 'http://127.0.0.1:9227');
    assert.equal(cdp.getCandidateEndpoints()[0], 'http://127.0.0.1:9227');
  });
});

test('CdpManager - modo mock hermetico com apenas connector mantem chamada unica em 127.0.0.1:9222', async () => {
  const attempts = [];
  const cdp = new CdpManager({
    connector: async (url) => {
      attempts.push(url);
      throw new Error('mock fail');
    }
  });

  await assert.rejects(
    () => cdp.connect(),
    (err) => isBridgeError(err) && err.code === ERROR_CODES.CDP_UNAVAILABLE
  );
  assert.deepEqual(attempts, ['http://127.0.0.1:9222']);
});

test('Launcher Windows start-chrome-debug.ps1 executa -DryRun sem erro', { skip: process.platform !== 'win32' }, () => {
  const scriptPath = path.join(ROOT_DIR, 'scripts', 'start-chrome-debug.ps1');
  const res = spawnSync(
    'powershell.exe',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', scriptPath, '-DryRun', '-NoPause'],
    { cwd: ROOT_DIR, encoding: 'utf8' }
  );
  assert.equal(res.status, 0, `stderr: ${res.stderr}\nstdout: ${res.stdout}`);
  assert.match(res.stdout, /dry-run/i);
});
