const crops = [
  'Paddy',
  'Rice',
  'Tomato',
  'Onion',
  'Banana',
  'Sugarcane',
  'Cotton',
  'Groundnut',
  'Avocado',
  'Mango',
  'Guava',
  'Turmeric',
  'Coconut',
  'Chilli',
  'Brinjal',
  'Drumstick'
];

const i18n = {
  en: {
    badge: 'Direct Farm to Buyer Platform',
    heroTitle: 'உழவர் தான் நாட்டின் முதுகெலும்பு',
    heroSub: 'Empowering Tamil Nadu farmers with fair pricing, buyer access, and real-time crop intelligence.',
    marketTitle: 'Live Market Price Dashboard',
    liveDistrictTitle: 'Live District Prices',
    updated: 'Updated today',
    foodTitle: 'All Food Item Images',
    registerTitle: 'Farmer Registration',
    aiTitle: 'Own AI Best Price Suggestion',
    aiHint: 'Enter crop details to get recommendation.',
    listingTitle: 'Post Crop Listing',
    buyerTitle: 'Direct Buyer Connection',
    schemeTitle: 'Government Scheme Info',
    aboutTitle: 'About Me',
    chatbotHelpLabel: 'Chatbot Help',
    chatbotTitle: 'Language Chatbot Assistant',
    chatbotPlaceholder: 'Type your buyer message...',
    chatbotTranslate: 'Translate with Chatbot',
    chatbotCopy: 'Copy Translated Text',
    chatbotSend: 'Send via WhatsApp',
    chatbotHint: 'Translation will appear here.',
    saveFarmer: 'Save Farmer',
    getSuggestion: 'Get Suggestion',
    postListing: 'Post Listing',
    applyFilter: 'Apply',
    name: 'Farmer Name',
    farmerName: 'Farmer Name',
    village: 'Village',
    district: 'District',
    phone: 'Phone Number',
    quantity: 'Quantity (kg)',
    expectedPrice: 'Expected Price / kg',
    marketPrice: 'Price / kg',
    photoUrl: 'Photo URL (optional)',
    districtFilter: 'Filter by District',
    minPrice: 'Min Price',
    maxPrice: 'Max Price',
    resetFilter: 'Reset',
    realGalleryTitle: 'Real Farmer Field Moments',
    realGallerySub: 'Live listings with crop photos'
  },
  ta: {
    badge: 'விவசாயியிடமிருந்து நேரடி விற்பனை',
    heroTitle: 'உழவர் தான் நாட்டின் முதுகெலும்பு',
    heroSub: 'நியாயமான விலை, நேரடி வாங்குபவர் இணைப்பு மற்றும் சந்தை தகவலுடன் தமிழ்நாடு விவசாயிகளை வலுப்படுத்துகிறது.',
    marketTitle: 'நேரடி சந்தை விலை பலகை',
    liveDistrictTitle: 'நேரடி மாவட்ட விலைகள்',
    updated: 'இன்று புதுப்பிக்கப்பட்டது',
    foodTitle: 'அனைத்து உணவு பொருட்களின் படங்கள்',
    registerTitle: 'விவசாயி பதிவு',
    aiTitle: 'உங்கள் சொந்த ஏ.ஐ சிறந்த விலை பரிந்துரை',
    aiHint: 'பயிர் விவரங்களை கொடுத்து பரிந்துரை பெறுங்கள்.',
    listingTitle: 'பயிர் பட்டியல் பதிவு',
    buyerTitle: 'நேரடி வாங்குபவர் இணைப்பு',
    schemeTitle: 'அரசு திட்ட விவரங்கள்',
    aboutTitle: 'என்னைப் பற்றி',
    chatbotHelpLabel: 'சாட்பாட் உதவி',
    chatbotTitle: 'மொழி சாட்பாட் உதவி',
    chatbotPlaceholder: 'வாங்குபவர் செய்தியை உள்ளிடுங்கள்...',
    chatbotTranslate: 'சாட்பாட் மூலம் மொழிபெயர்க்க',
    chatbotCopy: 'மொழிபெயர்ப்பை நகலெடுக்க',
    chatbotSend: 'வாட்ஸ்அப் மூலம் அனுப்பு',
    chatbotHint: 'மொழிபெயர்ப்பு இங்கே வரும்.',
    saveFarmer: 'விவசாயியை சேமிக்க',
    getSuggestion: 'பரிந்துரை பெற',
    postListing: 'பட்டியல் பதிவு',
    applyFilter: 'வடிகட்டி',
    name: 'விவசாயி பெயர்',
    farmerName: 'விவசாயி பெயர்',
    village: 'கிராமம்',
    district: 'மாவட்டம்',
    phone: 'தொலைபேசி எண்',
    quantity: 'அளவு (கிலோ)',
    expectedPrice: 'எதிர்பார்க்கும் விலை / கிலோ',
    marketPrice: 'விலை / கிலோ',
    photoUrl: 'பட இணைப்பு (விருப்பம்)',
    districtFilter: 'மாவட்டம் வடிகட்டி',
    minPrice: 'குறைந்த விலை',
    maxPrice: 'அதிக விலை',
    resetFilter: 'மீளமை',
    realGalleryTitle: 'விவசாய நில நிஜ காட்சிகள்',
    realGallerySub: 'படங்களுடன் நேரடி பட்டியல்கள்'
  }
};

let lang = 'en';
let marketData = [];
let farmersData = [];
let listingData = [];
let liveDistrictData = { generatedAt: null, districts: [] };
let aboutData = null;
let activeChatListing = null;
let translatedChatMessage = '';
let revealObserver = null;
let activeCropDetail = null;

