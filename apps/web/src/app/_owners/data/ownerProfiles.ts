import type LABEL_CODES from '@/app/_content/data/labelCodes';

interface Profile {
  name?: string;
  logo?: string;
}

const ownerProfiles: Record<
  (typeof LABEL_CODES)[number]['defaultOwner'],
  Profile
> = {
  1: {
    name: 'isitcopernicus.art',
    logo: '/images/owners/01.webp'
  },
  2: { name: 'byont', logo: '/images/owners/byont.svg' },
  3: {},
  4: {
    name: 'de Bitcoin Consultant',
    logo: '/images/owners/04.webp'
  },
  5: { name: 'Marco' },
  6: { name: 'Bas', logo: '/images/owners/06.webp' },
  7: { name: 'Mike' },
  8: { name: 'FLYCDR' },
  9: { name: 'PolyEsther', logo: '/images/owners/09.webp' },
  10: { name: 'Bart Bloemers' },
  11: { name: 'Bart Bloemers' },
  12: {},
  13: { name: 'three men' },
  14: { name: 'Hans Geldof' },
  15: {},
  16: {},
  17: { name: 'blockchain bird', logo: '/images/owners/17.webp' },
  18: { name: 'Hans Geldof' },
  19: { name: 'Batsy Royal' },
  20: { name: 'the new fork' },
  21: { name: 'OP.EN SPACE' },
  22: {},
  23: { name: 'Adam Ross' },
  24: {}
};

export default ownerProfiles;
