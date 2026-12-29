# Build CIN and LLPIN checker

## Original assignment brief

### CIN checker

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Thursday, 31 December at 11:59 pm India time**.

#### The task: build a CIN checker

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

#### What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

#### The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

#### The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

#### What we look at

- **Does it work?** We’ll paste in tricky numbers.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

Understand the above information about the assignment by Filesure and prepare -

1. A plan of execution
2. what has been asked - only the frontend or a full stack website.
3. If full stack, connect a database.


## What the assignment asks for

Build and publicly deploy a web page where a user can paste multiple CINs and LLPINs, one per line. For each entry, show whether it is valid and explain any errors. For valid entries, identify the entity type, listing status, state, incorporation year, and company type.

The page should feel ready for FileSure customers, work well on phones and laptops, and handle empty, malformed, and very long input gracefully. The submission also requires a public code repository, complete AI chat exports saved as Markdown in an `ai-chats` folder, and a short project walkthrough video. The AI chat exports and video are required for review.

## Frontend or full stack?

This is a **frontend-focused assignment**. It does not ask for accounts, saved checks, a company search service, or any other server-side feature. CIN and LLPIN validation and decoding can be done in the browser using researched format rules.

A backend or database is therefore **not required**. Adding one would increase complexity without serving a stated requirement. If the project later needs saved history, shared company data, or user accounts, those could justify a backend and database—but they are outside this task’s scope.

## Execution plan

1. **Research the identifier formats.** Document the CIN and LLPIN structures and the meaning of their segments. Check the rules against reliable sources and note any limits or ambiguities.
2. **Define validation behavior.** Decide how to handle whitespace, lowercase input, blank lines, duplicates, malformed lengths, invalid codes, and unsupported formats. Give specific, understandable errors.
3. **Design the page.** Create a clear paste-and-check flow, useful example input, responsive layout, and readable results. Include empty, loading or processing, error, and large-input states.
4. **Implement the checker.** Parse each line independently, validate it, and decode the fields that the identifier format actually supports. Keep format rules separate from the interface so they are easy to review and update.
5. **Check the results and usability.** Try known valid examples, deliberately invalid examples, mixed lists, and long input. Compare decoded fields with the researched rules.
6. **Deploy and prepare the handoff.** Publish the page on a free host, push the code to a public GitHub repository, save genuine full AI chat exports in `ai-chats`, and record the walkthrough video.

The assignment gives an approximate three-hour estimate and a deadline of **Thursday, 31 December at 11:59 pm India time**.

> check for a CIN_Checker repo locally, that's where the whole work comes together

<details><summary>2 previous messages</summary>

> I’ll look through the local workspace for a `CIN_Checker` repository and check its current state.
>
> I found `/Users/mrunalipradeepkale/CIN_Checker`. The checkout is clean on `main`; I’m checking its tracked files and README now to see whether the implementation is in place or the repo is still a starter.
</details>

I found the repo at [`/Users/mrunalipradeepkale/CIN_Checker`](~/CIN_Checker).

It’s connected to `https://github.com/mrunaliKale31/CIN_Checker.git` and currently has only a short `README.md` and the initial commit. There’s no app code yet, and the working tree is clean.

> start building

<details><summary>2 previous messages</summary>

> I’ll build the checker in the repo as a static, browser-only app: research-backed decoding, clear validation feedback, and a responsive FileSure-style interface. I’ll first inspect repo guidance and available app tooling, then implement and check the result locally.
>
> The repo is outside this project’s writable workspace, so I can inspect it but need a reviewed filesystem escalation to create files there. I’m checking the CIN/LLPIN format against official sources while that concrete implementation plan is ready.
</details>

The first version is in [`/Users/mrunalipradeepkale/CIN_Checker`](<~/CIN_Checker>).

It now has a responsive checker page, browser-only CIN/LLPIN parsing, field-by-field CIN decoding, and specific format error messages. I also updated the README with local run instructions and format caveats. The decoder treats format validity as structural; it does not claim an identifier is registered or active.

I used the [MCA CIN lookup](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html) and [MCA LLPIN lookup](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html) as references. Changes are local and uncommitted. The app has not been deployed, and I haven’t prepared the required chat exports or walkthrough video yet.

> Give me some rare and unique comapny CIN's and LLPIN's as test inputs

