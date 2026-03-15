const express = require('express');
const fs = require('fs/promises');
const fsSync = require('fs');
const path = require('path');
const crypto = require('crypto');

function loadLocalEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fsSync.existsSync(envPath)) return;

  const raw = fsSync.readFileSync(envPath, 'utf8');
  raw.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;

    const eqIndex = trimmed.indexOf('=');
    if (eqIndex <= 0) return;

    const key = trimmed.slice(0, eqIndex).trim();
    if (!/^[A-Z_][A-Z0-9_]*$/.test(key)) return;
    if (Object.prototype.hasOwnProperty.call(process.env, key)) return;

    let value = trimmed.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith('\'') && value.endsWith('\''))
    ) {
      value = value.slice(1, -1);
    }

    process.env[key] = value;
  });
}

loadLocalEnv();

function normalizeApiKey(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  if (/^(YOUR_|PASTE_|REPLACE_)/i.test(raw)) return '';
  if (/^(YOUR|PASTE|REPLACE)\b/i.test(raw)) return '';
  return raw;
}

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || 'gokul';
const GOOGLE_CLIENT_ID = String(process.env.GOOGLE_CLIENT_ID || '').trim();
const TWILIO_ACCOUNT_SID = String(process.env.TWILIO_ACCOUNT_SID || '').trim();
const TWILIO_AUTH_TOKEN = String(process.env.TWILIO_AUTH_TOKEN || '').trim();
const TWILIO_VERIFY_SERVICE_SID = String(process.env.TWILIO_VERIFY_SERVICE_SID || '').trim();
const DATA_GOV_API_KEY = normalizeApiKey(process.env.DATA_GOV_API_KEY);
const DATA_GOV_RESOURCE_ID = String(
  process.env.DATA_GOV_RESOURCE_ID || '9ef84268-d588-465a-a308-a864a43d0070'
).trim();
const LIVE_PRICE_CACHE_TTL_MS = clamp(
  Number(process.env.LIVE_PRICE_CACHE_TTL_MS) || (1000 * 60 * 15),
  1000 * 30,
  1000 * 60 * 60
);

const dataDir = path.join(__dirname, 'data');
const publicDir = path.join(__dirname, 'public');
const FARMER_USERS_FILE = 'farmerUsers.json';
const FARMER_SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;
const OTP_TTL_MS = 1000 * 60 * 5;
const farmerSessions = new Map();
const mobileOtpStore = new Map();
const livePriceCache = {
  generatedAt: '',
  source: 'none',
  warning: '',
  rows: [],
  fetchedAt: 0
};
const hasTwilioVerify =
  Boolean(TWILIO_ACCOUNT_SID) &&
  Boolean(TWILIO_AUTH_TOKEN) &&
  Boolean(TWILIO_VERIFY_SERVICE_SID);

app.use(express.json({ limit: '2mb' }));
app.use(express.static(publicDir));

async function readJson(fileName) {
  const filePath = path.join(dataDir, fileName);
  const raw = await fs.readFile(filePath, 'utf8');
  return JSON.parse(raw);
}