const marketCards = document.getElementById('marketCards');
const liveDistrictCards = document.getElementById('liveDistrictCards');
const liveUpdateText = document.getElementById('liveUpdateText');
const comparePanel = document.getElementById('comparePanel');
const listingCards = document.getElementById('listingCards');
const schemesBox = document.getElementById('schemes');
const foodItemsBox = document.getElementById('foodItems');
const insightCards = document.getElementById('insightCards');
const aboutMeBox = document.getElementById('aboutMeBox');
const langToggle = document.getElementById('langToggle');
const aiResult = document.getElementById('aiResult');
const chatbotModal = document.getElementById('chatbotModal');
const chatbotTitle = document.getElementById('chatbotTitle');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotContext = document.getElementById('chatbotContext');
const chatbotForm = document.getElementById('chatbotForm');
const chatbotSourceLang = document.getElementById('chatbotSourceLang');
const chatbotTargetLang = document.getElementById('chatbotTargetLang');
const chatbotMessage = document.getElementById('chatbotMessage');
const chatbotResult = document.getElementById('chatbotResult');
const chatbotCopyBtn = document.getElementById('chatbotCopyBtn');
const chatbotWhatsAppBtn = document.getElementById('chatbotWhatsAppBtn');
const filterSort = document.getElementById('filterSort');
const filterStock = document.getElementById('filterStock');
const filterFresh = document.getElementById('filterFresh');
const filterResetBtn = document.getElementById('filterResetBtn');
const listingSummary = document.getElementById('listingSummary');
const realGalleryCards = document.getElementById('realGalleryCards');
const cropDetailModal = document.getElementById('cropDetailModal');
const cropDetailClose = document.getElementById('cropDetailClose');
const cropDetailTitle = document.getElementById('cropDetailTitle');
const cropDetailBody = document.getElementById('cropDetailBody');

function setCropOptions(selectId, allowAll = false) {
  const select = document.getElementById(selectId);
  const allLabel = lang === 'ta' ? 'அனைத்து பயிர்கள்' : 'All Crops';
  const options = allowAll ? [`<option value="">${allLabel}</option>`] : [];
  crops.forEach((crop) => options.push(`<option value="${crop}">${crop}</option>`));
  select.innerHTML = options.join('');
}

function setAdvancedFilterOptions() {
  if (!filterSort || !filterStock || !filterFresh) return;

  filterSort.innerHTML = [
    `<option value="newest">${lang === 'ta' ? 'புதியவை முதலில்' : 'Newest First'}</option>`,
    `<option value="priceLow">${lang === 'ta' ? 'குறைந்த விலை முதலில்' : 'Price: Low to High'}</option>`,
    `<option value="priceHigh">${lang === 'ta' ? 'அதிக விலை முதலில்' : 'Price: High to Low'}</option>`,
    `<option value="quantityHigh">${lang === 'ta' ? 'அதிக அளவு முதலில்' : 'High Quantity First'}</option>`
  ].join('');

  filterStock.innerHTML = [
    `<option value="">${lang === 'ta' ? 'அனைத்து இருப்பு' : 'All Stock Levels'}</option>`,
    `<option value="large">${lang === 'ta' ? 'பெரிய இருப்பு (1000+ kg)' : 'Large Stock (1000+ kg)'}</option>`,
    `<option value="medium">${lang === 'ta' ? 'நடுத்தர இருப்பு (400-999 kg)' : 'Medium Stock (400-999 kg)'}</option>`,
    `<option value="small">${lang === 'ta' ? 'சிறிய இருப்பு (0-399 kg)' : 'Small Stock (0-399 kg)'}</option>`
  ].join('');

  filterFresh.innerHTML = [
    `<option value="">${lang === 'ta' ? 'அனைத்து காலம்' : 'Any Date'}</option>`,
    `<option value="7">${lang === 'ta' ? 'கடைசி 7 நாட்கள்' : 'Last 7 Days'}</option>`,
    `<option value="30">${lang === 'ta' ? 'கடைசி 30 நாட்கள்' : 'Last 30 Days'}</option>`
  ].join('');
}

function applyTranslations() {
  const filterState = {
    cropType: document.getElementById('filterCropSelect')?.value || '',
    sortBy: filterSort?.value || 'newest',
    stockLevel: filterStock?.value || '',
    freshness: filterFresh?.value || ''
  };

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = i18n[lang][el.dataset.i18n] || el.textContent;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = i18n[lang][el.dataset.i18nPlaceholder] || el.placeholder;
  });

  langToggle.textContent = lang === 'en' ? 'தமிழ்' : 'English';
  chatbotTitle.textContent = i18n[lang].chatbotTitle;
  chatbotMessage.placeholder = i18n[lang].chatbotPlaceholder;
  chatbotForm.querySelector('button[type="submit"]').textContent = i18n[lang].chatbotTranslate;
  chatbotCopyBtn.textContent = i18n[lang].chatbotCopy;
  chatbotWhatsAppBtn.textContent = i18n[lang].chatbotSend;
  if (cropDetailClose) cropDetailClose.textContent = phrase('Close', 'மூடு');
  if (!translatedChatMessage) chatbotResult.textContent = i18n[lang].chatbotHint;
  setCropOptions('cropTypeSelect');
  setCropOptions('aiCropSelect');
  setCropOptions('listingCropSelect');
  setCropOptions('filterCropSelect', true);
  setAdvancedFilterOptions();

  const filterCropSelect = document.getElementById('filterCropSelect');
  if (filterCropSelect) filterCropSelect.value = filterState.cropType;
  if (filterSort) filterSort.value = filterState.sortBy;
  if (filterStock) filterStock.value = filterState.stockLevel;
  if (filterFresh) filterFresh.value = filterState.freshness;
  if (activeCropDetail && cropDetailModal && !cropDetailModal.hidden) renderCropDetail(activeCropDetail);
}

function fmt(value) {
  return `Rs ${Number(value).toFixed(2)}/kg`;
}

function fmtMoney(value) {
  return `Rs ${Math.round(Number(value) || 0).toLocaleString('en-IN')}`;
}

function daysSince(dateValue) {
  const parsed = Date.parse(dateValue || '');
  if (!Number.isFinite(parsed)) return null;
  const diffMs = Date.now() - parsed;
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
}