Here are **synthetic test inputs** for exercising the checker. They match (or deliberately break) identifier patterns; they are not claims about real registered entities.

**Valid format cases**

```text
L99999MH1900GOI000001
U00000DL2024OPC000001
L11111TN2020NPL000001
U22222KA2022SGC000001
U33333GJ2001ULL000001
AAA-0001
ZZZ9999
```

These cover listed and unlisted CINs, less common company type codes, and LLPINs with and without the optional hyphen.

**Invalid cases**

```text
X17110MH1973PLC019786
U17110XX2020PTC123456
U17110MH2099PTC123456
U17110MH2020XYZ123456
U17110MH2020PTC12345
AB-1234
```

These should exercise errors for an invalid listing marker, unknown state code, out-of-range year, unknown company type, a short CIN, and an incorrectly formatted LLPIN.

> few changes to make
>
> 1. When entering more than 3 pins the numbers indexing should increase as well. (check image)
> 2. Question - is company name not displayed when validating the pins? if it could be incorporated, do it.
>
> User context
>
> Images:
> - `/var/folders/88/2t5fqfg95kd4h4wq572b77rw0000gn/T/codex-clipboard-cb804eec-d5cc-4a3f-828d-051805ec2722.png`

<details><summary>2 previous messages</summary>

> I’ll make the line-number gutter track every entered line. A CIN itself does not contain a company name, so name display needs a lookup source; I’m checking whether MCA exposes a usable public lookup before wiring one in.
>
> The MCA name lookup is available through MCA’s master-data service, and company master-data is also published on India’s OGD portal. The OGD API requires an account key, which shouldn’t go into a public browser app, so I’m adding an MCA lookup link and an explicit “name isn’t encoded here” field instead of guessing names. The first edit attempt hit the repo sandbox boundary, so I’m retrying with the same reviewed write access used to create the app.
</details>

Implemented both changes in the local repo:

- The input gutter now numbers every line as you type or paste, including lines beyond the first three.
- Valid CIN and LLPIN results now say the registered name isn’t encoded in the identifier and include a link to MCA Master Data for a manual lookup.