async function writeJson(fileName, data) {
  const filePath = path.join(dataDir, fileName);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

function toNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

function normalize(value) {
  return String(value || '').toLowerCase().trim();
}

const REMOTE_IMAGE_CACHE_TTL_MS = 1000 * 60 * 60 * 24;
const remoteImageCache = new Map();

const LOCAL_CROP_IMAGE_MAP = {
  paddy: '/images/paddy.jpg',
  rice: '/images/rice.jpg',
  paddyrice: '/images/rice.jpg',
  tomato: '/images/tomato.jpg',
  onion: '/images/onion.jpg',
  banana: '/images/banana.jpg',
  sugarcane: '/images/sugarcane.jpg',
  cotton: '/images/cotton.jpg',
  groundnut: '/images/groundnut.jpg',
  avocado: '/images/avocado.jpg',
  mango: '/images/mango.jpg',
  guava: '/images/guava.jpg',
  turmeric: '/images/turmeric.jpg',
  coconut: '/images/coconut.jpg',
  chilli: '/images/chilli.jpg',
  brinjal: '/images/brinjal.jpg',
  drumstick: '/images/drumstick.jpg'
};

const CROP_WIKI_TITLE_ALIASES = {
  cumbu: 'Pearl millet',
  thinai: 'Foxtail millet',
  ragi: 'Finger millet',
  ladiesfinger: 'Okra',
  capsicum: 'Bell pepper',
  bottlegourd: 'Calabash',
  bittergourd: 'Bitter melon',
  snakegourd: 'Snake gourd',
  brinjal: 'Eggplant',
  blackgram: 'Vigna mungo',
  greengram: 'Mung bean',
  redgram: 'Pigeon pea',
  orange: 'Orange (fruit)',
  sweetorange: 'Orange (fruit)',
  muskmelon: 'Cucumis melo',
  cantaloupe: 'Cucumis melo',
  copra: 'Copra',
  sapota: 'Sapodilla',
  amla: 'Phyllanthus emblica'
};

const DISTRICT_WIKI_TITLE_ALIASES = {
  ariyalur: 'Ariyalur district',
  chengalpattu: 'Chengalpattu district',
  chennai: 'Chennai district',
  coimbatore: 'Coimbatore district',
  coimabatore: 'Coimbatore district',
  cuddalore: 'Cuddalore district',
  dharmapuri: 'Dharmapuri district',
  dindigul: 'Dindigul district',
  erode: 'Erode district',
  kallakurichi: 'Kallakurichi district',
  kanchipuram: 'Kanchipuram district',
  kanyakumari: 'Kanyakumari district',
  kanniyakumari: 'Kanyakumari district',
  karur: 'Karur district',
  krishnagiri: 'Krishnagiri district',
  madurai: 'Madurai district',
  mayiladuthurai: 'Mayiladuthurai district',
  nagapattinam: 'Nagapattinam district',
  namakkal: 'Namakkal district',
  nilgiris: 'Nilgiris district',
  nilgiri: 'Nilgiris district',
  perambalur: 'Perambalur district',
  pudukkottai: 'Pudukkottai district',
  ramanathapuram: 'Ramanathapuram district',
  ranipet: 'Ranipet district',
  salem: 'Salem district',
  sivaganga: 'Sivaganga district',
  sivagangai: 'Sivaganga district',
  tenkasi: 'Tenkasi district',
  thanjavur: 'Thanjavur district',
  theni: 'Theni district',
  thoothukudi: 'Thoothukudi district',
  tuticorin: 'Thoothukudi district',
  tiruchirappalli: 'Tiruchirappalli district',
  trichy: 'Tiruchirappalli district',
  tirunelveli: 'Tirunelveli district',
  tirupathur: 'Tirupathur district',
  tiruppur: 'Tiruppur district',
  tiruvallur: 'Tiruvallur district',
  tiruvannamalai: 'Tiruvannamalai district',
  tiruvarur: 'Tiruvarur district',
  vellore: 'Vellore district',
  villupuram: 'Viluppuram district',
  viluppuram: 'Viluppuram district',
  virudhunagar: 'Virudhunagar district'
};

const DISTRICT_WIKI_FILE_ALIASES = {
  tiruvallur: 'File:Tiruvallur District.JPG',
  virudhunagar: 'File:Relief Features in Virudhunagar District.png'
};

function normalizeLetters(value) {
  return normalize(value).replace(/[^a-z]/g, '');
}

function localCropImageForName(name) {
  const key = normalize(name).replace(/\s+/g, '');
  return LOCAL_CROP_IMAGE_MAP[key] || '/images/default.jpg';
}

function imageForName(name) {
  const localImage = localCropImageForName(name);
  if (localImage !== '/images/default.jpg') return localImage;

  const queryName = String(name || '').trim();
  if (!queryName) return '/images/default.jpg';
  return `/api/media/crop-image?name=${encodeURIComponent(queryName)}`;
}

function getCachedRemoteImage(cacheKey) {
  const cached = remoteImageCache.get(cacheKey);
  if (!cached) return '';
  if (cached.expiresAt <= Date.now()) {
    remoteImageCache.delete(cacheKey);
    return '';
  }
  return cached.url;
}

function setCachedRemoteImage(cacheKey, url) {
  remoteImageCache.set(cacheKey, {
    url,
    expiresAt: Date.now() + REMOTE_IMAGE_CACHE_TTL_MS
  });
}

async function fetchWikipediaThumbnail(title) {
  const cleanedTitle = String(title || '').trim();
  if (!cleanedTitle) return '';
  const cacheKey = `wiki:${normalize(cleanedTitle)}`;
  const cached = getCachedRemoteImage(cacheKey);
  if (cached) return cached;

  const endpoint = new URL('https://en.wikipedia.org/w/api.php');
  endpoint.searchParams.set('action', 'query');
  endpoint.searchParams.set('format', 'json');
  endpoint.searchParams.set('prop', 'pageimages');
  endpoint.searchParams.set('piprop', 'thumbnail');
  endpoint.searchParams.set('pithumbsize', '1200');
  endpoint.searchParams.set('redirects', '1');
  endpoint.searchParams.set('titles', cleanedTitle);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(endpoint, {
      signal: controller.signal,
      headers: { 'User-Agent': 'UzhavarBridge/1.0 (+https://github.com/gokultgb475-lgtm/Farmer-Ai)' }
    });
    if (!response.ok) return '';

    const payload = await response.json();
    const pages = payload?.query?.pages || {};
    const firstPage = Object.values(pages)[0];
    const url = String(firstPage?.thumbnail?.source || '').trim();
    if (!url) return '';

    setCachedRemoteImage(cacheKey, url);
    return url;
  } catch {
    return '';
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchWikipediaFileImage(fileTitle) {
  const rawTitle = String(fileTitle || '').trim();
  if (!rawTitle) return '';
  const normalizedTitle = rawTitle.startsWith('File:') ? rawTitle : `File:${rawTitle}`;
  const cacheKey = `wiki-file:${normalize(normalizedTitle)}`;
  const cached = getCachedRemoteImage(cacheKey);
  if (cached) return cached;

  const endpoint = new URL('https://en.wikipedia.org/w/api.php');
  endpoint.searchParams.set('action', 'query');
  endpoint.searchParams.set('format', 'json');
  endpoint.searchParams.set('prop', 'imageinfo');
  endpoint.searchParams.set('iiprop', 'url');
  endpoint.searchParams.set('titles', normalizedTitle);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(endpoint, {
      signal: controller.signal,
      headers: { 'User-Agent': 'UzhavarBridge/1.0 (+https://github.com/gokultgb475-lgtm/Farmer-Ai)' }
    });
    if (!response.ok) return '';

    const payload = await response.json();
    const pages = payload?.query?.pages || {};
    const firstPage = Object.values(pages)[0];
    const url = String(firstPage?.imageinfo?.[0]?.url || '').trim();
    if (!url) return '';

    setCachedRemoteImage(cacheKey, url);
    return url;
  } catch {
    return '';
  } finally {
    clearTimeout(timeout);
  }
}

async function resolveFirstWikipediaThumbnail(candidates = []) {
  for (const candidate of candidates) {
    const title = String(candidate || '').trim();
    if (!title) continue;
    // eslint-disable-next-line no-await-in-loop
    const thumb = await fetchWikipediaThumbnail(title);
    if (thumb) return thumb;
  }
  return '';
}

async function resolveCropImageUrl(name) {
  const raw = String(name || '').trim();
  if (!raw) return '/images/default.jpg';

  const local = localCropImageForName(raw);
  if (local !== '/images/default.jpg') return local;

  const key = normalize(raw).replace(/\s+/g, '');
  const aliasTitle = CROP_WIKI_TITLE_ALIASES[key] || '';
  const titleCase = raw
    .split(/\s+/)
    .map((token) => token ? token[0].toUpperCase() + token.slice(1).toLowerCase() : '')
    .join(' ');

  const thumbnail = await resolveFirstWikipediaThumbnail([
    aliasTitle,
    titleCase,
    `${titleCase} plant`,
    `${titleCase} crop`
  ]);
  return thumbnail || '/images/default.jpg';
}

async function resolveDistrictImageUrl(district, city = '') {
  const districtName = String(district || '').trim();
  const cityName = String(city || '').trim();
  if (!districtName && !cityName) return '/images/default.jpg';

  const normalizedDistrict = normalizeLetters(districtName);
  const aliasTitle = DISTRICT_WIKI_TITLE_ALIASES[normalizedDistrict] || '';
  const districtTitle = districtName ? `${toTitleCase(districtName)} district` : '';

  // First try strict district page titles so each district keeps its own image.
  const strictDistrictThumbnail = await resolveFirstWikipediaThumbnail([
    aliasTitle,
    districtTitle
  ]);
  if (strictDistrictThumbnail) return strictDistrictThumbnail;

  const districtFileAlias = DISTRICT_WIKI_FILE_ALIASES[normalizedDistrict] || '';
  if (districtFileAlias) {
    const districtFileImage = await fetchWikipediaFileImage(districtFileAlias);
    if (districtFileImage) return districtFileImage;
  }

  const contextualThumbnail = await resolveFirstWikipediaThumbnail([
    districtName ? `${toTitleCase(districtName)}, Tamil Nadu` : '',
    cityName ? `${toTitleCase(cityName)}, Tamil Nadu` : '',
    cityName ? toTitleCase(cityName) : ''
  ]);

  return contextualThumbnail || '/images/default.jpg';
}

const TAMIL_NADU_DISTRICT_MARKETS = [
  { district: 'Ariyalur', city: 'Ariyalur', market: 'Ariyalur Regulated Market' },
  { district: 'Chengalpattu', city: 'Chengalpattu', market: 'Guduvanchery Farmers Market' },
  { district: 'Chennai', city: 'Chennai', market: 'Koyambedu Wholesale Market' },
  { district: 'Coimbatore', city: 'Coimbatore', market: 'Mettupalayam Agro Market' },
  { district: 'Cuddalore', city: 'Cuddalore', market: 'Panruti Market Yard' },
  { district: 'Dharmapuri', city: 'Dharmapuri', market: 'Palacode Regulated Market' },
  { district: 'Dindigul', city: 'Dindigul', market: 'Oddanchatram Vegetable Market' },
  { district: 'Erode', city: 'Erode', market: 'Erode Turmeric Complex' },
  { district: 'Kallakurichi', city: 'Kallakurichi', market: 'Kallakurichi Mandi' },
  { district: 'Kanchipuram', city: 'Kanchipuram', market: 'Uthiramerur Crop Market' },
  { district: 'Kanyakumari', city: 'Nagercoil', market: 'Nagercoil Farmers Market' },
  { district: 'Karur', city: 'Karur', market: 'Karur Vegetable Market' },
  { district: 'Krishnagiri', city: 'Hosur', market: 'Krishnagiri Fruit Terminal' },
  { district: 'Madurai', city: 'Madurai', market: 'Mattuthavani Market' },
  { district: 'Mayiladuthurai', city: 'Mayiladuthurai', market: 'Mayiladuthurai Mandi' },
  { district: 'Nagapattinam', city: 'Nagapattinam', market: 'Nagapattinam Rice Exchange' },
  { district: 'Namakkal', city: 'Namakkal', market: 'Namakkal Commodity Yard' },
  { district: 'Nilgiris', city: 'Udhagamandalam', market: 'Ooty Hill Produce Market' },
  { district: 'Perambalur', city: 'Perambalur', market: 'Perambalur Crop Market' },
  { district: 'Pudukkottai', city: 'Pudukkottai', market: 'Pudukkottai Groundnut Market' },
  { district: 'Ramanathapuram', city: 'Paramakudi', market: 'Paramakudi Agri Yard' },
  { district: 'Ranipet', city: 'Arakkonam', market: 'Arakkonam Farmers Market' },
  { district: 'Salem', city: 'Salem', market: 'Salem Agro Market' },
  { district: 'Sivaganga', city: 'Karaikudi', market: 'Karaikudi Regulated Market' },
  { district: 'Tenkasi', city: 'Tenkasi', market: 'Tenkasi Farmers Market' },
  { district: 'Thanjavur', city: 'Thanjavur', market: 'Thanjavur Grain Hub' },
  { district: 'Theni', city: 'Theni', market: 'Cumbum Valley Market' },
  { district: 'Thoothukudi', city: 'Tuticorin', market: 'Tuticorin Cotton Market' },
  { district: 'Tiruchirappalli', city: 'Trichy', market: 'Trichy Grain Market' },
  { district: 'Tirunelveli', city: 'Tirunelveli', market: 'Tirunelveli Central Market' },
  { district: 'Tirupathur', city: 'Tirupathur', market: 'Tirupathur Mandi' },
  { district: 'Tiruppur', city: 'Tiruppur', market: 'Udumalpet Coconut Market' },
  { district: 'Tiruvallur', city: 'Ponneri', market: 'Ponneri Farmers Yard' },
  { district: 'Tiruvannamalai', city: 'Tiruvannamalai', market: 'Tiruvannamalai Regulated Market' },
  { district: 'Tiruvarur', city: 'Tiruvarur', market: 'Tiruvarur Rice Market' },
  { district: 'Vellore', city: 'Vellore', market: 'Vellore Vegetable Market' },
  { district: 'Viluppuram', city: 'Viluppuram', market: 'Viluppuram Agri Market' },
  { district: 'Virudhunagar', city: 'Rajapalayam', market: 'Rajapalayam Crop Yard' }
];

const TN_LIVE_PRICE_CATALOG = [
  { name: 'Paddy', category: 'Crop', basePrice: 29.0 },
  { name: 'Rice', category: 'Crop', basePrice: 46.0 },
  { name: 'Wheat', category: 'Crop', basePrice: 32.0 },
  { name: 'Maize', category: 'Crop', basePrice: 27.0 },
  { name: 'Ragi', category: 'Crop', basePrice: 34.0 },
  { name: 'Cumbu', category: 'Crop', basePrice: 30.0 },
  { name: 'Thinai', category: 'Crop', basePrice: 66.0 },
  { name: 'Groundnut', category: 'Crop', basePrice: 63.0 },
  { name: 'Sugarcane', category: 'Crop', basePrice: 6.0 },
  { name: 'Cotton', category: 'Crop', basePrice: 72.0 },
  { name: 'Coconut', category: 'Crop', basePrice: 46.0 },
  { name: 'Turmeric', category: 'Crop', basePrice: 122.0 },
  { name: 'Chilli', category: 'Crop', basePrice: 136.0 },
  { name: 'Black Gram', category: 'Crop', basePrice: 92.0 },
  { name: 'Green Gram', category: 'Crop', basePrice: 108.0 },
  { name: 'Red Gram', category: 'Crop', basePrice: 132.0 },
  { name: 'Sesame', category: 'Crop', basePrice: 148.0 },
  { name: 'Copra', category: 'Crop', basePrice: 118.0 },

  { name: 'Tomato', category: 'Vegetable', basePrice: 26.0 },
  { name: 'Onion', category: 'Vegetable', basePrice: 36.0 },
  { name: 'Potato', category: 'Vegetable', basePrice: 29.0 },
  { name: 'Brinjal', category: 'Vegetable', basePrice: 33.0 },
  { name: 'Drumstick', category: 'Vegetable', basePrice: 58.0 },
  { name: 'Carrot', category: 'Vegetable', basePrice: 42.0 },
  { name: 'Cabbage', category: 'Vegetable', basePrice: 28.0 },
  { name: 'Cauliflower', category: 'Vegetable', basePrice: 34.0 },
  { name: 'Ladies Finger', category: 'Vegetable', basePrice: 41.0 },
  { name: 'Beans', category: 'Vegetable', basePrice: 52.0 },
  { name: 'Bottle Gourd', category: 'Vegetable', basePrice: 31.0 },
  { name: 'Radish', category: 'Vegetable', basePrice: 27.0 },
  { name: 'Bitter Gourd', category: 'Vegetable', basePrice: 48.0 },
  { name: 'Snake Gourd', category: 'Vegetable', basePrice: 44.0 },
  { name: 'Cucumber', category: 'Vegetable', basePrice: 26.0 },
  { name: 'Beetroot', category: 'Vegetable', basePrice: 36.0 },
  { name: 'Pumpkin', category: 'Vegetable', basePrice: 29.0 },
  { name: 'Capsicum', category: 'Vegetable', basePrice: 68.0 },

  { name: 'Banana', category: 'Fruit', basePrice: 34.0 },
  { name: 'Mango', category: 'Fruit', basePrice: 94.0 },
  { name: 'Guava', category: 'Fruit', basePrice: 68.0 },
  { name: 'Papaya', category: 'Fruit', basePrice: 38.0 },
  { name: 'Pineapple', category: 'Fruit', basePrice: 52.0 },
  { name: 'Pomegranate', category: 'Fruit', basePrice: 124.0 },
  { name: 'Watermelon', category: 'Fruit', basePrice: 24.0 },
  { name: 'Grapes', category: 'Fruit', basePrice: 92.0 },
  { name: 'Orange', category: 'Fruit', basePrice: 86.0 },
  { name: 'Sapota', category: 'Fruit', basePrice: 58.0 },
  { name: 'Jackfruit', category: 'Fruit', basePrice: 62.0 },
  { name: 'Lemon', category: 'Fruit', basePrice: 72.0 },
  { name: 'Amla', category: 'Fruit', basePrice: 75.0 },
  { name: 'Avocado', category: 'Fruit', basePrice: 170.0 },
  { name: 'Muskmelon', category: 'Fruit', basePrice: 42.0 },
  { name: 'Apple', category: 'Fruit', basePrice: 185.0 }
];

function deterministicHash(value) {
  const text = String(value || '');
  let hash = 0;
  for (let index = 0; index < text.length; index += 1) {
    hash = ((hash * 31) + text.charCodeAt(index)) >>> 0;
  }
  return hash;
}

function roundPrice(value) {
  return Math.round(Number(value) * 100) / 100;
}

function safeText(value) {
  return String(value || '').trim();
}

function toTitleCase(value) {
  return safeText(value)
    .toLowerCase()
    .split(/\s+/)
    .map((token) => token ? token[0].toUpperCase() + token.slice(1) : '')
    .join(' ');
}

function parseMarketDateToTimestamp(value) {
  const raw = safeText(value);
  if (!raw) return null;

  const slashMatch = raw.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})$/);
  if (slashMatch) {
    const day = Number(slashMatch[1]);
    const month = Number(slashMatch[2]);
    const year = Number(slashMatch[3].length === 2 ? `20${slashMatch[3]}` : slashMatch[3]);
    const timestamp = Date.UTC(year, month - 1, day);
    return Number.isFinite(timestamp) ? timestamp : null;
  }

  const parsed = Date.parse(raw);
  return Number.isFinite(parsed) ? parsed : null;
}

