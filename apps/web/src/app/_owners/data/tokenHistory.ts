const tokenHistory: Record<
  number,
  readonly { date: string; transaction: string }[]
> = {
  '1': [
    {
      date: '2022-04-17',
      transaction:
        '0x39fe05a18071dbe30d9b01dc86268a5c17798131ffd843c63a7dcd94009e6b16'
    },
    {
      date: '2022-04-22',
      transaction:
        '0x513d229609824d177a5074580c962712ae33c2ce5fdcf9fed374bbe8d158d7de'
    }
  ],
  '2': [
    {
      date: '2022-04-17',
      transaction:
        '0x2eea77d0f60d98901f513737acb85db9bcae595be393f9178e77100450cf035a'
    },
    {
      date: '2022-04-22',
      transaction:
        '0xb6753f387a084daf9848687de3127f05f5a9c15a9dcf9828efa86f717a62d0f7'
    },
    {
      date: '2023-07-14',
      transaction:
        '0x466d3711b8164be080fa5937e22363b18688b2ce8d3337d0673e68a650a1e373'
    }
  ],
  '3': [
    {
      date: '2022-04-17',
      transaction:
        '0x98e55ad0e74ae68267792fe3f0d6e4dfe1380c2594a6ef975a2475938f23bca9'
    },
    {
      date: '2022-06-26',
      transaction:
        '0x6145f12bb78accfec21e7d64ea96599005f0240f694123d821c8c111162860da'
    }
  ],
  '4': [
    {
      date: '2022-04-17',
      transaction:
        '0xa767b8afa3b6f5c75ff144cfd51ed0e0ab95c89c129bf6d8396d217101800d4e'
    },
    {
      date: '2022-04-21',
      transaction:
        '0xb39f3167f9dcf837b60ebd95c2ad6683edc5a88e509de279b961628fd673dfd7'
    }
  ],
  '5': [
    {
      date: '2022-04-17',
      transaction:
        '0x1fdb18df3cc668d199183ea1b0f469477054fae28b41c974c84e1308c76ee0f5'
    },
    {
      date: '2022-04-22',
      transaction:
        '0xc572a71ea3072ebf591cb090f85ec521b4ba6a99eed93a06f6e831da5e175475'
    }
  ],
  '6': [
    {
      date: '2022-04-17',
      transaction:
        '0x380192f8e5dab4a7e84187ceef77efae51899178daa8c2d3d5ecb1f1979fe389'
    },
    {
      date: '2022-04-22',
      transaction:
        '0x7ceef758de543b67d4e32d21e20c20da42148996f6889e216c7c40a57f2eb135'
    }
  ],
  '7': [
    {
      date: '2022-04-17',
      transaction:
        '0x29b2d9f2cb2ec9ee9145b82ebdf34d1307f7c7529490fd7fda465bf725c3c7e6'
    },
    {
      date: '2022-04-22',
      transaction:
        '0xff9c6acb15355318900045cc4041358d824f583e5d0bc62e94c2d8ebda9d6552'
    },
    {
      date: '2023-07-20',
      transaction:
        '0x61f67e48f54e575d9071e379e8273d5ad42daabdc372c039db8b4a75d16fac73'
    }
  ],
  '8': [
    {
      date: '2022-04-17',
      transaction:
        '0x82b69f0fa573f9b8ec677e2383699d855b5fc563d64307122f569b01d9d242a0'
    },
    {
      date: '2022-04-23',
      transaction:
        '0x5e0d70911a0bdd70656c5c7ff805458135d32df6b44f6079c0b3e4b58498db11'
    }
  ],
  '9': [
    {
      date: '2022-04-17',
      transaction:
        '0xbe296112a2b6f66abb9e15a81cc7c5233bfcf4d85abc19e3e8442637b4b88443'
    },
    {
      date: '2022-04-30',
      transaction:
        '0x8f72a72d6725b60edeb8849fc7eef1c06a80d6532ebefaec06a98246939947e1'
    }
  ],
  '10': [
    {
      date: '2022-04-17',
      transaction:
        '0x847e85253913552dcb5452e6337ecd51076bcc3fe7e04c931b7941d71bbe2a85'
    },
    {
      date: '2022-04-22',
      transaction:
        '0x2fa225deab89b3d5c7e0445a8216ff31788430a8cd0f60851d6141ff91ece83a'
    }
  ],
  '11': [
    {
      date: '2022-04-17',
      transaction:
        '0x9094b96baa1e2338c11037767e39b1e89f89cfd346358ba9ff2fc886328e88d7'
    },
    {
      date: '2022-04-22',
      transaction:
        '0xc6ac095eb3b0bc3df18ec2b6a2bd0d539d00b563507cff7622c45967807db3f3'
    }
  ],
  '12': [
    {
      date: '2022-04-17',
      transaction:
        '0x5554db00273a5ec050998bd35129dc54db93c48e181c1800255ffafb26126e52'
    },
    {
      date: '2024-01-07',
      transaction:
        '0x2ec99873d221bea16e836946255f7d44b112360498825c2cddd7fdab605e9c22'
    }
  ],
  '13': [
    {
      date: '2022-04-17',
      transaction:
        '0x0f08e34ff13cd76a17cddcd8471af23fc305767ba42d676ccf8344ae6f82dada'
    },
    {
      date: '2022-05-17',
      transaction:
        '0x331f0b2b9092dd017b78ad5a509ae6c75036bdac31519d8535a151b144c3b7ca'
    },
    {
      date: '2022-05-19',
      transaction:
        '0x4e7608ae103dca52e412815eca8034b8796193c92d78e0d2db51b4db0e856e36'
    },
    {
      date: '2023-03-06',
      transaction:
        '0x47307ee169342e79a6433faa3f133c0b8744a9facdc2d17b2ac1bd4bbff66ced'
    }
  ],
  '15': [
    {
      date: '2022-04-17',
      transaction:
        '0x4eb694025e42907797c40683c6cf40a3e71f6b74038fd20dfc9170ca19e32a80'
    },
    {
      date: '2022-04-22',
      transaction:
        '0x40a77213fdc96b12b93004f78a4c87512fae74d1b39593fed1d43b4842a3dc9c'
    }
  ],
  '16': [
    {
      date: '2022-04-17',
      transaction:
        '0x57d792f6877861fb4d1a7b717cbe8c853733694ed7cc52b6f29bac846863bb4a'
    },
    {
      date: '2022-04-23',
      transaction:
        '0xe62645e26cac5e4a9c2dceb13f692c41b1d6f743977b23fb7638c99c05528a56'
    },
    {
      date: '2025-04-08',
      transaction:
        '0xd7e9e6444f92014f075e3665fc3b7ff76010b91e21e407ef697b817799d0210d'
    }
  ],
  '17': [
    {
      date: '2022-04-17',
      transaction:
        '0x703c5c118173387ed4719a32db6dbdcb36ac07b1ec7371913aa2fd6b823cbb4e'
    },
    {
      date: '2024-01-07',
      transaction:
        '0x9a9066f01e378cd55ef0bfef7b0d1c5570f8f5a4410cbc1f09f826416c12e120'
    }
  ],
  '18': [
    {
      date: '2022-04-17',
      transaction:
        '0xe68d3b8cfcebbddc1bb2e532bb014bd4c0e28b010bc004cbabd14f3dab55fe9a'
    },
    {
      date: '2022-05-14',
      transaction:
        '0xf6cbced261427e737992f3cb7633111ad6049ebdc8f434c5e72f19cbf879d038'
    }
  ],
  '19': [
    {
      date: '2022-04-17',
      transaction:
        '0x1ac5a1a7fe53f3d8f1f9cc0008d52befc958bffc60af96aadacd78ea536c1664'
    },
    {
      date: '2022-04-22',
      transaction:
        '0x52d3bb0b153f0d809f23a2ab7acc4ccc4c8d7609e2767de8c1ea46e008f67c09'
    }
  ],
  '20': [
    {
      date: '2022-04-17',
      transaction:
        '0xfdd531f33b932c0b4e3275d02dbffad5ac15e5fbf67b8618062263bb9a273fc2'
    },
    {
      date: '2022-04-22',
      transaction:
        '0x083c3bc38749c966f41cc4c6b13cd5b68ba6e6e72ac9ae8e724e8013cba0b30b'
    }
  ],
  '21': [
    {
      date: '2022-04-17',
      transaction:
        '0x37391a77699787a65dfce7e4da4128dc8b3be63d115d53ce1834a1d6b4c639b6'
    },
    {
      date: '2022-05-18',
      transaction:
        '0xe984ffb9bfdeb4bfd3971619faa88a99fccddb99b40a15ae82b7ef9331ca7bdc'
    }
  ],
  '22': [
    {
      date: '2022-04-17',
      transaction:
        '0x54996a3602b9f19a327decf0247d18effbc56c629d7d87b6be0b7e1909df2bca'
    },
    {
      date: '2022-04-21',
      transaction:
        '0x684920ba9009d8e8c6fca14042a53a5a61e26bbe94729b378ea676193f6ab686'
    },
    {
      date: '2022-05-11',
      transaction:
        '0xd45bea9ac826a66119920f9ad435bcaaf00837793ac4c96d9ddc0551c915561c'
    }
  ],
  '23': [
    {
      date: '2022-04-17',
      transaction:
        '0x2b1879894c6a105db481c48e5b370c358aa344f142c01263b2de2977e0fa5b5d'
    },
    {
      date: '2024-01-07',
      transaction:
        '0xd8dcf0f5109a7ea098a43db964c9e60e039ea62b8b35818f0db020f7c412c598'
    },
    {
      date: '2024-07-01',
      transaction:
        '0xdab06d983a5e6b4e6c54989bcc8efb1a37a274495158e68654dd73b9e84164f7'
    }
  ],
  '24': [
    {
      date: '2022-04-17',
      transaction:
        '0x55faace26b22632ee5da78130d03d125821d246db7c42103b9fa87be21b4df2f'
    },
    {
      date: '2023-03-06',
      transaction:
        '0x075c9ff7ada6038f45a97d03b28c3ef62d10c0152d0cdb2af9b473f16c06f270'
    }
  ],
  '25': [
    {
      date: '2022-04-17',
      transaction:
        '0x000c2ff252f0972865f684b549b3b9b9d0fa952e1053046a96db28aa9ac00421'
    },
    {
      date: '2022-04-22',
      transaction:
        '0x0793981cb964962edbe6d70e0f6b37c6d76b512c0856c70824b17f40c1c20b4c'
    }
  ]
};

export default tokenHistory;