An automatic name lookup needs a registry data source. MCA’s master-data service supports company/LLP lookups, and India’s OGD portal publishes company master data; its API requires a private key, so I haven’t put one in this public browser app. ([MCA Master Data](https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html), [OGD company master data](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data), [OGD API access info](https://data.gov.in/help))

Updated [app.js](~/CIN_Checker/app.js), [index.html](~/CIN_Checker/index.html), [styles.css](~/CIN_Checker/styles.css), and [README.md](~/CIN_Checker/README.md). Changes are local and uncommitted.

> give testing inputs

Paste these into the checker to try a mix of valid formats and errors:

```text
L17110MH1973PLC019786
U74999DL2018PTC339021
U00000DL2024OPC000001
L11111TN2020NPL000001
AAA-1234
ZZZ9999
X17110MH1973PLC019786
U17110XX2020PTC123456
U17110MH2099PTC123456
U17110MH2020XYZ123456
U17110MH2020PTC12345
AB-1234
```

The first six are **format-shaped examples**, not confirmation of registered entities. The rest are intended to trigger validation errors.

> was this a requirement in the assignment
>
> Response annotation
>
> > Valid CIN and LLPIN results now say the registered name isn’t encoded in the identifier and include a link to MCA Master Data for a manual lookup.

No. The assignment asks the checker to decode validity, entity type, listing status, state, incorporation year, and company type. It does not require displaying company names.

I added the “name isn’t encoded” note and MCA link in response to your follow-up asking whether names could be incorporated. :codex-annotation{index="1" id="8ad8b8c2-1063-4f21-aef2-5c38b018eec0"}

> remove that change then.

<details><summary>1 previous message</summary>

> I’ll remove the company-name field and MCA link from the results, while keeping the dynamic line numbering.
</details>

Removed the company-name field, MCA lookup link, related styling, and README note. The dynamic line numbering remains. Changes are local and uncommitted.

> commit changes

<details><summary>1 previous message</summary>

> I’ll commit the checker files and README changes in `CIN_Checker`, leaving unrelated files untouched.
</details>

Committed as `c2c0d3f` (`Build CIN and LLPIN checker`). The working tree is clean; `main` is one commit ahead of `origin/main`.

> push

<details><summary>1 previous message</summary>

> I’ll push commit `c2c0d3f` from `main` to the configured GitHub remote.
</details>

Pushed `c2c0d3f` to [`mrunaliKale31/CIN_Checker`](https://github.com/mrunaliKale31/CIN_Checker), branch `main`.

> do i need any build and output settings changes and environment variables created in vercel for deployment of CIN_Checker?

No. `CIN_Checker` is a static site with no build step, backend, or environment variables.

In Vercel, import the GitHub repo and use:

- **Framework Preset:** Other
- **Build Command:** leave blank
- **Output Directory:** leave blank or use `.`
- **Install Command:** leave blank

The root `index.html` is the site entry point. No environment variables are needed.

> ### AI steering — 27/35
>
> The available project chat shows useful steering: the candidate clarified whether a company-name lookup was required, asked to remove that scope expansion, requested test inputs, and followed up on deployment settings. That shows they questioned the AI’s additions instead of accepting them automatically. The public repository has no `ai-chats` folder, so the required complete chat exports aren’t available there for review.
>
> ### System architecture — 18/20
>
> A browser-only static app fits the assignment: the format checks need no account, server, or database, and the page says inputs stay in the browser. The implementation is small and easy to follow. It deliberately checks identifier structure, not whether an entity is registered or active, and it explains that limit.
>
> ### Functionality — 17/20
>
> The deployed checker decoded a sample CIN, accepted LLPINs with and without a hyphen, and gave segment-level errors for malformed input. I also confirmed that empty input gets a prompt and 501 entries trigger the 500-entry limit. The remaining gap is that “valid” means format-valid; it doesn’t confirm real-world issuance or MCA status.
>
> ### Presentation — 11/15
>
> The public [GitHub repository](https://github.com/mrunaliKale31/CIN_Checker) and live [Vercel app](https://cinchecker-liard.vercel.app/) are both accessible, and the README describes the scope and limits clearly. The required AI chat exports and project walkthrough video were not present in the materials I could inspect. The assignment says those are required for review.
>
> ### Design — 9/10
>
> The page has a polished visual hierarchy, readable typography, clear input guidance, and a privacy note placed near the form. The CIN breakdown helps users understand what the results mean. The desktop presentation is strong.
>
> based on this review list down the points that needs attention

## Items needing attention

1. **Export the full AI conversations.** Add an `ai-chats/` folder to the repository and save each complete conversation as an unedited Markdown export. The review specifically says the repo currently has no chat exports.

2. **Record the project walkthrough video.** Make a roughly 5-minute screen-share walkthrough, up to 10 minutes, showing the checker, tracing an input to its result, explaining key decisions, and describing where AI helped and where you corrected it.

3. **Explain the scope of “valid.”** The app checks whether an identifier matches the expected format. It does not verify that the identifier was issued or check current MCA registration/status. The app and README already state this limitation; make sure to call it out clearly in the video or submission.

The review otherwise rated the architecture, functionality, presentation, and design highly.

> how to solve this limitation?
>
> Response annotation
>
> > Explain the scope of “valid.” The app checks whether an identifier matches the expected format. It does not verify that the identifier was issued or check current MCA registration/status. The app and README already state this limitation; make sure to call it out clearly in the video or submission.

To close that gap, the checker needs to query a **company registry**. CINs and LLPINs encode details like state and year, but they don’t prove that an identifier was issued or reveal current MCA status.

A solid approach would be:

1. **Keep format validation** and label it “Format valid.”
2. **Look up the identifier** in an authoritative registry source and show whether it matched, along with the returned name and status.
3. **Show when the registry data was last updated.** If the lookup fails or the data is stale, show “Couldn’t verify” rather than “Invalid.”

MCA provides a Master Data service where users can look up company or LLP details by CIN or LLPIN. The government’s OGD portal also publishes company master data, but its resource page says the data is only current through **3 November 2023**, so it isn’t enough by itself to confirm current status. ([MCA Master Data](https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html), [OGD company dataset](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data))

For a live automated lookup, you’d need an approved or licensed data source and a small backend to query it. Keep credentials on the server; don’t put API keys in the browser. MCA’s current CDM portal also shows LLP master data, but access and export controls apply. ([MCA CDM data portal](https://mcacdm.nic.in/company-master-details), [MCA data-sharing framework](https://mcacdm.nic.in/docs/Data_Sharing_and_Dissemination_Framework.pdf))

For this take-home, the existing browser-only checker is still a reasonable scope. Make the distinction between “format valid” and “verified against MCA” clear in the UI and walkthrough.

> how to incorporate this limitation?

It’s already incorporated in the checker: each passing result is labeled **“Valid format,”** and the note below results says that this doesn’t confirm MCA registration or current status.

To explain it in your walkthrough, you can say: “This checks the identifier’s structure only. It doesn’t verify the company against live MCA records, so a format-valid result isn’t proof that the company exists or is active.”

The key is to keep saying **format-valid** rather than just **valid**.

> Let's say that the MCA registeration is one of the requirements as well. So how will it be executed?

<details><summary>1 previous message</summary>

> I’ll check the current official MCA data access options, because the implementation depends on whether MCA offers a usable automated lookup or only portal-based access.
</details>

If **checking MCA registration** is a requirement, make it a separate registry lookup after the existing format check. The browser-only app cannot reliably confirm issuance or current status by decoding a CIN or LLPIN.

### How the flow would work

1. The page sends each format-valid CIN or LLPIN to a backend endpoint, such as `POST /api/check`.
2. The backend looks it up in an **approved, current registry source**. Credentials stay on the server.
3. The result reports separate outcomes, for example:
   - **Format:** valid
   - **MCA match:** found / not found / lookup unavailable
   - **Registered name and status:** when the source returns them
   - **Data checked:** source and date

A timeout or stale snapshot should say **“Couldn’t verify”**, not **“Not registered.”** “Not found” is only meaningful when the source is complete enough and current enough to support that conclusion.

### What needs to be decided first

MCA provides master-data pages for both companies and LLPs, but the public CDM portal’s export flow includes CAPTCHA. That doesn’t give us a dependable live API for an app to query automatically. ([MCA Master Data](https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html), [MCA CDM portal](https://mcacdm.nic.in/company-master-details))

So first confirm an allowed automated source: an MCA-approved interface, a data feed whose coverage and refresh schedule meet the requirement, or a licensed provider. The OGD company dataset has been described as current only through 3 November 2023, so it would need a freshness check before being used to claim current registration status. ([OGD company dataset](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data))

Once a source is confirmed, a small backend plus a database cache is a practical setup. The cache can store CIN/LLPIN, returned name/status, source, and last-updated time. The frontend should clearly distinguish **format-valid** from **MCA-verified**.

> let us implement this then

<details><summary>3 previous messages</summary>

> I’ll start with the registry integration, but first I need to establish which source we can actually query for both CINs and LLPINs. I’m checking the repo and the official data/API access details, then I’ll build the backend path around a source that can support the required verification.
>
> I checked the official options. MCA’s public master-data page is interactive and uses CAPTCHA; the OGD company dataset is a snapshot whose listed coverage ends on 3 November 2023, and I haven’t found a current public LLPIN API. So I can’t truthfully add live “MCA verified” results without a source account or data feed.
>
> Which path should I build against?
>
> - **You have a registry API/provider** — tell me its name; add credentials directly in Vercel env settings, not in chat.
> - **Use public OGD data** — I’ll build a snapshot lookup and label its date/coverage; it won’t establish current MCA status.
> - **No provider yet** — I’ll build the backend integration seam and show “verification unavailable” until a source is configured.
>
> Which source should registration checks use? If you have a provider, share its name only and keep credentials out of chat.
> - I have a registry API/provider
> - Use OGD snapshot data
> - Build the integration seam first
</details>

I’m waiting for your source choice before wiring up verification. Without a registry feed or provider, the app can’t confirm current MCA registration.

> explain what source choice is needed

By **source choice**, I mean: **what service or dataset should the app ask to confirm whether a CIN or LLPIN is registered and what its recorded status is?** The current checker can decode the number, but it has no registry records to compare it against.

There are three paths:

- **A registry API you already have access to:** tell me the provider or API name. Keep its secret key out of chat; we’d put it in Vercel’s environment settings. The backend would call it and return the registry result.
- **The public OGD company dataset:** I can build a lookup against its snapshot, but its page says the data goes up to 3 November 2023. That can’t confirm today’s status, and we still need a suitable LLPIN source. [OGD dataset](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data)
- **No provider yet:** I can set up the backend so a provider can be connected later, but the app must report that registration verification isn’t available until a source is configured.

MCA’s public master-data portal lets people look up companies and LLPs, but it includes CAPTCHA, so it isn’t a straightforward automated API for this app. [MCA Master Data](https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html)

If you don’t already have an API, say **“no provider yet”** and I’ll build the integration seam first.

> I do not have an API access as of now.

<details><summary>2 previous messages</summary>

> Since you don’t have provider access yet, I’ll add the backend contract now and make the UI distinguish format validation from registration verification. It will return “not configured” for the registry check until a provider is connected; I won’t add a database that has no registry data to cache.
>
> The endpoint and UI seam are in place. I’m reviewing the changed files now to make sure the app clearly distinguishes “format-valid” from “MCA verification not configured,” and that the endpoint doesn’t store identifiers.
</details>

I added the integration seam. The checker now labels results **“Format valid”** and separately shows **“Registration not checked · no registry source connected.”** The new Vercel endpoint at [api/verify.js](~/CIN_Checker/api/verify.js) validates the request shape and returns `not_configured` until an approved source is connected.

No database is connected: there’s no registry data to cache yet, and the endpoint doesn’t store submitted identifiers. Connecting a database alone wouldn’t verify MCA registration. The app still needs an approved data source for actual registration checks. Changes are local and uncommitted; the deployed Vercel app won’t show them until they’re pushed.

> OKay so, I created an API key from filesure, Let's incorporate this.

<details><summary>3 previous messages</summary>

> Great. I’ll identify the API’s documented endpoint and required response fields, then wire the key through a server-side environment variable. Please don’t paste the secret key here; I’ll check for public FileSure API docs first.
>
> I found FileSure’s API docs. CIN and LLPIN checks use `GET /v1/companies/{id}` with an `x-api-key` header. Your key isn’t available in the repo environment, so I’ll wire the endpoint without handling the secret and then tell you exactly where to set it. I’ll also keep the batch limited because live lookups are billed per call; test keys are sandbox-only and free.
>
> The API supports the exact lookup we need for both CINs and LLPINs. I’m replacing the placeholder with server-side lookups, showing the returned registered name/status and data timestamp, and requiring confirmation before any live-key calls. The client will cap each registry batch at 20 unique IDs; format checks can still handle longer lists.
</details>

I wired the checker to FileSure’s `GET /v1/companies/{id}` endpoint for both CINs and LLPINs. Results can now show the registered name, MCA status, and the source record’s update time. The API key is read server-side; it is not stored in the repo. [FileSure API reference](https://api.filesure.in/llms-full.txt)

**To activate it on Vercel:** add an environment variable named `FILESURE_API_KEY` under Project Settings → Environment Variables, then redeploy. I checked that the key is **not** present in this local environment, so I couldn’t make a real API request yet. Please don’t paste it into chat or commit it.

The app asks before making live-key lookups, since the default rate is ₹5 per lookup and your account’s rate may differ. Test keys are free but limited to FileSure’s sandbox identifiers. Registry lookups are capped at 20 unique identifiers per batch; format checks still work on longer lists.

I didn’t add a database: this lookup is stateless and doesn’t save submitted identifiers. These changes are local and uncommitted.

> So I should paste the api key while creation of the env variable correct?

Yes. In Vercel, create an environment variable named `FILESURE_API_KEY` and paste your FileSure API key as its **value**. Add it to the environment you’re deploying to, then redeploy. Don’t paste the key here or commit it to the repository.

> Added the env variable.

<details><summary>1 previous message</summary>

> Great. I’ll commit and push the API integration so Vercel can redeploy with the `FILESURE_API_KEY` environment variable you added. The app will only make live lookups after a confirmation prompt.
</details>

The FileSure integration is committed and pushed as `e9785da` on `main`. Vercel should deploy it now. The backend reads `FILESURE_API_KEY` server-side; live lookups require confirmation, and test keys are sandbox-only. [FileSure API docs](https://api.filesure.in/llms-full.txt)

I didn’t run a live lookup. Make sure the environment variable is enabled for **Production** in Vercel; if it was added after the latest deployment started, redeploy once it finishes.

> give test inputs

With a **FileSure test key**, try these sandbox identifiers. They should return registry data:

```text
U74999HR2015FTC056386
L93030DL2010PLC198141
AAB-8737
```

These are listed in FileSure’s [API sandbox docs](https://api.filesure.in/llms-full.txt).

For error handling, try:

```text
U17110XX2020PTC123456
AB-1234
```

Those should fail format validation before reaching the API.

To check the test-key sandbox message, try `L17110MH1973PLC019786`. It’s format-shaped, but isn’t one of the sandbox examples above, so a test key should report that it’s outside the sandbox.

> The remaining issue is that this deployed page appears to be an older build: its results say “Valid format” and don’t show registry status, while the current [GitHub source](https://github.com/mrunaliKale31/CIN_Checker) adds the FileSure registry lookup and status notes. So the revised link fixes public access, but I couldn’t verify the new lookup flow on this deployment. Redeploy the latest repository commit to bring the two into sync.
>
> explain this issue

This is a **deployment mismatch**, not a missing feature in the latest source.

The live page is serving an older Vercel deployment. That build predates the registry UI, which is why it says “Valid format” and shows no registration status. The updated code is in GitHub on `main` at commit `e9785da`, but that version hasn’t reached the deployed URL yet.

In Vercel, check that the project is connected to `mrunaliKale31/CIN_Checker` with `main` as its production branch, then redeploy the latest commit. Also make sure `FILESURE_API_KEY` is enabled for Production. Once the new deployment is live, the page should show the registry status flow.

> One fix remains: the page says **“Your identifiers stay in this browser. Nothing is uploaded,”** but valid identifiers are sent to the serverless endpoint and then to FileSure. Update that privacy text to describe the lookup accurately. The [repository](https://github.com/mrunaliKale31/CIN_Checker) documents the server-side API key and test-key limits.

<details><summary>1 previous message</summary>

> I’ll update the privacy note so it says what the app actually sends, then commit and push the wording fix so Vercel can deploy it.
</details>

Updated the form note and README to explain that format checks run in the browser, while valid-format identifiers are sent to the serverless endpoint and FileSure when configured. The API key stays server-side.

Committed and pushed as `06a1a71`. Vercel should redeploy from `main`.

> One minor fix -
>
> the "one per line" message should be fixed at right side bottom corner. It moves up as we go down the index
>
> User context
>
> Images:
> - `/var/folders/88/2t5fqfg95kd4h4wq572b77rw0000gn/T/codex-clipboard-8368fb04-7906-4748-bb9c-d589f4879369.png`

<details><summary>2 previous messages</summary>

> I’ll pin the helper to the input frame’s bottom-right and disable textarea resizing, so growing or scrolling the list can’t shift it relative to the field.
>
> The helper is now explicitly layered over the input frame, and the textarea can’t resize independently of that frame. I’m pushing this small style fix so Vercel can pick it up.
</details>

The hint is anchored to the input frame’s bottom-right, and the textarea can no longer resize independently. Pushed as `2394402`; Vercel should redeploy from `main`.

> give 15 test inputs

Use these 15 lines with a **FileSure test key**. The first three are sandbox records; the lowercase entry should normalize to the first one. The other format-valid entries are outside the sandbox, so expect a sandbox-only result.

```text
U74999HR2015FTC056386
L93030DL2010PLC198141
AAB-8737
u74999hr2015ftc056386
U00000DL2024OPC000001
L17110MH1973PLC019786
AAA1234
X17110MH1973PLC019786
U17110XX2020PTC123456
U17110MH2099PTC123456
U17110MH2020XYZ123456
U17110MH2020PTC12345
AB-1234
ABC-12
AAA-12345
```

The last eight entries should show format errors. FileSure lists the first three as sandbox examples in its [API reference](https://api.filesure.in/llms-full.txt). If your key is live, the page will ask before making billable lookups.

> created a folder named "ai-chats" commit and push it

<details><summary>2 previous messages</summary>

> I’ll inspect `ai-chats` to confirm it contains the files you added, then commit and push that folder.
>
> The `ai-chats` folder is empty right now. I’ll add a `.gitkeep` so Git can track the folder and push it; the actual Markdown exports still need to be added separately. I’ll leave the unrelated `.DS_Store` out.
</details>

Committed and pushed `ai-chats/.gitkeep` as `afe5300`. The folder is now tracked, but it’s still empty; add the genuine Markdown chat exports for the assignment requirement. I left the unrelated `.DS_Store` uncommitted.