function detectCommodityCategory(name) {
  const key = normalize(name);
  const fruitKeywords = [
    'banana',
    'mango',
    'guava',
    'papaya',
    'pineapple',
    'pomegranate',
    'watermelon',
    'grapes',
    'orange',
    'sapota',
    'jackfruit',
    'lemon',
    'amla',
    'muskmelon',
    'apple',
    'avocado',
    'coconut'
  ];
  const vegetableKeywords = [
    'tomato',
    'onion',
    'potato',
    'brinjal',
    'drumstick',
    'carrot',
    'cabbage',
    'cauliflower',
    'ladies finger',
    'okra',
    'beans',
    'bottle gourd',
    'radish',
    'bitter gourd',
    'snake gourd',
    'cucumber',
    'beetroot',
    'pumpkin',
    'capsicum',
    'chilli',
    'green chilli'
  ];

  if (fruitKeywords.some((item) => key.includes(item))) return 'Fruit';
  if (vegetableKeywords.some((item) => key.includes(item))) return 'Vegetable';
  return 'Crop';
}

function normalizeCommodityName(value) {
  const name = toTitleCase(value);
  const key = normalize(name);
  const map = {
    'paddy(dhan)(common)': 'Paddy',
    'paddy(dhan)(basmati)': 'Paddy',
    'paddy': 'Paddy',
    'rice': 'Rice',
    'bengal gram': 'Bengal Gram',
    'black gram': 'Black Gram',
    'green gram': 'Green Gram',
    'red gram': 'Red Gram',
    'sesamum': 'Sesame',
    'ladies finger': 'Ladies Finger',
    'bhindi': 'Ladies Finger',
    'drumstick': 'Drumstick'
  };
  return map[key] || name;
}

function toPerKg(value) {
  const parsed = toNumber(value);
  if (parsed === null) return null;
  // Agmarknet prices are generally reported in Rs/quintal.
  return roundPrice(parsed / 100);
}

function buildTamilNaduLivePriceRows(referenceDate = new Date()) {
  const minuteBucket = Math.floor(referenceDate.getTime() / 60000);
  const isoTime = referenceDate.toISOString();
  const rows = [];

  TAMIL_NADU_DISTRICT_MARKETS.forEach((marketMeta) => {
    TN_LIVE_PRICE_CATALOG.forEach((cropMeta) => {
      const key = `${marketMeta.district}|${marketMeta.city}|${cropMeta.name}`;
      const districtBiasPct = ((deterministicHash(`district:${marketMeta.district}`) % 1201) - 600) / 10000;
      const cropBiasPct = ((deterministicHash(`crop:${cropMeta.name}`) % 801) - 400) / 10000;
      const livePulsePct = ((deterministicHash(`pulse:${key}:${minuteBucket}`) % 701) - 350) / 10000;
      const previousPulsePct = ((deterministicHash(`pulse:${key}:${minuteBucket - 1}`) % 701) - 350) / 10000;

      const currentPrice = Math.max(
        3,
        cropMeta.basePrice * (1 + districtBiasPct + cropBiasPct + livePulsePct)
      );
      const previousPrice = Math.max(
        3,
        cropMeta.basePrice * (1 + districtBiasPct + cropBiasPct + previousPulsePct)
      );

      const changePct = previousPrice
        ? ((currentPrice - previousPrice) / previousPrice) * 100
        : 0;

      const volatilityPct = 0.03 + ((deterministicHash(`volatility:${key}`) % 28) / 1000);
      const lowPrice = Math.max(1, currentPrice * (1 - volatilityPct));
      const highPrice = currentPrice * (1 + volatilityPct);

      rows.push({
        crop: cropMeta.name,
        category: cropMeta.category,
        district: marketMeta.district,
        city: marketMeta.city,
        market: marketMeta.market,
        pricePerKg: roundPrice(currentPrice),
        lowPrice: roundPrice(lowPrice),
        highPrice: roundPrice(highPrice),
        changePct: roundPrice(changePct),
        updatedAt: isoTime
      });
    });
  });

  return rows.sort((a, b) =>
    a.district.localeCompare(b.district, 'en', { sensitivity: 'base' }) ||
    a.category.localeCompare(b.category, 'en', { sensitivity: 'base' }) ||
    a.crop.localeCompare(b.crop, 'en', { sensitivity: 'base' })
  );
}

function buildLiveRowsFromAgmarknetRecords(records = [], generatedAt = new Date()) {
  const grouped = new Map();
  const nowIso = generatedAt.toISOString();

  records.forEach((record) => {
    const state = safeText(record.state || record.state_name);
    if (state && normalize(state) !== 'tamil nadu') return;

    const commodity = normalizeCommodityName(record.commodity || record.crop || record.item);
    const district = toTitleCase(record.district || record.district_name);
    const market = toTitleCase(record.market || record.market_name || record.city || district);
    const city = toTitleCase(record.city || market);

    if (!commodity || !district || !market) return;

    const modalPrice = toPerKg(
      record.modal_price ?? record.modalPrice ?? record.modal ?? record.price
    );
    if (modalPrice === null) return;

    const minPrice = toPerKg(record.min_price ?? record.minPrice ?? record.low_price ?? record.low);
    const maxPrice = toPerKg(record.max_price ?? record.maxPrice ?? record.high_price ?? record.high);
    const timestamp =
      parseMarketDateToTimestamp(record.arrival_date ?? record.updated_at ?? record.date) ||
      generatedAt.getTime();

    const key = `${normalize(commodity)}|${normalize(district)}|${normalize(market)}`;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push({
      crop: commodity,
      category: detectCommodityCategory(commodity),
      district,
      city,
      market,
      pricePerKg: modalPrice,
      lowPrice: minPrice ?? modalPrice,
      highPrice: maxPrice ?? modalPrice,
      updatedAt: Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : nowIso,
      timestamp
    });
  });

  const rows = [];
  grouped.forEach((entries) => {
    entries.sort((a, b) => b.timestamp - a.timestamp);
    const latest = entries[0];
    const previous = entries.find((item) => item.timestamp < latest.timestamp) || null;

    const changePct = previous && previous.pricePerKg
      ? roundPrice(((latest.pricePerKg - previous.pricePerKg) / previous.pricePerKg) * 100)
      : 0;

    rows.push({
      crop: latest.crop,
      category: latest.category,
      district: latest.district,
      city: latest.city,
      market: latest.market,
      pricePerKg: latest.pricePerKg,
      lowPrice: latest.lowPrice,
      highPrice: latest.highPrice,
      changePct,
      updatedAt: latest.updatedAt
    });
  });

  return rows.sort((a, b) =>
    a.district.localeCompare(b.district, 'en', { sensitivity: 'base' }) ||
    a.category.localeCompare(b.category, 'en', { sensitivity: 'base' }) ||
    a.crop.localeCompare(b.crop, 'en', { sensitivity: 'base' })
  );
}

async function fetchTamilNaduLiveRowsFromDataGov() {
  if (!DATA_GOV_API_KEY) {
    throw new Error('DATA_GOV_API_KEY is missing.');
  }

  const allRecords = [];
  const pageLimit = clamp(Number(process.env.DATA_GOV_PAGE_LIMIT) || 2000, 200, 5000);
  const maxPages = clamp(Number(process.env.DATA_GOV_MAX_PAGES) || 3, 1, 6);

  for (let page = 0; page < maxPages; page += 1) {
    const offset = page * pageLimit;
    const url = new URL(`https://api.data.gov.in/resource/${DATA_GOV_RESOURCE_ID}`);
    url.searchParams.set('api-key', DATA_GOV_API_KEY);
    url.searchParams.set('format', 'json');
    url.searchParams.set('limit', String(pageLimit));
    url.searchParams.set('offset', String(offset));
    url.searchParams.set('filters[state]', 'Tamil Nadu');
    url.searchParams.set('sort[arrival_date]', 'desc');

    const response = await fetch(url, {
      headers: { 'User-Agent': 'UzhavarBridge/1.0 (+https://github.com/gokultgb475-lgtm/Farmer-Ai)' }
    });

    if (!response.ok) {
      throw new Error(`Data.gov API failed with status ${response.status}`);
    }

    const payload = await response.json();
    if (payload && payload.error) {
      throw new Error(String(payload.error));
    }

    const records = Array.isArray(payload?.records) ? payload.records : [];
    allRecords.push(...records);
    if (records.length < pageLimit) break;
  }

  const rows = buildLiveRowsFromAgmarknetRecords(allRecords, new Date());
  if (!rows.length) {
    throw new Error('No Tamil Nadu rows returned by Data.gov.');
  }

  return {
    rows,
    totalRecords: allRecords.length
  };
}

async function getTamilNaduLiveRows(options = {}) {
  const forceRefresh = Boolean(options.forceRefresh);
  const now = Date.now();

  if (!forceRefresh && livePriceCache.rows.length && (now - livePriceCache.fetchedAt) < LIVE_PRICE_CACHE_TTL_MS) {
    return {
      generatedAt: livePriceCache.generatedAt,
      source: livePriceCache.source,
      warning: livePriceCache.warning,
      rows: livePriceCache.rows,
      fromCache: true,
      isRealData: livePriceCache.source === 'agmarknet'
    };
  }

  try {
    const live = await fetchTamilNaduLiveRowsFromDataGov();
    livePriceCache.generatedAt = new Date().toISOString();
    livePriceCache.source = 'agmarknet';
    livePriceCache.warning = '';
    livePriceCache.rows = live.rows;
    livePriceCache.fetchedAt = now;

    return {
      generatedAt: livePriceCache.generatedAt,
      source: livePriceCache.source,
      warning: '',
      rows: live.rows,
      fromCache: false,
      isRealData: true
    };
  } catch (error) {
    const warning = error instanceof Error ? error.message : 'Live feed fetch failed.';

    if (livePriceCache.rows.length && livePriceCache.source === 'agmarknet') {
      return {
        generatedAt: livePriceCache.generatedAt,
        source: 'agmarknet',
        warning: `Using cached real feed. ${warning}`,
        rows: livePriceCache.rows,
        fromCache: true,
        isRealData: true
      };
    }

    const fallbackRows = buildTamilNaduLivePriceRows(new Date());
    livePriceCache.generatedAt = new Date().toISOString();
    livePriceCache.source = 'synthetic-fallback';
    livePriceCache.warning = warning;
    livePriceCache.rows = fallbackRows;
    livePriceCache.fetchedAt = now;

    return {
      generatedAt: livePriceCache.generatedAt,
      source: 'synthetic-fallback',
      warning: `Live source unavailable. ${warning}`,
      rows: fallbackRows,
      fromCache: false,
      isRealData: false
    };
  }
}

