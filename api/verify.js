const CIN_PATTERN = /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/i;
const LLPIN_PATTERN = /^[A-Z]{3}-?\d{4}$/i;
const MAX_IDENTIFIERS = 500;
const MAX_UNIQUE_LOOKUPS = 20;
const API_BASE = 'https://api.filesure.in';

function normalizeIdentifier(input) {
  const value = typeof input === 'string' ? input.trim().toUpperCase() : '';
  if (CIN_PATTERN.test(value)) return { value, idType: 'cin' };
  if (LLPIN_PATTERN.test(value)) {
    const compact = value.replace('-', '');
    return { value: `${compact.slice(0, 3)}-${compact.slice(3)}`, idType: 'llpin' };
  }
  return null;
}

function unavailable(status, statusText) {
  return { status, statusText, source: null, checkedAt: null };
}

async function lookup(identifier, apiKey) {
  const url = new URL(`${API_BASE}/v1/companies/${encodeURIComponent(identifier.value)}`);
  url.searchParams.set('idType', identifier.idType);

  let response;
  try {
    response = await fetch(url, {
      headers: { 'x-api-key': apiKey, Accept: 'application/json' },
      signal: AbortSignal.timeout(10000)
    });
  } catch {
    return unavailable('unavailable', 'FileSure lookup could not be reached');
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    return unavailable('unavailable', 'FileSure returned an unreadable response');
  }

  if (response.status === 404) {
    return unavailable('not_found', 'FileSure has no record for this identifier');
  }
  if (response.status === 403 && payload?.error?.code === 'SANDBOX_ONLY') {
    return unavailable('sandbox_only', 'This identifier is outside the test-key sandbox');
  }
  if (response.status === 401) {
    return unavailable('provider_auth', 'The FileSure API key is invalid or revoked');
  }
  if (response.status === 402) {
    return unavailable('provider_balance', 'The FileSure API wallet cannot cover this lookup');
  }
  if (response.status === 403) {
    return unavailable('provider_access', 'This FileSure API key cannot access company master data');
  }
  if (response.status === 429) {
    return unavailable('rate_limited', 'FileSure rate limit reached; try again shortly');
  }
  if (!response.ok || !payload?.data) {
    return unavailable('unavailable', 'FileSure could not verify this identifier right now');
  }

  const data = payload.data;
  const companyData = data.masterData?.companyData || {};
  const statusText = companyData.llpStatus || companyData.companyStatus || data.commonData?.status || 'Not supplied';
  return {
    status: 'verified',
    statusText,
    registeredName: data.company || companyData.company || data.commonData?.company_name || '',
    source: 'FileSure API',
    checkedAt: payload.meta?.updatedAt || data.updatedAt || null
  };
}

module.exports = async function verifyRegistry(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Use POST with an identifiers array.' });
  }

  const rawIdentifiers = req.body && req.body.identifiers;
  if (!Array.isArray(rawIdentifiers) || rawIdentifiers.length < 1 || rawIdentifiers.length > MAX_IDENTIFIERS) {
    return res.status(400).json({ error: `Send between 1 and ${MAX_IDENTIFIERS} identifiers.` });
  }

  const parsed = rawIdentifiers.map(normalizeIdentifier);
  const apiKey = process.env.FILESURE_API_KEY;
  if (!apiKey) {
    return res.status(200).json({
      verificationAvailable: false,
      results: parsed.map((item) => item ? unavailable('not_configured', 'FileSure API key is not configured') : unavailable('invalid_format', 'Identifier format is invalid'))
    });
  }

  const uniqueIdentifiers = [...new Map(parsed.filter(Boolean).map((item) => [item.value, item])).values()];
  if (uniqueIdentifiers.length > MAX_UNIQUE_LOOKUPS) {
    return res.status(200).json({
      verificationAvailable: false,
      results: parsed.map((item) => item ? unavailable('batch_limit', `Check up to ${MAX_UNIQUE_LOOKUPS} unique identifiers per registry batch`) : unavailable('invalid_format', 'Identifier format is invalid'))
    });
  }

  const isTestKey = apiKey.startsWith('fsk_test_');
  if (!isTestKey && req.body.confirmLive !== true) {
    return res.status(200).json({
      verificationAvailable: true,
      confirmationRequired: true,
      lookupCount: uniqueIdentifiers.length,
      estimatedCostInr: uniqueIdentifiers.length * 5,
      message: `This live lookup makes ${uniqueIdentifiers.length} FileSure API call${uniqueIdentifiers.length === 1 ? '' : 's'}. The default rate is ₹5 per call (₹${uniqueIdentifiers.length * 5} total); your account's rate may differ. Continue?`
    });
  }

  const lookupResults = new Map();
  let nextIndex = 0;
  const workerCount = Math.min(4, uniqueIdentifiers.length);
  await Promise.all(Array.from({ length: workerCount }, async () => {
    while (nextIndex < uniqueIdentifiers.length) {
      const index = nextIndex++;
      const identifier = uniqueIdentifiers[index];
      lookupResults.set(identifier.value, await lookup(identifier, apiKey));
    }
  }));

  return res.status(200).json({
    verificationAvailable: true,
    results: parsed.map((item) => item ? lookupResults.get(item.value) : unavailable('invalid_format', 'Identifier format is invalid'))
  });
};
