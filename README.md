# ARDOM · Masa de lucru

Local Next.js and TypeScript rebuild. The association’s human rights mission leads the [homepage](http://127.0.0.1:3038/). Grow Together and Create & Belong are proposed programmes in [Proiecte](http://127.0.0.1:3038/proiecte). The Christmas partnership invitation highlights Grow Together.

## Preview

Install with `npm ci`. Start an editable preview with `npm run dev`, or build and serve locally with `npm run build` then `npm run start`. Both servers use 127.0.0.1 on port 3038, so run one at a time. Use `npm run check` for TypeScript. Indexing is disabled for review. No Drupal content or configuration is changed by the build.

- [Interactive design guide](http://127.0.0.1:3038/sistem) · Check the 5/7 grid overlay, copy a colour, try the support dialog or open a project. The split uses 12 tracks and becomes one column below 760 px. [Design and motion](./design.md), [tokens](./app/system.css), [shared layout](./app/site.css) and [reading styles](./app/reading.css).
- [Home](./app/page.tsx) · Mission, action areas, prior work, project links, volunteering, partnerships and contact. Preserves the original activity and contact anchors and email subjects. The new art uses an original AI-generated clay heart, rabbit, star, brush and paper-chain illustration. Photos are from the six Pexels URLs in the supplied briefs. The typography uses locally hosted Nunito and Manrope. Footer artwork is the dark-background SVG from the noawezah kit.
- [Project introductions](./lib/projects.ts) · Edit summaries, current status, gallery order and sponsorship needs here. The detailed copy, original activity descriptions and sources are in [Grow Together](./lib/grow-together.json) and [Create & Belong](./lib/create-and-belong.json). Keep the introductions about activities, choice and family support. Eligibility and accessibility information belongs in the relevant detail sections. Both projects are in development.
- [Archive](./lib/archive.json) · Static snapshot of the public articles, original language variants, project credits and links. Questionnaire links open in Microsoft Forms.
- [Contact](http://127.0.0.1:3038/form/contact) and [sponsorship](./components/support.tsx) · Draft an editable email locally. Confirm delivery and ownership of contact@ardom.ro with ARDOM. No data are submitted to a form service. No money changes hands. Payment collection needs an approved channel and project-specific instructions.
- [Company PDF](./public/output/pdf/ARDOM-Grow-Together.pdf) · Regenerate from [the print template](./components/company-brief.tsx) by printing Grow Together in Chromium with A4, background graphics, zero margins and headers/footers off. Verify the single-page result before replacing the download.

## GitHub and Vercel

Use the repository root and the Next.js preset. The project uses npm with the committed lockfile. Run `npm ci`, `npm run check` and `npm run build` to verify a fresh checkout. No environment variables are required for this preview.

## Before launch

1. Have ARDOM check the association’s details, the current status of archived services, the Christmas copy and the legal notices in [policies.tsx](./components/policies.tsx). Confirm the contact for rights requests, actual lawful bases, processors, retention, transfers and safeguards with the people responsible for hosting and email. Repeat the cookie check on the chosen host. There is no tracking code in this preview.
2. Keep the existing public PDF paths available at cutover. The STOP VIOLENȚEI page links to 13 public documents on ardom.ro. Six files which may identify participants or refer to individual cases are excluded pending a privacy review. Review all historical legal information before presenting it as current guidance.
3. Choose editorial ownership and publishing workflow. The snapshots are local content. Future Drupal changes do not flow into them automatically. Confirm media rights, check external links, test a real phone and verify redirects, production domain, mail, accessibility and field performance before enabling indexing.

## Footer research

[Declic](https://www.declic.ro/) separates contact, terms, privacy and donations. [Dăruiește Viață](https://www.daruiesteviata.ro/) includes a fiscal identifier, contact and privacy links. The draft uses ARDOM’s data and its own visitor flow. The [social services register, row 1036](https://servicii-sociale.gov.ro/source/Registru/12.07.2021_Furnizori_acreditati.pdf#page=22) lists CIF 34422468. [ANES](https://anes.gov.ro/asistenta-pentru-victime/centre-de-asistenta/) lists ARDOM in Bucharest. Review the [Romanian GDPR text](https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=ro) and [ANSPDCP complaints guidance](https://www.dataprotection.ro/index.jsp?lang=ro&page=Transmiterea_plangerilor_catre_ANSPDCP) with the final operational details.
