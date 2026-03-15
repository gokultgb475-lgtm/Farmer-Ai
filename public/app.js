const crops = [
  'Paddy',
  'Rice',
  'Wheat',
  'Maize',
  'Ragi',
  'Cumbu',
  'Thinai',
  'Tomato',
  'Onion',
  'Potato',
  'Banana',
  'Sugarcane',
  'Cotton',
  'Groundnut',
  'Black Gram',
  'Green Gram',
  'Red Gram',
  'Sesame',
  'Copra',
  'Mango',
  'Guava',
  'Papaya',
  'Pineapple',
  'Pomegranate',
  'Watermelon',
  'Grapes',
  'Orange',
  'Sapota',
  'Jackfruit',
  'Lemon',
  'Amla',
  'Muskmelon',
  'Apple',
  'Avocado',
  'Turmeric',
  'Coconut',
  'Chilli',
  'Brinjal',
  'Drumstick',
  'Carrot',
  'Cabbage',
  'Cauliflower',
  'Ladies Finger',
  'Beans',
  'Bottle Gourd',
  'Radish',
  'Bitter Gourd',
  'Snake Gourd',
  'Cucumber',
  'Beetroot',
  'Pumpkin',
  'Capsicum'
];

const tamilNaduDistricts = [
  'Ariyalur',
  'Chengalpattu',
  'Chennai',
  'Coimbatore',
  'Cuddalore',
  'Dharmapuri',
  'Dindigul',
  'Erode',
  'Kallakurichi',
  'Kanchipuram',
  'Kanyakumari',
  'Karur',
  'Krishnagiri',
  'Madurai',
  'Mayiladuthurai',
  'Nagapattinam',
  'Namakkal',
  'Nilgiris',
  'Perambalur',
  'Pudukkottai',
  'Ramanathapuram',
  'Ranipet',
  'Salem',
  'Sivaganga',
  'Tenkasi',
  'Thanjavur',
  'Theni',
  'Thoothukudi',
  'Tiruchirappalli',
  'Tirunelveli',
  'Tirupathur',
  'Tiruppur',
  'Tiruvallur',
  'Tiruvannamalai',
  'Tiruvarur',
  'Vellore',
  'Viluppuram',
  'Virudhunagar'
];

const i18n = {
  en: {
    badge: 'Verified Live Mandi Intelligence',
    heroTitle: 'Professional Market Intelligence For Every Farmer',
    heroSub: 'Real Tamil Nadu mandi prices, direct buyer access, and AI decision support built for farmer growth.',
    marketTitle: 'Verified Live Market Board',
    liveDistrictTitle: 'District Live Price Pulse',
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
    tnLiveTitle: 'Official Tamil Nadu Live Crop, Vegetable & Fruit Prices',
    tnLiveSearch: 'Search crop, vegetable, fruit, district, city',
    realGalleryTitle: 'Real Farmer Field Moments',
    realGallerySub: 'Live listings with crop photos'
  },
  ta: {
    badge: 'சரிபார்க்கப்பட்ட நேரடி மண்டி தகவல்',
    heroTitle: 'ஒவ்வொரு விவசாயிக்கும் தொழில்முறை சந்தை நுண்ணறிவு',
    heroSub: 'தமிழ்நாடு விவசாயிகளுக்காக உண்மையான நேரடி சந்தை விலை, நேரடி வாங்குபவர் இணைப்பு, மற்றும் ஏ.ஐ ஆதரவு.',
    marketTitle: 'சரிபார்க்கப்பட்ட நேரடி சந்தை பலகை',
    liveDistrictTitle: 'மாவட்ட நேரடி விலை நிலை',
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
    tnLiveTitle: 'அதிகாரப்பூர்வ தமிழ்நாடு நேரடி பயிர், காய்கறி மற்றும் பழ விலைகள்',
    tnLiveSearch: 'பயிர், காய்கறி, பழம், மாவட்டம், நகரம் தேடவும்',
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
let revealAnimationFrame = 0;
const revealQueue = new Set();
const revealTargetsSelector = '.card, .market-card, .listing-card, .scheme-card, .mini, .gallery-card';
const reducedMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let activeCropDetail = null;
let tnLiveData = {
  generatedAt: '',
  totalRecords: 0,
  returnedRecords: 0,
  totalDistricts: tamilNaduDistricts.length,
  totalItems: 0,
  categories: [],
  districts: [],
  records: []
};
let tnLiveSearchDebounce = 0;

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
const filterDistrictInputEl = document.getElementById('filterDistrictInput');
const filterForm = document.getElementById('filterForm');
const filterResetBtn = document.getElementById('filterResetBtn');
const listingSummary = document.getElementById('listingSummary');
const realGalleryCards = document.getElementById('realGalleryCards');
const tnLiveFilterForm = document.getElementById('tnLiveFilterForm');
const tnLiveSearchInput = document.getElementById('tnLiveSearch');
const tnLiveCategorySelect = document.getElementById('tnLiveCategory');
const tnLiveDistrictSelect = document.getElementById('tnLiveDistrict');
const tnLiveResetBtn = document.getElementById('tnLiveResetBtn');
const tnLiveRows = document.getElementById('tnLiveRows');
const tnLiveSummary = document.getElementById('tnLiveSummary');
const tnLiveMeta = document.getElementById('tnLiveMeta');
const cropDetailModal = document.getElementById('cropDetailModal');
const cropDetailClose = document.getElementById('cropDetailClose');
const cropDetailTitle = document.getElementById('cropDetailTitle');
const cropDetailBody = document.getElementById('cropDetailBody');

document.addEventListener('error', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLImageElement)) return;
  if (target.dataset.fallbackApplied === '1') return;
  target.dataset.fallbackApplied = '1';
  target.src = '/images/default.jpg';
}, true);
const farmerForm = document.getElementById('farmerForm');
const listingForm = document.getElementById('listingForm');
const aiForm = document.getElementById('aiForm');
const backButtons = document.querySelectorAll('[data-back-button]');
const farmerAuthLink = document.getElementById('farmerAuthLink');
const farmerRegisterLink = document.getElementById('farmerRegisterLink');
const farmerLogoutBtn = document.getElementById('farmerLogoutBtn');
const AUTH_TOKEN_KEY = 'uzhavar_farmer_token';
const AUTH_USER_KEY = 'uzhavar_farmer_user';

