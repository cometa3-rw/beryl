export const assets = {
  "veil-deflection": {
    "src": "./a/e/0/4/b/6/a/d/4/2/3e80d84a.svg",
    "alt": "単一のビットから展開した斜めのシールドで、接近方向を逸らす模式図。"
  },
  "ruvy-avatar": {
    "src": "./a/c/1/f/2/0/8/b/d/4/c3e75b10.svg",
    "alt": "ルヴィー"
  }
};

export const records = [
  {
    "id": "prologue",
    "category": "world",
    "title": "未観測の世界"
  },
  {
    "id": "planetary-survey",
    "category": "world",
    "title": "PLANETARY SURVEYOR"
  },
  {
    "id": "academy",
    "category": "world",
    "title": "ACADEMY"
  },
  {
    "id": "previous-world",
    "category": "world",
    "title": "PREVIOUS WORLD"
  },
  {
    "id": "kanato",
    "category": "world",
    "title": "KANATO",
    "minLevel": 1
  },
  {
    "id": "akatoki",
    "category": "characters",
    "title": "AKATOKI",
    "groups": [
      "KANATO",
      "ACADEMY"
    ],
    "labels": [
      "lead"
    ]
  },
  {
    "id": "ruvy",
    "category": "characters",
    "title": "RUVY",
    "groups": [
      "KANATO",
      "ACADEMY"
    ],
    "labels": [
      "lead"
    ]
  },
  {
    "id": "veridian",
    "category": "world",
    "title": "VERIDIAN"
  },
  {
    "id": "v-frame",
    "category": "equipment",
    "title": "V-FRAME"
  },
  {
    "id": "veil",
    "category": "equipment",
    "title": "VEIL"
  },
  {
    "id": "magic",
    "title": "MAGIC",
    "minLevel": 1
  },
  {
    "id": "kanato-creature",
    "category": "creatures",
    "title": "CR-0001",
    "minLevel": 1
  },
  {
    "id": "vista",
    "category": "equipment",
    "title": "VISTA"
  },
  {
    "id": "bern",
    "category": "characters",
    "title": "BERN",
    "minLevel": 1,
    "labels": [
      "kanato"
    ]
  },
  {
    "id": "marta",
    "category": "characters",
    "title": "MARTA",
    "minLevel": 1,
    "labels": [
      "kanato"
    ]
  },
  {
    "id": "kyle",
    "category": "characters",
    "title": "KYLE",
    "minLevel": 1,
    "labels": [
      "kanato",
      "students",
      "lead"
    ],
    "leadLevel": 2
  },
  {
    "id": "glen",
    "category": "characters",
    "title": "GLEN",
    "minLevel": 1,
    "labels": [
      "kanato"
    ]
  },
  {
    "id": "nora",
    "category": "characters",
    "title": "NORA",
    "minLevel": 1,
    "labels": [
      "kanato"
    ]
  }
];

export const demos = [];

export const recordPaths = {
  "prologue": "./a/b/8/2/6/d/f/1/c/8/b91c9b5e.json",
  "planetary-survey": "./a/8/f/e/4/2/d/0/e/f/bef94490.json",
  "academy": "./a/2/9/6/f/b/5/e/6/5/70d37e29.json",
  "previous-world": "./a/d/1/2/2/c/4/8/b/a/a642157d.json",
  "kanato": "./a/3/d/e/7/1/f/f/8/7/dbef7c3a.json",
  "akatoki": "./a/0/2/a/5/9/3/c/0/e/d1c6c7b6.json",
  "ruvy": "./a/5/8/a/5/b/5/a/d/5/fb9c2e24.json",
  "veridian": "./a/8/c/b/0/d/1/e/b/2/6da8f190.json",
  "v-frame": "./a/9/4/2/6/0/1/5/2/9/5b0c59a2.json",
  "veil": "./a/6/e/4/3/d/f/d/f/1/27ea5880.json",
  "magic": "./a/c/5/4/6/8/5/6/6/e/3b0312b2.json",
  "kanato-creature": "./a/4/3/f/0/0/a/8/f/a/1f43aa65.json",
  "vista": "./a/3/e/a/1/d/8/a/f/f/a877bcd9.json",
  "bern": "./a/6/0/2/f/0/4/3/3/d/157359ff.json",
  "marta": "./a/0/0/5/6/f/8/2/d/d/731c9758.json",
  "kyle": "./a/4/c/e/1/e/f/6/7/9/742cd1c2.json",
  "glen": "./a/6/7/b/8/a/4/a/b/a/e0f0f11e.json",
  "nora": "./a/d/c/6/d/7/5/e/d/2/41d7eefa.json"
};

// L1: through the prologue.
const prologueGrants = {
  'group/new-world': 1,
  'group/regions': 1,
  'group/creatures': 1,
  prologue: 1,
  'planetary-survey': 1,
  kanato: 1,
  akatoki: 1,
  ruvy: 1,
  'v-frame': 1,
  veil: 1,
  magic: 1,
  'kanato-creature': 1,
  vista: 1,
  bern: 1,
  marta: 1,
  kyle: 1,
  glen: 1,
  nora: 1,
};



export const codes = new Map([

  ['19b30372c59cdb2b762921ad8c8a518d7474ed9cc5e6b7085bef1865b618d282', prologueGrants],

]);