function recencyLabel(dateValue) {
  const days = daysSince(dateValue);
  if (days === null) return lang === 'ta' ? 'புதிய பதிவு' : 'Recent listing';
  if (days <= 1) return lang === 'ta' ? 'இன்று பதிவானது' : 'Added today';
  return lang === 'ta' ? `${days} நாட்களுக்கு முன்` : `${days} days ago`;
}

function setupRevealAnimations() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
  }

  const targets = document.querySelectorAll(
    '.card, .market-card, .listing-card, .scheme-card, .mini, .gallery-card'
  );

  targets.forEach((el, index) => {
    if (el.classList.contains('is-visible')) return;
    if (!el.classList.contains('reveal-target')) {
      el.classList.add('reveal-target');
      el.style.setProperty('--stagger', `${(index % 8) * 50}ms`);
    }
    revealObserver.observe(el);
  });
}

function imageForName(name) {
  const key = String(name || '').toLowerCase().replace(/\s+/g, '');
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

function validImageUrl(url) {
  return typeof url === 'string' && (url.startsWith('/images/') || /\.(png|jpg|jpeg|webp|svg)(\?.*)?$/i.test(url));
}

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function openChatbotForListing(item) {
  activeChatListing = item;
  translatedChatMessage = '';
  chatbotResult.textContent = i18n[lang].chatbotHint;
  chatbotContext.textContent = `${item.farmerName} | ${item.cropType} | ${item.district}`;
  chatbotMessage.value = `Hello ${item.farmerName}, I want to buy ${item.cropType}. Please share best price and quantity.`;
  chatbotSourceLang.value = 'en';
  chatbotTargetLang.value = 'ta';
  chatbotWhatsAppBtn.href = '#';
  chatbotModal.hidden = false;
}

function closeChatbotModal() {
  chatbotModal.hidden = true;
}

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return String(value || '');
  }
}

function normalizeText(value) {
  return String(value || '').toLowerCase().trim();
}

