# Release notes

## 0.11.8 — pre-release, 23 December 2026

- Groceries stay what you typed. Editing a recipe line no longer buys the ingredient it replaced, quick add joins the row already on the list, a removed grocery returns with the amount you ask for, "+ Kahvi" works after a new list, and a new list forgets last week's offer products.
- More of the list is in view: "Mitä oletin" is one line that opens on click. Product details open where you can see them, the "⋯" menu closes by itself, and bread and minced meat are under their own headings.
- "Luonnostele viikko" keeps the days you have already chosen.
- Errors stay in view on long pages and can be closed. An interrupted transfer names the product it is unsure about.

Unsigned Windows x64 installer. Export a backup in Settings before upgrading. [Full list of changes](https://github.com/Vkuparin/korikone/blob/main/docs/release-0.11.8.md#changes-since-v0117)

## 0.11.7 — pre-release, 19 November 2026

- The grocery name in quick add is typed at the 16 px reading size again.
- The desktop UI tests match the current views, so a release run no longer reports old failures.

Unsigned Windows x64 installer. Export a backup in Settings before upgrading. [Details](https://github.com/Vkuparin/korikone/blob/main/docs/release-0.11.7.md)

## 0.11.6 — pre-release, 18 November 2026

- The list panel shows more groceries, with less-used actions in the "⋯" menu and the transfer button always in view. Add a saved recipe to the list straight from Reseptit.
- Adding one grocery searches only that row. Quick add remembers the amount you last used and offers one pack when the unit doesn't fit. Clicks and receipt imports stay quick on a long-used profile.
- Optional: use Claude through your own Claude Code instead of ChatGPT, under Settings > ChatGPT and AI. ChatGPT stays the default.
- Receipts are grouped by month, the 20-receipt limit is explained, the spending chart has a legend, and the example list names its sample store.

Unsigned Windows x64 installer. Export a backup in Settings before upgrading. [Full list of changes](https://github.com/Vkuparin/korikone/blob/main/docs/release-0.11.6.md#changes-since-v0115)

## 0.11.5 — pre-release, 18 November 2026

- Start with a blank list or an example, find your store, and connect ChatGPT beside the note. Manual entry gives clearer feedback. Quantity changes reuse prices.
- Review missing products, send forgotten items without duplicating packs, and mark orders as placed. Search History, repeat selected groceries or a whole order, and review or undo AI edits.
- Search recipes, move meals in the calendar, open saved receipts from History, and jump straight to groceries in compact windows.

Unsigned Windows x64 installer. Export a backup in Settings before upgrading. [Full list of changes](https://github.com/Vkuparin/korikone/blob/main/docs/release-0.11.5.md#changes-since-v0114)

## 0.11.1 — pre-release, 25 October 2026

- Show one progress and Cancel surface for long actions, with the real stage, row counts where known and long-wait feedback. AI model discovery, list generation and repair, pricing, checks before transfer and store opening all report through it. Completion messages expire instead of lingering.
- Price lists faster by running at most two catalogue reads at once, without changing selected-store evidence, retailer pacing, fresh transfer checks or write order. Opening AI settings reuses the known model list; Reload models still reads it again.
- Recover more often from model replies: exact quotes with wrong offsets are aligned before validation, and the single repair receives the rejected reply and validation feedback. Starter themes ask for fresh dish names and fill the visible composer.
- Carry selected offer ideas and their verified products into planning. Unsupported S-kaupat offer discovery is explained before the button is pressed. Store errors lead to store settings and no longer claim a lost sign-in.
- Keep ChatGPT credentials and both retailer sessions when installing over an existing version. Remove the duplicate composer store button and document install, upgrade and uninstall steps with a keyboard pass over every view.

Unsigned Windows x64 pre-release. Export a backup before upgrading. Live model quality, starter variety and the two-version installer upgrade remain owner acceptance. See [release verification](docs/release-0.11.1.md).

## 0.11.0 — pre-release, 13 October 2026

- Import several PDF/TXT/CSV receipts with one picker or drop action in History. Save each file locally as it finishes; show a compact summary, duplicates and failed-file retry without routine line-by-line approval.
- Keep PDF text and Finnish OCR local. Optional sanitized-label enrichment uses one consent-bound, provider-neutral request for the batch; local history remains usable without AI. First-import permission is nonblocking and can be changed in Settings.
- Show readable names grounded in receipt evidence throughout purchase history, memory and suggestions. Preserve printed labels when specificity cannot be justified. Optional corrections take precedence without silently creating a remembered preference.
- Add selected-store K-Ruoka non-food discovery, required size/specification questions and explicit variant/stock uncertainty. Non-food items use manual storefront handoff; automatic non-food basket writes and structured variants are unsupported. Grocery transfers keep their existing flow.

Unsigned Windows x64 pre-release. Export a backup before upgrading. Real-receipt/model quality and live non-food catalogue acceptance remain separate. Images are not an intake format. Installation, updates, checkout/payment and S-kaupat's slot-reserving add-all action remain manual. See [release verification](docs/release-0.11.0.md).

## 0.10.0 — pre-release, 13 October 2026

- Turn vague dish requests into simple meals with sides and selected-store products. Show assumed sides and amounts so they can be inspected or changed. Improve ordinary onion, frozen-pizza and stock-cube matching, with explicit product search and targeted edits for unresolved rows.
- Use Taio ostoslista for the first list and Taio muutokset for edits, with animated progress and one visible status/Cancel control. Keep startup quiet and display the shopping date as information.
- Transfer and open the store in one action by default. Show counts, omissions and budget information beside the action; optional review remains in Advanced settings. Reuse verified reads within a transfer, clarify store Back navigation and show comparable-row coverage in store comparisons.
- Confirm New list once, then reset the entire current shopping workspace, including What I understood and unsent notes. Purchase history, recipes, preferences and retailer baskets remain separate.
- Choose unit price (default) or enough-pack total cost in Stores. Apply it to automatic selection and alternatives, while showing the actual payable total. Simplify store connection cards and show a disabled Signed in with ChatGPT button when connected.
- Add a saved meal calendar and week copy, explicit meal ideas from supported offers, and bundled offline Finnish OCR for scanned PDF receipts. Offer availability and personal conditions remain tied to verified retailer evidence.

This is an unsigned Windows x64 pre-release. Export a backup before upgrading; installation and updates are manual. Receipt import still uses the existing review interface; the simpler import and name-learning redesign is planned for v0.11.0. OCR and AI suggestions can need correction. Live offer-source, matching and retailer acceptance remains separate from fixtures. Checkout/payment and S-kaupat's slot-reserving add-all action remain manual. Clean-machine installation, upgrade/uninstall and signing gates remain open.

See [release verification](docs/release-0.10.0.md) for checks, installer checksum and remaining acceptance.

## 0.9.0 — pre-release, 12 October 2026

- Import local PDF/TXT/CSV receipts into structured purchase history with printed totals, reconciliation, duplicate detection and grouped correction/review. Facts are parsed locally; optional AI enrichment requires consent and sends sanitized ambiguous labels.
- Read supported completed S-kaupat orders, suggest recurring groceries from purchase evidence, show actual spending and repeat a previous list without AI generation. Transfers alone never count as purchases or create remembered preferences.
- Add or update meals and groceries together on the current list; keep explicit New list for replacement. Support Finnish quantity words and contextual additions.
- Keep the first price search explicit. Remove items/meals and clear the list locally with Undo; change household size inline and scale current meals.
- Improve progress/failure feedback, chicken-strip synonyms, alternatives collapsing after selection, house-icon help, language-selector consistency and button spacing. Drain a locked planning commit safely during shutdown.

Installation and updates remain manual. Export a backup before upgrading. Textless/scanned receipts still need external OCR; unsupported receipt layouts and uncertain facts require review. Optional live AI/order/retailer acceptance and clean-machine install/upgrade/signing gates remain open. Checkout/payment and S-kaupat's slot-reserving add-all action stay manual. No local-model runner or mobile sync is included.

See [release verification](docs/release-0.9.0.md) for checks, package checksum and remaining live/installer acceptance.

## 0.6.0 — pre-release, 10 October 2026

- Refresh the shopping workspace with clearer product rows, a compact note composer and a transfer footer that stays separate from scrolling rows. Explicit updates and verified, duplicate-safe store transfers remain available.
- Add System, Light and Dark appearance in Settings. Saved choices apply at startup; System follows Windows while the app runs. Retailer pages keep their own appearance.
- Organize Settings into General, Household, Stores, ChatGPT and AI, Data, Advanced and About. Contextual shortcuts open the relevant section. Drafts, validation errors and local saves survive section changes.
- Show immediate update feedback and cancellation while retaining the saved list until a valid result is ready. Provisional product previews and smarter matching remain planned for v0.7.0.
- Improve keyboard focus, contrast, reduced-motion behavior and Finnish/English layouts at normal and narrow window sizes. Owner layout and dark/System startup acceptance is recorded in the task list.
- Keep the unsigned Windows x64 pre-release channel and manual checkout. See [release verification](docs/release-0.6.0.md) for checks and remaining installation/pilot gates.

## 0.5.0 — pre-release, 10 October 2026

- Integrate the published v0.4.0 explicit-update, retained-price and one-approval transfer flow with embedded K-Ruoka and S-kaupat tabs. Verified transfers open the selected basket or account list automatically; reopening does not add products again.
- Keep one persistent session per chain. Setup connects one store on one screen; a hint under the total leads to Settings for the second chain.
- Use the released s-kaupat-mcp v1.3.0 library for requests, session handling, renewal and errors. Retain version, tool and schema checks, private host transport and disabled ordering/payment tools.
- Retailer pages run sandboxed without access to Korikone or Node. Popups stay in the same tab; top-level navigation outside the retailer and payment domains asks first. Embedded-frame redirects stay in their frames. An explicit browser fallback remains available.
- K-Ruoka handoff selects the reviewed store and opens its basket together. It rejects missing or mismatched store metadata before navigation.
- Settings has store search for each chain, and saved sessions are checked at launch and when Settings opens. Development mode can reopen setup without clearing its isolated profile.
- Reject K-Ruoka account or quantity changes at the final write boundary.
- Exercise real local sign-in forms, rejection, expiry, restart and both complete setup-to-destination journeys with deterministic development fixtures.
- The installer remains unsigned. Final candidate verification and owner checks are recorded in [v0.5.0 release preparation](docs/release-0.5.0.md). S-kaupat's add-all step, checkout and payment remain manual.

## 0.4.0 — release candidate, 9 October 2026

- Transfer and open the destination with one approval of the displayed batch. Only exceptions ask for another decision. Verified batches stay protected against duplicate additions after refresh and restart; failed storefront opening offers an open-only retry.
- Change the AI model below the note or in the separate ChatGPT Settings card. Both selectors save one preference for future note and recipe requests. Automatic prefers a recognized small model and requires a manual choice when none is identified.
- Model and language choices use matching rounded buttons and floating menus with a selected checkmark and keyboard navigation. Settings shows the running application version, including prerelease suffixes.
- Settings explains that remaining ChatGPT allowance and reset time are unavailable and links to ChatGPT usage settings. Received limit errors do not imply the whole account allowance is exhausted.
- Cancelling a note update or recipe import during model lookup aborts the lookup and starts no generation. The local delayed-catalogue fixture checks both the initial selection and the provider's availability check.
- Apply shopping notes only with Update list or Ctrl+Enter. Returning to the view and restarting retain compatible last quoted prices without AI or catalogue requests.
- Change the planning store and supported pickup/delivery choice from the shopping header, preserving the note and groceries.

- Manual grocery additions accept decimal kg/l amounts and merge matching names and units into existing recipe rows. Added quantities also increase an explicit row override. Invalid amounts preserve the list and input.
- The total and the transfer button, which now shows the total, stay at the bottom of the shopping list while the list scrolls on its own. The list notes, fee and export buttons sit above them.
- _Vertaa kauppoja_ moved into the pinned bar. After a comparison the bar shows the result, for example "K-Ruoka 2,10 € halvempi · Vertaa", which opens the full comparison until the list changes.
- Transfer exceptions and results stay in the list column. Missing products, existing quantities and budget overruns require a decision; changed prices or packs require a refreshed quote and new approval. Cheaper alternatives remain on the shopping rows.
- Clicking a product name on the list opens its details under the row: needed and bought amounts, what is left over, why the product was chosen, unit prices and deposits, and the other products with _Valitse tuote_.
- The Ostoskori page is gone. Its details are on the list rows, the transfer is confirmed in the list column, and an interrupted transfer is shown in the total bar with a _Tarkista_ button that leads to recovery.
- Quieter list rows: the home and remove buttons appear on hover or keyboard focus, and alternatives moved into the row details. A row shows only "Edullisempi vaihtoehto" with the saving. At live stores a look-alike, such as chicken mince for mince, is no longer offered as a cheaper option.
- Vakiotuotteet left the navigation. Edit regular items from Asetukset or from _Muokkaa vakiotuotteita_ under "Unohtuiko jotain?".
- Secondary text (hints, store name, help lines, list details) is darker and meets WCAG AA contrast, 4.5:1, on every background. A unit test checks the stylesheet.
- Both chains can stay signed in. Settings lists K-Ruoka and S-kaupat with their own store, sign-in and _Use this store_; switching chains keeps the other chain's store and login. Setup offers the other chain after the first sign-in.
- _Compare stores_ under the list total prices the same list at the other chain without touching either cart, the saved list or a pending transfer. It shows the total for the items priced at both, all priced items with the missing count, known deposits and the three largest differences, and can switch to the other chain. Delivery fees are not included.
- S-kaupat pickup fees: the list total shows the store's pickup fee range, which depends on the pickup time, and the comparison has a pickup fee row. Korikone reads it with s-kaupat-mcp's read-only `get_delivery_options`, without choosing a time. Home delivery fees and all K-Ruoka fees stay "not known"; home delivery would need your address, which Korikone does not ask for.
- S-kaupat sign-in now counts only after the store's login window has completed in Korikone's own data folder. Korikone now pins s-kaupat-mcp 1.2.0 and keeps its S-kaupat login for its own data folder (`SKAUPAT_LOGIN_SCOPE=data-dir`), so _Open store cart_ opens the same signed-in window and signing in or out in Korikone no longer touches other apps on the PC. Existing users are asked to sign in once more. Confirmed by the owner on a live account ([#3](https://github.com/Vkuparin/korikone/issues/3)).
- Added the live acceptance note (makaronilaatikko) as a fixture, with the look-alike products a store search returns: garlic for onion, lemon pepper for black pepper, chicken mince, a ready meal and M10 egg packs. Development-mode checks cover product choice, Finnish units, tidied names and the account name in cart review.

## 0.2.0-alpha.3 — 9 October 2026

- Cancel a pending note interpretation beside the input. Cancellation preserves the saved list and typed note, invalidates pending drafts, and suppresses automatic resubmission.
- Added the original nakkikeitto/kanapasta/ready-food/breakfast/treats fixture and regression checks for debounce, request counts, cancellation, usage failures and explicit retry.
- Updated the implementation plan and acceptance preparation for the published alpha.2 release. Live model and retailer acceptance remain separate.
- Expanded synthetic PDF checks for Finnish characters, euro signs, fonts, page order and extraction limits.
- Agent instructions use focused feature checks during implementation and reserve full suites for release preparation.

The installer remains unsigned; the earlier pre-release limitations still apply. This release does not include the S-kaupat sign-in change for [#3](https://github.com/Vkuparin/korikone/issues/3), which awaits a live check.

Verification: build, formatting, 63 unit tests and 11 source desktop tests passed. Five packaged-app checks passed: backup export and restore, development-mode setup and transfers, mode persistence, transfer recovery and restart, and PDF receipt import. These checks used local fixtures without live ChatGPT requests.

## 0.2.0-alpha.2 — 9 October 2026

- Settings development mode uses local AI and retailer fixtures with a separate saved profile. Automated Electron tests force this mode and cannot disable it.
- Added AI success, delayed-response, validation-retry and failure fixtures. Setup and stale-note UI tests now use real application handlers.
- Agent instructions require fixture testing for development and an explicit user request for live ChatGPT tests.
- Pending operations preserve the selected UI language when returning an older snapshot.

Development mode can be enabled in Settings. Switching modes opens a separate saved profile. Existing live data and ChatGPT credentials are preserved. The installer remains unsigned; the earlier pre-release limitations still apply.

Verification: build, formatting, 60 unit tests and 10 source desktop tests passed. Four packaged-app checks passed: development-mode setup and transfers, mode persistence, transfer recovery and restart, and PDF receipt import. These checks used local fixtures without live ChatGPT requests.

## 0.2.0-alpha.1 — 9 October 2026

First Windows pre-release for early testing, following the prototype feedback round.

- Note-driven meals and groceries, automatic product choices, editable quantities, home markers and alternatives.
- Optional meal schedule, reusable lists, receipt context and local PDF/TXT/CSV import.
- Reviewed K-Ruoka cart transfers and S-kaupat account-list transfers using pinned workers, with interrupted-transfer recovery.
- More precise ingredient matching, account display names and corrected Finnish unit labels.
- Local backups, redacted diagnostic export, optional ChatGPT setup and Finnish/English support.

### Install and upgrade

Download `Korikone-0.2.0-alpha.1-x64-setup.exe` from this release and run it on Windows x64. The installer is unsigned. Existing users should export a backup in Settings before upgrading. The application ID and data location are unchanged. Updates are installed manually.

### Known limitations

- S-kaupat opens a signed-out browser session ([#3](https://github.com/Vkuparin/korikone/issues/3)). Sign in on the site to access the **Korikone** shopping list, then add its products to the cart yourself. The app does not place orders or make payments.
- Live K-Ruoka cart transfer and browser continuity, clean-machine installation and existing-profile upgrades still need observed acceptance.
- Check proposed products, pack sizes, dietary suitability and retailer totals before transferring or ordering. Catalogue matching and weighted pricing remain imperfect.
- Scanned PDFs require OCR first. Phone sync and automatic OCR are not included.

See [pre-release scope](docs/pre-release.md) and [acceptance evidence](docs/acceptance.md).

### Verification

Production build, formatting, 58 unit tests and eight desktop tests passed. Two additional packaged-app checks passed: demo transfer/recovery/restart and PDF receipt import. Clean-machine installation and existing-profile upgrades remain pending.
