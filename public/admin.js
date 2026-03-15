let adminKey = '';

const loginState = document.getElementById('loginState');
const statsCards = document.getElementById('statsCards');
const farmersTable = document.getElementById('farmersTable');
const listingsTable = document.getElementById('listingsTable');
const foodTable = document.getElementById('foodTable');
const trainResult = document.getElementById('trainResult');
const exportState = document.getElementById('exportState');
const exportAllBtn = document.getElementById('exportAllBtn');
const marketImagePreview = document.getElementById('marketImagePreview');
const foodImagePreview = document.getElementById('foodImagePreview');
const listingImageStream = document.getElementById('listingImageStream');
const foodImageStream = document.getElementById('foodImageStream');
const marketImageStream = document.getElementById('marketImageStream');

const marketForm = document.getElementById('marketForm');
const foodForm = document.getElementById('foodForm');
const backButtons = document.querySelectorAll('[data-back-button]');
const listingSearchInput = document.getElementById('listingSearchInput');
const foodSearchInput = document.getElementById('foodSearchInput');
const listingSearchMeta = document.getElementById('listingSearchMeta');
const foodSearchMeta = document.getElementById('foodSearchMeta');

let farmersCache = [];
let listingsCache = [];
let foodItemsCache = [];

document.addEventListener('error', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLImageElement)) return;
  if (target.dataset.fallbackApplied === '1') return;
  target.dataset.fallbackApplied = '1';
  target.src = '/images/default.jpg';
}, true);

function backOrHome() {
  if (window.history.length > 1) {
    window.history.back();
    return;
  }
  window.location.href = '/';
}

async function adminFetch(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-admin-key': adminKey,
      ...(options.headers || {})
    }
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }

  return res.json();
}

function normalize(value) {
  return String(value || '').toLowerCase().trim();
}

function imageForName(name) {
  const rawName = String(name || '').trim();
  if (!rawName) return '/images/default.jpg';
  const key = normalize(rawName).replace(/[^a-z]/g, '');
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

function fmtPrice(value) {
  return `Rs ${Number(value || 0).toFixed(2)}/kg`;
}

function safeText(value) {
  return String(value ?? '-');
}

function formatDateTime(value) {
  const parsed = Date.parse(value || '');
  if (!Number.isFinite(parsed)) return '-';
  return new Date(parsed).toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });
}

function parseDownloadFilename(contentDisposition, fallback) {
  if (!contentDisposition) return fallback;
  const match = contentDisposition.match(/filename="?([^"]+)"?/i);
  return match ? match[1] : fallback;
}

