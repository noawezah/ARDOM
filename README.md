# ARDOM · Masa de lucru

Local Next.js and TypeScript rebuild. The association’s human rights mission leads the [homepage](http://127.0.0.1:3038/). Grow Together and Create & Belong are proposed programmes in [Proiecte](http://127.0.0.1:3038/proiecte). The Christmas partnership invitation highlights Grow Together. The first design studies and the earlier Drupal discovery notes below are historical.

## Preview

Install with `npm ci`. Start an editable preview with `npm run dev`, or build and serve locally with `npm run build` then `npm run start`. Both servers use 127.0.0.1 on port 3038, so run one at a time. Use `npm run check` for TypeScript. Indexing is disabled for review. No Drupal content or configuration is changed by the build.

- [Interactive design guide](http://127.0.0.1:3038/sistem) · Check the 5/7 grid overlay, copy a colour, try the support dialog or open a project. The split uses 12 tracks and becomes one column below 760 px. [Design and motion](./design.md), [tokens](./app/system.css), [shared layout](./app/site.css) and [reading styles](./app/reading.css).
- [Home](./app/page.tsx) · Mission, action areas, prior work, project links, volunteering, partnerships and contact. Preserves the original activity and contact anchors and email subjects. The new art uses an original AI-generated clay heart, rabbit, star, brush and paper-chain illustration. Photos are from the six Pexels URLs in the supplied briefs. The typography uses locally hosted Nunito and Manrope. Footer artwork is the dark-background SVG from the noawezah kit.
- [Project introductions](./lib/projects.ts) · Edit summaries, current status, gallery order and sponsorship needs here. The detailed copy, original activity descriptions and sources are in [Grow Together](./lib/grow-together.json) and [Create & Belong](./lib/create-and-belong.json). Keep the introductions about activities, choice and family support. Eligibility and accessibility information belongs in the relevant detail sections. Both projects are in development.
- [Drupal content](./lib/archive.json) · Static snapshot of the public articles, original language variants, project credits and links. Review with [the inventory](./inventory.md). The root, original aliases, search, contact and programme pages are handled locally. The numerical aliases redirect to the corresponding pages where needed. Microsoft questionnaires are explicit outbound links. Confirm whether each is open. The missing 18+ page points to an enquiry. Two unavailable project articles remain event titles. The old RSS service and form submissions have no new backend.
- [Contact](http://127.0.0.1:3038/form/contact) and [sponsorship](./components/support.tsx) · Draft an editable email locally. Confirm delivery and ownership of contact@ardom.ro with ARDOM. No data are submitted to a form service. No money changes hands. Payment collection needs an approved channel and project-specific instructions.
- [Company PDF](./public/output/pdf/ARDOM-Grow-Together.pdf) · Regenerate from [the print template](./components/company-brief.tsx) by printing Grow Together in Chromium with A4, background graphics, zero margins and headers/footers off. Verify the single-page result before replacing the download.

## Before launch

1. Have ARDOM check the association’s details, the current status of archived services, the Christmas copy and the legal notices in [policies.tsx](./components/policies.tsx). Confirm the contact for rights requests, actual lawful bases, processors, retention, transfers and safeguards with the people responsible for hosting and email. Repeat the cookie check on the chosen host. There is no tracking code in this preview.
2. Keep the existing public PDF paths available at cutover. The STOP VIOLENȚEI page links to 13 public documents on ardom.ro. Six files which may identify participants or refer to individual cases are excluded pending a privacy review. Their archive positions are in the inventory. Review all historical legal information before presenting it as current guidance.
3. Choose editorial ownership and publishing workflow. The snapshots are local content. Future Drupal changes do not flow into them automatically. Confirm media rights, check external links, test a real phone and verify redirects, production domain, mail, accessibility and field performance before enabling indexing.

## Footer research

[Declic](https://www.declic.ro/) separates contact, terms, privacy and donations. [Dăruiește Viață](https://www.daruiesteviata.ro/) includes a fiscal identifier, contact and privacy links. The draft uses ARDOM’s data and its own visitor flow. The [social services register, row 1036](https://servicii-sociale.gov.ro/source/Registru/12.07.2021_Furnizori_acreditati.pdf#page=22) lists CIF 34422468. [ANES](https://anes.gov.ro/asistenta-pentru-victime/centre-de-asistenta/) lists ARDOM in Bucharest. Review the [Romanian GDPR text](https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=ro) and [ANSPDCP complaints guidance](https://www.dataprotection.ro/index.jsp?lang=ro&page=Transmiterea_plangerilor_catre_ANSPDCP) with the final operational details.

---

## Archived discovery notes · 17 December 2026

The following is a historical record of the Drupal review. The house illustration, fundraising simulation and initial questionnaire below predate the revised project scope.

17 December 2026 · Internal working notes for Ahad · [Current site](https://ardom.ro/)

The original study explored an independent campaign while keeping the current site online. The team can decide who will edit the website before choosing a permanent CMS.

| Working material | What it covers |
|---|---|
| [Campaign study](./concept.html) · [Screenshot](./preview.png) | Open the standalone HTML in a browser. Try “Aprinde luminile” and “Donează”. The house, logo, working title, copy and sample donation amounts are illustrative. No payments are possible. |
| [Questions for ARDOM](./brief-ro.md) | A short Romanian brief the project lead can fill in. |
| [Content and link map](./inventory.md) | All 15 published entries, the standalone form, auxiliary routes, five broken links and the PDF archive. |

## What needs attention first

**Ask the host or Drupal maintainer to patch the live site promptly, independently of the redesign.** The signed-in [status report](https://ardom.ro/admin/reports/status) identified an unsupported Drupal 11.3 branch and outstanding security updates. The [update report](https://ardom.ro/admin/reports/updates) flagged core, CAPTCHA, Paragraphs and Webform. These warnings do not establish that there has been a breach.

1. Identify who has the hosting panel, source repository, deployment process, database, file storage and DNS. Verify a restorable backup of the code, configuration, database and files. Restrict access to any staging data and disable outgoing mail there.
2. Test an update to a currently supported Drupal release and compatible extensions on staging. Check the theme, forms, CAPTCHA, editor, PDF access, clean URLs and PHP compatibility. Deploy with a rollback plan and recheck the reports. [Drupal update guide](https://www.drupal.org/docs/updating-drupal) · [Core release guidance](https://www.drupal.org/project/drupal/releases/11.5.1) · [CAPTCHA](https://www.drupal.org/project/captcha/releases/2.0.11) · [Paragraphs](https://www.drupal.org/project/paragraphs/releases/8.x-1.21) · [Webform](https://www.drupal.org/project/webform/releases/6.3.2)
3. Keep the API off until there is an editorial reason to use it and access rules have been checked. Review the documents linked from STOP VIOLENȚEI with the owner before expanding their visibility.

## What Drupal is doing

| Area | Observation | Implication |
|---|---|---|
| Publishing | The unfiltered [content list](https://ardom.ro/admin/content) contains 14 basic pages and one ProjectPage. All 15 were published. Article and Newsletter Issue are available types. | A manual, page-by-page migration is realistic. Ask who publishes updates and how often. |
| [Basic page](https://ardom.ro/admin/structure/types/manage/page/fields) | One formatted body field. The homepage contains its own style block inside that content. The theme also renders a separate title. | Rebuild the homepage from its text and links. Importing its raw HTML would bring back the cramped layout, conflicting palettes and duplicate headings. |
| [ProjectPage](https://ardom.ro/admin/structure/types/manage/projectpage/fields) | Formatted body, single image for a logo, formatted slogan and unlimited file attachments. STOP VIOLENȚEI is its one published use. | Leave this historical template intact. The campaign needs structured budgets, dated milestones and financial updates. |
| [Appearance](https://ardom.ro/admin/appearance) | Custom public theme “My Theme” and Claro administration. The orange header uses the Drupal mark. The homepage body has its own dark teal and gold design. | Ask for ARDOM’s approved identity and original photo assets. Treat the current header mark as provisional. |
| [Structure](https://ardom.ro/admin/structure) | Core Layout Builder, Paragraphs, Views and media facilities are present. The reusable content-block list and media library were empty. The files list showed 19 PDFs. | Export files separately from content. An empty media library misses the existing attachments. |
| [Forms](https://ardom.ro/admin/structure/webform) | One open Contact webform. Three separate questionnaire pages embed Microsoft Forms. Simplenews and mail tools are present. | Confirm form recipients, survey status, newsletter use and mail delivery. Preserve private submissions separately from the public content. |
| [Modules](https://ardom.ro/admin/modules) | JSON:API, Serialization and RESTful Web Services are disabled. No payment or donation module was evident. | An API integration requires configuration. No current card checkout or campaign-specific account was verified. |
| Discovery | Pathauto, Metatag, Simple XML Sitemap, search and URL aliases are available. The language interface is Romanian and the refugee FAQ contains three languages in one body. | Preserve inbound URLs, regenerate metadata, mark language changes and replace search if the frontend moves. |

## Three ways to ship

| Approach | Best fit | What it takes |
|---|---|---|
| **Independent Next.js campaign first** | The new project needs a strong visual identity before the rest of the site is ready. | Start locally. An approved subdomain such as `casa.ardom.ro` needs DNS and hosting, then a link from Drupal. An address under `ardom.ro/proiecte/…` needs routing at the current host or proxy. A Drupal alias alone cannot run Next.js. |
| **Next.js with Drupal as the editor** | ARDOM has a maintainer and wants staff to keep the current dashboard. | Keep Drupal online and updated. Add a campaign content type, expose only approved public fields through a restricted read-only API and fetch them on the Next.js server. Test as a logged-out visitor. Exclude users, drafts, submissions and private files. [Drupal JSON:API guidance](https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module/security-considerations) |
| **Next.js with migrated content** | A small archive changes infrequently and nobody depends on Drupal workflows. | Move approved articles into structured files. Add a lightweight editor such as the Sanity setup in PEBBLE if staff need it. Replace the form, mail, search, archive and any newsletter workflow before retiring Drupal. Compare ongoing hosting and maintenance costs first. |

If only dashboard access is available at launch, a Drupal page with approved text, a campaign link and dated progress is the practical fallback. A fully custom Drupal theme also gives design control, but it requires access to the code and uses Twig, CSS and JavaScript. No public changes were made.

## How to build it in your style

- **Use the portfolio stack.** Next.js App Router, TypeScript, Tailwind or CSS, and selective GSAP motion can deliver the Webflow-style interactions without a second site builder. Adapt the typed content-loading approach in PEBBLE’s `lib/content.ts` and the reduced-motion behavior in Twenty Eight’s `CafeExperience.tsx`.
- **Keep the project easy to find.** Put it on the homepage and in Proiecte. Keep access to legal help and Contact visible alongside Donează. On the campaign, use a wide illustration or approved photo, one title, an accessible donation action and a numbered construction journal with dates and captions. Do not delay access behind a loader.
- **Separate story from money.** A server function such as `getCampaign(slug)` can read approved local content now and a CMS later. Keep the title, description, photo rights, stage, responsible organization, budget lines, updates and FAQs editable. Store the verified total, currency, reporting date, source and campaign link separately. Missing data should hide the affected block. A missing amount is different from zero.
- **Plan the move.** Use the [route map](./inventory.md). Preserve working links and anchors or set specific permanent redirects. Test every approved document, survey, language, contact path and search result before cutover. If moving one route at a time, [Next.js rewrites](https://nextjs.org/docs/app/api-reference/config/next-config-js/rewrites#incremental-adoption-of-nextjs) can forward unmigrated pages once Next.js receives traffic. Keep Drupal admin and its cookies separate. Keep existing mail DNS records and a rollback target.

## Fundraising that can go live in stages

1. **Confirm the beneficiary and scope.** Get the organization’s official project name, documented stage, approved publicity boundaries, budget, amount already secured, fundraising target, supported currency and rules for a shortfall or surplus. The public site does not establish these. Do not infer the residential service type from the old “18+” link or reuse bank details from a different appeal.
2. **Choose the payment destination.** Prefer an existing, verified charity account if available. Otherwise, evaluate [Bursa Binelui](https://www.bursabinelui.ro/about). It advertises project pages and commission-free card donations from 5 to 1,000 lei. Its [terms](https://www.bursabinelui.ro/terms) require selection and a separate EuPlătesc agreement. ARDOM’s eligibility and enrollment are unverified. A hosted link lets the provider handle card entry. Any bank transfer option needs explicitly approved recipient details and a project reference.
3. **Publish dated progress.** Agree whether the displayed figure is gross or net. Reconcile confirmed project gifts and eligible bank transfers, subtract refunds and reversals, avoid counting platform payouts twice, and distinguish pledges and in-kind support. Show the total, goal, last reconciliation date and what is included. If reporting is manual, say so. If the hosted platform has its own tracker, link there until ARDOM can maintain a second figure.
4. **Automate only if supported.** A direct [EuPlătesc integration](https://manager.euplatesc.ro/v3/?page=docs) is one option to evaluate with an approved merchant account. Check support for hosted amount selection, monthly gifts, cancellations and signed callbacks separately. Verify server notifications, currency, amount, campaign and final payment state. Record each transaction once and handle retries, refunds and chargebacks. Never increment totals from a browser success screen. Public pages need aggregate figures only.
5. **Protect the people involved.** Prefer approved building images or symbolic illustration. Omit identifying child details, geotags, sensitive addresses and donor lists. Review all material for indirect identification and confirm publicity rights. [UNICEF reporting guidance](https://www.unicef.org/media/reporting-guidelines)

## Boundaries of this review

Read-only review of the public pages, linked documents and signed-in Drupal administration screens. No server, repository, database, backup, DNS, payment account or email access was verified. No personal records, form responses or logs were needed. No submissions, transactions, updates, API changes or publication were performed. The local visual study uses working copy and no backend.

The study was tested in Chromium at 320, 390, 768, 820, 1024, 1280, 1440 and 1920 CSS pixels. Checks covered overflow, mobile navigation, reduced motion, keyboard interaction, the illustration switch and custom amount validation. The simulation makes no network requests. “Site-ul actual” is an ordinary external link. A real device and cross-browser pass should follow the production build.
"# ARDOM" 
