const input = document.querySelector('#identifiers');
const lineGutter = document.querySelector('#line-gutter');
const checkButton = document.querySelector('#check-button');
const clearButton = document.querySelector('#clear-button');
const errorBox = document.querySelector('#form-error');
const resultsSection = document.querySelector('#results-section');
const resultsList = document.querySelector('#results-list');
const resultSummary = document.querySelector('#result-summary');
const MAX_LINES = 500;

const stateNames = {
  AN: 'Andaman & Nicobar Islands', AP: 'Andhra Pradesh', AR: 'Arunachal Pradesh', AS: 'Assam', BR: 'Bihar', CH: 'Chandigarh',
  CG: 'Chhattisgarh', DD: 'Daman & Diu', DL: 'Delhi', DN: 'Dadra & Nagar Haveli', GA: 'Goa', GJ: 'Gujarat', HP: 'Himachal Pradesh',
  HR: 'Haryana', JH: 'Jharkhand', JK: 'Jammu & Kashmir', KA: 'Karnataka', KL: 'Kerala', LA: 'Ladakh', LD: 'Lakshadweep', MH: 'Maharashtra',
  ML: 'Meghalaya', MN: 'Manipur', MP: 'Madhya Pradesh', MZ: 'Mizoram', NL: 'Nagaland', OD: 'Odisha', OR: 'Odisha (legacy code)',
  PB: 'Punjab', PY: 'Puducherry', RJ: 'Rajasthan', SK: 'Sikkim', TN: 'Tamil Nadu', TR: 'Tripura', TS: 'Telangana', UK: 'Uttarakhand',
  UP: 'Uttar Pradesh', WB: 'West Bengal', UR: 'Uttarakhand (legacy code)'
};
const companyTypes = {
  PLC: 'Public limited company', PTC: 'Private limited company', OPC: 'One-person company', GOI: 'Government of India company',
  SGC: 'State government company', NPL: 'Section 8 / not-for-profit company', FTC: 'Foreign company', FLC: 'Financial lease company',
  GLC: 'General public company (legacy code)', ULL: 'Unlimited liability company', ULC: 'Unlimited liability company',
  GAT: 'Guarantee and association company', GAP: 'Guarantee and private company', GAC: 'Guarantee and public company',
  NPL: 'Section 8 / not-for-profit company', SGC: 'State government company', SCO: 'State government company (legacy code)',
  FTE: 'Foreign company (legacy code)', PTC: 'Private limited company', PLC: 'Public limited company'
};
const stateCodes = new Set(Object.keys(stateNames));
const allowedTypes = new Set(['PLC','PTC','OPC','GOI','SGC','NPL','FTC','FLC','GLC','ULL','ULC','GAT','GAP','GAC','SCO','FTE']);
const knownYearEnd = new Date().getFullYear() + 1;