function backOrHome() {
  if (window.history.length > 1) {
    window.history.back();
    return;
  }
  window.location.href = '/';
}

function readAuthToken() {
  return localStorage.getItem(AUTH_TOKEN_KEY) || '';
}

function clearAuthSession() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_USER_KEY);
}

function setLoggedOutNav() {
  if (farmerAuthLink) {
    farmerAuthLink.textContent = 'Login';
    farmerAuthLink.href = '/farmer-auth.html?mode=login';
    farmerAuthLink.hidden = false;
  }
  if (farmerRegisterLink) farmerRegisterLink.hidden = false;
  if (farmerLogoutBtn) farmerLogoutBtn.hidden = true;
}

function setLoggedInNav() {
  if (farmerAuthLink) {
    farmerAuthLink.textContent = 'Login';
    farmerAuthLink.href = '/farmer-auth.html?mode=login';
    farmerAuthLink.hidden = true;
  }
  if (farmerRegisterLink) farmerRegisterLink.hidden = true;
  if (farmerLogoutBtn) farmerLogoutBtn.hidden = false;
}

function loginRedirectUrl() {
  return `/farmer-auth.html?mode=login&redirect=${encodeURIComponent('/')}`;
}

async function ensureDashboardAccess() {
  const token = readAuthToken();
  if (!token) {
    setLoggedOutNav();
    window.location.replace(loginRedirectUrl());
    return false;
  }

  try {
    const response = await fetch('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('invalid session');
    await response.json();
    setLoggedInNav();
    return true;
  } catch {
    clearAuthSession();
    setLoggedOutNav();
    window.location.replace(loginRedirectUrl());
    return false;
  }
}

function setCropOptions(selectId, allowAll = false) {
  const select = document.getElementById(selectId);
  if (!select) return;
  const allLabel = lang === 'ta' ? 'அனைத்து பயிர்கள்' : 'All Crops';
  const options = allowAll ? [`<option value="">${allLabel}</option>`] : [];
  crops.forEach((crop) => options.push(`<option value="${crop}">${crop}</option>`));
  select.innerHTML = options.join('');
}

function setDistrictOptions(
  inputId = 'filterDistrictInput',
  datalistId = 'filterDistrictOptions',
  searchTerm = ''
) {
  const input = document.getElementById(inputId);
  const datalist = document.getElementById(datalistId);
  const countHint = document.getElementById('districtCountHint');
  if (!input || !datalist) return;

  const currentValue = String(input.value || '').trim();
  const districtMap = new Map();
  [
    ...tamilNaduDistricts,
    ...listingData
      .map((row) => String(row?.district || '').trim())
      .filter(Boolean)
  ].forEach((districtName) => {
    const key = normalizeText(districtName);
    if (!key || districtMap.has(key)) return;
    districtMap.set(key, districtName);
  });

  const allDistricts = Array.from(districtMap.values())
    .sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));

  const normalizedTerm = normalizeText(searchTerm);
  const visibleDistricts = normalizedTerm
    ? allDistricts.filter((district) => normalizeText(district).includes(normalizedTerm))
    : allDistricts;

  datalist.innerHTML = visibleDistricts
    .map((district) => `<option value="${district}"></option>`)
    .join('');

  input.value = currentValue;

  if (countHint) {
    countHint.textContent = lang === 'ta'
      ? `தமிழ்நாடு மாவட்டங்கள்: ${allDistricts.length}`
      : `Tamil Nadu districts: ${allDistricts.length}`;
  }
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

function readTamilNaduLiveFilters() {
  return {
    q: String(tnLiveSearchInput?.value || '').trim(),
    category: String(tnLiveCategorySelect?.value || '').trim(),
    district: String(tnLiveDistrictSelect?.value || '').trim()
  };
}