function numeric(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function average(values) {
  if (!values.length) return null;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

function phrase(en, ta) {
  return lang === 'ta' ? ta : en;
}

function cropSituationFor(cropName, districtName = '') {
  const cropKey = normalizeText(cropName);
  const districtKey = normalizeText(districtName);
  const cropMarkets = marketData.filter((row) => normalizeText(row.crop) === cropKey);
  const cropListings = listingData.filter((row) => normalizeText(row.cropType) === cropKey);
  const scopedListings = districtKey
    ? cropListings.filter((row) => normalizeText(row.district) === districtKey)
    : cropListings;

  const marketPrices = cropMarkets.map((row) => Number(row.pricePerKg)).filter(Number.isFinite);
  const listingPrices = scopedListings.map((row) => Number(row.pricePerKg)).filter(Number.isFinite);
  const marketAvg = average(marketPrices);
  const listingAvg = average(listingPrices);

  const bestMarketRow = cropMarkets.length
    ? cropMarkets.reduce((best, current) =>
      Number(current.pricePerKg) > Number(best.pricePerKg) ? current : best
    )
    : null;

  const uniquePhones = new Set();
  farmersData
    .filter((row) => normalizeText(row.cropType) === cropKey)
    .forEach((row) => {
      if (row.phone) uniquePhones.add(String(row.phone));
    });
  cropListings.forEach((row) => {
    if (row.phone) uniquePhones.add(String(row.phone));
  });

  const priceSpreadPct = marketPrices.length > 1
    ? ((Math.max(...marketPrices) - Math.min(...marketPrices)) / Math.max(1, Math.min(...marketPrices))) * 100
    : 0;

  const latestListingAge = scopedListings.length
    ? Math.min(...scopedListings.map((row) => daysSince(row.createdAt)).filter((v) => v !== null))
    : null;

  let situation;
  if (listingAvg !== null && marketAvg !== null) {
    const gap = listingAvg - marketAvg;
    if (gap >= 4) {
      situation = phrase(
        'Strong demand now. Listings are trading above current market average.',
        'தற்போது நல்ல தேவை உள்ளது. பட்டியல் விலை சந்தை சராசரியை விட உயரமாக உள்ளது.'
      );
    } else if (gap <= -4) {
      situation = phrase(
        'Buyer market now. Listing prices are below market average.',
        'இப்போது வாங்குபவர் சந்தை நிலை. பட்டியல் விலை சந்தை சராசரியை விட குறைவு.'
      );
    } else {
      situation = phrase(
        'Stable right now. Listing prices are close to market average.',
        'இப்போது நிலையான நிலை. பட்டியல் விலை சந்தை சராசரிக்கு அருகில் உள்ளது.'
      );
    }
  } else if (marketAvg !== null) {
    situation = phrase(
      'Market price is available, but listing activity is still building.',
      'சந்தை விலை உள்ளது, ஆனால் பட்டியல் செயல்பாடு இன்னும் அதிகரித்து வருகிறது.'
    );
  } else {
    situation = phrase(
      'Limited live data. Add more listings and market entries for stronger insights.',
      'நேரடி தரவு குறைவாக உள்ளது. மேலும் பட்டியல் மற்றும் சந்தை தரவை சேர்த்தால் நன்றாக புரியும்.'
    );
  }

  return {
    marketAvg,
    listingAvg,
    bestMarketRow,
    listingCount: scopedListings.length,
    farmerReach: uniquePhones.size,
    priceSpreadPct: Math.round(priceSpreadPct * 10) / 10,
    latestListingAge,
    situation
  };
}

function buildDetailPayload(card) {
  return {
    source: card.dataset.cardSource || 'card',
    crop: safeDecode(card.dataset.crop || ''),
    district: safeDecode(card.dataset.district || ''),
    market: safeDecode(card.dataset.market || ''),
    farmer: safeDecode(card.dataset.farmer || ''),
    village: safeDecode(card.dataset.village || ''),
    type: safeDecode(card.dataset.type || ''),
    phone: safeDecode(card.dataset.phone || ''),
    quantity: numeric(card.dataset.quantity),
    price: numeric(card.dataset.price),
    averagePrice: numeric(card.dataset.averagePrice),
    records: numeric(card.dataset.records),
    date: safeDecode(card.dataset.date || ''),
    image: safeDecode(card.dataset.image || '') || imageForName(card.dataset.crop || '')
  };
}

function renderCropDetail(payload) {
  if (!cropDetailBody) return;

  const detail = cropSituationFor(payload.crop, payload.district);
  const sourceLabelMap = {
    market: phrase('Market Card', 'சந்தை அட்டை'),
    district: phrase('District Live Card', 'மாவட்ட நேரடி அட்டை'),
    listing: phrase('Listing Card', 'பட்டியல் அட்டை'),
    food: phrase('Food Card', 'உணவு அட்டை'),
    gallery: phrase('Gallery Card', 'கேலரி அட்டை'),
    card: phrase('Crop Card', 'பயிர் அட்டை')
  };

  const rows = [
    [phrase('Source', 'மூலம்'), sourceLabelMap[payload.source] || sourceLabelMap.card],
    [phrase('Crop', 'பயிர்'), payload.crop || '-'],
    [phrase('District', 'மாவட்டம்'), payload.district || '-'],
    [phrase('Market', 'சந்தை'), payload.market || '-'],
    [phrase('Farmer', 'விவசாயி'), payload.farmer || '-'],
    [phrase('Village', 'கிராமம்'), payload.village || '-'],
    [phrase('Category', 'வகை'), payload.type || '-'],
    [phrase('Phone', 'தொலைபேசி'), payload.phone || '-'],
    [phrase('Quantity', 'அளவு'), payload.quantity !== null ? `${payload.quantity} kg` : '-'],
    [phrase('Price', 'விலை'), payload.price !== null ? fmt(payload.price) : '-'],
    [phrase('Average Price', 'சராசரி விலை'), payload.averagePrice !== null ? fmt(payload.averagePrice) : '-'],
    [phrase('Market Records', 'சந்தை பதிவுகள்'), payload.records !== null ? String(payload.records) : '-'],
    [phrase('Last Update', 'கடைசி புதுப்பிப்பு'), payload.date || '-']
  ];

  const metrics = [
    `${phrase('Market Avg', 'சந்தை சராசரி')}: ${detail.marketAvg !== null ? fmt(detail.marketAvg) : '-'}`,
    `${phrase('Listing Avg', 'பட்டியல் சராசரி')}: ${detail.listingAvg !== null ? fmt(detail.listingAvg) : '-'}`,
    `${phrase('Active Listings', 'செயலில் பட்டியல்')}: ${detail.listingCount}`,
    `${phrase('Farmers Reached', 'அடைந்த விவசாயிகள்')}: ${detail.farmerReach}`,
    `${phrase('Price Spread', 'விலை வேறுபாடு')}: ${detail.priceSpreadPct}%`,
    `${phrase('Latest Listing', 'சமீப பட்டியல்')}: ${
      detail.latestListingAge === null
        ? '-'
        : detail.latestListingAge <= 1
          ? phrase('Today', 'இன்று')
          : phrase(`${detail.latestListingAge} days ago`, `${detail.latestListingAge} நாட்களுக்கு முன்`)
    }`
  ];

  const bestMarketText = detail.bestMarketRow
    ? `${detail.bestMarketRow.market} (${detail.bestMarketRow.district}) - ${fmt(detail.bestMarketRow.pricePerKg)}`
    : '-';

  const detailRowsHtml = rows
    .map(([label, value]) => `<div class="detail-row"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`)
    .join('');

  const metricHtml = metrics
    .map((item) => `<span class="metric-pill">${escapeHtml(item)}</span>`)
    .join('');

  cropDetailTitle.textContent = phrase('Crop Full Details', 'பயிர் முழு விவரம்');

  cropDetailBody.innerHTML = `
    <div class="detail-hero">
      <img src="${escapeHtml(payload.image)}" alt="${escapeHtml(payload.crop || 'Crop')}" class="detail-image" />
      <div>
        <h4 class="detail-name">${escapeHtml(payload.crop || phrase('Crop', 'பயிர்'))}</h4>
        <p class="detail-sub">${escapeHtml(payload.district || phrase('District not set', 'மாவட்டம் இல்லை'))}</p>
        <p class="detail-sub">${escapeHtml(phrase('Best Market', 'சிறந்த சந்தை'))}: ${escapeHtml(bestMarketText)}</p>
      </div>
    </div>
    <div class="detail-grid">${detailRowsHtml}</div>
    <section class="situation-box">
      <h4>${escapeHtml(phrase('Current Situation', 'தற்போதைய நிலை'))}</h4>
      <p>${escapeHtml(detail.situation)}</p>
      <div class="metric-wrap">${metricHtml}</div>
    </section>
  `;
}

function openCropDetail(payload) {
  if (!cropDetailModal) return;
  activeCropDetail = payload;
  renderCropDetail(payload);
  cropDetailModal.hidden = false;
}

function closeCropDetail() {
  if (!cropDetailModal) return;
  cropDetailModal.hidden = true;
}

function onCardClickOpenDetails(event) {
  const targetCard = event.target.closest('[data-card-source]');
  if (!targetCard) return;
  if (event.target.closest('.chat-help-btn') || event.target.closest('.wa')) return;
  openCropDetail(buildDetailPayload(targetCard));
}

function renderMarket(prices) {
  if (!prices.length) {
    marketCards.innerHTML = '<p class="muted">No market data.</p>';
    setupRevealAnimations();
    return;
  }
  const best = Math.max(...prices.map((p) => Number(p.pricePerKg)));

  marketCards.innerHTML = prices.slice(0, 9).map((p) => `
    <article
      class="market-card clickable-crop-card ${p.pricePerKg === best ? 'best' : ''}"
      data-card-source="market"
      data-crop="${escapeHtml(p.crop)}"
      data-district="${escapeHtml(p.district)}"
      data-market="${escapeHtml(p.market)}"
      data-price="${Number(p.pricePerKg)}"
      data-date="${escapeHtml(p.updatedAt || '')}"
      data-image="${escapeHtml(imageForName(p.crop))}"
    >
      <img src="${imageForName(p.crop)}" alt="${p.crop}" class="card-image" />
      <div class="tag">${p.crop}</div>
      <h4>${p.market}</h4>
      <p class="listing-meta">${p.district}</p>
      <strong>${fmt(p.pricePerKg)}</strong>
      ${p.pricePerKg === best ? `<p class="muted">${lang === 'ta' ? 'சிறந்த விலை' : 'Best selling price'}</p>` : ''}
    </article>
  `).join('');
  setupRevealAnimations();
}

function renderLiveDistrictPrices(payload) {
  if (!payload || !Array.isArray(payload.districts) || payload.districts.length === 0) {
    liveDistrictCards.innerHTML = `<p class="muted">${lang === 'ta' ? 'மாவட்ட விலை தரவு இல்லை' : 'No district price data available.'}</p>`;
    liveUpdateText.textContent = '';
    setupRevealAnimations();
    return;
  }

  const locale = lang === 'ta' ? 'ta-IN' : 'en-IN';
  const timeText = payload.generatedAt
    ? new Date(payload.generatedAt).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    : '-';

  liveUpdateText.textContent =
    lang === 'ta'
      ? `${payload.totalDistricts} மாவட்டங்கள் | நேரம்: ${timeText}`
      : `${payload.totalDistricts} districts | Live: ${timeText}`;

  liveDistrictCards.innerHTML = payload.districts.slice(0, 18).map((row) => `
    <article
      class="market-card clickable-crop-card"
      data-card-source="district"
      data-crop="${escapeHtml(row.bestCrop)}"
      data-district="${escapeHtml(row.district)}"
      data-market="${escapeHtml(row.market)}"
      data-price="${Number(row.bestPrice)}"
      data-average-price="${Number(row.averagePrice)}"
      data-records="${Number(row.records || 0)}"
      data-date="${escapeHtml(row.updatedAt || '')}"
      data-image="${escapeHtml(imageForName(row.bestCrop))}"
    >
      <img src="${imageForName(row.bestCrop)}" alt="${row.bestCrop}" class="card-image" />
      <div class="tag">${row.district}</div>
      <h4>${row.bestCrop}</h4>
      <p class="listing-meta">${row.market}</p>
      <strong>${fmt(row.bestPrice)}</strong>
      <p class="muted">${lang === 'ta' ? 'சராசரி' : 'Average'}: ${fmt(row.averagePrice)}</p>
    </article>
  `).join('');
  setupRevealAnimations();
}

function renderCompare() {
  if (!farmersData.length || !marketData.length) {
    comparePanel.innerHTML = `<span class="muted">${lang === 'ta' ? 'விவசாயி-சந்தை ஒப்பீடு கிடைக்கவில்லை.' : 'Farmer-market comparison not available yet.'}</span>`;
    setupRevealAnimations();
    return;
  }

  const rows = farmersData.slice(0, 5).map((f) => {
    const matched = marketData.filter((m) => m.crop.toLowerCase() === f.cropType.toLowerCase());
    const avg = matched.length ? matched.reduce((s, m) => s + Number(m.pricePerKg), 0) / matched.length : null;

    if (!avg) return `<p>${f.name} (${f.cropType}): ${lang === 'ta' ? 'சந்தை தரவு இல்லை' : 'no market data'}</p>`;

    const diff = f.expectedPrice - avg;
    const signal = diff > 0 ? (lang === 'ta' ? 'உயர்' : 'higher') : lang === 'ta' ? 'குறைவு' : 'lower';
    return `<p>${f.name} - ${f.cropType}: ${fmt(f.expectedPrice)} vs ${fmt(avg)} (${Math.abs(diff).toFixed(1)} ${signal})</p>`;
  });

  comparePanel.innerHTML = `<strong>${lang === 'ta' ? 'விவசாயி விலை vs சந்தை விலை' : 'Farmer Price vs Market Price'}</strong>${rows.join('')}`;
  setupRevealAnimations();
}

function renderFoodItems(items) {
  foodItemsBox.innerHTML = items.map((item) => `
    <article
      class="listing-card clickable-crop-card"
      data-card-source="food"
      data-crop="${escapeHtml(item.name)}"
      data-district="${escapeHtml(item.sourceDistrict)}"
      data-type="${escapeHtml(item.type)}"
      data-price="${Number(item.pricePerKg)}"
      data-date="${escapeHtml(item.createdAt || '')}"
      data-image="${escapeHtml(validImageUrl(item.imageUrl) ? item.imageUrl : imageForName(item.name))}"
    >
      <img src="${validImageUrl(item.imageUrl) ? item.imageUrl : imageForName(item.name)}" alt="${item.name}" class="card-image" />
      <h4>${item.name}</h4>
      <p class="listing-meta">${item.type} | ${item.sourceDistrict}</p>
      <strong>${fmt(item.pricePerKg)}</strong>
    </article>
  `).join('');
  setupRevealAnimations();
}

function renderInsights(data) {
  const farmersReached = Number(data.farmersReached || 0);
  const totalFarmers = Number(data.totalFarmers || 0);
  const reachPercent = Number(data.reachProgressPct || 0);
  const potentialValue = Number(data.totalPotentialValue || 0);

  insightCards.innerHTML = `
    <article class="card mini"><h4>${lang === 'ta' ? 'அடைந்த விவசாயிகள்' : 'Farmers Reached'}</h4><strong>${farmersReached}</strong></article>
    <article class="card mini"><h4>${lang === 'ta' ? 'மொத்த விவசாயிகள்' : 'Total Farmers'}</h4><strong>${totalFarmers}</strong></article>
    <article class="card mini"><h4>${lang === 'ta' ? 'செயலில் உள்ள பட்டியல்' : 'Active Listings'}</h4><strong>${data.totalListings}</strong></article>
    <article class="card mini"><h4>${lang === 'ta' ? 'செயலில் மாவட்டங்கள்' : 'Active Districts'}</h4><strong>${data.activeDistricts}</strong></article>
    <article class="card mini"><h4>${lang === 'ta' ? 'சராசரி பட்டியல் விலை' : 'Avg Listing Price'}</h4><strong>${fmt(data.avgListingPrice)}</strong></article>
    <article class="card mini"><h4>${lang === 'ta' ? 'அடைவு முன்னேற்றம்' : 'Reach Progress'}</h4><strong>${reachPercent}%</strong></article>
    <article class="card mini"><h4>${lang === 'ta' ? 'பட்டியல் மதிப்பு' : 'Listing Value'}</h4><strong>${fmtMoney(potentialValue)}</strong></article>
  `;
  setupRevealAnimations();
}

function listingCard(item) {
  const image = validImageUrl(item.photoUrl) ? item.photoUrl : imageForName(item.cropType);
  const msg = encodeURIComponent(`Hello ${item.farmerName}, I want to buy ${item.cropType}.`);
  const encodedFarmer = encodeURIComponent(item.farmerName);
  const encodedCrop = encodeURIComponent(item.cropType);
  const encodedDistrict = encodeURIComponent(item.district);
  const encodedQuantity = encodeURIComponent(item.quantity);
  const encodedPrice = encodeURIComponent(item.pricePerKg);
  const encodedPhone = encodeURIComponent(item.phone);
  const quantity = Number(item.quantity) || 0;
  const totalValue = quantity * (Number(item.pricePerKg) || 0);
  const recency = recencyLabel(item.createdAt);
  return `
    <article
      class="listing-card clickable-crop-card"
      data-card-source="listing"
      data-crop="${escapeHtml(item.cropType)}"
      data-district="${escapeHtml(item.district)}"
      data-farmer="${escapeHtml(item.farmerName)}"
      data-village="${escapeHtml(item.village)}"
      data-phone="${escapeHtml(item.phone)}"
      data-quantity="${Number(item.quantity)}"
      data-price="${Number(item.pricePerKg)}"
      data-date="${escapeHtml(item.createdAt || '')}"
      data-image="${escapeHtml(image)}"
    >
      <img src="${image}" alt="${item.cropType}" class="card-image" />
      <h4>${item.cropType} - ${fmt(item.pricePerKg)}</h4>
      <p class="listing-meta">${item.farmerName} | ${item.village}, ${item.district}</p>
      <p class="listing-meta">${item.quantity} kg | ${fmtMoney(totalValue)}</p>
      <p class="listing-meta">${recency}</p>
      <div class="actions">
        <a class="wa" target="_blank" href="https://wa.me/91${item.phone}?text=${msg}">${lang === 'ta' ? 'வாட்ஸ்அப் தொடர்பு' : 'WhatsApp Contact'}</a>
        <button
          class="btn chat-help-btn"
          type="button"
          data-phone="${encodedPhone}"
          data-farmer="${encodedFarmer}"
          data-crop="${encodedCrop}"
          data-district="${encodedDistrict}"
          data-quantity="${encodedQuantity}"
          data-price="${encodedPrice}"
        >${i18n[lang].chatbotHelpLabel}</button>
      </div>
    </article>
  `;
}

function renderListings(listings) {
  if (!listings.length) {
    listingCards.innerHTML = `<p class="muted">${lang === 'ta' ? 'பட்டியல் இல்லை' : 'No listings found'}</p>`;
    if (listingSummary) {
      listingSummary.textContent = lang === 'ta'
        ? 'பொருந்தும் பட்டியல் இல்லை'
        : 'No matching listings.';
    }
    setupRevealAnimations();
    return;
  }

  if (listingSummary) {
    const totalQty = listings.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
    listingSummary.textContent = lang === 'ta'
      ? `${listings.length} பட்டியல் | மொத்த அளவு: ${totalQty.toLocaleString('en-IN')} kg`
      : `${listings.length} listings | Total quantity: ${totalQty.toLocaleString('en-IN')} kg`;
  }

  listingCards.innerHTML = listings.map(listingCard).join('');
  setupRevealAnimations();
}

function renderRealGallery(listings) {
  if (!realGalleryCards) return;

  const galleryItems = listings
    .filter((item) => validImageUrl(item.photoUrl) || imageForName(item.cropType))
    .slice(0, 6);

  if (!galleryItems.length) {
    realGalleryCards.innerHTML = `<p class="muted">${lang === 'ta' ? 'படங்கள் கிடைக்கவில்லை' : 'No crop photos available yet.'}</p>`;
    setupRevealAnimations();
    return;
  }

  realGalleryCards.innerHTML = galleryItems.map((item) => `
    <article
      class="gallery-card clickable-crop-card"
      data-card-source="gallery"
      data-crop="${escapeHtml(item.cropType)}"
      data-district="${escapeHtml(item.district)}"
      data-farmer="${escapeHtml(item.farmerName)}"
      data-village="${escapeHtml(item.village)}"
      data-phone="${escapeHtml(item.phone)}"
      data-quantity="${Number(item.quantity)}"
      data-price="${Number(item.pricePerKg)}"
      data-date="${escapeHtml(item.createdAt || '')}"
      data-image="${escapeHtml(validImageUrl(item.photoUrl) ? item.photoUrl : imageForName(item.cropType))}"
    >
      <img src="${validImageUrl(item.photoUrl) ? item.photoUrl : imageForName(item.cropType)}" alt="${item.cropType}" class="gallery-image" />
      <div class="gallery-overlay">
        <h4>${item.cropType}</h4>
        <p>${item.farmerName} | ${item.district}</p>
      </div>
    </article>
  `).join('');
  setupRevealAnimations();
}

function applyAdvancedListingFilters(listings, filters) {
  let output = [...listings];
  const now = Date.now();

  if (filters.stockLevel === 'large') {
    output = output.filter((item) => Number(item.quantity) >= 1000);
  }
  if (filters.stockLevel === 'medium') {
    output = output.filter((item) => Number(item.quantity) >= 400 && Number(item.quantity) < 1000);
  }
  if (filters.stockLevel === 'small') {
    output = output.filter((item) => Number(item.quantity) < 400);
  }

  if (filters.freshness) {
    const daysLimit = Number(filters.freshness);
    if (Number.isFinite(daysLimit) && daysLimit > 0) {
      output = output.filter((item) => {
        const addedAt = Date.parse(item.createdAt || '');
        if (!Number.isFinite(addedAt)) return false;
        const days = (now - addedAt) / (1000 * 60 * 60 * 24);
        return days <= daysLimit;
      });
    }
  }

  if (filters.sortBy === 'priceLow') {
    output.sort((a, b) => Number(a.pricePerKg) - Number(b.pricePerKg));
  } else if (filters.sortBy === 'priceHigh') {
    output.sort((a, b) => Number(b.pricePerKg) - Number(a.pricePerKg));
  } else if (filters.sortBy === 'quantityHigh') {
    output.sort((a, b) => Number(b.quantity) - Number(a.quantity));
  } else {
    output.sort((a, b) => Date.parse(b.createdAt || '') - Date.parse(a.createdAt || ''));
  }

  return output;
}

function renderSchemes(schemes) {
  schemesBox.innerHTML = schemes.map((s) => `
    <article class="scheme-card">
      <span class="tag">${lang === 'ta' ? s.typeTa : s.typeEn}</span>
      <h4>${lang === 'ta' ? s.titleTa : s.titleEn}</h4>
      <p>${lang === 'ta' ? s.benefitTa : s.benefitEn}</p>
      <a href="${s.link}" target="_blank">${lang === 'ta' ? 'மேலும் பார்க்க' : 'Learn more'}</a>
    </article>
  `).join('');
  setupRevealAnimations();
}

function renderAboutMe(data) {
  if (!data) {
    aboutMeBox.innerHTML = `<p class="muted">${lang === 'ta' ? 'விவரம் இல்லை' : 'No profile details available.'}</p>`;
    return;
  }

  const role = lang === 'ta' ? data.roleTa : data.roleEn;
  const bio = lang === 'ta' ? data.bioTa : data.bioEn;
  const mission = lang === 'ta' ? data.missionTa : data.missionEn;
  const name = escapeHtml(data.name || '');
  const firstLetter = name ? name[0].toUpperCase() : 'U';
  const missionLabel = lang === 'ta' ? 'இலக்கு' : 'Mission';
  const locationLabel = lang === 'ta' ? 'இடம்' : 'Location';
  const contactLabel = lang === 'ta' ? 'தொடர்பு' : 'Contact';
  const founderVoice = lang === 'ta' ? 'நிறுவனர் குரல்' : 'Founder Voice';

  aboutMeBox.innerHTML = `
    <div class="about-header-wrap">
      <div class="about-avatar">${firstLetter}</div>
      <div>
        <p class="about-kicker">${founderVoice}</p>
        <h4 class="about-name">${name}</h4>
        <p class="about-role">${escapeHtml(role)}</p>
      </div>
    </div>
    <p class="about-bio">"${escapeHtml(bio)}"</p>
    <div class="about-mission-card">
      <p class="about-label">${missionLabel}</p>
      <p>${escapeHtml(mission)}</p>
    </div>
    <div class="about-meta">
      <span>${locationLabel}: ${escapeHtml(data.location || '')}</span>
      <span>${contactLabel}: ${escapeHtml(data.contact || '')}</span>
    </div>
  `;
  setupRevealAnimations();
}

async function fetchJson(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }
  return res.json();
}

async function loadCoreData() {
  const [market, farmers, listings, schemes, foodItems, insights, livePrices, about] = await Promise.all([
    fetchJson('/api/market-prices'),
    fetchJson('/api/farmers'),
    fetchJson('/api/listings'),
    fetchJson('/api/schemes'),
    fetchJson('/api/food-items'),
    fetchJson('/api/insights'),
    fetchJson('/api/live-district-prices'),
    fetchJson('/api/about')
  ]);

  marketData = market;
  farmersData = farmers;
  listingData = listings;
  liveDistrictData = livePrices;
  aboutData = about;
  const initialFilters = {
    sortBy: filterSort?.value || 'newest',
    stockLevel: filterStock?.value || '',
    freshness: filterFresh?.value || ''
  };
  const visibleListings = applyAdvancedListingFilters(listingData, initialFilters);

  renderMarket(marketData);
  renderLiveDistrictPrices(liveDistrictData);
  renderCompare();
  renderListings(visibleListings);
  renderRealGallery(visibleListings);
  renderSchemes(schemes);
  renderFoodItems(foodItems);
  renderInsights(insights);
  renderAboutMe(aboutData);
  setupRevealAnimations();
}

document.getElementById('farmerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());

  try {
    await fetchJson('/api/farmers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    e.target.reset();
    await loadCoreData();
    alert(lang === 'ta' ? 'விவசாயி பதிவு வெற்றிகரமாக முடிந்தது' : 'Farmer saved successfully');
  } catch (err) {
    alert(err.message);
  }
});

document.getElementById('listingForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());

  try {
    await fetchJson('/api/listings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    e.target.reset();
    await loadCoreData();
    alert(lang === 'ta' ? 'பட்டியல் பதிவு செய்யப்பட்டது' : 'Listing posted');
  } catch (err) {
    alert(err.message);
  }
});

document.getElementById('filterForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const filters = Object.fromEntries(new FormData(e.target).entries());
  const query = new URLSearchParams();

  ['district', 'cropType', 'minPrice', 'maxPrice'].forEach((key) => {
    const value = String(filters[key] || '').trim();
    if (value) query.set(key, value);
  });

  const filtered = await fetchJson(`/api/listings?${query.toString()}`);
  const advancedFiltered = applyAdvancedListingFilters(filtered, filters);
  renderListings(advancedFiltered);
  renderRealGallery(advancedFiltered);
});