function mapLiveRowsToMarketPrices(rows = []) {
  return rows.map((row) => ({
    crop: row.crop,
    district: row.district,
    city: row.city,
    market: row.market,
    pricePerKg: row.pricePerKg,
    updatedAt: row.updatedAt
  }));
}

const CHATBOT_LANGUAGES = {
  en: 'English',
  ta: 'Tamil',
  hi: 'Hindi'
};

const CHATBOT_INTENT_KEYWORDS = {
  greeting: ['hello', 'hi', 'vanakkam', 'வணக்கம்', 'नमस्ते'],
  price: ['price', 'rate', 'cost', 'best price', 'விலை', 'कीमत', 'रेट'],
  quantity: ['quantity', 'stock', 'qty', 'available', 'அளவு', 'இருக்கு', 'मात्रा'],
  negotiation: ['discount', 'lower', 'reduce', 'offer', 'குறை', 'தள்ளுபடி', 'छूट'],
  pickup: ['pickup', 'delivery', 'transport', 'location', 'எடுக்க', 'டெலிவரி', 'डिलीवरी'],
  payment: ['payment', 'advance', 'upi', 'cash', 'பணம்', 'முன்பணம்', 'भुगतान'],
  confirm: ['confirm', 'book', 'deal', 'final', 'உறுதி', 'बुक', 'पक्का']
};

const CHATBOT_MESSAGE_TEMPLATES = {
  en: {
    greeting: 'Hello {farmerName}, I am interested in buying {crop}.',
    price: 'Please share your best price per kg for {crop}.',
    quantity: 'How much {crop} quantity is available now?',
    negotiation: 'Can you give a better price if I buy {quantity} kg?',
    pickup: 'Please share pickup/delivery details for {district}.',
    payment: 'Can we proceed with UPI or cash payment?',
    confirm: 'I confirm my interest. Please reserve this crop for me.',
    general: 'I am interested in your crop listing. Please share price, quantity, and pickup details.'
  },
  ta: {
    greeting: 'வணக்கம் {farmerName}, நான் {crop} வாங்க விரும்புகிறேன்.',
    price: '{crop} க்கு ஒரு கிலோக்கு சிறந்த விலையை தெரிவிக்கவும்.',
    quantity: 'இப்போது {crop} எவ்வளவு அளவு உள்ளது?',
    negotiation: 'நான் {quantity} கிலோ வாங்கினால் விலை குறைக்க முடியுமா?',
    pickup: '{district} பகுதியில் எடுப்பு அல்லது டெலிவரி விபரம் கூறவும்.',
    payment: 'UPI அல்லது ரொக்கம் மூலம் பணம் செலுத்தலாமா?',
    confirm: 'எனக்கு வாங்க உறுதி. தயவுசெய்து இந்த பயிரை முன்பதிவு செய்யுங்கள்.',
    general: 'உங்கள் பயிர் பட்டியலில் எனக்கு ஆர்வம் உள்ளது. விலை, அளவு, எடுப்பு விவரங்களை பகிரவும்.'
  },
  hi: {
    greeting: 'नमस्ते {farmerName}, मैं {crop} खरीदना चाहता हूं।',
    price: 'कृपया {crop} का प्रति किलो सबसे अच्छा रेट बताएं।',
    quantity: 'अभी {crop} की कितनी मात्रा उपलब्ध है?',
    negotiation: 'अगर मैं {quantity} किलो लूं तो क्या कीमत कम होगी?',
    pickup: '{district} के लिए पिकअप या डिलीवरी जानकारी भेजें।',
    payment: 'क्या हम UPI या नकद भुगतान कर सकते हैं?',
    confirm: 'मैं खरीद की पुष्टि करता हूं। कृपया यह फसल मेरे लिए रखें।',
    general: 'मुझे आपकी फसल लिस्टिंग में रुचि है। कृपया कीमत, मात्रा और पिकअप जानकारी दें।'
  }
};

const CHATBOT_REPLY_SUGGESTIONS = {
  en: [
    'Yes, crop is available. Current price is Rs {pricePerKg}/kg.',
    'Available quantity is {quantity} kg. Pickup from {district}.',
    'Please confirm quantity and date, I will keep the stock ready.'
  ],
  ta: [
    'ஆம், பயிர் உள்ளது. தற்போதைய விலை கிலோக்கு ரூ.{pricePerKg}.',
    'கிடைக்கும் அளவு {quantity} கிலோ. எடுப்பு இடம்: {district}.',
    'அளவும் தேதியும் உறுதி செய்யுங்கள், நான் தயாராக வைத்து விடுகிறேன்.'
  ],
  hi: [
    'हाँ, फसल उपलब्ध है। वर्तमान कीमत रु.{pricePerKg} प्रति किलो है।',
    'उपलब्ध मात्रा {quantity} किलो है। पिकअप स्थान: {district}।',
    'कृपया मात्रा और तारीख बताएं, मैं स्टॉक तैयार रखूंगा।'
  ]
};

const CHATBOT_PHRASE_DICTIONARY = {
  en_ta: {
    'what is your best price': 'உங்கள் சிறந்த விலை என்ன',
    'how much quantity is available': 'எவ்வளவு அளவு உள்ளது',
    'i want to buy': 'நான் வாங்க விரும்புகிறேன்',
    'can you reduce price': 'விலையை குறைக்க முடியுமா',
    'please share pickup details': 'எடுப்பு விவரங்களை பகிரவும்',
    'can we do upi payment': 'UPI மூலம் பணம் செலுத்தலாமா'
  },
  en_hi: {
    'what is your best price': 'आपका सबसे अच्छा रेट क्या है',
    'how much quantity is available': 'कितनी मात्रा उपलब्ध है',
    'i want to buy': 'मैं खरीदना चाहता हूं',
    'can you reduce price': 'क्या आप कीमत कम कर सकते हैं',
    'please share pickup details': 'कृपया पिकअप जानकारी साझा करें',
    'can we do upi payment': 'क्या हम UPI भुगतान कर सकते हैं'
  },
  ta_en: {
    'விலை என்ன': 'what is the price',
    'எவ்வளவு அளவு உள்ளது': 'how much quantity is available',
    'நான் வாங்க விரும்புகிறேன்': 'i want to buy',
    'விலை குறைக்க முடியுமா': 'can you reduce price',
    'எடுப்பு விவரம் பகிரவும்': 'please share pickup details'
  },
  hi_en: {
    'रेट क्या है': 'what is the price',
    'कितनी मात्रा उपलब्ध है': 'how much quantity is available',
    'मैं खरीदना चाहता हूं': 'i want to buy',
    'क्या कीमत कम होगी': 'can you reduce price',
    'पिकअप जानकारी भेजें': 'please share pickup details'
  }
};

const CHATBOT_WORD_DICTIONARY = {
  en_ta: {
    hello: 'வணக்கம்',
    hi: 'வணக்கம்',
    price: 'விலை',
    rate: 'விலை',
    quantity: 'அளவு',
    available: 'கிடைக்கும்',
    buy: 'வாங்க',
    crop: 'பயிர்',
    payment: 'பணம்',
    pickup: 'எடுப்பு',
    delivery: 'டெலிவரி',
    today: 'இன்று',
    tomorrow: 'நாளை'
  },
  en_hi: {
    hello: 'नमस्ते',
    hi: 'नमस्ते',
    price: 'कीमत',
    rate: 'रेट',
    quantity: 'मात्रा',
    available: 'उपलब्ध',
    buy: 'खरीदना',
    crop: 'फसल',
    payment: 'भुगतान',
    pickup: 'पिकअप',
    delivery: 'डिलीवरी',
    today: 'आज',
    tomorrow: 'कल'
  },
  ta_en: {
    'வணக்கம்': 'hello',
    'விலை': 'price',
    'அளவு': 'quantity',
    'கிடைக்கும்': 'available',
    'வாங்க': 'buy',
    'பயிர்': 'crop',
    'பணம்': 'payment'
  },
  hi_en: {
    'नमस्ते': 'hello',
    'कीमत': 'price',
    'रेट': 'rate',
    'मात्रा': 'quantity',
    'उपलब्ध': 'available',
    'फसल': 'crop',
    'भुगतान': 'payment'
  }
};

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function fillTemplate(template, context) {
  return template
    .replaceAll('{farmerName}', context.farmerName || 'Farmer')
    .replaceAll('{crop}', context.crop || 'crop')
    .replaceAll('{quantity}', String(context.quantity || '100'))
    .replaceAll('{district}', context.district || 'district')
    .replaceAll('{pricePerKg}', String(context.pricePerKg || '0'));
}

function detectChatIntent(message) {
  const text = normalize(message);
  const entries = Object.entries(CHATBOT_INTENT_KEYWORDS);
  for (const [intent, words] of entries) {
    if (words.some((word) => text.includes(normalize(word)))) return intent;
  }
  return 'general';
}

