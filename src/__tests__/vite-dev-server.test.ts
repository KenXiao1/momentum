import { readFileSync } from 'node:fs';
import path from 'node:path';
import { loadConfigFromFile } from 'vite';
import { afterEach, describe, expect, it, vi } from 'vitest';

type DevServerEnv = {
  TAURI_ENV_PLATFORM?: string;
  TAURI_DEV_HOST?: string;
};

/** Loads vite.config.ts the way `vite` does when the dev server starts. */
async function devServerFor(env: DevServerEnv) {
  vi.stubEnv('TAURI_ENV_PLATFORM', env.TAURI_ENV_PLATFORM);
  vi.stubEnv('TAURI_DEV_HOST', env.TAURI_DEV_HOST);
  const loaded = await loadConfigFromFile(
    { command: 'serve', mode: 'development' },
    path.join(process.cwd(), 'vite.config.ts'),
  );
  return loaded?.config.server;
}

describe('Vite dev server address', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('stays on localhost for the web dev server', async () => {
    const server = await devServerFor({});

    expect(server?.host).toBeUndefined();
  });

  it('serves desktop tauri dev on the localhost URL its webview loads', async () => {
    const tauriConfig = JSON.parse(
      readFileSync(
        path.join(process.cwd(), 'src-tauri', 'tauri.conf.json'),
        'utf8',
      ),
    ) as { build: { devUrl: string } };
    const devUrl = new URL(tauriConfig.build.devUrl);

    const server = await devServerFor({ TAURI_ENV_PLATFORM: 'darwin' });

    expect(server?.host).toBeUndefined();
    expect(devUrl.hostname).toBe('localhost');
    expect(server?.port).toBe(Number(devUrl.port));
    expect(server?.strictPort).toBe(true);
  });

  it('listens on the address mobile tauri dev gives a device', async () => {
    const server = await devServerFor({
      TAURI_ENV_PLATFORM: 'android',
      TAURI_DEV_HOST: '192.168.1.20',
    });

    expect(server?.host).toBe('192.168.1.20');
  });

  it('does not listen on every interface when the mobile host is empty', async () => {
    const server = await devServerFor({
      TAURI_ENV_PLATFORM: 'ios',
      TAURI_DEV_HOST: '',
    });

    expect(server?.host).toBeUndefined();
  });
});
