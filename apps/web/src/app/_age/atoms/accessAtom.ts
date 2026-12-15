import { deleteCookie, getCookie, setCookie } from 'cookies-next/client';
import { atomWithStorage } from 'jotai/utils';

const crawler =
  /\b(?:Googlebot|GoogleOther|Google-InspectionTool|bingbot|DuckDuckBot|Applebot|YandexBot|Baiduspider|facebookexternalhit|Twitterbot|LinkedInBot|WhatsApp|Slackbot|Discordbot|TelegramBot|Pinterestbot|GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|PerplexityBot)\b/i;

type Access = 'pending' | 'ask' | 'allowed' | 'denied';

const accessAtom = atomWithStorage<Access>('copernicus.age', 'pending', {
  getItem(key) {
    if (crawler.test(navigator.userAgent)) return 'allowed';

    try {
      return getCookie(key) === 'allowed' ? 'allowed' : 'ask';
    } catch {
      return 'ask';
    }
  },
  setItem(key, value) {
    if (value !== 'allowed') return;

    try {
      setCookie(key, value, {
        path: '/',
        maxAge: 30 * 24 * 60 * 60,
        sameSite: 'lax',
        secure: location.protocol === 'https:'
      });
    } catch {
      /* The current page still works when cookies are blocked. */
    }
  },
  removeItem(key) {
    deleteCookie(key, { path: '/' });
  },
  subscribe(key, update) {
    const refresh = (event: PageTransitionEvent) => {
      if (event.persisted) update(this.getItem(key, 'pending'));
    };

    window.addEventListener('pageshow', refresh);

    return () => window.removeEventListener('pageshow', refresh);
  }
});

export default accessAtom;