function csvEscape(value) {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function toCsv(rows, headers) {
  const head = headers.map(csvEscape).join(',');
  const lines = rows.map((row) => headers.map((key) => csvEscape(row[key])).join(','));
  return [head, ...lines].join('\r\n');
}

const CSV_EXPORT_MAP = {
  farmers: {
    fileName: 'farmers.json',
    downloadName: 'farmers',
    headers: ['id', 'name', 'village', 'district', 'phone', 'cropType', 'quantity', 'expectedPrice', 'createdAt']
  },
  listings: {
    fileName: 'listings.json',
    downloadName: 'listings',
    headers: ['id', 'farmerName', 'district', 'village', 'phone', 'cropType', 'quantity', 'pricePerKg', 'photoUrl', 'createdAt']
  },
  food: {
    fileName: 'foodItems.json',
    downloadName: 'food-items',
    headers: ['id', 'name', 'type', 'sourceDistrict', 'pricePerKg', 'imageUrl', 'createdAt']
  },
  market: {
    fileName: 'marketPrices.json',
    downloadName: 'market-prices',
    headers: ['crop', 'district', 'market', 'pricePerKg', 'updatedAt']
  }
};

const CSV_ALL_HEADERS = [
  'sourceType',
  'id',
  'name',
  'farmerName',
  'crop',
  'cropType',
  'type',
  'district',
  'sourceDistrict',
  'village',
  'phone',
  'quantity',
  'pricePerKg',
  'expectedPrice',
  'market',
  'photoUrl',
  'imageUrl',
  'createdAt',
  'updatedAt'
];

function buildCombinedExportRows({ farmers, listings, foodItems }) {
  const farmerRows = farmers.map((row) => ({
    sourceType: 'farmer',
    id: row.id,
    name: row.name,
    cropType: row.cropType,
    district: row.district,
    village: row.village,
    phone: row.phone,
    quantity: row.quantity,
    expectedPrice: row.expectedPrice,
    createdAt: row.createdAt
  }));

  const listingRows = listings.map((row) => ({
    sourceType: 'listing',
    id: row.id,
    farmerName: row.farmerName,
    cropType: row.cropType,
    district: row.district,
    village: row.village,
    phone: row.phone,
    quantity: row.quantity,
    pricePerKg: row.pricePerKg,
    photoUrl: row.photoUrl,
    createdAt: row.createdAt
  }));

  const foodRows = foodItems.map((row) => ({
    sourceType: 'food-item',
    id: row.id,
    name: row.name,
    type: row.type,
    sourceDistrict: row.sourceDistrict,
    pricePerKg: row.pricePerKg,
    imageUrl: row.imageUrl,
    createdAt: row.createdAt
  }));

  return [...farmerRows, ...listingRows, ...foodRows];
}

function isLikelyUntranslated(source, target) {
  if (!source || !target) return true;
  const cleanedSource = normalize(source).replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ');
  const cleanedTarget = normalize(target).replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ');
  return cleanedSource === cleanedTarget;
}

function dictionaryTranslate(message, sourceLang, targetLang) {
  if (!message || sourceLang === targetLang) return message;
  const pair = `${sourceLang}_${targetLang}`;
  const phrases = CHATBOT_PHRASE_DICTIONARY[pair] || {};
  const words = CHATBOT_WORD_DICTIONARY[pair] || {};

  let output = String(message);

  const phraseEntries = Object.entries(phrases).sort((a, b) => b[0].length - a[0].length);
  for (const [sourcePhrase, targetPhrase] of phraseEntries) {
    const hasOnlyLatin = /^[\x00-\x7F]+$/.test(sourcePhrase);
    if (hasOnlyLatin) {
      const regex = new RegExp(`\\b${escapeRegExp(sourcePhrase)}\\b`, 'gi');
      output = output.replace(regex, targetPhrase);
    } else {
      output = output.split(sourcePhrase).join(targetPhrase);
    }
  }

  const tokens = output.split(/(\s+|[,.!?;:()]+)/g);
  const translatedTokens = tokens.map((token) => {
    const raw = token.trim();
    if (!raw) return token;
    const lower = normalize(raw);
    if (words[lower]) return words[lower];
    if (words[raw]) return words[raw];
    return token;
  });

  return translatedTokens.join('');
}

async function googleTranslateMessage(message, sourceLang, targetLang) {
  if (sourceLang === targetLang) return message;

  const url = new URL('https://translate.googleapis.com/translate_a/single');
  url.searchParams.set('client', 'gtx');
  url.searchParams.set('sl', sourceLang);
  url.searchParams.set('tl', targetLang);
  url.searchParams.set('dt', 't');
  url.searchParams.set('q', message);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'UzhavarBridgeTranslator/1.0' }
    });
    if (!response.ok) throw new Error(`Translation API failed with ${response.status}`);

    const data = await response.json();
    if (!Array.isArray(data) || !Array.isArray(data[0])) {
      throw new Error('Unexpected translation response');
    }

    const translated = data[0].map((part) => part[0] || '').join('').trim();
    if (!translated) throw new Error('Empty translation result');

    return translated;
  } finally {
    clearTimeout(timeout);
  }
}

function normalizeEmail(value) {
  return normalize(value);
}

function normalizePhone(value) {
  return String(value || '').replace(/\D/g, '');
}

function isValidPhone(value) {
  return /^\d{10,13}$/.test(value);
}

function sanitizeName(value) {
  return String(value || '').trim().replace(/\s+/g, ' ');
}

function createPasswordHash(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPasswordHash(password, encoded) {
  const [salt, storedHash] = String(encoded || '').split(':');
  if (!salt || !storedHash) return false;
  const calcHash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  const storedBuf = Buffer.from(storedHash, 'hex');
  const calcBuf = Buffer.from(calcHash, 'hex');
  if (storedBuf.length !== calcBuf.length) return false;
  return crypto.timingSafeEqual(storedBuf, calcBuf);
}

function publicFarmerUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email || '',
    phone: user.phone || '',
    provider: user.provider || 'password',
    createdAt: user.createdAt
  };
}

async function readFarmerUsers() {
  try {
    const users = await readJson(FARMER_USERS_FILE);
    return Array.isArray(users) ? users : [];
  } catch (error) {
    if (error && error.code === 'ENOENT') {
      await writeJson(FARMER_USERS_FILE, []);
      return [];
    }
    throw error;
  }
}

async function writeFarmerUsers(users) {
  await writeJson(FARMER_USERS_FILE, users);
}

function createFarmerSession(userId, provider = 'password') {
  const token = crypto.randomBytes(24).toString('hex');
  farmerSessions.set(token, {
    userId,
    provider,
    expiresAt: Date.now() + FARMER_SESSION_TTL_MS
  });
  return token;
}

function readAuthToken(req) {
  const authHeader = String(req.header('authorization') || '');
  if (authHeader.toLowerCase().startsWith('bearer ')) {
    return authHeader.slice(7).trim();
  }
  return String(req.header('x-auth-token') || '').trim();
}

async function resolveFarmerSession(req) {
  const token = readAuthToken(req);
  if (!token) return null;

  const session = farmerSessions.get(token);
  if (!session) return null;

  if (session.expiresAt <= Date.now()) {
    farmerSessions.delete(token);
    return null;
  }

  const users = await readFarmerUsers();
  const user = users.find((row) => row.id === session.userId);
  if (!user) {
    farmerSessions.delete(token);
    return null;
  }

  session.expiresAt = Date.now() + FARMER_SESSION_TTL_MS;
  farmerSessions.set(token, session);

  return { token, session, user };
}

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function maskPhone(phone) {
  const digits = normalizePhone(phone);
  if (digits.length < 4) return digits;
  return `${'*'.repeat(Math.max(0, digits.length - 4))}${digits.slice(-4)}`;
}

function toE164Phone(phone) {
  const digits = normalizePhone(phone);
  if (!digits) return '';
  if (digits.length === 10) return `+91${digits}`;
  if (digits.startsWith('91') && digits.length === 12) return `+${digits}`;
  return `+${digits}`;
}

async function verifyGoogleIdToken(idToken) {
  const token = String(idToken || '').trim();
  if (!token) throw new Error('Google ID token is required.');

  const endpoint = new URL('https://oauth2.googleapis.com/tokeninfo');
  endpoint.searchParams.set('id_token', token);
  const response = await fetch(endpoint);
  if (!response.ok) {
    throw new Error('Google token verification failed.');
  }

  const data = await response.json();
  if (!data || !data.sub || !data.email) {
    throw new Error('Invalid Google token payload.');
  }

  if (GOOGLE_CLIENT_ID && data.aud !== GOOGLE_CLIENT_ID) {
    throw new Error('Google client mismatch.');
  }

  if (String(data.email_verified) !== 'true') {
    throw new Error('Google email is not verified.');
  }

  return {
    googleSub: String(data.sub),
    email: normalizeEmail(data.email),
    name: sanitizeName(data.name || data.given_name || data.email),
    picture: String(data.picture || '')
  };
}

