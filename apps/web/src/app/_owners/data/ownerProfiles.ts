import type LABEL_CODES from '@/app/_content/data/labelCodes';

interface Profile {
  name?: string;
  logo?: string;
  token: number;
}

const ownerProfiles: Record<
  (typeof LABEL_CODES)[number]['defaultOwner'],
  Profile
> = {
  1: {
    token: 1,
    name: 'isitcopernicus.art',
    logo: '/images/owners/01.webp'
  },
  2: { token: 2, name: 'byont', logo: '/images/owners/byont.svg' },
  3: { token: 3 },
  4: {
    token: 4,
    name: 'de Bitcoin Consultant',
    logo: '/images/owners/04.webp'
  },
  5: { token: 5, name: 'Marco' },
  6: { token: 6, name: 'Bas', logo: '/images/owners/06.webp' },
  7: { token: 7, name: 'Mike' },
  8: { token: 8, name: 'FLYCDR' },
  9: { token: 9, name: 'PolyEsther', logo: '/images/owners/09.webp' },
  10: { token: 10, name: 'Bart Bloemers' },
  11: { token: 11, name: 'Bart Bloemers' },
  12: { token: 12 },
  13: { token: 13, name: 'three men' },
  14: { token: 15, name: 'Hans Geldof' },
  15: { token: 16 },
  16: { token: 17 },
  17: { token: 18, name: 'blockchain bird', logo: '/images/owners/17.webp' },
  18: { token: 19, name: 'Hans Geldof' },
  19: { token: 20, name: 'Batsy Royal' },
  20: { token: 21, name: 'the new fork' },
  21: { token: 22, name: 'OP.EN SPACE' },
  22: { token: 23 },
  23: { token: 24, name: 'Adam Ross' },
  24: { token: 25 }
};

export default ownerProfiles;
