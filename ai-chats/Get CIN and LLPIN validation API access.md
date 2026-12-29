# Get CIN and LLPIN validation API access

## How to get API access

For an **official MCA API key**, there doesn’t appear to be a public developer signup for live CIN/LLPIN lookups. MCA lets people view Company or LLP Master Data through its portal, while the government’s [data.gov.in company master-data dataset](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data) is a periodic snapshot, not a live validation service. The dataset page says its data goes up to **3 November 2023**, so check its date before relying on it.

If you mean the **FileSure API**, you can [sign up for a developer account](https://api.filesure.in/portal/docs) and use its test key first. The documented lookup is `GET /v1/companies/{cin}`; it accepts an 8-character LLPIN as well as a CIN. A test key is limited to sample records; live lookups use a paid key. See the [API docs and pricing](https://api.filesure.in/).

Keep any live key on your server, not in browser code or a public repo. If you tell me where you’re building the checker—your own app, a script, or this project—I can show the right integration steps.

## Using FileSure’s API from your backend

Yes. You can use FileSure’s API from your backend: sign up at [the developer portal](https://api.filesure.in/portal/docs), try the test key, then use a live key for production lookups. Keep the key in a server-side secret or environment variable; don’t expose it in browser code.

For a CIN or LLPIN lookup, the docs show `GET https://api.filesure.in/v1/companies/{cin}` with your API key in the request header. Check their [terms and pricing](https://api.filesure.in/pricing.html) for your intended use and call volume.
