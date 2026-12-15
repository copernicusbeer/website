const pages = {
  venues: {},
  order: { photo: { src: '/images/ipa-formats.webp', alt: 'Photos.order' } },
  privacy: { next: 'cookies' },
  cookies: { next: 'privacy' },
  terms: { next: 'refunds' },
  refunds: { next: 'terms' },
  contact: {}
} as const;

export default pages;