if (filterResetBtn) {
  filterResetBtn.addEventListener('click', () => {
    const form = document.getElementById('filterForm');
    form.reset();
    setCropOptions('filterCropSelect', true);
    setAdvancedFilterOptions();
    renderListings(listingData);
    renderRealGallery(listingData);
  });
}

[
  marketCards,
  liveDistrictCards,
  listingCards,
  foodItemsBox,
  realGalleryCards
].forEach((root) => {
  if (root) root.addEventListener('click', onCardClickOpenDetails);
});

listingCards.addEventListener('click', (e) => {
  const button = e.target.closest('.chat-help-btn');
  if (!button) return;

  const listing = {
    phone: safeDecode(button.dataset.phone),
    farmerName: safeDecode(button.dataset.farmer),
    cropType: safeDecode(button.dataset.crop),
    district: safeDecode(button.dataset.district),
    quantity: Number(safeDecode(button.dataset.quantity)) || 100,
    pricePerKg: Number(safeDecode(button.dataset.price)) || 0
  };

  openChatbotForListing(listing);
});

chatbotClose.addEventListener('click', closeChatbotModal);
if (cropDetailClose) cropDetailClose.addEventListener('click', closeCropDetail);

chatbotModal.addEventListener('click', (e) => {
  if (e.target === chatbotModal) closeChatbotModal();
});