async function twilioVerifyRequest(pathSuffix, formData) {
  const endpoint = `https://verify.twilio.com/v2/Services/${TWILIO_VERIFY_SERVICE_SID}/${pathSuffix}`;
  const body = new URLSearchParams(formData);
  const auth = Buffer.from(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`).toString('base64');
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: body.toString()
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = payload.message || payload.error || `Twilio verify failed (${response.status})`;
    throw new Error(message);
  }

  return payload;
}

async function sendTwilioOtp(phone) {
  const e164 = toE164Phone(phone);
  if (!e164) throw new Error('Invalid mobile number.');
  await twilioVerifyRequest('Verifications', {
    To: e164,
    Channel: 'sms'
  });
  return { to: e164 };
}

async function verifyTwilioOtp(phone, otp) {
  const e164 = toE164Phone(phone);
  if (!e164) throw new Error('Invalid mobile number.');
  const payload = await twilioVerifyRequest('VerificationCheck', {
    To: e164,
    Code: String(otp || '').trim()
  });
  return String(payload.status || '').toLowerCase() === 'approved';
}

function adminGuard(req, res, next) {
  const key = req.header('x-admin-key');
  if (key !== ADMIN_KEY) {
    return res.status(401).json({ error: 'Unauthorized admin access.' });
  }
  next();
}

function clamp(num, min, max) {
  return Math.min(max, Math.max(min, num));
}

function calcTrend(cropMarkets) {
  if (cropMarkets.length < 2) return 0;
  const prices = cropMarkets.map((m) => Number(m.pricePerKg));
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  if (!min) return 0;
  return ((max - min) / min) * 100;
}

function buildSuggestion(input, marketPrices, listings, aiModel) {
  const { cropType, district, expectedPrice, quantity } = input;
  const normalizedCrop = normalize(cropType);
  const normalizedDistrict = normalize(district);

  const cropMarkets = marketPrices.filter((m) => normalize(m.crop) === normalizedCrop);
  const districtMarkets = cropMarkets.filter((m) => normalize(m.district) === normalizedDistrict);
  const targetMarkets = districtMarkets.length ? districtMarkets : cropMarkets;

  const marketAvg = targetMarkets.length
    ? targetMarkets.reduce((sum, m) => sum + Number(m.pricePerKg), 0) / targetMarkets.length
    : null;

  const nearbyListings = listings.filter(
    (l) => normalize(l.cropType) === normalizedCrop && normalize(l.district) === normalizedDistrict
  );

  const nearbyAvg = nearbyListings.length
    ? nearbyListings.reduce((sum, l) => sum + Number(l.pricePerKg), 0) / nearbyListings.length
    : null;

  const allCropListings = listings.filter((l) => normalize(l.cropType) === normalizedCrop);
  const regionDemandScore = clamp((allCropListings.length / 12) * 100, 5, 100);
  const trendPct = calcTrend(cropMarkets);

  let base = null;
  if (marketAvg !== null && nearbyAvg !== null) {
    base = marketAvg * aiModel.weights.marketWeight + nearbyAvg * aiModel.weights.nearbyWeight;
  } else if (marketAvg !== null) {
    base = marketAvg;
  } else if (nearbyAvg !== null) {
    base = nearbyAvg;
  }

  if (base === null) {
    return {
      recommendedPrice: null,
      trend: 'No data',
      confidence: 'Low',
      reason: 'Insufficient market and listing data for this crop in selected region.',
      modelVersion: aiModel.version
    };
  }

  const q = Number(quantity) || 0;
  const demandBoost = 1 + (regionDemandScore / 100 - 0.5) * aiModel.weights.demandWeight;
  const trendBoost = 1 + (trendPct / 100) * aiModel.weights.trendWeight;

  let quantityFactor = 1;
  if (q >= 1800) quantityFactor = 1 - aiModel.weights.bulkDiscountWeight;
  if (q > 0 && q <= 250) quantityFactor = 1 + aiModel.weights.smallLotPremiumWeight;

  const recommendedPrice = base * demandBoost * trendBoost * quantityFactor;
  const rounded = Math.round(recommendedPrice * 100) / 100;
  const expected = toNumber(expectedPrice);
  const diff = expected !== null ? Math.round((rounded - expected) * 100) / 100 : null;

  let trend = 'Stable';
  if (trendPct > 5 || (diff !== null && diff > 2)) trend = 'Can increase';
  if (trendPct < -3 || (diff !== null && diff < -2)) trend = 'Reduce slightly';

  let confidence = 'Medium';
  if (targetMarkets.length >= 3 && nearbyListings.length >= 2) confidence = 'High';
  if (targetMarkets.length === 0 && nearbyListings.length < 2) confidence = 'Low';

  return {
    recommendedPrice: rounded,
    expectedPrice: expected,
    differenceFromExpected: diff,
    marketAverage: marketAvg !== null ? Math.round(marketAvg * 100) / 100 : null,
    nearbyAverage: nearbyAvg !== null ? Math.round(nearbyAvg * 100) / 100 : null,
    demandScore: Math.round(regionDemandScore),
    trendPercent: Math.round(trendPct * 100) / 100,
    modelVersion: aiModel.version,
    trend,
    confidence,
    reason: 'Custom Uzhavar AI used market, nearby listings, district demand, trend, and quantity profile.'
  };
}

app.get('/api/live-tn-prices', async (req, res) => {
  const districtFilter = String(req.query.district || '').trim();
  const categoryFilter = String(req.query.category || '').trim();
  const cropFilter = String(req.query.crop || '').trim();
  const searchFilter = String(req.query.q || '').trim();
  const forceRefresh = String(req.query.refresh || '') === '1';
  const limitParam = Number(req.query.limit);
  const offsetParam = Number(req.query.offset);
  const limit = clamp(Number.isFinite(limitParam) ? Math.trunc(limitParam) : 2400, 50, 6000);
  const offset = Math.max(0, Number.isFinite(offsetParam) ? Math.trunc(offsetParam) : 0);

  const liveFeed = await getTamilNaduLiveRows({ forceRefresh });
  let rows = [...liveFeed.rows];

  if (districtFilter) {
    rows = rows.filter((row) => normalize(row.district) === normalize(districtFilter));
  }

  if (categoryFilter) {
    rows = rows.filter((row) => normalize(row.category) === normalize(categoryFilter));
  }

  if (cropFilter) {
    rows = rows.filter((row) => normalize(row.crop) === normalize(cropFilter));
  }

  if (searchFilter) {
    const q = normalize(searchFilter);
    rows = rows.filter((row) => (
      normalize(row.crop).includes(q) ||
      normalize(row.category).includes(q) ||
      normalize(row.district).includes(q) ||
      normalize(row.city).includes(q) ||
      normalize(row.market).includes(q)
    ));
  }

  const totalRecords = rows.length;
  const records = rows.slice(offset, offset + limit);
  const districtCount = new Set(rows.map((row) => row.district)).size;
  const uniqueCategories = Array.from(new Set(liveFeed.rows.map((row) => row.category)));
  const uniqueCrops = Array.from(new Set(liveFeed.rows.map((row) => row.crop)));
  const sourceLabel = liveFeed.isRealData
    ? 'AGMARKNET (data.gov.in)'
    : 'Fallback simulated feed';

  res.json({
    generatedAt: liveFeed.generatedAt,
    live: true,
    source: liveFeed.source,
    sourceLabel,
    isRealData: liveFeed.isRealData,
    warning: liveFeed.warning || '',
    fromCache: liveFeed.fromCache,
    totalRecords,
    returnedRecords: records.length,
    totalDistricts: districtCount,
    totalItems: uniqueCrops.length,
    filters: {
      district: districtFilter || '',
      category: categoryFilter || '',
      crop: cropFilter || '',
      q: searchFilter || '',
      limit,
      offset
    },
    districts: Array.from(new Set(liveFeed.rows.map((entry) => entry.district))),
    categories: uniqueCategories,
    crops: uniqueCrops,
    records
  });
});

app.get('/api/media/crop-image', async (req, res) => {
  try {
    const name = String(req.query.name || '').trim().slice(0, 120);
    const imageUrl = await resolveCropImageUrl(name);
    res.setHeader('Cache-Control', 'public, max-age=21600, stale-while-revalidate=86400');
    return res.redirect(302, imageUrl || '/images/default.jpg');
  } catch {
    return res.redirect(302, '/images/default.jpg');
  }
});

app.get('/api/media/district-image', async (req, res) => {
  try {
    const district = String(req.query.district || '').trim().slice(0, 120);
    const city = String(req.query.city || '').trim().slice(0, 120);
    const imageUrl = await resolveDistrictImageUrl(district, city);
    res.setHeader('Cache-Control', 'public, max-age=21600, stale-while-revalidate=86400');
    return res.redirect(302, imageUrl || '/images/default.jpg');
  } catch {
    return res.redirect(302, '/images/default.jpg');
  }
});

app.get('/api/market-prices', async (req, res) => {
  const source = normalize(req.query.source || '');
  if (source === 'live') {
    const liveFeed = await getTamilNaduLiveRows();
    const bestByCrop = new Map();

    liveFeed.rows.forEach((row) => {
      const key = normalize(row.crop);
      const existing = bestByCrop.get(key);
      if (!existing || Number(row.pricePerKg) > Number(existing.pricePerKg)) {
        bestByCrop.set(key, {
          crop: row.crop,
          district: row.district,
          market: row.market,
          pricePerKg: row.pricePerKg,
          updatedAt: row.updatedAt
        });
      }
    });

    res.setHeader('x-live-price-source', liveFeed.source);
    return res.json(
      Array.from(bestByCrop.values())
        .sort((a, b) => Number(b.pricePerKg) - Number(a.pricePerKg))
    );
  }

  res.json(await readJson('marketPrices.json'));
});

app.get('/api/live-district-prices', async (req, res) => {
  const source = normalize(req.query.source || 'live');
  let marketPrices = [];
  let sourceMeta = {
    source: 'stored',
    isRealData: false,
    warning: '',
    generatedAt: new Date().toISOString()
  };

  if (source === 'stored') {
    marketPrices = await readJson('marketPrices.json');
  } else {
    const liveFeed = await getTamilNaduLiveRows();
    marketPrices = mapLiveRowsToMarketPrices(liveFeed.rows);
    sourceMeta = {
      source: liveFeed.source,
      isRealData: liveFeed.isRealData,
      warning: liveFeed.warning || '',
      generatedAt: liveFeed.generatedAt
    };
  }

  const districtMap = new Map();

  marketPrices.forEach((item) => {
    const district = String(item.district || '').trim();
    if (!district) return;
    if (!districtMap.has(district)) districtMap.set(district, []);
    districtMap.get(district).push(item);
  });

  const districts = [...districtMap.entries()]
    .map(([district, entries]) => {
      const averagePrice =
        entries.reduce((sum, row) => sum + Number(row.pricePerKg), 0) / entries.length;
      const bestRow = entries.reduce((best, curr) =>
        Number(curr.pricePerKg) > Number(best.pricePerKg) ? curr : best
      );
      const latestUpdatedAt = entries.reduce((latest, curr) =>
        String(curr.updatedAt) > String(latest) ? curr.updatedAt : latest
      , entries[0].updatedAt);

      return {
        district,
        records: entries.length,
        averagePrice: Math.round(averagePrice * 100) / 100,
        bestCrop: bestRow.crop,
        bestPrice: Number(bestRow.pricePerKg),
        city: bestRow.city || district,
        market: bestRow.market,
        updatedAt: latestUpdatedAt
      };
    })
    .sort((a, b) => a.district.localeCompare(b.district));

  res.json({
    generatedAt: sourceMeta.generatedAt,
    source: sourceMeta.source,
    isRealData: sourceMeta.isRealData,
    warning: sourceMeta.warning,
    totalDistricts: districts.length,
    districts
  });
});

app.get('/api/schemes', async (req, res) => {
  res.json(await readJson('schemes.json'));
});

app.get('/api/about', async (req, res) => {
  res.json(await readJson('about.json'));
});

app.get('/api/auth/config', (req, res) => {
  res.json({
    googleClientId: GOOGLE_CLIENT_ID || null,
    otpMode: hasTwilioVerify ? 'sms' : 'demo',
    twilioEnabled: hasTwilioVerify
  });
});

app.post('/api/auth/register', async (req, res) => {
  const name = sanitizeName(req.body?.name);
  const email = normalizeEmail(req.body?.email);
  const phone = normalizePhone(req.body?.phone);
  const password = String(req.body?.password || '');

  if (name.length < 2) {
    return res.status(400).json({ error: 'Name must be at least 2 characters.' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Valid email is required.' });
  }

  if (!isValidPhone(phone)) {
    return res.status(400).json({ error: 'Valid mobile number is required.' });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters.' });
  }

  const users = await readFarmerUsers();
  if (users.some((row) => normalizeEmail(row.email) === email)) {
    return res.status(409).json({ error: 'Email already registered.' });
  }

  if (users.some((row) => normalizePhone(row.phone) === phone)) {
    return res.status(409).json({ error: 'Mobile number already registered.' });
  }

  const user = {
    id: `FU${Date.now()}`,
    name,
    email,
    phone,
    provider: 'password',
    passwordHash: createPasswordHash(password),
    createdAt: new Date().toISOString()
  };

  users.unshift(user);
  await writeFarmerUsers(users);

  const token = createFarmerSession(user.id, 'password');
  res.status(201).json({
    token,
    user: publicFarmerUser(user),
    loginMethod: 'password'
  });
});

app.post('/api/auth/login', async (req, res) => {
  const identifier = String(req.body?.identifier || '').trim();
  const password = String(req.body?.password || '');
  if (!identifier || !password) {
    return res.status(400).json({ error: 'Identifier and password are required.' });
  }

  const byEmail = identifier.includes('@');
  const lookupValue = byEmail ? normalizeEmail(identifier) : normalizePhone(identifier);
  const users = await readFarmerUsers();
  const user = users.find((row) => (
    byEmail
      ? normalizeEmail(row.email) === lookupValue
      : normalizePhone(row.phone) === lookupValue
  ));

  if (!user) {
    return res.status(401).json({ error: 'Invalid login credentials.' });
  }

  if (!user.passwordHash) {
    return res.status(400).json({
      error: 'This account uses Google or mobile login. Please use that method.'
    });
  }

  if (!verifyPasswordHash(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid login credentials.' });
  }

  const token = createFarmerSession(user.id, 'password');
  res.json({
    token,
    user: publicFarmerUser(user),
    loginMethod: 'password'
  });
});

app.post('/api/auth/google', async (req, res) => {
  const idToken = String(req.body?.idToken || '').trim();
  const fallbackName = sanitizeName(req.body?.name);
  const fallbackEmail = normalizeEmail(req.body?.email);
  const fallbackPhone = normalizePhone(req.body?.phone);
  let profile = null;

  if (idToken) {
    try {
      profile = await verifyGoogleIdToken(idToken);
    } catch (error) {
      return res.status(401).json({ error: error.message || 'Google login failed.' });
    }
  } else {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fallbackEmail)) {
      return res.status(400).json({ error: 'Google token or valid email is required.' });
    }
    profile = {
      googleSub: '',
      email: fallbackEmail,
      name: fallbackName || fallbackEmail.split('@')[0],
      picture: ''
    };
  }

  const users = await readFarmerUsers();
  let user = users.find((row) => normalizeEmail(row.email) === profile.email);

  if (!user) {
    user = {
      id: `FU${Date.now()}`,
      name: profile.name || profile.email.split('@')[0],
      email: profile.email,
      phone: fallbackPhone || '',
      provider: 'google',
      googleSub: profile.googleSub || '',
      avatarUrl: profile.picture || '',
      passwordHash: '',
      createdAt: new Date().toISOString()
    };
    users.unshift(user);
    await writeFarmerUsers(users);
  } else {
    let changed = false;
    if (!user.name && profile.name) {
      user.name = profile.name;
      changed = true;
    }
    if (!user.googleSub && profile.googleSub) {
      user.googleSub = profile.googleSub;
      changed = true;
    }
    if (!user.avatarUrl && profile.picture) {
      user.avatarUrl = profile.picture;
      changed = true;
    }
    if (!user.phone && fallbackPhone) {
      user.phone = fallbackPhone;
      changed = true;
    }
    if (changed) await writeFarmerUsers(users);
  }

  const token = createFarmerSession(user.id, 'google');
  res.json({
    token,
    user: publicFarmerUser(user),
    loginMethod: 'google'
  });
});

app.post('/api/auth/mobile/request-otp', async (req, res) => {
  const phone = normalizePhone(req.body?.phone);
  if (!isValidPhone(phone)) {
    return res.status(400).json({ error: 'Valid mobile number is required.' });
  }

  if (hasTwilioVerify) {
    try {
      await sendTwilioOtp(phone);
      return res.json({
        ok: true,
        phone: maskPhone(phone),
        expiresInSeconds: Math.floor(OTP_TTL_MS / 1000),
        message: `OTP sent to ${maskPhone(phone)}.`
      });
    } catch (error) {
      return res.status(502).json({ error: error.message || 'Unable to send OTP via SMS.' });
    }
  }

  const otp = generateOtp();
  mobileOtpStore.set(phone, {
    otp,
    expiresAt: Date.now() + OTP_TTL_MS
  });

  return res.json({
    ok: true,
    phone: maskPhone(phone),
    expiresInSeconds: Math.floor(OTP_TTL_MS / 1000),
    debugOtp: otp,
    message: `OTP generated for ${maskPhone(phone)}.`
  });
});

app.post('/api/auth/mobile/verify-otp', async (req, res) => {
  const phone = normalizePhone(req.body?.phone);
  const otp = String(req.body?.otp || '').trim();
  const name = sanitizeName(req.body?.name);

  if (!isValidPhone(phone) || !/^\d{6}$/.test(otp)) {
    return res.status(400).json({ error: 'Valid phone and 6-digit OTP are required.' });
  }

  if (hasTwilioVerify) {
    try {
      const approved = await verifyTwilioOtp(phone, otp);
      if (!approved) {
        return res.status(400).json({ error: 'Invalid OTP.' });
      }
    } catch (error) {
      return res.status(502).json({ error: error.message || 'Unable to verify OTP.' });
    }
  } else {
    const pending = mobileOtpStore.get(phone);
    if (!pending || pending.expiresAt <= Date.now()) {
      mobileOtpStore.delete(phone);
      return res.status(400).json({ error: 'OTP expired. Please request a new OTP.' });
    }

    if (pending.otp !== otp) {
      return res.status(400).json({ error: 'Invalid OTP.' });
    }
    mobileOtpStore.delete(phone);
  }

  const users = await readFarmerUsers();
  let user = users.find((row) => normalizePhone(row.phone) === phone);

  if (!user) {
    user = {
      id: `FU${Date.now()}`,
      name: name || `Farmer ${phone.slice(-4)}`,
      email: '',
      phone,
      provider: 'mobile',
      passwordHash: '',
      createdAt: new Date().toISOString()
    };
    users.unshift(user);
    await writeFarmerUsers(users);
  } else if (!user.name && name) {
    user.name = name;
    await writeFarmerUsers(users);
  }

  const token = createFarmerSession(user.id, 'mobile');
  res.json({
    token,
    user: publicFarmerUser(user),
    loginMethod: 'mobile'
  });
});

app.get('/api/auth/me', async (req, res) => {
  const active = await resolveFarmerSession(req);
  if (!active) {
    return res.status(401).json({ error: 'Login required.' });
  }

  res.json({
    user: publicFarmerUser(active.user)
  });
});

app.post('/api/auth/logout', async (req, res) => {
  const token = readAuthToken(req);
  if (token) farmerSessions.delete(token);
  res.json({ ok: true });
});

app.post('/api/chatbot/assist', async (req, res) => {
  const body = req.body || {};
  const sourceLang = CHATBOT_LANGUAGES[body.sourceLang] ? body.sourceLang : 'en';
  const targetLang = CHATBOT_LANGUAGES[body.targetLang] ? body.targetLang : 'ta';
  const message = String(body.message || '').trim();
  const context = body.context || {};

  if (!message) {
    return res.status(400).json({ error: 'message is required.' });
  }

  const safeContext = {
    farmerName: String(context.farmerName || 'Farmer'),
    crop: String(context.crop || 'crop'),
    quantity: toNumber(context.quantity) || 100,
    district: String(context.district || 'district'),
    pricePerKg: toNumber(context.pricePerKg) || 0
  };

  const intent = detectChatIntent(message);
  let translatedMessage = message;
  let translationEngine = 'identity';

  if (sourceLang !== targetLang) {
    try {
      translatedMessage = await googleTranslateMessage(message, sourceLang, targetLang);
      translationEngine = 'google';
    } catch (error) {
      translatedMessage = dictionaryTranslate(message, sourceLang, targetLang);
      translationEngine = 'dictionary';
    }

    if (isLikelyUntranslated(message, translatedMessage)) {
      const fallbackDictionary = dictionaryTranslate(message, sourceLang, targetLang);
      if (!isLikelyUntranslated(message, fallbackDictionary)) {
        translatedMessage = fallbackDictionary;
        translationEngine = 'dictionary';
      } else {
        const templates = CHATBOT_MESSAGE_TEMPLATES[targetLang] || CHATBOT_MESSAGE_TEMPLATES.en;
        translatedMessage = fillTemplate(templates[intent] || templates.general, safeContext);
        translationEngine = 'template';
      }
    }
  }

  const replyTemplates = CHATBOT_REPLY_SUGGESTIONS[targetLang] || CHATBOT_REPLY_SUGGESTIONS.en;
  const replySuggestions = replyTemplates.map((line) => fillTemplate(line, safeContext));

  res.json({
    intent,
    sourceLang,
    sourceLanguageLabel: CHATBOT_LANGUAGES[sourceLang],
    targetLang,
    targetLanguageLabel: CHATBOT_LANGUAGES[targetLang],
    translatedMessage,
    translationEngine,
    replySuggestions,
    whatsappReadyMessage: translatedMessage
  });
});

app.get('/api/food-items', async (req, res) => {
  const { type, district } = req.query;
  let foodItems = await readJson('foodItems.json');
  if (type) {
    foodItems = foodItems.filter((f) => normalize(f.type) === normalize(type));
  }
  if (district) {
    foodItems = foodItems.filter((f) => normalize(f.sourceDistrict) === normalize(district));
  }
  res.json(foodItems);
});

app.get('/api/farmers', async (req, res) => {
  res.json(await readJson('farmers.json'));
});

app.post('/api/farmers', async (req, res) => {
  const { name, village, district, phone, cropType, quantity, expectedPrice } = req.body;
  if (!name || !village || !district || !phone || !cropType) {
    return res.status(400).json({ error: 'Missing required farmer fields.' });
  }

  const farmers = await readJson('farmers.json');
  const farmer = {
    id: `F${Date.now()}`,
    name,
    village,
    district,
    phone,
    cropType,
    quantity: toNumber(quantity) || 0,
    expectedPrice: toNumber(expectedPrice) || 0,
    createdAt: new Date().toISOString()
  };
  farmers.unshift(farmer);
  await writeJson('farmers.json', farmers);
  res.status(201).json(farmer);
});

app.get('/api/listings', async (req, res) => {
  const { district, cropType, minPrice, maxPrice } = req.query;
  let listings = await readJson('listings.json');

  listings = listings.filter((item) => {
    if (district && normalize(item.district) !== normalize(district)) return false;
    if (cropType && normalize(item.cropType) !== normalize(cropType)) return false;

    const price = Number(item.pricePerKg);
    if (minPrice && price < Number(minPrice)) return false;
    if (maxPrice && price > Number(maxPrice)) return false;
    return true;
  });

  res.json(listings);
});

app.post('/api/listings', async (req, res) => {
  const { farmerName, district, village, phone, cropType, quantity, pricePerKg, photoUrl } = req.body;
  if (!farmerName || !district || !phone || !cropType || !quantity || !pricePerKg) {
    return res.status(400).json({ error: 'Missing required listing fields.' });
  }

  const listings = await readJson('listings.json');
  const listing = {
    id: `L${Date.now()}`,
    farmerName,
    district,
    village: village || '-',
    phone,
    cropType,
    quantity: Number(quantity),
    pricePerKg: Number(pricePerKg),
    photoUrl: photoUrl || imageForName(cropType),
    createdAt: new Date().toISOString()
  };
  listings.unshift(listing);
  await writeJson('listings.json', listings);
  res.status(201).json(listing);
});

app.get('/api/suggestion', async (req, res) => {
  const { cropType, district, expectedPrice, quantity } = req.query;
  if (!cropType || !district) {
    return res.status(400).json({ error: 'cropType and district are required.' });
  }

  const [liveFeed, listings, aiModel] = await Promise.all([
    getTamilNaduLiveRows(),
    readJson('listings.json'),
    readJson('aiModel.json')
  ]);

  const marketPrices = mapLiveRowsToMarketPrices(liveFeed.rows);

  const suggestion = buildSuggestion(
    { cropType, district, expectedPrice, quantity: toNumber(quantity) || 0 },
    marketPrices,
    listings,
    aiModel
  );

  res.json(suggestion);
});

app.get('/api/insights', async (req, res) => {
  const [liveFeed, listings, farmers] = await Promise.all([
    getTamilNaduLiveRows(),
    readJson('listings.json'),
    readJson('farmers.json')
  ]);
  const marketPrices = mapLiveRowsToMarketPrices(liveFeed.rows);

  const districtSet = new Set(
    [...listings.map((l) => l.district), ...farmers.map((f) => f.district)]
      .map((item) => String(item || '').trim())
      .filter(Boolean)
  );
  const activeDistricts = districtSet.size;

  const avgListingPrice = listings.length
    ? listings.reduce((sum, l) => sum + Number(l.pricePerKg), 0) / listings.length
    : 0;

  const farmerReachSet = new Set();
  farmers.forEach((row) => {
    const phone = normalize(row.phone);
    if (phone) farmerReachSet.add(phone);
  });
  listings.forEach((row) => {
    const phone = normalize(row.phone);
    if (phone) farmerReachSet.add(phone);
  });

  const totalPotentialValue = listings.reduce(
    (sum, row) => sum + (Number(row.quantity) || 0) * (Number(row.pricePerKg) || 0),
    0
  );

  const targetFarmers = Math.max(100, farmers.length || 0);
  const farmersReached = farmerReachSet.size;
  const reachProgressPct = targetFarmers
    ? Math.round(clamp((farmersReached / targetFarmers) * 100, 0, 100))
    : 0;

  const bestMarket = marketPrices.length
    ? marketPrices.reduce((best, curr) =>
      Number(curr.pricePerKg) > Number(best.pricePerKg) ? curr : best
    )
    : null;

  res.json({
    totalListings: listings.length,
    activeDistricts,
    avgListingPrice: Math.round(avgListingPrice * 100) / 100,
    bestMarket,
    totalFarmers: farmers.length,
    farmersReached,
    reachProgressPct,
    totalPotentialValue: Math.round(totalPotentialValue)
  });
});

app.get('/api/admin/stats', adminGuard, async (req, res) => {
  const [farmers, listings, marketPrices, schemes, foodItems, aiModel] = await Promise.all([
    readJson('farmers.json'),
    readJson('listings.json'),
    readJson('marketPrices.json'),
    readJson('schemes.json'),
    readJson('foodItems.json'),
    readJson('aiModel.json')
  ]);

  res.json({
    farmers: farmers.length,
    listings: listings.length,
    marketPrices: marketPrices.length,
    schemes: schemes.length,
    foodItems: foodItems.length,
    aiVersion: aiModel.version,
    trainings: aiModel.trainingRuns
  });
});

app.get('/api/admin/ai-model', adminGuard, async (req, res) => {
  res.json(await readJson('aiModel.json'));
});

app.get('/api/admin/export/:type.csv', adminGuard, async (req, res) => {
  const type = normalize(req.params.type);
  if (type === 'all') {
    const [farmers, listings, foodItems] = await Promise.all([
      readJson('farmers.json'),
      readJson('listings.json'),
      readJson('foodItems.json')
    ]);

    const rows = buildCombinedExportRows({
      farmers: Array.isArray(farmers) ? farmers : [],
      listings: Array.isArray(listings) ? listings : [],
      foodItems: Array.isArray(foodItems) ? foodItems : []
    });

    const csv = toCsv(rows, CSV_ALL_HEADERS);
    const datePart = new Date().toISOString().slice(0, 10);
    const fileName = `uzhavar-all-data-${datePart}.csv`;

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename=\"${fileName}\"`);
    return res.send(`\uFEFF${csv}`);
  }

  const config = CSV_EXPORT_MAP[type];
  if (!config) {
    return res.status(400).json({ error: 'Invalid export type. Use all, farmers, listings, food, or market.' });
  }

  const data = await readJson(config.fileName);
  if (!Array.isArray(data)) {
    return res.status(500).json({ error: 'Export source is not a list.' });
  }

  const seen = new Set(config.headers);
  const dynamicHeaders = data.reduce((acc, row) => {
    Object.keys(row || {}).forEach((key) => {
      if (!seen.has(key)) {
        seen.add(key);
        acc.push(key);
      }
    });
    return acc;
  }, []);

  const headers = [...config.headers, ...dynamicHeaders];
  const csv = toCsv(data, headers);
  const datePart = new Date().toISOString().slice(0, 10);
  const fileName = `${config.downloadName}-${datePart}.csv`;

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename=\"${fileName}\"`);
  res.send(`\uFEFF${csv}`);
});