function csvEscape(value) {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (/[",\n\r]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}

function toCsv(rows, headers) {
  const head = headers.map(csvEscape).join(',');
  const lines = rows.map((row) => headers.map((key) => csvEscape(row[key])).join(','));
  return [head, ...lines].join('\r\n');
}

function triggerCsvDownload(csvText, fileName) {
  const blob = new Blob([`\uFEFF${csvText}`], { type: 'text/csv;charset=utf-8;' });
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(objectUrl);
}

async function exportCsv(type, fallbackName) {
  if (!adminKey) {
    exportState.textContent = 'Please unlock admin panel first.';
    return;
  }

  exportState.textContent = 'Preparing CSV download...';

  const response = await fetch(`/api/admin/export/${type}.csv`, {
    method: 'GET',
    headers: { 'x-admin-key': adminKey }
  });

  if (!response.ok) {
    const errorJson = await response.json().catch(() => null);
    if (errorJson && errorJson.error) throw new Error(errorJson.error);
    throw new Error(`Export failed (${response.status})`);
  }

  const blob = await response.blob();
  const fileName = parseDownloadFilename(
    response.headers.get('content-disposition'),
    `${fallbackName}.csv`
  );

  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(objectUrl);

  exportState.textContent = `Downloaded ${fileName}`;
}

async function exportAllFallback() {
  exportState.textContent = 'Primary export failed. Building CSV in browser...';

  const [farmers, listings, foodItems] = await Promise.all([
    fetch('/api/farmers').then((r) => r.json()),
    fetch('/api/listings').then((r) => r.json()),
    fetch('/api/food-items').then((r) => r.json())
  ]);

  const rows = [];

  (Array.isArray(farmers) ? farmers : []).forEach((row) => {
    rows.push({
      sourceType: 'farmer',
      id: row.id,
      name: row.name,
      farmerName: '',
      crop: '',
      cropType: row.cropType,
      type: '',
      district: row.district,
      sourceDistrict: '',
      village: row.village,
      phone: row.phone,
      quantity: row.quantity,
      pricePerKg: '',
      expectedPrice: row.expectedPrice,
      market: '',
      photoUrl: '',
      imageUrl: '',
      createdAt: row.createdAt,
      updatedAt: ''
    });
  });

  (Array.isArray(listings) ? listings : []).forEach((row) => {
    rows.push({
      sourceType: 'listing',
      id: row.id,
      name: '',
      farmerName: row.farmerName,
      crop: '',
      cropType: row.cropType,
      type: '',
      district: row.district,
      sourceDistrict: '',
      village: row.village,
      phone: row.phone,
      quantity: row.quantity,
      pricePerKg: row.pricePerKg,
      expectedPrice: '',
      market: '',
      photoUrl: row.photoUrl,
      imageUrl: '',
      createdAt: row.createdAt,
      updatedAt: ''
    });
  });

  (Array.isArray(foodItems) ? foodItems : []).forEach((row) => {
    rows.push({
      sourceType: 'food-item',
      id: row.id,
      name: row.name,
      farmerName: '',
      crop: '',
      cropType: '',
      type: row.type,
      district: '',
      sourceDistrict: row.sourceDistrict,
      village: '',
      phone: '',
      quantity: '',
      pricePerKg: row.pricePerKg,
      expectedPrice: '',
      market: '',
      photoUrl: '',
      imageUrl: row.imageUrl,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt
    });
  });

  const headers = [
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

  const csv = toCsv(rows, headers);
  const datePart = new Date().toISOString().slice(0, 10);
  const fileName = `uzhavar-all-data-${datePart}.csv`;
  triggerCsvDownload(csv, fileName);
  exportState.textContent = `Downloaded ${fileName}`;
}

function numberInput(name, obj, fallback = 0) {
  const value = obj[name];
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function renderFormImagePreviews() {
  if (marketImagePreview && marketForm) {
    const cropValue = marketForm.crop?.value || '';
    const district = marketForm.district?.value || 'District';
    const market = marketForm.market?.value || 'Market';
    const price = marketForm.pricePerKg?.value || '0';
    const image = imageForName(cropValue);
    marketImagePreview.innerHTML = `
      <div class="visual-card compact">
        <img
          src="${image}"
          alt="${safeText(cropValue || 'crop')}"
          class="visual-thumb"
          loading="lazy"
          decoding="async"
          fetchpriority="low"
          width="128"
          height="96"
        />
        <div>
          <strong>${safeText(cropValue || 'Crop preview')}</strong>
          <p>${safeText(district)} | ${safeText(market)}</p>
          <p>${fmtPrice(price)}</p>
        </div>
      </div>
    `;
  }

  if (foodImagePreview && foodForm) {
    const name = foodForm.name?.value || '';
    const district = foodForm.sourceDistrict?.value || 'Source District';
    const type = foodForm.type?.value || 'Type';
    const imageUrl = foodForm.imageUrl?.value || '';
    const image = validImageUrl(imageUrl) ? imageUrl : imageForName(name);
    foodImagePreview.innerHTML = `
      <div class="visual-card compact">
        <img
          src="${image}"
          alt="${safeText(name || 'food')}"
          class="visual-thumb"
          loading="lazy"
          decoding="async"
          fetchpriority="low"
          width="128"
          height="96"
        />
        <div>
          <strong>${safeText(name || 'Food preview')}</strong>
          <p>${safeText(type)} | ${safeText(district)}</p>
          <p>${safeText(imageUrl ? 'Custom image' : 'Default image')}</p>
        </div>
      </div>
    `;
  }
}

function visualCard(item) {
  const image = validImageUrl(item.image) ? item.image : imageForName(item.crop || item.name);
  return `
    <article class="visual-card">
      <img
        src="${image}"
        alt="${safeText(item.crop || item.name)}"
        class="visual-thumb"
        loading="lazy"
        decoding="async"
        fetchpriority="low"
        width="128"
        height="96"
      />
      <div>
        <strong>${safeText(item.crop || item.name)}</strong>
        <p>${safeText(item.meta1)}</p>
        <p>${safeText(item.meta2)}</p>
      </div>
    </article>
  `;
}

function renderVisualStreams({ listings, foodItems, marketPrices }) {
  if (listingImageStream) {
    const items = listings.slice(0, 5).map((row) => ({
      crop: row.cropType,
      meta1: `${row.farmerName} | ${row.district}`,
      meta2: fmtPrice(row.pricePerKg),
      image: validImageUrl(row.photoUrl) ? row.photoUrl : imageForName(row.cropType)
    }));
    listingImageStream.innerHTML = items.length
      ? items.map(visualCard).join('')
      : '<p class="muted">No listing visuals yet.</p>';
  }

  if (foodImageStream) {
    const items = foodItems.slice(0, 5).map((row) => ({
      name: row.name,
      meta1: `${row.type} | ${row.sourceDistrict}`,
      meta2: fmtPrice(row.pricePerKg),
      image: validImageUrl(row.imageUrl) ? row.imageUrl : imageForName(row.name)
    }));
    foodImageStream.innerHTML = items.length
      ? items.map(visualCard).join('')
      : '<p class="muted">No food visuals yet.</p>';
  }

  if (marketImageStream) {
    const items = [...marketPrices]
      .sort((a, b) => Number(b.pricePerKg) - Number(a.pricePerKg))
      .slice(0, 5)
      .map((row) => ({
        crop: row.crop,
        meta1: `${row.market} | ${row.district}`,
        meta2: fmtPrice(row.pricePerKg),
        image: imageForName(row.crop)
      }));
    marketImageStream.innerHTML = items.length
      ? items.map(visualCard).join('')
      : '<p class="muted">No market visuals yet.</p>';
  }
}

function renderStats(stats) {
  statsCards.innerHTML = `
    <article class="card mini"><h4>Farmers</h4><strong>${stats.farmers}</strong></article>
    <article class="card mini"><h4>Listings</h4><strong>${stats.listings}</strong></article>
    <article class="card mini"><h4>Food Items</h4><strong>${stats.foodItems}</strong></article>
    <article class="card mini"><h4>Market Prices</h4><strong>${stats.marketPrices}</strong></article>
    <article class="card mini"><h4>AI Version</h4><strong>${stats.aiVersion}</strong></article>
    <article class="card mini"><h4>Training Runs</h4><strong>${stats.trainings}</strong></article>
  `;
}

function renderSimpleTable(root, rows, columns, deleteHandler) {
  if (!rows.length) {
    root.innerHTML = '<p class="muted">No data</p>';
    return;
  }

  const head = columns.map((c) => `<th>${c.label}</th>`).join('');
  const body = rows.slice(0, 20).map((row) => {
    const cells = columns.map((c) => {
      if (typeof c.render === 'function') return `<td>${c.render(row)}</td>`;
      return `<td>${safeText(row[c.key])}</td>`;
    }).join('');
    return `<tr>${cells}<td><button class="btn" data-id="${row.id}" data-type="${deleteHandler}">Delete</button></td></tr>`;
  }).join('');

  root.innerHTML = `
    <div style="overflow:auto;">
      <table style="width:100%; border-collapse:collapse;">
        <thead><tr>${head}<th>Action</th></tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>
  `;

  root.querySelectorAll('button[data-id]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.id;
      const type = btn.dataset.type;
      try {
        if (type === 'farmer') await adminFetch(`/api/admin/farmers/${id}`, { method: 'DELETE' });
        if (type === 'listing') await adminFetch(`/api/admin/listings/${id}`, { method: 'DELETE' });
        if (type === 'food') await adminFetch(`/api/admin/food-items/${id}`, { method: 'DELETE' });
        await loadAdminData();
      } catch (err) {
        alert(err.message);
      }
    });
  });
}

function listingMatchesSearch(row, term) {
  if (!term) return true;
  const searchable = [
    row.id,
    row.farmerName,
    row.cropType,
    row.district,
    row.village,
    row.phone,
    row.quantity,
    row.pricePerKg,
    row.createdAt
  ].map(normalize).join(' ');
  return searchable.includes(term);
}

function foodMatchesSearch(row, term) {
  if (!term) return true;
  const searchable = [
    row.id,
    row.name,
    row.type,
    row.sourceDistrict,
    row.pricePerKg,
    row.createdAt
  ].map(normalize).join(' ');
  return searchable.includes(term);
}

function renderManageSearchMeta(node, shown, total, label) {
  if (!node) return;
  node.textContent = `Showing ${shown} of ${total} ${label}`;
}

function renderListingsManagement() {
  const term = normalize(listingSearchInput?.value || '');
  const filtered = listingsCache.filter((row) => listingMatchesSearch(row, term));
  renderManageSearchMeta(listingSearchMeta, filtered.length, listingsCache.length, 'listings');

  if (!filtered.length) {
    listingsTable.innerHTML = '<p class="muted">No matching listings found.</p>';
    return;
  }

  const body = filtered.map((row) => {
    const image = validImageUrl(row.photoUrl) ? row.photoUrl : imageForName(row.cropType);
    return `
      <tr>
        <td>
          <img
            src="${image}"
            alt="${safeText(row.cropType)}"
            class="table-thumb"
            loading="lazy"
            decoding="async"
            fetchpriority="low"
            width="96"
            height="64"
          />
        </td>
        <td>${safeText(row.farmerName)}</td>
        <td>${safeText(row.cropType)}</td>
        <td>${safeText(row.district)}</td>
        <td>${fmtPrice(row.pricePerKg)}</td>
        <td>${formatDateTime(row.createdAt)}</td>
        <td class="manage-actions-cell">
          <button class="btn btn-outline" data-action="edit-listing" data-id="${row.id}">Edit</button>
          <button class="btn" data-action="delete-listing" data-id="${row.id}">Delete</button>
        </td>
      </tr>
    `;
  }).join('');

  listingsTable.innerHTML = `
    <div style="overflow:auto;">
      <table style="width:100%; border-collapse:collapse;">
        <thead>
          <tr>
            <th>Image</th>
            <th>Farmer</th>
            <th>Crop</th>
            <th>District</th>
            <th>Price</th>
            <th>Uploaded At</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>${body}</tbody>
      </table>
    </div>
  `;
}

function renderFoodManagement() {
  const term = normalize(foodSearchInput?.value || '');
  const filtered = foodItemsCache.filter((row) => foodMatchesSearch(row, term));
  renderManageSearchMeta(foodSearchMeta, filtered.length, foodItemsCache.length, 'food items');

  if (!filtered.length) {
    foodTable.innerHTML = '<p class="muted">No matching food items found.</p>';
    return;
  }

  const body = filtered.map((row) => {
    const image = validImageUrl(row.imageUrl) ? row.imageUrl : imageForName(row.name);
    return `
      <tr>
        <td>
          <img
            src="${image}"
            alt="${safeText(row.name)}"
            class="table-thumb"
            loading="lazy"
            decoding="async"
            fetchpriority="low"
            width="96"
            height="64"
          />
        </td>
        <td>${safeText(row.name)}</td>
        <td>${safeText(row.type)}</td>
        <td>${safeText(row.sourceDistrict)}</td>
        <td>${fmtPrice(row.pricePerKg)}</td>
        <td>${formatDateTime(row.createdAt)}</td>
        <td class="manage-actions-cell">
          <button class="btn btn-outline" data-action="edit-food" data-id="${row.id}">Edit</button>
          <button class="btn" data-action="delete-food" data-id="${row.id}">Delete</button>
        </td>
      </tr>
    `;
  }).join('');

  foodTable.innerHTML = `
    <div style="overflow:auto;">
      <table style="width:100%; border-collapse:collapse;">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Type</th>
            <th>District</th>
            <th>Price</th>
            <th>Created At</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>${body}</tbody>
      </table>
    </div>
  `;
}

async function handleListingEdit(id) {
  const row = listingsCache.find((item) => item.id === id);
  if (!row) return;

  const farmerName = window.prompt('Farmer Name', safeText(row.farmerName));
  if (farmerName === null) return;
  const district = window.prompt('District', safeText(row.district));
  if (district === null) return;
  const village = window.prompt('Village', safeText(row.village));
  if (village === null) return;
  const phone = window.prompt('Phone Number', safeText(row.phone));
  if (phone === null) return;
  const cropType = window.prompt('Crop Type', safeText(row.cropType));
  if (cropType === null) return;
  const quantityRaw = window.prompt('Quantity (kg)', String(row.quantity ?? ''));
  if (quantityRaw === null) return;
  const priceRaw = window.prompt('Price / kg', String(row.pricePerKg ?? ''));
  if (priceRaw === null) return;
  const photoUrl = window.prompt('Photo URL (optional)', safeText(row.photoUrl || ''));
  if (photoUrl === null) return;

  const quantity = Number(quantityRaw);
  const pricePerKg = Number(priceRaw);

  if (!farmerName.trim() || !district.trim() || !phone.trim() || !cropType.trim()) {
    alert('Farmer, district, phone, and crop are required.');
    return;
  }

  if (!Number.isFinite(quantity) || quantity <= 0) {
    alert('Quantity must be a valid number greater than 0.');
    return;
  }

  if (!Number.isFinite(pricePerKg) || pricePerKg <= 0) {
    alert('Price must be a valid number greater than 0.');
    return;
  }

  await adminFetch(`/api/admin/listings/${id}`, {
    method: 'PUT',
    body: JSON.stringify({
      farmerName: farmerName.trim(),
      district: district.trim(),
      village: village.trim(),
      phone: phone.trim(),
      cropType: cropType.trim(),
      quantity,
      pricePerKg,
      photoUrl: photoUrl.trim()
    })
  });
}

async function handleFoodEdit(id) {
  const row = foodItemsCache.find((item) => item.id === id);
  if (!row) return;

  const name = window.prompt('Food Name', safeText(row.name));
  if (name === null) return;
  const type = window.prompt('Food Type', safeText(row.type));
  if (type === null) return;
  const sourceDistrict = window.prompt('Source District', safeText(row.sourceDistrict));
  if (sourceDistrict === null) return;
  const priceRaw = window.prompt('Price / kg', String(row.pricePerKg ?? ''));
  if (priceRaw === null) return;
  const imageUrl = window.prompt('Image URL (optional)', safeText(row.imageUrl || ''));
  if (imageUrl === null) return;

  const pricePerKg = Number(priceRaw);
  if (!name.trim() || !type.trim() || !sourceDistrict.trim()) {
    alert('Name, type, and source district are required.');
    return;
  }

  if (!Number.isFinite(pricePerKg) || pricePerKg <= 0) {
    alert('Price must be a valid number greater than 0.');
    return;
  }

  await adminFetch(`/api/admin/food-items/${id}`, {
    method: 'PUT',
    body: JSON.stringify({
      name: name.trim(),
      type: type.trim(),
      sourceDistrict: sourceDistrict.trim(),
      pricePerKg,
      imageUrl: imageUrl.trim()
    })
  });
}

async function loadAdminData() {
  if (!adminKey) return;

  const [stats, farmers, listings, foodItems, marketPrices, model] = await Promise.all([
    adminFetch('/api/admin/stats'),
    fetch('/api/farmers').then((r) => r.json()),
    fetch('/api/listings').then((r) => r.json()),
    fetch('/api/food-items').then((r) => r.json()),
    fetch('/api/market-prices').then((r) => r.json()),
    adminFetch('/api/admin/ai-model')
  ]);

  farmersCache = Array.isArray(farmers) ? farmers : [];
  listingsCache = Array.isArray(listings) ? listings : [];
  foodItemsCache = Array.isArray(foodItems) ? foodItems : [];

  renderStats(stats);
  renderVisualStreams({
    listings: listingsCache,
    foodItems: foodItemsCache,
    marketPrices: Array.isArray(marketPrices) ? marketPrices : []
  });
  renderFormImagePreviews();

  renderSimpleTable(
    farmersTable,
    farmersCache,
    [
      { key: 'name', label: 'Name' },
      { key: 'district', label: 'District' },
      { key: 'cropType', label: 'Crop' },
      { key: 'phone', label: 'Phone' }
    ],
    'farmer'
  );

  renderListingsManagement();
  renderFoodManagement();

  const weights = model.weights;
  const form = document.getElementById('aiWeightsForm');
  form.marketWeight.value = weights.marketWeight;
  form.nearbyWeight.value = weights.nearbyWeight;
  form.trendWeight.value = weights.trendWeight;
  form.demandWeight.value = weights.demandWeight;
}
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  adminKey = new FormData(e.target).get('adminKey').toString();

  try {
    await adminFetch('/api/admin/stats');
    loginState.textContent = 'Admin access granted.';
    await loadAdminData();
  } catch (err) {
    adminKey = '';
    loginState.textContent = err.message;
  }
});

