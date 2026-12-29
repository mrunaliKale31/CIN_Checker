# CIN_Checker

A responsive, browser-only CIN and LLPIN format checker. Paste one identifier per line to validate its structure and decode the details carried by a CIN.

## Run locally

Open `index.html` in a browser. No build step, server, account, database, or dependency installation is needed.

## What it checks

- **CIN:** 21 characters: listing marker (`L`/`U`), five-digit industry code, two-letter state/territory code, four-digit year, three-letter company-type code, and six-digit registration number.
- **LLPIN:** three letters followed by four digits. A hyphen after the letters is accepted for readability.

Checks are structural only. They do not confirm that an identifier has been issued, that the entity exists, or that its current MCA status is active. LLPINs also do not encode state, incorporation year, or company type.

## Sources

- [MCA: Find CIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html)
- [MCA: Find LLPIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html)
- [MCA: SPICe+ incorporation FAQs](https://www.mca.gov.in/content/mca/global/en/help-faq/faqs/company-services/incorporation.html)
- [MCA: Form 3 LLP FAQs](https://www.mca.gov.in/content/mca/global/en/help-faq/faqs/e-filing2/revised-filing-steps-faqs-of-form-3-llp.html)