if (cropDetailModal) {
  cropDetailModal.addEventListener('click', (e) => {
    if (e.target === cropDetailModal) closeCropDetail();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (cropDetailModal && !cropDetailModal.hidden) closeCropDetail();
  if (!chatbotModal.hidden) closeChatbotModal();
});

chatbotForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!activeChatListing) return;

  const payload = {
    sourceLang: chatbotSourceLang.value,
    targetLang: chatbotTargetLang.value,
    message: chatbotMessage.value,
    context: {
      farmerName: activeChatListing.farmerName,
      crop: activeChatListing.cropType,
      quantity: activeChatListing.quantity,
      district: activeChatListing.district,
      pricePerKg: activeChatListing.pricePerKg
    }
  };

  try {
    const data = await fetchJson('/api/chatbot/assist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    translatedChatMessage = data.translatedMessage || '';
    const suggestions = (data.replySuggestions || []).map((line) => `<li>${escapeHtml(line)}</li>`).join('');
    chatbotResult.innerHTML = `
      <strong>${escapeHtml(data.targetLanguageLabel)}:</strong>
      <p>${escapeHtml(translatedChatMessage)}</p>
      <p><strong>Intent:</strong> ${escapeHtml(data.intent)}</p>
      <p><strong>${lang === 'ta' ? 'பதில் பரிந்துரைகள்' : 'Reply Suggestions'}:</strong></p>
      <ul>${suggestions}</ul>
    `;

    chatbotWhatsAppBtn.href =
      `https://wa.me/91${activeChatListing.phone}?text=${encodeURIComponent(data.whatsappReadyMessage || translatedChatMessage)}`;
  } catch (err) {
    chatbotResult.textContent = err.message;
  }
});

