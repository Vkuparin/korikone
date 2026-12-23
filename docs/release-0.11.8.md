# v0.11.8 release verification

Unsigned Windows x64 pre-release, 23 December 2026. [GitHub release](https://github.com/Vkuparin/korikone/releases/tag/v0.11.8) · [Release notes](../CHANGELOG.md)

## Changes since v0.11.7

Wrong groceries or amounts:

- A recipe line is bought as what it says. Replacing one ingredient with another in the recipe editor kept the old ingredient's identity, so "Riisi" could be added to the list as more tomato (B8.1).
- Quick add joins the row already on the list. A grocery that an AI recipe had added with a category, such as cream, milk or bread, failed with a general error or made a second row (B8.2).
- A removed grocery returns with the amount asked for. Removing "Leipä 5 kpl" and adding 1 gave 6 (B8.3).
- "+ Kahvi 500 g" under "Unohtuiko jotain?" works after a new list (B8.4).
- "Uusi lista" forgets the offer products chosen for the old list (B8.5).

List, week plan and messages:

- The "⋯" menu closes after a choice, on Escape and on a click elsewhere. Row details open in view (B8.6).
- "Mitä oletin" is one line that opens on click. At 1280 × 900 the same list shows three whole rows instead of one. A row without a product says why once, under its name (B8.7).
- "Jauheliha", "Leipä" and "Kanaliemi" are under the right headings (B8.8).
- "Luonnostele viikko" places only meals without a day and leaves "Tähteitä" days alone. Days older than eight weeks leave the saved plan (B8.9).
- Spacing, labels and texts in row details, quick add, the week plan, Kauppa and Settings (B8.10).
- An error stays at the top of the window until it is closed or replaced (B8.11).
- "Tarkista tuotevaihtoehdot" is inside the transfer details, and an interrupted transfer names the uncertain product (B8.12).

## Checks

- One full release run on GitHub's Windows runner, on 1285e3b, the same application source as this release ([run](https://github.com/Vkuparin/korikone/actions/runs/51192995472)): build and format check passed, unit tests 1196 of 1196, desktop tests 248 of 256.
- The 8 failed desktop tests were run again on the same runner, on 1285e3b and on v0.11.7. Each test also fails on v0.11.7 there, though the two intermittent ones not in the same language each time, so none is new. All 8 pass on Linux on both versions, and on a Windows PC all but `grouped-review` in one language passed on the first run.
  - `window-state`: the runner's screen is too low for the window position the test asks for.
  - `planning-activity` stage switch, `shopping` multi-dish cancellation and `shopping` composer phases (fi, en): fail the same way on both versions.
  - `grouped-review` (fi, en) and `polish-layout`: fail on some runs of either version. `grouped-review` read the list between saving a remembered type and pricing the list again; the test now waits for the prices. With that, both languages pass on the runner ([run](https://github.com/Vkuparin/korikone/actions/runs/51205437342)).
- Focused checks for each fix are listed in [B8](tasks/0.12.0.md#b8-bugfix-and-uiux-pass-review-of-v0117).
- Electron used temporary development data and local fixtures. No live AI or retailer requests were made.

## Owner checks

- **List panel and week plan.** Open your own list and week plan on your own screen.
- **Quick add on a live store.** After an AI list, add a grocery that is already on it, for example milk. The amount should join the same row. No extra AI request is needed.
- Still open from [v0.11.6](release-0.11.6.md#owner-checks): the Claude provider on Windows and one-row search on a live store.

## Installer

- `Korikone-0.11.8-x64-setup.exe`, 152,627,111 bytes.
- SHA-256 `c3aa710d91e63684d4f00f1f41e2dcb7b824bd7e1c78ac3b60c1c4bb0df37777`.
- Checksum file `SHA256SUMS-0.11.8.txt`.
- Built from edb6134; later commits in this release change one UI test and this page only. The packaged app launched with temporary development data, reported v0.11.8 and imported a receipt with local OCR. Clean-machine installation remains open.