document.getElementById('aiWeightsForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const raw = Object.fromEntries(new FormData(e.target).entries());

  try {
    await adminFetch('/api/admin/ai-model', {
      method: 'PUT',
      body: JSON.stringify({
        weights: {
          marketWeight: numberInput('marketWeight', raw),
          nearbyWeight: numberInput('nearbyWeight', raw),
          trendWeight: numberInput('trendWeight', raw),
          demandWeight: numberInput('demandWeight', raw)
        }
      })
    });
    await loadAdminData();
    alert('AI weights updated');
  } catch (err) {
    alert(err.message);
  }
});

document.getElementById('trainForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const raw = Object.fromEntries(new FormData(e.target).entries());

  try {
    const result = await adminFetch('/api/admin/ai-model/train', {
      method: 'POST',
      body: JSON.stringify({
        expectedPrice: numberInput('expectedPrice', raw),
        actualSoldPrice: numberInput('actualSoldPrice', raw)
      })
    });
    trainResult.textContent = `Training complete. Model v${result.version}, runs: ${result.trainingRuns}`;
    await loadAdminData();
  } catch (err) {
    trainResult.textContent = err.message;
  }
});

marketForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const raw = Object.fromEntries(new FormData(e.target).entries());
  try {
    await adminFetch('/api/admin/market-prices', {
      method: 'POST',
      body: JSON.stringify({ ...raw, pricePerKg: numberInput('pricePerKg', raw) })
    });
    e.target.reset();
    renderFormImagePreviews();
    await loadAdminData();
    alert('Market price added');
  } catch (err) {
    alert(err.message);
  }
});

foodForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const raw = Object.fromEntries(new FormData(e.target).entries());
  try {
    await adminFetch('/api/admin/food-items', {
      method: 'POST',
      body: JSON.stringify({ ...raw, pricePerKg: numberInput('pricePerKg', raw) })
    });
    e.target.reset();
    renderFormImagePreviews();
    await loadAdminData();
    alert('Food item added');
  } catch (err) {
    alert(err.message);
  }
});

marketForm.addEventListener('input', renderFormImagePreviews);
foodForm.addEventListener('input', renderFormImagePreviews);

if (listingSearchInput) {
  listingSearchInput.addEventListener('input', renderListingsManagement);
}

if (foodSearchInput) {
  foodSearchInput.addEventListener('input', renderFoodManagement);
}

if (listingsTable) {
  listingsTable.addEventListener('click', async (event) => {
    const button = event.target.closest('button[data-action][data-id]');
    if (!button || !adminKey) return;

    const id = button.dataset.id;
    const action = button.dataset.action;
    try {
      if (action === 'edit-listing') {
        await handleListingEdit(id);
        await loadAdminData();
        return;
      }

      if (action === 'delete-listing') {
        const ok = window.confirm('Delete this listing?');
        if (!ok) return;
        await adminFetch(`/api/admin/listings/${id}`, { method: 'DELETE' });
        await loadAdminData();
      }
    } catch (err) {
      alert(err.message);
    }
  });
}

if (foodTable) {
  foodTable.addEventListener('click', async (event) => {
    const button = event.target.closest('button[data-action][data-id]');
    if (!button || !adminKey) return;

    const id = button.dataset.id;
    const action = button.dataset.action;
    try {
      if (action === 'edit-food') {
        await handleFoodEdit(id);
        await loadAdminData();
        return;
      }

      if (action === 'delete-food') {
        const ok = window.confirm('Delete this food item?');
        if (!ok) return;
        await adminFetch(`/api/admin/food-items/${id}`, { method: 'DELETE' });
        await loadAdminData();
      }
    } catch (err) {
      alert(err.message);
    }
  });
}

exportAllBtn.addEventListener('click', async () => {
  try {
    await exportCsv('all', 'uzhavar-all-data');
  } catch (err) {
    try {
      await exportAllFallback();
    } catch (fallbackError) {
      exportState.textContent = fallbackError.message || err.message;
    }
  }
});

backButtons.forEach((button) => {
  button.addEventListener('click', backOrHome);
});

renderFormImagePreviews();
