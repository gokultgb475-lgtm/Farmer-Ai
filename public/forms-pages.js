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

function setCropOptions(selectId) {
  const select = document.getElementById(selectId);
  if (!select) return;
  select.innerHTML = crops.map((crop) => `<option value="${crop}">${crop}</option>`).join('');
}

async function fetchJson(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }
  return res.json();
}

function setStatus(el, message, isError = false) {
  if (!el) return;
  el.textContent = message;
  el.classList.remove('status-ok', 'status-error', 'muted');
  el.classList.add(isError ? 'status-error' : 'status-ok');
}

function fmt(value) {
  return `Rs ${Number(value).toFixed(2)}/kg`;
}

function backOrHome() {
  if (window.history.length > 1) {
    window.history.back();
    return;
  }
  window.location.href = '/';
}

document.querySelectorAll('[data-back-button]').forEach((button) => {
  button.addEventListener('click', backOrHome);
});

const farmerForm = document.getElementById('farmerFormPage');
const farmerStatus = document.getElementById('farmerFormPageStatus');
if (farmerForm) {
  setCropOptions('farmerCropSelect');
  farmerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(farmerForm).entries());
    try {
      await fetchJson('/api/farmers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      farmerForm.reset();
      setCropOptions('farmerCropSelect');
      setStatus(farmerStatus, 'Farmer saved successfully.');
    } catch (err) {
      setStatus(farmerStatus, err.message, true);
    }
  });
}

const aiForm = document.getElementById('aiFormPage');
const aiStatus = document.getElementById('aiFormPageStatus');
if (aiForm) {
  setCropOptions('aiPageCropSelect');
  aiForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const query = new URLSearchParams(Object.fromEntries(new FormData(aiForm).entries()));
    try {
      const data = await fetchJson(`/api/suggestion?${query.toString()}`);
      if (!data.recommendedPrice) {
        setStatus(aiStatus, `Insufficient data. ${data.reason || ''}`.trim(), true);
        return;
      }
      setStatus(
        aiStatus,
        `Recommended: ${fmt(data.recommendedPrice)} | Market Avg: ${data.marketAverage ? fmt(data.marketAverage) : '-'} | Nearby Avg: ${data.nearbyAverage ? fmt(data.nearbyAverage) : '-'} | Trend: ${data.trend} | Model: v${data.modelVersion} (${data.confidence})`
      );
    } catch (err) {
      setStatus(aiStatus, err.message, true);
    }
  });
}

const listingForm = document.getElementById('listingFormPage');
const listingStatus = document.getElementById('listingFormPageStatus');
if (listingForm) {
  setCropOptions('listingPageCropSelect');
  listingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(listingForm).entries());
    try {
      await fetchJson('/api/listings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      listingForm.reset();
      setCropOptions('listingPageCropSelect');
      setStatus(listingStatus, 'Listing posted successfully.');
    } catch (err) {
      setStatus(listingStatus, err.message, true);
    }
  });
}