function setTamilNaduLiveCategoryOptions(categories = []) {
  if (!tnLiveCategorySelect) return;
  const selected = String(tnLiveCategorySelect.value || '').trim();
  const seen = new Set();
  const unique = categories
    .map((value) => String(value || '').trim())
    .filter((value) => {
      if (!value) return false;
      const key = normalizeText(value);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
  const allLabel = lang === 'ta' ? 'அனைத்து வகைகள்' : 'All Categories';
  tnLiveCategorySelect.innerHTML = [
    `<option value="">${allLabel}</option>`,
    ...unique.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`)
  ].join('');
  tnLiveCategorySelect.value = unique.some((item) => normalizeText(item) === normalizeText(selected))
    ? selected
    : '';
}

function setTamilNaduLiveDistrictOptions(districts = []) {
  if (!tnLiveDistrictSelect) return;
  const selected = String(tnLiveDistrictSelect.value || '').trim();
  const districtMap = new Map();
  [...tamilNaduDistricts, ...districts]
    .map((value) => String(value || '').trim())
    .filter(Boolean)
    .forEach((district) => {
      const key = normalizeText(district);
      if (!districtMap.has(key)) districtMap.set(key, district);
    });

  const options = Array.from(districtMap.values())
    .sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
  const allLabel = lang === 'ta' ? 'அனைத்து மாவட்டங்கள்' : 'All Districts';

  tnLiveDistrictSelect.innerHTML = [
    `<option value="">${allLabel}</option>`,
    ...options.map((district) => `<option value="${escapeHtml(district)}">${escapeHtml(district)}</option>`)
  ].join('');
  tnLiveDistrictSelect.value = options.some((item) => normalizeText(item) === normalizeText(selected))
    ? selected
    : '';
}

function buildTamilNaduLivePriceUrl(filters = {}) {
  const query = new URLSearchParams();
  if (filters.q) query.set('q', filters.q);
  if (filters.category) query.set('category', filters.category);
  if (filters.district) query.set('district', filters.district);
  query.set('limit', '6000');
  return `/api/live-tn-prices?${query.toString()}`;
}

function formatChangePercent(value) {
  const change = Number(value);
  if (!Number.isFinite(change)) {
    return {
      text: '0.00%',
      cssClass: 'tn-live-change tn-live-change-flat'
    };
  }

  const direction = change > 0 ? '+' : '';
  const cssClass = change > 0
    ? 'tn-live-change tn-live-change-up'
    : change < 0
      ? 'tn-live-change tn-live-change-down'
      : 'tn-live-change tn-live-change-flat';

  return {
    text: `${direction}${change.toFixed(2)}%`,
    cssClass
  };
}

function renderTamilNaduLivePrices(payload = tnLiveData) {
  if (!tnLiveRows || !tnLiveSummary || !tnLiveMeta) return;
  const records = Array.isArray(payload?.records) ? payload.records : [];
  const sourceLabel = payload.isRealData
    ? phrase('Source: AGMARKNET (Official data.gov.in)', 'மூலம்: AGMARKNET (அதிகாரப்பூர்வ data.gov.in)')
    : phrase('Source: Fallback data (configure DATA_GOV_API_KEY)', 'மூலம்: மாற்று தரவு (DATA_GOV_API_KEY சேர்க்கவும்)');
  const warningText = payload.warning ? ` | ${payload.warning}` : '';

  if (!records.length) {
    tnLiveRows.innerHTML = `<tr><td colspan="9" class="muted">${lang === 'ta' ? 'நேரடி விலை தரவு இல்லை.' : 'No Tamil Nadu live price data found.'}</td></tr>`;
    tnLiveSummary.textContent = lang === 'ta'
      ? 'தேடலுக்கு பொருந்தும் விலை தரவு இல்லை.'
      : 'No price rows match your filters.';
    tnLiveMeta.textContent = `${sourceLabel}${warningText}`;
    return;
  }

  const locale = lang === 'ta' ? 'ta-IN' : 'en-IN';
  const updatedText = payload.generatedAt
    ? new Date(payload.generatedAt).toLocaleTimeString(locale, {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
    : '-';

  tnLiveMeta.textContent = lang === 'ta'
    ? `நேரம்: ${updatedText} | ${sourceLabel}${warningText}`
    : `Live: ${updatedText} | ${sourceLabel}${warningText}`;
  tnLiveSummary.textContent = lang === 'ta'
    ? `காண்பிப்பு: ${payload.returnedRecords} / ${payload.totalRecords} | மாவட்டங்கள்: ${payload.totalDistricts} | பொருட்கள்: ${payload.totalItems}`
    : `Showing ${payload.returnedRecords} / ${payload.totalRecords} rows | Districts: ${payload.totalDistricts} | Items: ${payload.totalItems}`;

  tnLiveRows.innerHTML = records.map((row) => {
    const changeInfo = formatChangePercent(row.changePct);
    const updated = row.updatedAt
      ? new Date(row.updatedAt).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      : '-';

    return `
      <tr>
        <td><strong>${escapeHtml(row.crop)}</strong></td>
        <td>${escapeHtml(row.category)}</td>
        <td>${escapeHtml(row.district)}</td>
        <td>${escapeHtml(row.city)}</td>
        <td>${escapeHtml(row.market)}</td>
        <td><strong>${fmt(row.pricePerKg)}</strong></td>
        <td>${fmt(row.lowPrice)} - ${fmt(row.highPrice)}</td>
        <td><span class="${changeInfo.cssClass}">${changeInfo.text}</span></td>
        <td>${updated}</td>
      </tr>
    `;
  }).join('');
}

async function loadTamilNaduLivePrices(filters = readTamilNaduLiveFilters()) {
  if (!tnLiveRows) return;
  const payload = await fetchJson(buildTamilNaduLivePriceUrl(filters));
  tnLiveData = payload;
  setTamilNaduLiveCategoryOptions(payload.categories || []);
  setTamilNaduLiveDistrictOptions(payload.districts || []);
  if (tnLiveSearchInput) tnLiveSearchInput.value = filters.q || '';
  if (tnLiveCategorySelect) tnLiveCategorySelect.value = filters.category || '';
  if (tnLiveDistrictSelect) tnLiveDistrictSelect.value = filters.district || '';
  renderTamilNaduLivePrices(payload);
}

function applyTranslations() {
  const filterState = {
    district: document.getElementById('filterDistrictInput')?.value || '',
    cropType: document.getElementById('filterCropSelect')?.value || '',
    sortBy: filterSort?.value || 'newest',
    stockLevel: filterStock?.value || '',
    freshness: filterFresh?.value || '',
    liveSearch: tnLiveSearchInput?.value || '',
    liveCategory: tnLiveCategorySelect?.value || '',
    liveDistrict: tnLiveDistrictSelect?.value || ''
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
  setDistrictOptions('filterDistrictInput', 'filterDistrictOptions');
  setCropOptions('filterCropSelect', true);
  setAdvancedFilterOptions();
  setTamilNaduLiveCategoryOptions(tnLiveData.categories || []);
  setTamilNaduLiveDistrictOptions(tnLiveData.districts || []);

  const filterDistrictInput = document.getElementById('filterDistrictInput');
  if (filterDistrictInput) filterDistrictInput.value = filterState.district;
  const filterCropSelect = document.getElementById('filterCropSelect');
  if (filterCropSelect) filterCropSelect.value = filterState.cropType;
  if (filterSort) filterSort.value = filterState.sortBy;
  if (filterStock) filterStock.value = filterState.stockLevel;
  if (filterFresh) filterFresh.value = filterState.freshness;
  if (tnLiveSearchInput) tnLiveSearchInput.value = filterState.liveSearch;
  if (tnLiveCategorySelect) tnLiveCategorySelect.value = filterState.liveCategory;
  if (tnLiveDistrictSelect) tnLiveDistrictSelect.value = filterState.liveDistrict;
  renderTamilNaduLivePrices(tnLiveData);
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

function setupRevealAnimations(root = document) {
  if (reducedMotionPreference.matches) return;

  if (root && (root === document || root instanceof Element)) {
    revealQueue.add(root);
  }

  if (revealAnimationFrame) return;

  revealAnimationFrame = window.requestAnimationFrame(() => {
    revealAnimationFrame = 0;

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            entry.target.addEventListener('transitionend', () => {
              entry.target.classList.add('reveal-complete');
              entry.target.style.removeProperty('--stagger');
            }, { once: true });
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
      );
    }

    const roots = revealQueue.size ? Array.from(revealQueue) : [document];
    revealQueue.clear();

    roots.forEach((scopeRoot) => {
      const targets = scopeRoot.querySelectorAll(revealTargetsSelector);
      let staggerIndex = 0;

      targets.forEach((el) => {
        if (el.dataset.revealReady === '1' || el.classList.contains('is-visible')) return;
        el.dataset.revealReady = '1';
        el.classList.add('reveal-target');
        el.style.setProperty('--stagger', `${Math.min(staggerIndex, 6) * 36}ms`);
        staggerIndex += 1;
        revealObserver.observe(el);
      });
    });
  });
}

function imageForName(name) {
  const rawName = String(name || '').trim();
  if (!rawName) return '/images/default.jpg';
  const key = rawName.toLowerCase().replace(/[^a-z]/g, '');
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
  if (map[key]) return map[key];
  if (key.includes('rice')) return '/images/rice.jpg';
  if (key.includes('paddy')) return '/images/paddy.jpg';
  if (key.includes('coconut') || key.includes('copra')) return '/images/coconut.jpg';
  if (key.includes('chilli') || key.includes('chili')) return '/images/chilli.jpg';
  if (key.includes('groundnut') || key.includes('peanut')) return '/images/groundnut.jpg';
  if (key.includes('drumstick') || key.includes('moringa')) return '/images/drumstick.jpg';
  if (key.includes('banana') || key.includes('plantain')) return '/images/banana.jpg';
  if (key.includes('mango')) return '/images/mango.jpg';
  if (key.includes('guava')) return '/images/guava.jpg';
  return `/api/media/crop-image?name=${encodeURIComponent(rawName)}`;
}

function districtImageForName(district, city = '') {
  const districtName = String(district || '').trim();
  const cityName = String(city || '').trim();
  if (!districtName && !cityName) return '/images/default.jpg';
  const params = new URLSearchParams();
  if (districtName) params.set('district', districtName);
  if (cityName) params.set('city', cityName);
  return `/api/media/district-image?${params.toString()}`;
}

function validImageUrl(url) {
  return typeof url === 'string' && (
    url.startsWith('https://') ||
    url.startsWith('http://') ||
    /^data:image\/(?:png|jpe?g|webp|gif);base64,/i.test(url) ||
    url.startsWith('/images/') ||
    url.startsWith('/api/media/') ||
    /\.(png|jpg|jpeg|webp|svg)(\?.*)?$/i.test(url)
  );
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
      <img
        src="${escapeHtml(payload.image)}"
        alt="${escapeHtml(payload.crop || 'Crop')}"
        class="detail-image"
        loading="eager"
        decoding="async"
        fetchpriority="high"
        width="480"
        height="320"
      />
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
    setupRevealAnimations(marketCards);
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
      <img
        src="${imageForName(p.crop)}"
        alt="${p.crop}"
        class="card-image"
        loading="lazy"
        decoding="async"
        fetchpriority="low"
        width="640"
        height="400"
      />
      <div class="tag">${p.crop}</div>
      <h4>${p.market}</h4>
      <p class="listing-meta">${p.district}</p>
      <strong>${fmt(p.pricePerKg)}</strong>
      ${p.pricePerKg === best ? `<p class="muted">${lang === 'ta' ? 'சிறந்த விலை' : 'Best selling price'}</p>` : ''}
    </article>
  `).join('');
  setupRevealAnimations(marketCards);
}

function renderLiveDistrictPrices(payload) {
  if (!payload || !Array.isArray(payload.districts) || payload.districts.length === 0) {
    liveDistrictCards.innerHTML = `<p class="muted">${lang === 'ta' ? 'மாவட்ட விலை தரவு இல்லை' : 'No district price data available.'}</p>`;
    liveUpdateText.textContent = '';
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
    <div class="swiper-slide">
      <article
        class="food-slide-card clickable-crop-card"
        data-card-source="district"
        data-crop="${escapeHtml(row.bestCrop)}"
        data-district="${escapeHtml(row.district)}"
        data-market="${escapeHtml(row.market)}"
        data-price="${Number(row.bestPrice)}"
        data-average-price="${Number(row.averagePrice)}"
        data-records="${Number(row.records || 0)}"
        data-date="${escapeHtml(row.updatedAt || '')}"
        data-image="${escapeHtml(districtImageForName(row.district, row.city))}"
      >
        <div class="food-slide-img-wrap">
          <img
            src="${districtImageForName(row.district, row.city)}"
            alt="${row.district}"
            class="food-slide-img"
            loading="lazy"
            decoding="async"
            width="640"
            height="400"
          />
        </div>
        <div class="food-slide-body">
          <div class="tag" style="margin-bottom:0.35rem">${row.district}</div>
          <h4 class="food-slide-name">${row.bestCrop}</h4>
          <p class="food-slide-meta">${row.market}</p>
          <span class="food-slide-price">${fmt(row.bestPrice)}</span>
          <p class="food-slide-meta" style="margin-top:0.25rem">${lang === 'ta' ? 'சராசரி' : 'Avg'}: ${fmt(row.averagePrice)}</p>
        </div>
      </article>
    </div>
  `).join('');

  if (window._districtSwiper) {
    window._districtSwiper.destroy(true, true);
    window._districtSwiper = null;
  }

  if (payload.districts.length) {
    window._districtSwiper = new Swiper('.district-carousel', {
      slidesPerView: 5,
      spaceBetween: 24,
      loop: true,
      speed: 5000,
      autoplay: {
        delay: 0,
        disableOnInteraction: false,
        reverseDirection: false
      },
      freeMode: {
        enabled: true,
        momentum: false
      },
      grabCursor: true,
      allowTouchMove: true,
      breakpoints: {
        0:    { slidesPerView: 1.5, spaceBetween: 12 },
        640:  { slidesPerView: 3, spaceBetween: 16 },
        1024: { slidesPerView: 5, spaceBetween: 24 }
      }
    });

    const carouselEl = document.querySelector('.district-carousel');
    if (carouselEl) {
      carouselEl.addEventListener('mouseenter', () => {
        if (window._districtSwiper && window._districtSwiper.autoplay) {
          window._districtSwiper.autoplay.stop();
        }
      });
      carouselEl.addEventListener('mouseleave', () => {
        if (window._districtSwiper && window._districtSwiper.autoplay) {
          window._districtSwiper.autoplay.start();
        }
      });
    }
  }
}

function renderCompare() {
  if (!farmersData.length || !marketData.length) {
    comparePanel.innerHTML = `<span class="muted">${lang === 'ta' ? 'விவசாயி-சந்தை ஒப்பீடு கிடைக்கவில்லை.' : 'Farmer-market comparison not available yet.'}</span>`;
    setupRevealAnimations(comparePanel);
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
  setupRevealAnimations(comparePanel);
}

function renderFoodItems(items) {
  foodItemsBox.innerHTML = items.map((item) => `
    <div class="swiper-slide">
      <article
        class="food-slide-card clickable-crop-card"
        data-card-source="food"
        data-crop="${escapeHtml(item.name)}"
        data-district="${escapeHtml(item.sourceDistrict)}"
        data-type="${escapeHtml(item.type)}"
        data-price="${Number(item.pricePerKg)}"
        data-date="${escapeHtml(item.createdAt || '')}"
        data-image="${escapeHtml(validImageUrl(item.imageUrl) ? item.imageUrl : imageForName(item.name))}"
      >
        <div class="food-slide-img-wrap">
          <img
            src="${validImageUrl(item.imageUrl) ? item.imageUrl : imageForName(item.name)}"
            alt="${item.name}"
            class="food-slide-img"
            loading="lazy"
            decoding="async"
            width="640"
            height="400"
          />
        </div>
        <div class="food-slide-body">
          <h4 class="food-slide-name">${item.name}</h4>
          <p class="food-slide-meta">${item.type} | ${item.sourceDistrict}</p>
          <span class="food-slide-price">${fmt(item.pricePerKg)}</span>
        </div>
      </article>
    </div>
  `).join('');

  if (window._foodSwiper) {
    window._foodSwiper.destroy(true, true);
    window._foodSwiper = null;
  }

  if (items.length) {
    window._foodSwiper = new Swiper('.food-carousel', {
      slidesPerView: 5,
      spaceBetween: 24,
      loop: true,
      speed: 4000,
      autoplay: {
        delay: 0,
        disableOnInteraction: false
      },
      freeMode: {
        enabled: true,
        momentum: false
      },
      grabCursor: true,
      allowTouchMove: true,
      breakpoints: {
        0:    { slidesPerView: 1.5, spaceBetween: 12 },
        640:  { slidesPerView: 3, spaceBetween: 16 },
        1024: { slidesPerView: 5, spaceBetween: 24 }
      }
    });

    const carouselEl = document.querySelector('.food-carousel');
    if (carouselEl) {
      carouselEl.addEventListener('mouseenter', () => {
        if (window._foodSwiper && window._foodSwiper.autoplay) {
          window._foodSwiper.autoplay.stop();
        }
      });
      carouselEl.addEventListener('mouseleave', () => {
        if (window._foodSwiper && window._foodSwiper.autoplay) {
          window._foodSwiper.autoplay.start();
        }
      });
    }
  }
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
  setupRevealAnimations(insightCards);
}

function formattedListingDate(value) {
  const parsed = Date.parse(value || '');
  if (!Number.isFinite(parsed)) return '-';
  return new Date(parsed).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

function buildWhatsAppLink(phone, message) {
  const digits = String(phone || '').replace(/\D/g, '');
  const waPhone = digits.startsWith('91') ? digits : `91${digits}`;
  return `https://wa.me/${waPhone}?text=${encodeURIComponent(message)}`;
}

function listingCard(item) {
  const image = validImageUrl(item.photoUrl) ? item.photoUrl : imageForName(item.cropType);
  const encodedFarmer = encodeURIComponent(item.farmerName);
  const encodedCrop = encodeURIComponent(item.cropType);
  const encodedDistrict = encodeURIComponent(item.district);
  const encodedQuantity = encodeURIComponent(item.quantity);
  const encodedPrice = encodeURIComponent(item.pricePerKg);
  const encodedPhone = encodeURIComponent(item.phone);
  const quantity = Number(item.quantity) || 0;
  const unitPrice = Number(item.pricePerKg) || 0;
  const totalValue = quantity * unitPrice;
  const recency = recencyLabel(item.createdAt);
  const postedOn = formattedListingDate(item.createdAt);
  const quantityText = `${quantity.toLocaleString('en-IN')} kg`;
  const priceText = fmt(unitPrice);
  const totalText = fmtMoney(totalValue);

  const fullDetailsMessage = lang === 'ta'
    ? `வணக்கம் ${item.farmerName},\n\nநான் உங்கள் ${item.cropType} பட்டியலைப் பார்த்தேன். வாங்க ஆர்வமாக உள்ளேன்.\n\nபட்டியல் முழு விவரம்:\n- பயிர்: ${item.cropType}\n- அளவு: ${quantityText}\n- விலை: ${priceText}\n- மொத்த மதிப்பு: ${totalText}\n- கிராமம்: ${item.village}\n- மாவட்டம்: ${item.district}\n- தொடர்பு எண்: ${item.phone}\n- பதிவிட்ட தேதி: ${postedOn}\n\nதற்போதைய இருப்பு மற்றும் இறுதி விலையை பகிரவும்.`
    : `Hello ${item.farmerName},\n\nI am interested in your ${item.cropType} listing.\n\nFull listing details:\n- Crop: ${item.cropType}\n- Quantity: ${quantityText}\n- Price: ${priceText}\n- Total value: ${totalText}\n- Village: ${item.village}\n- District: ${item.district}\n- Contact: ${item.phone}\n- Posted on: ${postedOn}\n\nPlease confirm current stock and your best final price.`;

  const negotiateMessage = lang === 'ta'
    ? `வணக்கம் ${item.farmerName}, ${item.cropType}க்கு விலை பேசி ஒப்பந்தம் செய்ய விரும்புகிறேன்.\nஅளவு: ${quantityText}\nதற்போதைய விலை: ${priceText}\nசிறந்த பேசக்கூடிய விலையை தெரிவிக்கவும்.`
    : `Hello ${item.farmerName}, I want to negotiate price for ${item.cropType}.\nQuantity: ${quantityText}\nCurrent listed price: ${priceText}\nPlease share your best negotiable price.`;

  const logisticsMessage = lang === 'ta'
    ? `வணக்கம் ${item.farmerName}, ${item.cropType}க்கு எடுப்பு/டெலிவரி விவரம் வேண்டுகிறது.\nஇடம்: ${item.village}, ${item.district}\nஅளவு: ${quantityText}\nஎந்த தேதி கிடைக்கும் என்று பகிரவும்.`
    : `Hello ${item.farmerName}, I need pickup/delivery details for ${item.cropType}.\nLocation: ${item.village}, ${item.district}\nQuantity: ${quantityText}\nPlease share available date and transport details.`;

  const confirmMessage = lang === 'ta'
    ? `வணக்கம் ${item.farmerName}, ${item.cropType}க்கான ஆர்டரை உறுதி செய்ய விரும்புகிறேன்.\nஅளவு: ${quantityText}\nவிலை: ${priceText}\nஅடுத்த படியை தெரிவிக்கவும்.`
    : `Hello ${item.farmerName}, I would like to confirm the order for ${item.cropType}.\nQuantity: ${quantityText}\nPrice: ${priceText}\nPlease share next steps to complete the deal.`;

  const waPrimaryLabel = lang === 'ta' ? 'முழு விவரம் WhatsApp' : 'WhatsApp Full Details';
  const waNegotiateLabel = lang === 'ta' ? 'விலை பேச' : 'Negotiate Price';
  const waLogisticsLabel = lang === 'ta' ? 'எடுப்பு / டெலிவரி' : 'Pickup / Delivery';
  const waConfirmLabel = lang === 'ta' ? 'ஆர்டர் உறுதி' : 'Confirm Order';

  const waFullLink = buildWhatsAppLink(item.phone, fullDetailsMessage);
  const waNegotiateLink = buildWhatsAppLink(item.phone, negotiateMessage);
  const waLogisticsLink = buildWhatsAppLink(item.phone, logisticsMessage);
  const waConfirmLink = buildWhatsAppLink(item.phone, confirmMessage);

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
      <img
        src="${image}"
        alt="${item.cropType}"
        class="card-image"
        loading="lazy"
        decoding="async"
        fetchpriority="low"
        width="640"
        height="400"
      />
      <h4>${item.cropType} - ${fmt(item.pricePerKg)}</h4>
      <p class="listing-meta">${item.farmerName} | ${item.village}, ${item.district}</p>
      <p class="listing-meta">${item.quantity} kg | ${fmtMoney(totalValue)}</p>
      <p class="listing-meta">${recency}</p>
      <div class="actions listing-primary-actions">
        <a class="wa action-btn action-btn-main" target="_blank" href="${waFullLink}">${waPrimaryLabel}</a>
        <button
          class="btn chat-help-btn action-btn action-btn-chat"
          type="button"
          data-phone="${encodedPhone}"
          data-farmer="${encodedFarmer}"
          data-crop="${encodedCrop}"
          data-district="${encodedDistrict}"
          data-quantity="${encodedQuantity}"
          data-price="${encodedPrice}"
        >${i18n[lang].chatbotHelpLabel}</button>
      </div>
      <div class="wa-more listing-secondary-actions">
        <a class="wa action-btn action-btn-tone action-btn-negotiate" target="_blank" href="${waNegotiateLink}">${waNegotiateLabel}</a>
        <a class="wa action-btn action-btn-tone action-btn-logistics" target="_blank" href="${waLogisticsLink}">${waLogisticsLabel}</a>
        <a class="wa action-btn action-btn-tone action-btn-confirm" target="_blank" href="${waConfirmLink}">${waConfirmLabel}</a>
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
    setupRevealAnimations(listingCards);
    return;
  }

  if (listingSummary) {
    const totalQty = listings.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
    listingSummary.textContent = lang === 'ta'
      ? `${listings.length} பட்டியல் | மொத்த அளவு: ${totalQty.toLocaleString('en-IN')} kg`
      : `${listings.length} listings | Total quantity: ${totalQty.toLocaleString('en-IN')} kg`;
  }

  listingCards.innerHTML = listings.map(listingCard).join('');
  setupRevealAnimations(listingCards);
}

function renderRealGallery(listings) {
  if (!realGalleryCards) return;

  const galleryItems = listings
    .filter((item) => validImageUrl(item.photoUrl) || imageForName(item.cropType))
    .slice(0, 6);

  if (!galleryItems.length) {
    realGalleryCards.innerHTML = `<p class="muted">${lang === 'ta' ? 'படங்கள் கிடைக்கவில்லை' : 'No crop photos available yet.'}</p>`;
    setupRevealAnimations(realGalleryCards);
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
      <img
        src="${validImageUrl(item.photoUrl) ? item.photoUrl : imageForName(item.cropType)}"
        alt="${item.cropType}"
        class="gallery-image"
        loading="lazy"
        decoding="async"
        fetchpriority="low"
        width="800"
        height="500"
      />
      <div class="gallery-overlay">
        <h4>${item.cropType}</h4>
        <p>${item.farmerName} | ${item.district}</p>
      </div>
    </article>
  `).join('');
  setupRevealAnimations(realGalleryCards);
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
  setupRevealAnimations(schemesBox);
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
  const contactLabel = lang === 'ta' ? 'மின்னஞ்சல்' : 'Email';
  const founderVoice = lang === 'ta' ? 'நிறுவனர் குரல்' : 'Founder Voice';
  const profileTagline = lang === 'ta' ? 'விவசாயிகளுக்கான டிஜிட்டல் பாலம்' : 'Building a digital bridge for farmers';
  const contactRaw = String(data.contact || '').trim();
  const contactValue = escapeHtml(contactRaw);
  const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactRaw);
  const mailHref = hasEmail ? encodeURI(`mailto:${contactRaw}`) : '#';
  const connectLabel = lang === 'ta' ? 'மின்னஞ்சல் அனுப்பு' : 'Send Email';

  aboutMeBox.innerHTML = `
    <div class="about-shell">
      <div class="about-header-wrap">
        <div class="about-avatar">${firstLetter}</div>
        <div class="about-title-wrap">
          <p class="about-kicker">${founderVoice}</p>
          <h4 class="about-name">${name}</h4>
          <p class="about-role">${escapeHtml(role)}</p>
          <p class="about-tagline">${profileTagline}</p>
        </div>
        ${hasEmail ? `<a class="about-contact-btn" href="${mailHref}">${connectLabel}</a>` : ''}
      </div>
      <p class="about-bio">"${escapeHtml(bio)}"</p>
      <div class="about-mission-card">
        <p class="about-label">${missionLabel}</p>
        <p>${escapeHtml(mission)}</p>
      </div>
      <div class="about-info-grid">
        <article class="about-info-item">
          <p class="about-info-label">${locationLabel}</p>
          <strong>${escapeHtml(data.location || '')}</strong>
        </article>
        <article class="about-info-item">
          <p class="about-info-label">${contactLabel}</p>
          ${hasEmail
    ? `<a class="about-email-link" href="${mailHref}">${contactValue}</a>`
    : `<strong>${contactValue || '-'}</strong>`
  }
        </article>
      </div>
    </div>
  `;
  setupRevealAnimations(aboutMeBox);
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
  const filterDistrictInput = document.getElementById('filterDistrictInput');
  const selectedDistrict = filterDistrictInput?.value || '';
  const selectedLiveFilters = readTamilNaduLiveFilters();
  const [market, farmers, listings, schemes, foodItems, insights, livePrices, about] = await Promise.all([
    fetchJson('/api/market-prices?source=live'),
    fetchJson('/api/farmers'),
    fetchJson('/api/listings'),
    fetchJson('/api/schemes'),
    fetchJson('/api/food-items'),
    fetchJson('/api/insights'),
    fetchJson('/api/live-district-prices?source=live'),
    fetchJson('/api/about')
  ]);

  marketData = market;
  farmersData = farmers;
  listingData = listings;
  setDistrictOptions('filterDistrictInput', 'filterDistrictOptions');
  if (filterDistrictInput && selectedDistrict) {
    filterDistrictInput.value = selectedDistrict;
  }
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
  await loadTamilNaduLivePrices(selectedLiveFilters);
}

if (farmerForm) {
  farmerForm.addEventListener('submit', async (e) => {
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
}

if (listingForm) {
  listingForm.addEventListener('submit', async (e) => {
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
}

if (filterForm) {
  filterForm.addEventListener('submit', async (e) => {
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
}

if (filterResetBtn) {
  filterResetBtn.addEventListener('click', () => {
    if (!filterForm) return;
    filterForm.reset();
    setDistrictOptions('filterDistrictInput', 'filterDistrictOptions');
    setCropOptions('filterCropSelect', true);
    setAdvancedFilterOptions();
    renderListings(listingData);
    renderRealGallery(listingData);
  });
}

if (filterDistrictInputEl) {
  filterDistrictInputEl.addEventListener('input', () => {
    setDistrictOptions('filterDistrictInput', 'filterDistrictOptions', filterDistrictInputEl.value);
  });

  filterDistrictInputEl.addEventListener('focus', () => {
    setDistrictOptions('filterDistrictInput', 'filterDistrictOptions');
    if (typeof filterDistrictInputEl.showPicker === 'function') {
      try {
        filterDistrictInputEl.showPicker();
      } catch {
        // ignore when browser blocks programmatic picker
      }
    }
  });
}

if (tnLiveFilterForm) {
  tnLiveFilterForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await loadTamilNaduLivePrices(readTamilNaduLiveFilters());
    } catch (err) {
      if (tnLiveSummary) tnLiveSummary.textContent = err.message;
    }
  });
}

if (tnLiveResetBtn) {
  tnLiveResetBtn.addEventListener('click', async () => {
    if (tnLiveSearchInput) tnLiveSearchInput.value = '';
    if (tnLiveCategorySelect) tnLiveCategorySelect.value = '';
    if (tnLiveDistrictSelect) tnLiveDistrictSelect.value = '';
    try {
      await loadTamilNaduLivePrices({ q: '', category: '', district: '' });
    } catch (err) {
      if (tnLiveSummary) tnLiveSummary.textContent = err.message;
    }
  });
}

if (tnLiveCategorySelect) {
  tnLiveCategorySelect.addEventListener('change', async () => {
    try {
      await loadTamilNaduLivePrices(readTamilNaduLiveFilters());
    } catch (err) {
      if (tnLiveSummary) tnLiveSummary.textContent = err.message;
    }
  });
}

if (tnLiveDistrictSelect) {
  tnLiveDistrictSelect.addEventListener('change', async () => {
    try {
      await loadTamilNaduLivePrices(readTamilNaduLiveFilters());
    } catch (err) {
      if (tnLiveSummary) tnLiveSummary.textContent = err.message;
    }
  });
}

if (tnLiveSearchInput) {
  tnLiveSearchInput.addEventListener('input', () => {
    if (tnLiveSearchDebounce) clearTimeout(tnLiveSearchDebounce);
    tnLiveSearchDebounce = window.setTimeout(async () => {
      try {
        await loadTamilNaduLivePrices(readTamilNaduLiveFilters());
      } catch (err) {
        if (tnLiveSummary) tnLiveSummary.textContent = err.message;
      }
    }, 260);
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

if (listingCards) {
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
}

if (chatbotClose) chatbotClose.addEventListener('click', closeChatbotModal);
if (cropDetailClose) cropDetailClose.addEventListener('click', closeCropDetail);

if (chatbotModal) {
  chatbotModal.addEventListener('click', (e) => {
    if (e.target === chatbotModal) closeChatbotModal();
  });
}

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

if (chatbotForm) {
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
}

if (chatbotCopyBtn) {
  chatbotCopyBtn.addEventListener('click', async () => {
    if (!translatedChatMessage) return;
    try {
      await navigator.clipboard.writeText(translatedChatMessage);
      chatbotResult.insertAdjacentHTML('beforeend', `<p class="muted">${lang === 'ta' ? 'நகலெடுக்கப்பட்டது' : 'Copied to clipboard'}</p>`);
    } catch {
      alert(lang === 'ta' ? 'நகலெடுக்க முடியவில்லை' : 'Unable to copy message');
    }
  });
}

if (aiForm && aiResult) {
  aiForm.addEventListener('submit', async (e) => {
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
}

if (langToggle) {
  langToggle.addEventListener('click', async () => {
    lang = lang === 'en' ? 'ta' : 'en';
    applyTranslations();
    await loadCoreData();
  });
}

if (farmerLogoutBtn) {
  farmerLogoutBtn.addEventListener('click', async () => {
    const token = readAuthToken();
    try {
      if (token) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` }
        });
      }
    } catch (err) {
      console.warn('Logout request failed', err);
    } finally {
      clearAuthSession();
      setLoggedOutNav();
      window.location.replace(loginRedirectUrl());
    }
  });
}

backButtons.forEach((button) => {
  button.addEventListener('click', backOrHome);
});

async function initDashboardPage() {
  const allowed = await ensureDashboardAccess();
  if (!allowed) return;

  applyTranslations();
  try {
    await loadCoreData();
  } catch (err) {
    console.error(err);
    alert('Failed to load data from backend.');
    return;
  }

  setInterval(async () => {
    try {
      liveDistrictData = await fetchJson('/api/live-district-prices?source=live');
      renderLiveDistrictPrices(liveDistrictData);
    } catch (err) {
      console.error('Live district refresh failed', err);
    }

    try {
      await loadTamilNaduLivePrices(readTamilNaduLiveFilters());
    } catch (err) {
      console.error('Tamil Nadu live price refresh failed', err);
    }
  }, 30000);
}

initDashboardPage();