function decodeIdentifier(raw) {
  const value = raw.trim().toUpperCase();
  if (!value) return null;
  if (/^[A-Z]{3}-?\d{4}$/.test(value)) {
    const normalized = value.replace('-', '');
    return { value, normalized, kind: 'LLPIN', valid: true, details: [
      ['Entity', 'Limited Liability Partnership'], ['Identifier format', 'Valid LLPIN pattern'], ['Encoded details', 'LLPINs do not encode state, year, or company type']
    ] };
  }
  if (/^[A-Z]{3}/.test(value) && !/^.{21}$/.test(value)) {
    return invalid(value, 'LLPINs must contain 3 letters followed by 4 digits (a hyphen after the letters is optional).');
  }
  if (value.length !== 21) return invalid(value, `A CIN must be exactly 21 characters; this entry has ${value.length}.`);
  const match = value.match(/^([LU])(\d{5})([A-Z]{2})(\d{4})([A-Z]{3})(\d{6})$/);
  if (!match) {
    const errors = [];
    if (!/^[LU]/.test(value)) errors.push('The first character must be L (listed) or U (unlisted).');
    if (!/^[LU]\d{5}/.test(value)) errors.push('Characters 2–6 must be a five-digit industry code.');
    if (!/^[LU]\d{5}[A-Z]{2}/.test(value)) errors.push('Characters 7–8 must be a two-letter state or territory code.');
    if (!/^[LU]\d{5}[A-Z]{2}\d{4}/.test(value)) errors.push('Characters 9–12 must be a four-digit incorporation year.');
    if (!/^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}/.test(value)) errors.push('Characters 13–15 must be a three-letter company type code.');
    if (!/^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/.test(value)) errors.push('Characters 16–21 must be a six-digit registration number.');
    return { value, valid: false, errors: [...new Set(errors)] };
  }
  const [, listing, industry, state, yearText, type, registration] = match;
  const year = Number(yearText);
  const errors = [];
  if (!stateCodes.has(state)) errors.push(`“${state}” is not a recognized state or territory code.`);
  if (year < 1850 || year > knownYearEnd) errors.push(`The incorporation year ${year} is outside the supported range.`);
  if (!allowedTypes.has(type)) errors.push(`“${type}” is not a recognized company type code.`);
  if (errors.length) return { value, valid: false, errors };
  return { value, normalized: value, kind: 'CIN', valid: true, details: [
    ['Entity', 'Company'], ['Listing', listing === 'L' ? 'Listed' : 'Unlisted'], ['State', stateNames[state]],
    ['Incorporated', yearText], ['Company type', companyTypes[type] || 'Company type (' + type + ')'], ['Industry code', industry], ['Registration no.', registration]
  ] };
}
function invalid(value, message) { return { value, valid: false, errors: [message] }; }
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
}
function renderCard(result) {
  const card = document.createElement('article');
  card.className = 'result-card';
  const badge = result.valid ? '<span class="badge valid">Format valid</span>' : '<span class="badge invalid">Needs attention</span>';
  const registryMessage = {
    not_configured: 'Registration not checked · no registry source connected',
    unavailable: 'Registration check unavailable',
    verified: `FileSure record found · status: ${result.registryStatusText || 'Not supplied'}`,
    not_found: 'FileSure has no record for this identifier',
    sandbox_only: 'Not found in the FileSure test-key sandbox',
    provider_auth: 'FileSure API key invalid or revoked',
    provider_balance: 'FileSure API wallet balance is too low',
    provider_access: 'FileSure key lacks master-data access',
    rate_limited: 'FileSure rate limit reached · try again shortly',
    batch_limit: 'Verify up to 20 unique identifiers at a time',
    not_confirmed: 'Live lookup not run · confirmation declined'
  }[result.registryStatus || 'not_configured'];
  const displayedDetails = result.valid && result.registryStatus === 'verified'
    ? [...result.details, ...(result.registeredName ? [['Registered name', result.registeredName]] : []), ['MCA status', result.registryStatusText || 'Not supplied'], ...(result.checkedAt ? [['Registry data updated', new Date(result.checkedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })]] : [])]
    : result.details;
  const content = result.valid
    ? `<div class="result-grid">${displayedDetails.map(([label, value]) => `<div class="result-field"><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong></div>`).join('')}</div><p class="registry-note ${result.registryStatus === 'verified' ? 'registry-confirmed' : ''}"><span aria-hidden="true">ⓘ</span>${escapeHTML(registryMessage)}</p>`
    : `<ul class="error-list">${result.errors.map(error => `<li>${escapeHTML(error)}</li>`).join('')}</ul>`;
  card.innerHTML = `<div class="result-top"><span class="result-identifier">${escapeHTML(result.value)}</span>${badge}</div>${content}`;
  return card;
}
async function check() {
  const lines = input.value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  errorBox.hidden = true;
  if (lines.length === 0) {
    errorBox.textContent = 'Paste at least one CIN or LLPIN to get started.';
    errorBox.hidden = false;
    input.focus();
    return;
  }
  if (lines.length > MAX_LINES) {
    errorBox.textContent = `That’s ${lines.length} identifiers. Please check up to ${MAX_LINES} at a time.`;
    errorBox.hidden = false;
    return;
  }
  const results = lines.map(decodeIdentifier);
  const validResults = results.map((item, index) => ({ item, index })).filter(({ item }) => item.valid);
  const identifiers = validResults.map(({ item }) => item.kind === 'LLPIN' ? `${item.normalized.slice(0, 3)}-${item.normalized.slice(3)}` : item.normalized);
  const uniqueIdentifiers = [...new Set(identifiers)];
  for (const { item } of validResults) item.registryStatus = 'not_configured';
  if (uniqueIdentifiers.length > 20) {
    for (const { item } of validResults) item.registryStatus = 'batch_limit';
  } else if (uniqueIdentifiers.length) {
    checkButton.disabled = true;
    try {
      const requestLookup = async (confirmLive = false) => {
        const response = await fetch('/api/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifiers, confirmLive })
        });
        if (!response.ok) throw new Error('Registry endpoint unavailable');
        return response.json();
      };
      let payload = await requestLookup();
      if (payload.confirmationRequired) {
        if (window.confirm(payload.message)) payload = await requestLookup(true);
        else payload.results = validResults.map(() => ({ status: 'not_confirmed' }));
      }
      if (!Array.isArray(payload.results) || payload.results.length !== validResults.length) throw new Error('Invalid registry response');
      payload.results.forEach((registryResult, offset) => {
        const item = validResults[offset].item;
        item.registryStatus = registryResult.status || 'unavailable';
        item.registryStatusText = registryResult.statusText || '';
        item.registeredName = registryResult.registeredName || '';
        item.checkedAt = registryResult.checkedAt || null;
      });
    } catch {
      for (const { item } of validResults) item.registryStatus = 'unavailable';
    } finally {
      checkButton.disabled = false;
    }
  }
  resultsList.replaceChildren(...results.map(renderCard));
  const valid = results.filter(item => item.valid).length;
  resultSummary.innerHTML = `<span class="summary-valid">${valid} format-valid</span> · ${results.length - valid} need attention · ${results.length} total`;
  resultsSection.hidden = false;
  clearButton.hidden = false;
  resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function updateLineNumbers() {
  const enteredLines = input.value.split('\n').length;
  const visibleLines = Math.max(3, enteredLines);
  lineGutter.replaceChildren(...Array.from({ length: visibleLines }, (_, index) => {
    const line = document.createElement('span');
    line.textContent = String(index + 1).padStart(2, '0');
    return line;
  }));
  lineGutter.scrollTop = input.scrollTop;
}

checkButton.addEventListener('click', check);
input.addEventListener('scroll', () => { lineGutter.scrollTop = input.scrollTop; });
input.addEventListener('input', () => {
  updateLineNumbers();
  clearButton.hidden = input.value.length === 0;
  if (!errorBox.hidden) errorBox.hidden = true;
});
input.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') check();
});
clearButton.addEventListener('click', () => {
  input.value = '';
  updateLineNumbers();
  resultsSection.hidden = true;
  errorBox.hidden = true;
  clearButton.hidden = true;
  input.focus();
});

updateLineNumbers();
