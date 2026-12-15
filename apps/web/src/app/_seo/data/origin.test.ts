import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it.each([
  [
    'https://custom.example/',
    'live.example',
    'build.example',
    'https://custom.example'
  ],
  ['', 'live.example', 'build.example', 'https://live.example'],
  ['', '', 'build.example', 'https://build.example'],
  ['', '', '', 'http://localhost:3000']
])(
  'resolves the site URL from %s, %s and %s',
  async (override, production, deployment, expected) => {
    vi.stubEnv('SITE_URL', override);
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', production);
    vi.stubEnv('VERCEL_URL', deployment);

    expect((await import('./origin')).default).toBe(expected);
  }
);
