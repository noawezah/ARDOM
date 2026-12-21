# ARDOM · Masa de lucru

The selected visual study supplies the art direction. The association and its human rights mission lead the website. Grow Together and Create & Belong are pages in the project directory. “Facem loc pentru joacă” belongs to Grow Together. The Christmas invitation leads companies there, with an editable enquiry and a PDF. No payment, tax claim or fundraising total is implied.

## Composition

- Use a 12-column desktop grid. One block occupies five tracks and its neighbour occupies seven. A headline may span the centre, with real objects touching the outside edges. The directory uses seven tracks for destinations and five for its supporting material. Reading pages keep seven tracks for text and five for the title or context. Keep the text column first on narrow screens. Below 760px stack sections and use 18–24px side margins. Use the live overlay in /sistem to check spacing.
- Cream paper, deep cobalt ink, sun yellow, dark tomato red and pale periwinkle. Ink on yellow and cream, light type on blue and red. Reserve red for donation and a crayon underline. Avoid body text on top of photos. Use handmade surfaces with torn edges to separate ideas. No ornamental indexing.
- Rounded Nunito at weight 1000 with tight tracking for display, Manrope for reading and actions. Self-host both with Romanian glyphs. Use comma-below Ș and Ț. Keep authored quotations, dates, source links, project credits and historical claims in context. Present the historical material separately from current notices.
- Clay heart for the association, clay rabbit for the proposed children's centre, folded yellow paper and paint for creative work. Maintain object proportions. Illustrations are independent of text. Use a dark blue footer with the supplied small outlined noawezah wordmark and its lime dot.
- Use navigation, disclosure and dialog primitives that work with a keyboard. Leave at least 44px for touch controls. Show a contrasting focus ring. No essential information relies on hovering, scrolling a special distance or completing an animation.

## Interaction map

| Location | Trigger and movement | Timing and return | Phone, keyboard and reduced motion |
| --- | --- | --- | --- |
| Cover | On first paint show title and actions immediately. Objects move from slightly off the edge to their resting angle. Animate the crayon mark from left to right. | 650–900ms, power3.out. Only once per mount. | Keep type static. Show finished art immediately with reduced motion. |
| Craft objects | The inner layer floats vertically up to 9px and turns 2–4 degrees. A separate layer follows a fine pointer up to 10px. | 3–5s sine.inOut alternating. Pointer returns to centre in 450ms on leave. Stop offscreen. | Disable pointer tracking on touch. Smaller travel on phones. Disable movement for reduced motion. |
| First scroll | As the cover goes up, the outer layers move out at different rates and the torn yellow paper reveals the hand-cut figures. The image eases from a closer crop to full size. | ScrollTrigger, top of cover to bottom crossing the header, linear scrub with a short catch-up. Reverse follows the scroll. Refresh after resize. | No pinning. Much shorter travel on phones. Static natural document flow for reduced motion. |
| Project directory | Rows reveal by lifting into their masks as the paper enters the viewport. An arrow follows hover or focus. | 500ms power2.out with a short stagger, reverse on scrolling back above. Arrow returns in 180ms. | Tap navigates directly. Keep each label visible when motion is disabled. |
| Header and search | Activating Proiecte or Meniu opens a sheet below the masthead. Search has a dedicated page. Escape and outside activation close. Search narrows the available pages. | Origin at top edge, about 240ms ease-out. Restore focus to the trigger on Escape. Links close the sheet. | Mobile links in a single scrollable column. No motion when reduced. |
| Activities and policies | A heading opens its supporting copy. Plus rotates to a cross, second press closes. | 180ms ease-out in either direction. Keep document height natural. | Native disclosure works with Enter, Space and touch. Instant indicator in reduced motion. |
| Project gallery | Arrow or horizontal swipe replaces the photo. Keep caption and controls stable. | 460ms opacity and scale easing, cyclic previous and next. No autoplay. | Allow vertical scrolling and pinch zoom. Instant replacement in reduced motion. |
| Sponsorship | A modal rises over a dim background. Company or individual selection changes the fields and message. Project selection scopes the request. | 250ms ease-out. Close button, Escape or backdrop returns to prior control. | Constrain to the visual viewport with internal scrolling. Keep native modal focus containment. Reduced motion skips entrance. |

No scroll hijacking. Keep content readable if scripts are delayed. Animate transforms and opacity on independent layers, limit high-resolution art on phones, and clean up listeners on navigation. Serving and testing the production build is separate from collecting field performance data.
