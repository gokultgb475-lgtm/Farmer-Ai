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

function validImageUrl(url) {
  return typeof url === 'string' && (url.startsWith('/images/') || /\.(png|jpg|jpeg|webp|svg)(\?.*)?$/i.test(url));
}

function fmtPrice(value) {
  return `Rs ${Number(value || 0).toFixed(2)}/kg`;
}

function safeText(value) {
  return String(value ?? '-');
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
        <img src="${image}" alt="${safeText(cropValue || 'crop')}" class="visual-thumb" />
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
        <img src="${image}" alt="${safeText(name || 'food')}" class="visual-thumb" />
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
      <img src="${image}" alt="${safeText(item.crop || item.name)}" class="visual-thumb" />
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

  renderStats(stats);
  renderVisualStreams({ listings, foodItems, marketPrices });
  renderFormImagePreviews();

  renderSimpleTable(
    farmersTable,
    farmers,
    [
      { key: 'name', label: 'Name' },
      { key: 'district', label: 'District' },
      { key: 'cropType', label: 'Crop' },
      { key: 'phone', label: 'Phone' }
    ],
    'farmer'
  );

  renderSimpleTable(
    listingsTable,
    listings,
    [
      {
        label: 'Image',
        render: (row) => {
          const image = validImageUrl(row.photoUrl) ? row.photoUrl : imageForName(row.cropType);
          return `<img src="${image}" alt="${safeText(row.cropType)}" class="table-thumb" />`;
        }
      },
      { key: 'farmerName', label: 'Farmer' },
      { key: 'cropType', label: 'Crop' },
      { key: 'district', label: 'District' },
      {
        label: 'Price',
        render: (row) => fmtPrice(row.pricePerKg)
      }
    ],
    'listing'
  );

  renderSimpleTable(
    foodTable,
    foodItems,
    [
      {
        label: 'Image',
        render: (row) => {
          const image = validImageUrl(row.imageUrl) ? row.imageUrl : imageForName(row.name);
          return `<img src="${image}" alt="${safeText(row.name)}" class="table-thumb" />`;
        }
      },
      { key: 'name', label: 'Name' },
      { key: 'type', label: 'Type' },
      { key: 'sourceDistrict', label: 'District' },
      {
        label: 'Price',
        render: (row) => fmtPrice(row.pricePerKg)
      }
    ],
    'food'
  );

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

renderFormImagePreviews();