app.put('/api/admin/ai-model', adminGuard, async (req, res) => {
  const incoming = req.body;
  if (!incoming || !incoming.weights) {
    return res.status(400).json({ error: 'weights object is required.' });
  }

  const current = await readJson('aiModel.json');
  const next = {
    ...current,
    version: Number(current.version) + 1,
    updatedAt: new Date().toISOString(),
    weights: {
      ...current.weights,
      ...incoming.weights
    }
  };

  await writeJson('aiModel.json', next);
  res.json(next);
});

app.post('/api/admin/ai-model/train', adminGuard, async (req, res) => {
  const { expectedPrice, actualSoldPrice } = req.body;
  const expected = toNumber(expectedPrice);
  const actual = toNumber(actualSoldPrice);

  if (expected === null || actual === null || expected <= 0) {
    return res.status(400).json({ error: 'expectedPrice and actualSoldPrice are required.' });
  }

  const model = await readJson('aiModel.json');
  const errorRatio = (actual - expected) / expected;

  model.weights.marketWeight = clamp(model.weights.marketWeight + errorRatio * 0.02, 0.35, 0.9);
  model.weights.nearbyWeight = clamp(1 - model.weights.marketWeight, 0.1, 0.65);
  model.weights.trendWeight = clamp(model.weights.trendWeight + errorRatio * 0.01, 0.02, 0.18);
  model.weights.demandWeight = clamp(model.weights.demandWeight + errorRatio * 0.01, 0.03, 0.22);

  model.trainingRuns += 1;
  model.version = Number(model.version) + 1;
  model.updatedAt = new Date().toISOString();
  model.lastTraining = {
    expectedPrice: expected,
    actualSoldPrice: actual,
    errorRatio: Math.round(errorRatio * 10000) / 10000,
    at: new Date().toISOString()
  };

  await writeJson('aiModel.json', model);
  res.json(model);
});

