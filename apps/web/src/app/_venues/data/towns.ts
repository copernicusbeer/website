interface Venue {
  name: string;
  shortName?: string;
  address: string;
  website: string;
  x: number;
  y: number;
}

interface Town {
  name: string;
  x: number;
  y: number;
  streets: [string, number, number, number][];
  venues: Venue[];
}

/** Marker positions in percent of the national and local maps. */
const towns: Town[] = [
  {
    name: 'Amsterdam',
    streets: [
      ['Nassaukade', 40, 53, 76],
      ['Prins Hendrikkade', 74, 46, 42]
    ],
    x: 40.62,
    y: 42.24,
    venues: [
      {
        name: 'R. de Rosa',
        address: 'Boomstraat 41, 1015 LB',
        website: 'https://rderosa.bar/',
        x: 49.16,
        y: 36.7
      },
      {
        name: 'MINA Gallery',
        address: 'Weteringschans 69, 1017 RX',
        website: 'https://minagallery.nl/',
        x: 50.84,
        y: 68.67
      }
    ]
  },
  {
    name: 'Arnhem',
    streets: [
      ['Beekstraat', 76, 67, 57],
      ['Ketelstraat', 22, 47, -19]
    ],
    x: 61.47,
    y: 55.19,
    venues: [
      {
        name: 'De Hoppenaar',
        address: 'Beekstraat 113, 6811 DZ',
        website: 'https://www.hoppenaar.nl/',
        x: 61.63,
        y: 47.75
      },
      {
        name: 'Proeflokaal De Hoppenaar',
        shortName: 'Proeflokaal',
        address: 'Zwanenstraat 4, 6811 DD',
        website: 'https://www.hoppenaar.nl/pages/ons-proeflokaal',
        x: 38.37,
        y: 52.25
      }
    ]
  },
  {
    name: 'Winterswijk',
    streets: [
      ['Torenstraat', 22, 47, 39],
      ['Misterstraat', 22, 66, -30],
      ['Wheme', 76, 65, -77]
    ],
    x: 77.94,
    y: 55.52,
    venues: [
      {
        name: 'Ristorante Villaggio',
        shortName: 'Villaggio',
        address: 'Markt 30, 7101 DB',
        website: 'https://ristorantevillaggio.nl/',
        x: 58.49,
        y: 59.81
      },
      {
        name: 'Gelateria Talamini',
        shortName: 'Talamini',
        address: 'Markt 15, 7101 DA',
        website: 'https://www.talaminiwinterswijk.nl/',
        x: 41.51,
        y: 40.19
      }
    ]
  }
];

export default towns;