chatbotCopyBtn.addEventListener('click', async () => {
  if (!translatedChatMessage) return;
  try {
    await navigator.clipboard.writeText(translatedChatMessage);
    chatbotResult.insertAdjacentHTML('beforeend', `<p class="muted">${lang === 'ta' ? 'நகலெடுக்கப்பட்டது' : 'Copied to clipboard'}</p>`);
  } catch {
    alert(lang === 'ta' ? 'நகலெடுக்க முடியவில்லை' : 'Unable to copy message');
  }
});

document.getElementById('aiForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const query = new URLSearchParams(Object.fromEntries(new FormData(e.target).entries()));

  try {
    const data = await fetchJson(`/api/suggestion?${query.toString()}`);
    if (!data.recommendedPrice) {
      aiResult.innerHTML = `<strong>${lang === 'ta' ? 'தரவு போதவில்லை' : 'Insufficient data'}</strong><br>${data.reason}`;
      return;
    }

    aiResult.innerHTML = `
      <strong>${lang === 'ta' ? 'பரிந்துரைக்கப்பட்ட விலை' : 'Recommended Price'}: ${fmt(data.recommendedPrice)}</strong><br>
      ${lang === 'ta' ? 'சந்தை சராசரி' : 'Market Avg'}: ${data.marketAverage ? fmt(data.marketAverage) : '-'} | ${lang === 'ta' ? 'அருகிலுள்ள சராசரி' : 'Nearby Avg'}: ${data.nearbyAverage ? fmt(data.nearbyAverage) : '-'}<br>
      ${lang === 'ta' ? 'தேவை மதிப்பெண்' : 'Demand Score'}: ${data.demandScore || '-'} | ${lang === 'ta' ? 'போக்கு' : 'Trend'}: ${data.trend}<br>
      ${lang === 'ta' ? 'மாதிரி' : 'Model'}: v${data.modelVersion} (${data.confidence})
    `;
  } catch (err) {
    aiResult.textContent = err.message;
  }
});

langToggle.addEventListener('click', async () => {
  lang = lang === 'en' ? 'ta' : 'en';
  applyTranslations();
  await loadCoreData();
});

applyTranslations();
loadCoreData().catch((err) => {
  console.error(err);
  alert('Failed to load data from backend.');
});

setInterval(async () => {
  try {
    liveDistrictData = await fetchJson('/api/live-district-prices');
    renderLiveDistrictPrices(liveDistrictData);
  } catch (err) {
    console.error('Live district refresh failed', err);
  }
}, 30000);