app.post('/api/admin/market-prices', adminGuard, async (req, res) => {
  const { crop, district, market, pricePerKg } = req.body;
  if (!crop || !district || !market || !pricePerKg) {
    return res.status(400).json({ error: 'crop, district, market, pricePerKg are required.' });
  }

  const prices = await readJson('marketPrices.json');
  const row = {
    crop,
    district,
    market,
    pricePerKg: Number(pricePerKg),
    updatedAt: new Date().toISOString().slice(0, 10)
  };
  prices.unshift(row);
  await writeJson('marketPrices.json', prices);
  res.status(201).json(row);
});

app.post('/api/admin/food-items', adminGuard, async (req, res) => {
  const { name, type, sourceDistrict, pricePerKg, imageUrl } = req.body;
  if (!name || !type || !sourceDistrict || !pricePerKg) {
    return res.status(400).json({ error: 'name, type, sourceDistrict, pricePerKg are required.' });
  }

  const foodItems = await readJson('foodItems.json');
  const item = {
    id: `FD${Date.now()}`,
    name,
    type,
    sourceDistrict,
    pricePerKg: Number(pricePerKg),
    imageUrl: imageUrl || imageForName(name),
    createdAt: new Date().toISOString()
  };
  foodItems.unshift(item);
  await writeJson('foodItems.json', foodItems);
  res.status(201).json(item);
});

app.put('/api/admin/listings/:id', adminGuard, async (req, res) => {
  const listings = await readJson('listings.json');
  const index = listings.findIndex((row) => row.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Listing not found.' });
  }

  const current = listings[index];
  const farmerName = String(req.body?.farmerName ?? current.farmerName ?? '').trim();
  const district = String(req.body?.district ?? current.district ?? '').trim();
  const village = String(req.body?.village ?? current.village ?? '').trim();
  const phone = String(req.body?.phone ?? current.phone ?? '').trim();
  const cropType = String(req.body?.cropType ?? current.cropType ?? '').trim();
  const quantity = Number(req.body?.quantity ?? current.quantity);
  const pricePerKg = Number(req.body?.pricePerKg ?? current.pricePerKg);
  const photoUrlRaw = String(req.body?.photoUrl ?? current.photoUrl ?? '').trim();

  if (!farmerName || !district || !phone || !cropType) {
    return res.status(400).json({ error: 'farmerName, district, phone, cropType are required.' });
  }

  if (!Number.isFinite(quantity) || quantity <= 0) {
    return res.status(400).json({ error: 'quantity must be a valid number greater than 0.' });
  }

  if (!Number.isFinite(pricePerKg) || pricePerKg <= 0) {
    return res.status(400).json({ error: 'pricePerKg must be a valid number greater than 0.' });
  }

  const updated = {
    ...current,
    farmerName,
    district,
    village: village || '-',
    phone,
    cropType,
    quantity,
    pricePerKg,
    photoUrl: photoUrlRaw || imageForName(cropType),
    createdAt: current.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  listings[index] = updated;
  await writeJson('listings.json', listings);
  res.json(updated);
});

app.put('/api/admin/food-items/:id', adminGuard, async (req, res) => {
  const foodItems = await readJson('foodItems.json');
  const index = foodItems.findIndex((row) => row.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Food item not found.' });
  }

  const current = foodItems[index];
  const name = String(req.body?.name ?? current.name ?? '').trim();
  const type = String(req.body?.type ?? current.type ?? '').trim();
  const sourceDistrict = String(req.body?.sourceDistrict ?? current.sourceDistrict ?? '').trim();
  const pricePerKg = Number(req.body?.pricePerKg ?? current.pricePerKg);
  const imageUrlRaw = String(req.body?.imageUrl ?? current.imageUrl ?? '').trim();

  if (!name || !type || !sourceDistrict) {
    return res.status(400).json({ error: 'name, type, sourceDistrict are required.' });
  }

  if (!Number.isFinite(pricePerKg) || pricePerKg <= 0) {
    return res.status(400).json({ error: 'pricePerKg must be a valid number greater than 0.' });
  }

  const updated = {
    ...current,
    name,
    type,
    sourceDistrict,
    pricePerKg,
    imageUrl: imageUrlRaw || imageForName(name),
    createdAt: current.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  foodItems[index] = updated;
  await writeJson('foodItems.json', foodItems);
  res.json(updated);
});

app.delete('/api/admin/listings/:id', adminGuard, async (req, res) => {
  const listings = await readJson('listings.json');
  const filtered = listings.filter((l) => l.id !== req.params.id);
  if (filtered.length === listings.length) {
    return res.status(404).json({ error: 'Listing not found.' });
  }
  await writeJson('listings.json', filtered);
  res.json({ ok: true });
});

app.delete('/api/admin/farmers/:id', adminGuard, async (req, res) => {
  const farmers = await readJson('farmers.json');
  const filtered = farmers.filter((f) => f.id !== req.params.id);
  if (filtered.length === farmers.length) {
    return res.status(404).json({ error: 'Farmer not found.' });
  }
  await writeJson('farmers.json', filtered);
  res.json({ ok: true });
});

app.delete('/api/admin/food-items/:id', adminGuard, async (req, res) => {
  const foodItems = await readJson('foodItems.json');
  const filtered = foodItems.filter((f) => f.id !== req.params.id);
  if (filtered.length === foodItems.length) {
    return res.status(404).json({ error: 'Food item not found.' });
  }
  await writeJson('foodItems.json', filtered);
  res.json({ ok: true });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Uzhavar Bridge running on http://localhost:${PORT}`);
  console.log(`Admin panel: http://localhost:${PORT}/admin.html (key: ${ADMIN_KEY})`);
  console.log(`Farmer auth page: http://localhost:${PORT}/farmer-auth.html`);
  console.log(`Google OAuth: ${GOOGLE_CLIENT_ID ? 'configured' : 'not configured'}`);
  console.log(`SMS OTP provider: ${hasTwilioVerify ? 'Twilio Verify' : 'demo mode'}`);
});
