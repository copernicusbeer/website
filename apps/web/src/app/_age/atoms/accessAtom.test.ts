import { getCookie, setCookie } from 'cookies-next/client';
import { createStore } from 'jotai/vanilla';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import accessAtom from './accessAtom';

vi.mock('cookies-next/client', () => ({
  getCookie: vi.fn(),
  setCookie: vi.fn(),
  deleteCookie: vi.fn()
}));

beforeEach(() => {
  vi.stubGlobal('navigator', { userAgent: 'test' });
  vi.stubGlobal('location', { protocol: 'https:' });
  vi.stubGlobal('window', new EventTarget());
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

it('asks again after a failed check and reload', () => {
  const first = createStore();

  const unmount = first.sub(accessAtom, () => {});
  first.set(accessAtom, 'denied');
  expect(first.get(accessAtom)).toBe('denied');
  expect(setCookie).not.toHaveBeenCalled();
  unmount();
  const reload = createStore();

  const stop = reload.sub(accessAtom, () => {});
  expect(reload.get(accessAtom)).toBe('ask');
  stop();
});

it('stores only a successful check for 30 days and reads it on a new visit', () => {
  const first = createStore();
  first.set(accessAtom, 'allowed');
  expect(setCookie).toHaveBeenCalledWith('copernicus.age', 'allowed', {
    path: '/',
    maxAge: 2592000,
    sameSite: 'lax',
    secure: true
  });

  vi.mocked(getCookie).mockReturnValue('allowed');
  const next = createStore();

  const stop = next.sub(accessAtom, () => {});
  expect(next.get(accessAtom)).toBe('allowed');
  stop();
});
