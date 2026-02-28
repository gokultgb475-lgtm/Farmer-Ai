const express = require('express');
const fs = require('fs/promises');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || 'gokul';

const dataDir = path.join(__dirname, 'data');
const publicDir = path.join(__dirname, 'public');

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

function imageForName(name) {
  const key = normalize(name).replace(/\s+/g, '');
  const map = {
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
  return map[key] || '/images/default.jpg';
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

app.get('/api/market-prices', async (req, res) => {
  res.json(await readJson('marketPrices.json'));
});

app.get('/api/live-district-prices', async (req, res) => {
  const marketPrices = await readJson('marketPrices.json');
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
        market: bestRow.market,
        updatedAt: latestUpdatedAt
      };
    })
    .sort((a, b) => a.district.localeCompare(b.district));

  res.json({
    generatedAt: new Date().toISOString(),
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

  const [marketPrices, listings, aiModel] = await Promise.all([
    readJson('marketPrices.json'),
    readJson('listings.json'),
    readJson('aiModel.json')
  ]);

  const suggestion = buildSuggestion(
    { cropType, district, expectedPrice, quantity: toNumber(quantity) || 0 },
    marketPrices,
    listings,
    aiModel
  );

  res.json(suggestion);
});

app.get('/api/insights', async (req, res) => {
  const [listings, marketPrices, farmers] = await Promise.all([
    readJson('listings.json'),
    readJson('marketPrices.json'),
    readJson('farmers.json')
  ]);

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
});
