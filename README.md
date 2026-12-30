# CIN_Checker

A responsive CIN and LLPIN checker. Paste one identifier per line to validate its structure and decode the details carried by a CIN. A Vercel serverless endpoint checks CINs and LLPINs against the FileSure API. The API key stays on the server in `FILESURE_API_KEY`.

## Run locally

Deploy the repository to Vercel with no build or install command. Add `FILESURE_API_KEY` in Vercel Project Settings → Environment Variables, then redeploy. For local development, copy `.env.example` to `.env.local` and add the key there; never commit the real key. Opening `index.html` directly only supports format checks; the registry endpoint requires Vercel or a compatible function runtime.

## What it checks

- **CIN:** 21 characters: listing marker (`L`/`U`), five-digit industry code, two-letter state/territory code, four-digit year, three-letter company-type code, and six-digit registration number.
- **LLPIN:** three letters followed by four digits. A hyphen after the letters is accepted for readability.

The browser validates identifier structure. Valid-format identifiers are sent to the Vercel serverless endpoint and forwarded to FileSure when the API key is configured. The serverless endpoint uses FileSure `GET /v1/companies/{id}?idType=cin|llpin` to return the registered name, MCA status, and source update time. The app does not write submitted identifiers to its own database. FileSure test keys are free but sandbox-only. Live keys may be billed per call; the app asks before making live lookups, and checks at most 20 unique identifiers per request. A FileSure record can be missing or stale, so the displayed status is the status in the returned record, with the source update timestamp shown when available. The lookup does not trigger paid refresh, unlock, filing, or document operations. LLPINs also do not encode state, incorporation year, or company type.

## Video Description -

https://drive.google.com/drive/folders/16BAAarNasZAN13VY_x88ovak_rJJ5WS_?usp=sharing

## Sources

- [MCA: Find CIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html)
- [MCA: Find LLPIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html)
- [MCA: Company/LLP Master Data](https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html)
- [FileSure API reference](https://api.filesure.in/llms-full.txt)
- [MCA: SPICe+ incorporation FAQs](https://www.mca.gov.in/content/mca/global/en/help-faq/faqs/company-services/incorporation.html)
- [MCA: Form 3 LLP FAQs](https://www.mca.gov.in/content/mca/global/en/help-faq/faqs/e-filing2/revised-filing-steps-faqs-of-form-3-llp.html)
