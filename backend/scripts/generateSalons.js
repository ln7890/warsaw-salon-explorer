const fs = require("fs");
const path = require("path");

const DISTRICTS = [
  "Śródmieście",
  "Mokotów",
  "Praga-Południe",
  "Wola",
  "Białołęka",
  "Bielany",
  "Ursynów",
  "Bemowo",
  "Targówek",
  "Ochota",
  "Żoliborz",
  "Praga-Północ",
  "Wilanów",
  "Ursus",
  "Rembertów",
];

const STREETS = {
  Śródmieście: [
    "Nowy Świat",
    "Marszałkowska",
    "Świętokrzyska",
    "Chmielna",
    "Złota",
  ],
  Mokotów: ["Puławska", "Niepodległości", "Wiśniowa", "Racławicka", "Odyńca"],
  "Praga-Południe": [
    "Grochowska",
    "Francuska",
    "Zwycięzców",
    "Brechta",
    "Wiatraczna",
  ],
  Wola: ["Wolska", "Kasprzaka", "Elekcyjna", "Młynarska", "Płocka"],
  Białołęka: [
    "Głębocka",
    "Mehoffera",
    "Skarbka z Gór",
    "Myśliwska",
    "Berensona",
  ],
  Bielany: ["Słowackiego", "Conrada", "Wólczyńska", "Reymonta", "Przy Agorze"],
  Ursynów: [
    "Komisji Edukacji Narodowej",
    "Pileckiego",
    "Rosoła",
    "Belgradzka",
    "Mangalia",
  ],
  Bemowo: [
    "Lazurowa",
    "Górczewska",
    "Batalionów Chłopskich",
    "Połczyńska",
    "Radiowa",
  ],
  Targówek: [
    "Radzymińska",
    "Pratulińska",
    "Kondratowicza",
    "Malborska",
    "Zamiejska",
  ],
  Ochota: ["Grójecka", "Szczęśliwicka", "Opaczewska", "Barska", "Kopińska"],
  Żoliborz: [
    "Mickiewicza",
    "Śmiała",
    "Powązkowska",
    "Krasińskiego",
    "Czarnieckiego",
  ],
  "Praga-Północ": [
    "Targowa",
    "Ząbkowska",
    "Brzeska",
    "Inżynierska",
    "11 Listopada",
  ],
  Wilanów: [
    "Wiertnicza",
    "Przyczółkowa",
    "Klimczaka",
    "Bruzdowa",
    "Gubinowska",
  ],
  Ursus: [
    "Posag 7 Panien",
    "Regulska",
    "Orląt Lwowskich",
    "Herbu Janina",
    "Traktorzystów",
  ],
  Rembertów: [
    "Marsa",
    "Plutonu Torpedy",
    "Chełmżyńska",
    "Komandosów",
    "Zachodnia",
  ],
};

const SERVICES_POOL = [
  "Haircut",
  "Coloring",
  "Highlights",
  "Balayage",
  "Keratin Treatment",
  "Hair Extensions",
  "Blow Dry",
  "Manicure",
  "Pedicure",
  "Gel Nails",
  "Acrylic Nails",
  "Eyebrow Shaping",
  "Eyelash Extensions",
  "Waxing",
  "Facial",
  "Makeup",
  "Beard Trim",
  "Hair Mask",
  "Scalp Treatment",
  "Toning",
];

const PRICE_RANGES = ["$", "$$", "$$$"];

const NAME_PREFIXES = [
  "Studio",
  "Salon",
  "Hair",
  "Beauty",
  "Atelier",
  "Art",
  "Club",
  "Look",
  "Style",
  "Glam",
];
const NAME_WORDS = [
  "Gold",
  "Rose",
  "Luna",
  "Vera",
  "Nova",
  "Lux",
  "Chic",
  "Pure",
  "Vibe",
  "Glow",
  "Bella",
  "Moda",
  "Bloom",
  "Zen",
  "Aura",
  "Lace",
  "Pearl",
  "Silk",
  "Bliss",
  "Muse",
  "Elite",
  "Curve",
  "Bold",
  "Flair",
  "Sleek",
  "Luxe",
  "Urban",
  "Fresh",
  "Shine",
  "Vivid",
  "Aria",
  "Ivy",
  "Celeste",
  "Opal",
  "Amber",
  "Jade",
  "Ruby",
  "Coral",
  "Dune",
  "Echo",
  "Halo",
  "Kali",
  "Mira",
  "Noor",
  "Orla",
  "Pixi",
  "Quinn",
  "Raya",
  "Sage",
  "Tara",
];

function rnd(min, max) {
  return Math.random() * (max - min) + min;
}
function rndInt(min, max) {
  return Math.floor(rnd(min, max + 1));
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function pickN(arr, n) {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, n);
}

const usedNames = new Set();
function uniqueName() {
  let attempts = 0;
  while (attempts++ < 50) {
    const name = `${pick(NAME_PREFIXES)} ${pick(NAME_WORDS)}`;
    if (!usedNames.has(name)) {
      usedNames.add(name);
      return name;
    }
  }
  return `Salon ${usedNames.size + 1}`;
}

function generatePhone() {
  const prefix = pick([
    "48",
    "500",
    "501",
    "502",
    "503",
    "504",
    "505",
    "600",
    "601",
    "602",
  ]);
  const rest = String(Math.floor(Math.random() * 9000000) + 1000000);
  return `+48 ${prefix} ${rest.slice(0, 3)} ${rest.slice(3, 6)}`;
}

function generateWebsite(name) {
  if (Math.random() < 0.55) {
    const slug = name
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/[^a-z]/g, "");
    return `https://www.${slug}.pl`;
  }
  return null;
}

const salons = [];
let id = 1;

for (const district of DISTRICTS) {
  const streets = STREETS[district];
  const count = rndInt(6, 9);
  for (let i = 0; i < count; i++) {
    const name = uniqueName();
    const street = pick(streets);
    const houseNum = rndInt(1, 120);
    const address = `ul. ${street} ${houseNum}, Warsaw`;
    const rating = parseFloat(rnd(3.4, 5.0).toFixed(1));
    const reviewCount = rndInt(4, 480);
    const priceRange = pick(PRICE_RANGES);
    const services = pickN(SERVICES_POOL, rndInt(3, 8));

    salons.push({
      id: id++,
      name,
      address,
      district,
      phone: generatePhone(),
      website: generateWebsite(name),
      services,
      priceRange,
      rating,
      reviewCount,
    });
  }
}

const outPath = path.join(__dirname, "../data/salons.json");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(salons, null, 2));
console.log(`Generated ${salons.length} salons → ${outPath}`);
