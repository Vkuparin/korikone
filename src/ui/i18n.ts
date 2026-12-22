/** Unit as shown to the shopper; stored units stay g, ml and pcs. */
export function unitLabel(unit: string, language: string): string {
  return unit === "pcs" ? (language === "fi" ? "kpl" : "pcs") : unit;
}
export function packCount(count: number, language: string): string {
  if (language === "fi")
    return `${count} ${count === 1 ? "pakkaus" : "pakkausta"}`;
  return `${count} ${count === 1 ? "pack" : "packs"}`;
}
/**
 * A number with its noun phrase. Finnish takes the nominative singular after exactly one and the
 * partitive after any other number ("1 tuote", "2 tuotetta", "21 tuotetta"); English takes the
 * singular after one ("1 product", "2 products"). Each pair is [after one, after any other] (B6.6).
 */
export function count(
  n: number,
  fi: boolean,
  finnish: [string, string],
  english: [string, string],
): string {
  const [one, other] = fi ? finnish : english;
  return `${n} ${n === 1 ? one : other}`;
}
export const en = {
  settingsGeneral: "General",
  settingsHousehold: "Household",
  settingsStores: "Stores",
  settingsAI: "ChatGPT and AI",
  settingsData: "Data",
  settingsAdvanced: "Advanced",
  transferAndChoices: "Transfer and product choices",
  settingsAbout: "About",
  settingsCategory: "Settings category",
  householdUnapplied: "Household changes have not been saved.",
  receiptsUnapplied: "Receipt changes have not been saved.",
  receiptsSaved: "Receipt text saved.",
  receiptTextStale:
    "The saved receipt text changed while you were editing, for example by an import. Your edit is still here: check it and save again to replace the saved text.",
  appearance: "Appearance",
  appearanceSystem: "System",
  appearanceLight: "Light",
  appearanceDark: "Dark",
  appearanceSystemCurrent: "System currently uses",
  openNotices: "Open third-party notices",
  noticesUnavailable: "Third-party notices could not be opened.",
  openRelease: "Open release page",
  modelSelectionRequired:
    "Automatic could not identify a suitable small model. Choose an available AI model.",
  developmentMode: "Development mode",
  developmentModeInfo:
    "Use local ChatGPT and store fixtures. No ChatGPT usage or retailer requests. Development data is saved separately; switching modes opens that mode's profile.",
  developmentScenario: "AI fixture scenario",
  developmentRequired: "This test launch requires development mode.",
  receiptNoText:
    "No readable receipt text was found, including local OCR of scanned pages. Try a clearer PDF or paste its purchase lines.",
  receiptUnreadable:
    "The receipt could not be read. Check that the PDF is valid and not password protected.",
  receiptTooLarge:
    "Receipt data exceeds the limit (20 MB, 100 PDF pages or 50,000 saved characters). Import a smaller receipt or remove old receipt text.",
  weekPlan: "Meal schedule",
  history: "History",
  changeStore: "Choose another branch",
  dataManagement: "Backups and data",
  setupStart: "Set up my shopping",
  setupProgress: "Getting started",
  setupOptional:
    "Both connections are optional. Select Done to open your list. You can connect either account later in Settings.",
  setupStore: "Where do you shop?",
  setupStoreInfo:
    "Search by town or store name. Your branch determines which products and prices you see.",
  setupLoginInfo:
    "Sign in in the store view that opens, then come back here. Korikone checks the connection when you do.",
  setupAI: "Get help planning meals",
  setupAIInfo:
    "Connect ChatGPT to turn a note about meals and groceries into a shopping list.",
  setupDone: "Done",
  restartSetup: "Show the setup screen again",
  setupBackToSetup: "Back to setup",
  duplicateStaple:
    "This regular item already exists. Edit the existing item instead.",
  advancedSettings: "Advanced settings",
  automaticModel: "Automatic (small model preferred)",
  automaticModelInfo:
    "Korikone checks the models available to your account before each request and prefers a small model. If names are unfamiliar, it uses the first model in the account catalogue.",
  modelUnavailable:
    "The selected model is no longer available. Choose Automatic in advanced settings.",
  account: "Account",
  assistedPlanning: "Plan with ChatGPT",
  mealRequest: "What would you like to cook?",
  model: "Model",
  loadModels: "Load available models",
  generate: "Draft a week",
  draftReview: "Review the meal draft",
  approveDraft: "Approve recipes and replace this week",
  aiConsent:
    "Planning sends this request, relevant saved recipes and household preferences to the selected AI provider (ChatGPT by default). At most two requests cover interpretation and one correction, using the same selected model. Raw receipts, account credentials and unrelated history stay local.",
  contextTooLarge:
    "The relevant recipes exceed the planning limit. Request fewer dishes or simplify the saved recipes, then update again.",
  aiConnectionInfo:
    "Connect an eligible ChatGPT plan. Requests use your plan allowance; Korikone never switches to API billing. Korikone retains one account registration per local profile.",
  waitingAI: "Complete authorization in your browser.",
  signOut: "Sign out",
  manageUsage: "Open ChatGPT usage",
  permissionMissing:
    "ChatGPT plan-use permission is missing. Reconnect and enable it, or continue manually.",
  permissionDenied:
    "Authorization was declined. Manual planning remains available.",
  invalidCallback: "Sign-in could not be verified. Start a new attempt.",
  authFailed: "ChatGPT sign-in failed. Try again or continue manually.",
  authTimeout: "The sign-in attempt expired. Try again.",
  claudeCodeMissing:
    "Claude Code was not found. Install Claude Code, sign in to it with your Claude plan, then try again.",
  claudeCodeFailed:
    "Claude Code could not be started. Run claude auth login in a terminal, then try again.",
  claudeCodeSignedOut:
    "Claude Code is signed out. Sign in again to keep using Claude.",
  credentialUnavailable:
    "Windows credential encryption is unavailable. Sign in again when it is available.",
  modelsUnavailable:
    "The model catalogue is unavailable. Reconnect or try again.",
  usageLimit:
    "ChatGPT limited this request. Check usage settings or continue manually.",
  aiFailed:
    "ChatGPT could not complete the request. Your saved plan is unchanged.",
  incompleteDraft: "The response was interrupted. No changes were applied.",
  invalidDraft:
    "The generated draft did not pass validation. Try again or plan manually.",
  draftStale:
    "Your plan changed after this draft was created. Generate a fresh draft.",
  purchaseStale: "This receipt changed since you opened it. Review it again.",
  purchaseMissing: "That receipt or row is no longer saved.",
  purchaseInvalid: "That change is not possible for this row.",
  staleEdit:
    "The list changed before this edit was applied. Review the list and try again.",
  unknownTarget:
    "That item or meal is no longer on the list. Review the list and try again.",
  duplicateTarget:
    "The instruction changes the same item twice. Split it into separate edits.",
  ambiguousTarget: "Several items match that name. Say which one you mean.",
  invalidUnit:
    "That amount uses a unit the item does not have. Use the item's own unit.",
  editPackSizeUnknown:
    "The pack size is not known for that item. Give an amount instead of packs.",
  unsupportedEdit:
    "That instruction is not an edit the app can make. The list did not change.",
  invalidEdit: "The edit would make the list invalid. The list did not change.",
  noChange: "The instruction would not change the list.",
  nothingToEdit:
    "There is nothing on the list to edit yet. Create a list first.",
  undoUnavailable: "There is no change to undo for this list.",
  planningPending: "A list update is still running. Wait for it to finish.",
  revocationUnconfirmed:
    "Signed out locally. Remote revocation was not confirmed; disconnect the app in ChatGPT settings.",
  recoverFirst:
    "An interrupted transfer needs review before starting another transfer.",
  acknowledgeReview: "Accept the budget overrun before transferring.",
  confirmBudget: "I accept the displayed budget overrun.",
  cancelled: "Transfer stopped. Changes already made remain in the cart.",
  liveStore: "Real store · Checkout is always manual",
  openStoreCart: "Open store cart",
  searchStores: "Find a K-Ruoka or S-kaupat store",
  search: "Search",
  loginStore: "Sign in to the store",
  checkLogin: "Check sign-in",
  signedIn: "Signed in",
  signedInChatGPT: "Signed in with ChatGPT",
  waitingLogin:
    "Complete sign-in in the store window, then check sign-in here.",
  loginFailed: "Sign-in failed. Try again.",
  notConnected: "Not connected",
  chromeRequired: "Install Google Chrome to connect to K-Ruoka.",
  workerMissing: "The store component is missing. Reinstall the application.",
  workerIncompatible:
    "The store component is incompatible. Update the application.",
  storeUnavailable:
    "The store could not complete the request. Please try again shortly.",
  offerSelectionExpired:
    "The selected offers have changed. Refresh the ideas and select them again, or clear the offer selections.",
  closeStoreWindow: "Close the store window before connecting again.",
  unsupportedCart:
    "The cart contains unsupported product identifiers. Review it in the store.",
  week: "Shopping list",
  recipes: "Recipes",
  staples: "Regular items",
  editStaples: "Edit regular items",
  staplesHelp:
    'Items you buy often. Korikone suggests them under "Forgot anything?" when they are due.',
  settings: "Settings",
  basket: "Basket",
  tagline: "Meals planned. Shopping reviewed.",
  welcome: "What shall we eat this week?",
  intro: "Start your first shopping list with meals or individual groceries.",
  welcomeBlank:
    "Open your own list. Add groceries by hand or connect ChatGPT to use a note.",
  welcomeSetup: "Choose your K-Ruoka or S-kaupat store and set up sign-in.",
  welcomeDemo: "Explore a filled list with sample products and prices.",
  start: "Try the example",
  manual: "Start with an empty week",
  demo: "Demo · All products and prices are sample data",
  language: "Language",
  servings: "Portions",
  budget: "Weekly budget (€)",
  exclusions: "Dietary exclusions",
  save: "Save",
  addMeal: "Add meal",
  recipe: "Recipe",
  day: "Day",
  remove: "Remove",
  leftovers: "Leftovers · no extra ingredients",
  buildBasket: "Review products",
  shoppingList: "Shopping list",
  exportList: "Export shopping list",
  alreadyHave: "Already have this",
  restoreItems: "Include skipped ingredients",
  newRecipe: "New recipe",
  name: "Name",
  amount: "Amount",
  unit: "Unit",
  ingredients: "Ingredients",
  instructions: "Instructions",
  addIngredient: "Add ingredient",
  ingredientsMissing: "Add at least one ingredient.",
  everyDays: "Repeat every (days)",
  lastPurchased: "Last purchased",
  enabled: "Include when due",
  newStaple: "Add regular item",
  store: "Store",
  pickup: "Pickup",
  delivery: "Delivery",
  choose: "Choose this product",
  unavailable: "Unavailable",
  unknown: "Unknown",
  updateAvailable: "New version available",
  packSizeUnknown: "Pack size not stated",
  packSizeAmount: "Pack size",
  packSizeUnit: "Pack size unit",
  confirmPackSize: "Confirm pack size",
  packs: "Packs",
  required: "Needed",
  bought: "Bought",
  total: "Estimated goods subtotal",
  fees: "Delivery, service fees and unreported deposits are unknown.",
  unresolved: "Choose a product for each ingredient before continuing.",
  manualOnly:
    "Nothing to transfer. Non-food products are not sent to the store basket; add them on the store's own page.",
  unsupportedWrite:
    "Non-food products cannot be sent to this store's basket. Nothing was changed in the store.",
  commitUnknown:
    "The save could not be confirmed. Restart Korikone to check the saved plan before making more changes.",
  prepare: "Review cart changes",
  transfer: "Transfer to cart",
  before: "In cart",
  after: "After transfer",
  retained: "Other cart items remain unchanged.",
  verified: "Cart updated and verified",
  partial: "Transfer interrupted",
  recover: "Check cart and review remaining changes",
  verifiedLines: "Verified lines",
  uncertain: "Uncertain line",
  demoInterrupt: "Demo: interrupt next transfer",
  demoPrice: "Demo: change prices",
  continue: "Continue",
  working: "Working…",
  opening: "Opening your saved list…",
  empty: "No meals yet. Add a saved recipe to begin.",
  noRequirements: "There are no ingredients to buy.",
  edit: "Edit",
  cancel: "Cancel",
  backup: "Export backup",
  restore: "Restore backup",
  localData: "Recipes and plans stay on this device.",
  aiStatus:
    "Connect ChatGPT in Settings for meal drafts. You can also add meals manually below.",
  realStatus:
    "Sign in to K-Ruoka once in the Store tab. Choose a pickup branch below. Select the final slot and delivery details in the store. Weighted products and products without a clear pack size need manual store review.",
  ordered: "Mark order as placed",
  viewPlacedOrder: "View order in history",
  unsupported: "This provider does not support this operation.",
  invalidQuantity:
    "Enter a positive quantity in whole grams, millilitres or pieces. Kilograms and litres accept decimals.",
  missingRecipe: "A meal refers to a recipe that no longer exists.",
  priceChanged:
    "Prices or availability changed. Refresh the products and review again.",
  cartChanged: "The cart changed. Review it again before continuing.",
  loginRequired: "Sign in to the store first.",
  reviewRequired: "Review the exact cart changes before transferring.",
  quoteExpired: "This review expired. Refresh products and review again.",
  contextChanged: "Switch to the original store to recover this transfer.",
  unitMismatch:
    "The cart uses a different quantity unit. Check it in the store.",
  excessiveQuantity: "The quantity exceeds the supported limit.",
  busy: "An operation is already in progress.",
  interrupted: "The transfer stopped. Check the cart before resuming.",
  verificationFailed: "The cart did not match the approved changes.",
  accountChanged: "The store account changed. Sign in to the original account.",
  operationFailed: "The operation failed. Your saved work is retained.",
  storageFailed: "Local storage failed. Try again before closing the app.",
  staple: "Regular item",
  noDate: "Not recorded",
  storeConnection: "Store connection",
  sKaupatStatus:
    'S-kaupat signs in and searches through the S-kaupat site in the Kauppa view, so you sign in there once. S-kaupat has no online cart that apps can fill, so Korikone writes approved products to the shopping list "Korikone" on your account. Weighed products and products without a clear pack size need manual store review.',
  sKaupatListInfo:
    'These products go to the shopping list "Korikone" on your S-kaupat account. Existing list rows are kept and substitutes are not allowed.',
  sKaupatHandoff:
    'S-kaupat opens in Korikone at Shopping lists. Sign in there with the same account if asked, open the list "Korikone", press "Lisää kaikki ostoskoriin", choose the store and time, and complete the order there.',
  browserRequired:
    "S-kaupat needs Microsoft Edge or Google Chrome on this computer.",
  storeBusy: "The store connection is busy. Try again shortly.",
  loginInProgress: "Finish signing in in the store window first.",
  chooseStore: "The store is no longer available. Choose the store again.",
  productUnavailable:
    "A product is not sold in this store. Choose another product.",
  writeUncertain:
    "The store did not confirm the change. Check the list before continuing.",
  surplus: "Left over",
  reasonAccepted: "Your accepted product for this ingredient.",
  reasonCheapest:
    "Cheapest of your accepted products for the amount needed, counting whole packs.",
  noSelection:
    "Choose a suitable product to include this item in the transfer.",
  noCandidates: "No matching product was found in this store.",
  chosen: "Chosen",
  stockUnknown: "Stock unknown",
  deposit: "deposit",
  perPiece: "pc",
  needsAttention: "Items needing a decision",
  goods: "Goods",
  deposits: "Known deposits",
  reuseWeek: "Use last week",
  newWeek: "Start a new week",
  noEarlierWeek: "There is no earlier week to reuse yet.",
  logoutStore: "Sign out or switch account",
  chainsTitle: "Store chains",
  chainsHelp:
    "Both chains can stay signed in. Lists and transfers use the active store; switching keeps the other chain's store and sign-in.",
  activeStore: "Active",
  noStoreChosen: "No store chosen",
  useThisStore: "Use this store",
  pickStore: "Choose a store",
  repickStore: "Change store",
  searchStore: "town or store name",
  noStoresFound: "No stores found for this chain.",
  signInChain: "Sign in",
  otherChain: "The other chain",
  diagnostics: "Save a diagnostic report (no personal data)",
  excludedProducts: "Hidden by your exclusions",
  exclusionsHelp:
    "Separate words with commas. Products whose name contains one are never chosen. Ingredient and allergen data is not checked, so read product labels.",
  reviewTitle: "Review the exact cart changes",
} as const;
export type Key = keyof typeof en;
export const fi: Record<Key, string> = {
  settingsGeneral: "Yleiset",
  settingsHousehold: "Kotitalous",
  settingsStores: "Kaupat",
  settingsAI: "ChatGPT ja tekoäly",
  settingsData: "Tiedot",
  settingsAdvanced: "Lisäasetukset",
  transferAndChoices: "Siirto ja tuotevalinnat",
  settingsAbout: "Tietoja",
  settingsCategory: "Asetusryhmä",
  householdUnapplied: "Kotitalouden muutoksia ei ole tallennettu.",
  receiptsUnapplied: "Kuittien muutoksia ei ole tallennettu.",
  receiptsSaved: "Kuittiteksti tallennettu.",
  receiptTextStale:
    "Tallennettu kuittiteksti muuttui muokkauksen aikana, esimerkiksi tuonnin vuoksi. Muokkauksesi on tallella: tarkista se ja tallenna uudelleen, jos haluat korvata tallennetun tekstin.",
  appearance: "Ulkoasu",
  appearanceSystem: "Järjestelmä",
  appearanceLight: "Vaalea",
  appearanceDark: "Tumma",
  appearanceSystemCurrent: "Järjestelmän ulkoasu",
  openNotices: "Avaa kolmansien osapuolten lisenssit",
  noticesUnavailable: "Kolmansien osapuolten lisenssejä ei voitu avata.",
  openRelease: "Avaa julkaisusivu",
  modelSelectionRequired:
    "Automaattinen ei löytänyt sopivaa pientä mallia. Valitse saatavilla oleva AI-malli.",
  developmentMode: "Kehitystila",
  developmentModeInfo:
    "Käytä paikallisia ChatGPT- ja kauppatestiaineistoja. ChatGPT-käyttöä ei kulu eikä kauppoihin lähetetä pyyntöjä. Kehitystilan tiedot tallennetaan erikseen; tilan vaihtaminen avaa kyseisen tilan profiilin.",
  developmentScenario: "Tekoälyn testitapaus",
  developmentRequired: "Tämä testikäynnistys edellyttää kehitystilaa.",
  receiptNoText:
    "Kuitista ei löytynyt luettavaa tekstiä myöskään paikallisella tekstintunnistuksella. Kokeile tarkempaa PDF-tiedostoa tai liitä ostosrivit tekstinä.",
  receiptUnreadable:
    "Kuitin lukeminen epäonnistui. Tarkista, että PDF on ehjä eikä salasanasuojattu.",
  receiptTooLarge:
    "Kuittitiedot ylittävät rajan (20 Mt, 100 PDF-sivua tai 50 000 tallennettua merkkiä). Tuo pienempi kuitti tai poista vanhaa kuittitekstiä.",
  weekPlan: "Viikkosuunnitelma",
  history: "Historia",
  changeStore: "Valitse toinen kauppa",
  dataManagement: "Varmuuskopiot ja tiedot",
  setupStart: "Ota käyttöön",
  setupProgress: "Aloitetaan",
  setupOptional:
    "Voit valita yhteydet nyt tai myöhemmin asetuksissa. Valmis avaa ostoslistan.",
  setupStore: "Missä teet ruokaostokset?",
  setupStoreInfo:
    "Hae paikkakunnalla tai kaupan nimellä. Valitsemasi myymälä määrää valikoiman ja hinnat.",
  setupLoginInfo:
    "Kirjaudu avautuvassa kauppanäkymässä ja palaa tänne. Korikone tarkistaa yhteyden, kun palaat.",
  setupAI: "Apua aterioiden suunnitteluun",
  setupAIInfo:
    "Yhdistä ChatGPT, niin voit tehdä ostoslistan kirjoittamalla ateriat ja ostokset muistiinpanoon.",
  setupDone: "Valmis",
  restartSetup: "Näytä aloitusnäyttö uudelleen",
  setupBackToSetup: "Takaisin aloitukseen",
  duplicateStaple: "Tämä vakiotuote on jo olemassa. Muokkaa nykyistä tuotetta.",
  advancedSettings: "Lisäasetukset",
  automaticModel: "Automaattinen (ensisijaisesti pieni malli)",
  automaticModelInfo:
    "Korikone tarkistaa tilisi mallit ennen jokaista pyyntöä ja suosii pientä mallia. Jos nimet ovat tuntemattomia, käytetään tilin malliluettelon ensimmäistä mallia.",
  modelUnavailable:
    "Valittu malli ei ole enää käytettävissä. Valitse lisäasetuksista Automaattinen.",
  account: "Tili",
  assistedPlanning: "Suunnittele ChatGPT:n kanssa",
  mealRequest: "Mitä haluaisit valmistaa?",
  model: "Malli",
  loadModels: "Hae käytettävissä olevat mallit",
  generate: "Luonnostele viikko",
  draftReview: "Tarkista aterialuonnos",
  approveDraft: "Hyväksy reseptit ja korvaa tämä viikko",
  aiConsent:
    "Suunnittelu lähettää pyynnön, siihen liittyvät tallennetut reseptit ja kotitalouden toiveet valitulle tekoälypalvelulle (oletuksena ChatGPT). Tulkinta ja yksi korjaus käyttävät yhteensä enintään kaksi pyyntöä samalla valitulla mallilla. Raakakuitit, tilin tunnukset ja muu historia pysyvät paikallisina.",
  contextTooLarge:
    "Pyyntöön liittyvät reseptit ylittävät suunnittelurajan. Pyydä vähemmän ruokia tai yksinkertaista tallennettuja reseptejä ja päivitä uudelleen.",
  aiConnectionInfo:
    "Yhdistä soveltuva ChatGPT-tilaus. Pyynnöt käyttävät tilauksesi käyttörajaa; Korikone ei vaihda API-laskutukseen. Korikone säilyttää yhden tilirekisteröinnin paikallista profiilia kohti.",
  waitingAI: "Viimeistele valtuutus selaimessa.",
  signOut: "Kirjaudu ulos",
  manageUsage: "Avaa ChatGPT:n käyttö",
  permissionMissing:
    "Lupa ChatGPT-tilauksen käyttöön puuttuu. Yhdistä uudelleen ja salli käyttö tai jatka käsin.",
  permissionDenied: "Valtuutus hylättiin. Voit jatkaa suunnittelua käsin.",
  invalidCallback: "Kirjautumista ei voitu varmistaa. Aloita uudelleen.",
  authFailed:
    "ChatGPT-kirjautuminen epäonnistui. Yritä uudelleen tai jatka käsin.",
  authTimeout: "Kirjautumisyritys vanheni. Yritä uudelleen.",
  claudeCodeMissing:
    "Claude Codea ei löytynyt. Asenna Claude Code, kirjaudu siihen Claude-tilauksellasi ja yritä uudelleen.",
  claudeCodeFailed:
    "Claude Codea ei voitu käynnistää. Suorita päätteessä claude auth login ja yritä uudelleen.",
  claudeCodeSignedOut:
    "Claude Code on kirjautunut ulos. Kirjaudu uudelleen jatkaaksesi Clauden käyttöä.",
  credentialUnavailable:
    "Windowsin tunnistetietojen salaus ei ole käytettävissä. Kirjaudu uudelleen sen palauduttua.",
  modelsUnavailable:
    "Malliluetteloa ei saada. Yhdistä uudelleen tai yritä myöhemmin.",
  usageLimit:
    "ChatGPT rajoitti tätä pyyntöä. Tarkista käyttöasetukset tai jatka käsin.",
  aiFailed: "ChatGPT-pyyntö epäonnistui. Tallennettu suunnitelma säilyi.",
  incompleteDraft: "Vastaus keskeytyi. Muutoksia ei tehty.",
  invalidDraft:
    "Luonnos ei läpäissyt tarkistusta. Yritä uudelleen tai suunnittele käsin.",
  draftStale: "Suunnitelma muuttui luonnoksen jälkeen. Luo uusi luonnos.",
  purchaseStale: "Kuitti muuttui sen avaamisen jälkeen. Tarkista se uudelleen.",
  purchaseMissing: "Kuittia tai riviä ei ole enää tallessa.",
  purchaseInvalid: "Tämä muutos ei ole mahdollinen tälle riville.",
  staleEdit:
    "Lista muuttui ennen tämän muutoksen tekemistä. Tarkista lista ja yritä uudelleen.",
  unknownTarget:
    "Kohde ei ole enää listalla. Tarkista lista ja yritä uudelleen.",
  duplicateTarget:
    "Ohje muuttaa samaa kohdetta kahdesti. Jaa se erillisiin muutoksiin.",
  ambiguousTarget: "Useampi kohde vastaa nimeä. Kerro, kumpaa tarkoitat.",
  invalidUnit: "Määrän yksikkö ei sovi kohteelle. Käytä kohteen omaa yksikköä.",
  editPackSizeUnknown:
    "Kohteen pakkauskokoa ei tiedetä. Anna määrä pakkausten sijaan.",
  unsupportedEdit:
    "Sovellus ei osaa tehdä tätä muutosta ohjeella. Lista ei muuttunut.",
  invalidEdit: "Muutos tekisi listasta virheellisen. Lista ei muuttunut.",
  noChange: "Ohje ei muuttaisi listaa.",
  nothingToEdit: "Listalla ei ole vielä mitään muokattavaa. Luo ensin lista.",
  undoUnavailable: "Tälle listalle ei ole kumottavaa muutosta.",
  planningPending: "Listan päivitys on vielä kesken. Odota, että se päättyy.",
  revocationUnconfirmed:
    "Kirjauduit ulos paikallisesti. Palvelimen valtuutuksen perumista ei varmistettu; poista sovelluksen yhteys ChatGPT:n asetuksista.",
  recoverFirst: "Keskeytynyt siirto on tarkistettava ennen uutta siirtoa.",
  acknowledgeReview: "Hyväksy budjetin ylitys ennen siirtoa.",
  confirmBudget: "Hyväksyn näytetyn budjetin ylityksen.",
  cancelled: "Siirto pysäytettiin. Jo tehdyt muutokset säilyvät korissa.",
  liveStore: "Oikea kauppa · Viimeistelet tilauksen itse",
  openStoreCart: "Avaa kaupan ostoskori",
  searchStores: "Etsi K-Ruoka- tai S-kaupat-kauppa",
  search: "Etsi",
  loginStore: "Kirjaudu kauppaan",
  checkLogin: "Tarkista kirjautuminen",
  signedIn: "Kirjautunut",
  signedInChatGPT: "Kirjautunut ChatGPT:llä",
  waitingLogin: "Kirjaudu kaupan ikkunassa ja tarkista kirjautuminen tästä.",
  loginFailed: "Kirjautuminen epäonnistui. Yritä uudelleen.",
  notConnected: "Ei yhdistetty",
  chromeRequired: "Asenna Google Chrome K-Ruoka-yhteyttä varten.",
  workerMissing: "Kaupan yhteysosa puuttuu. Asenna sovellus uudelleen.",
  workerIncompatible: "Kaupan yhteysosa ei ole yhteensopiva. Päivitä sovellus.",
  storeUnavailable:
    "Kaupan pyyntö epäonnistui. Yritä hetken kuluttua uudelleen.",
  offerSelectionExpired:
    "Valitut tarjoukset ovat muuttuneet. Hae ideat ja valitse ne uudelleen tai poista tarjousvalinnat.",
  closeStoreWindow: "Sulje kaupan ikkuna ennen uutta yhteyttä.",
  unsupportedCart:
    "Korissa on tuotetunnisteita, joita ei tueta. Tarkista kori kaupassa.",
  week: "Ostoslista",
  recipes: "Reseptit",
  staples: "Vakiotuotteet",
  editStaples: "Muokkaa vakiotuotteita",
  staplesHelp:
    'Usein ostamasi tuotteet. Korikone ehdottaa niitä kohdassa "Unohtuiko jotain?", kun ne ovat ajankohtaisia.',
  settings: "Asetukset",
  basket: "Ostoskori",
  tagline: "Ateriat suunniteltu. Ostokset tarkistettu.",
  welcome: "Mitä tällä viikolla syödään?",
  intro:
    "Aloita ensimmäinen ostoslistasi aterioista tai yksittäisistä tuotteista.",
  welcomeBlank:
    "Avaa oma lista. Lisää tuotteita käsin tai yhdistä ChatGPT ja kirjoita ostostoiveesi.",
  welcomeSetup:
    "Valitse K-Ruoka- tai S-kaupat-myymäläsi ja kirjaudu palveluihin.",
  welcomeDemo:
    "Tutustu valmiiseen listaan, jolla on esimerkkituotteet ja hinnat.",
  start: "Kokeile esimerkkiä",
  manual: "Aloita tyhjästä viikosta",
  demo: "Esimerkki · Kaikki tuotteet ja hinnat ovat esimerkkitietoja",
  language: "Kieli",
  servings: "Annokset",
  budget: "Viikkobudjetti (€)",
  exclusions: "Ruokavalion rajoitukset",
  save: "Tallenna",
  addMeal: "Lisää ateria",
  recipe: "Resepti",
  day: "Päivä",
  remove: "Poista",
  leftovers: "Tähteet · ei uusia aineksia",
  buildBasket: "Tarkista tuotteet",
  shoppingList: "Ostoslista",
  exportList: "Vie ostoslista",
  alreadyHave: "Löytyy jo kotoa",
  restoreItems: "Palauta ohitetut ainekset",
  newRecipe: "Uusi resepti",
  name: "Nimi",
  amount: "Määrä",
  unit: "Yksikkö",
  ingredients: "Ainekset",
  instructions: "Valmistusohje",
  addIngredient: "Lisää aines",
  ingredientsMissing: "Lisää vähintään yksi aines.",
  everyDays: "Toistuu (päivää)",
  lastPurchased: "Viimeksi ostettu",
  enabled: "Lisää tarvittaessa",
  newStaple: "Lisää vakiotuote",
  store: "Kauppa",
  pickup: "Nouto",
  delivery: "Kotiinkuljetus",
  choose: "Valitse tuote",
  unavailable: "Ei saatavilla",
  unknown: "Ei tiedossa",
  updateAvailable: "Uusi versio saatavilla",
  packSizeUnknown: "Pakkauskokoa ei ilmoiteta",
  packSizeAmount: "Pakkauskoko",
  packSizeUnit: "Pakkauskoon yksikkö",
  confirmPackSize: "Vahvista pakkauskoko",
  packs: "Pakkaukset",
  required: "Tarvitaan",
  bought: "Ostetaan",
  total: "Tuotteiden arvioitu välisumma",
  fees: "Toimitus- ja palvelumaksut sekä ilmoittamattomat pantit eivät ole tiedossa.",
  unresolved: "Valitse tuote jokaiselle ainekselle ennen jatkamista.",
  manualOnly:
    "Siirrettävää ei ole. Ei-ruokatuotteita ei lähetetä kaupan ostoskoriin; lisää ne kaupan omalla sivulla.",
  unsupportedWrite:
    "Ei-ruokatuotteita ei voi lähettää tämän kaupan ostoskoriin. Kaupassa ei muutettu mitään.",
  commitUnknown:
    "Tallennusta ei voitu vahvistaa. Käynnistä Korikone uudelleen ja tarkista tallennettu lista ennen muita muutoksia.",
  prepare: "Tarkista korin muutokset",
  transfer: "Siirrä ostoskoriin",
  before: "Korissa nyt",
  after: "Siirron jälkeen",
  retained: "Muut ostoskorin tuotteet säilyvät ennallaan.",
  verified: "Ostoskori päivitetty ja tarkistettu",
  partial: "Siirto keskeytyi",
  recover: "Tarkista kori ja jäljellä olevat muutokset",
  verifiedLines: "Varmistetut rivit",
  uncertain: "Epävarma rivi",
  demoInterrupt: "Esimerkki: keskeytä seuraava siirto",
  demoPrice: "Esimerkki: muuta hintoja",
  continue: "Jatka",
  working: "Käsitellään…",
  opening: "Avataan tallennettua listaa…",
  empty: "Ei vielä aterioita. Lisää tallennettu resepti.",
  noRequirements: "Ei ostettavia aineksia.",
  edit: "Muokkaa",
  cancel: "Peruuta",
  backup: "Vie varmuuskopio",
  restore: "Palauta varmuuskopio",
  localData: "Reseptit ja suunnitelmat säilyvät tällä laitteella.",
  aiStatus:
    "Yhdistä ChatGPT asetuksissa aterialuonnoksia varten. Voit myös lisätä ateriat käsin alta.",
  realStatus:
    "Kirjaudu K-Ruokaan kerran Kauppa-näkymässä. Valitse noutokauppa alta. Valitse lopullinen aika ja toimitustiedot kaupassa. Punnittavat tuotteet ja epäselvät pakkauskoot on tarkistettava kaupassa käsin.",
  ordered: "Merkitse tilaus tehdyksi",
  viewPlacedOrder: "Näytä tilaus historiassa",
  unsupported: "Kauppa ei tue tätä toimintoa.",
  invalidQuantity:
    "Anna positiivinen määrä kokonaisina grammoina, millilitroina tai kappaleina. Kilogrammoissa ja litroissa voit käyttää desimaaleja.",
  missingRecipe: "Aterian reseptiä ei enää löydy.",
  priceChanged:
    "Hinta tai saatavuus muuttui. Päivitä tuotteet ja tarkista kori uudelleen.",
  cartChanged: "Ostoskorin sisältö muuttui. Tarkista kori uudelleen.",
  loginRequired: "Kirjaudu ensin kauppaan.",
  reviewRequired: "Tarkista ostoskorin muutokset ennen siirtoa.",
  quoteExpired: "Tarkistus vanheni. Päivitä tuotteet ja tarkista uudelleen.",
  contextChanged: "Vaihda alkuperäiseen kauppaan jatkaaksesi siirtoa.",
  unitMismatch: "Korissa on eri määrän yksikkö. Tarkista tuote kaupassa.",
  excessiveQuantity: "Määrä ylittää tuetun enimmäismäärän.",
  busy: "Toiminto on jo käynnissä.",
  interrupted: "Siirto keskeytyi. Tarkista kori ennen jatkamista.",
  verificationFailed: "Ostoskori ei vastannut hyväksyttyjä muutoksia.",
  accountChanged: "Kaupan tili vaihtui. Kirjaudu alkuperäiselle tilille.",
  operationFailed: "Toiminto epäonnistui. Tallennettu työsi on säilynyt.",
  storageFailed:
    "Tallennus epäonnistui. Yritä uudelleen ennen sovelluksen sulkemista.",
  staple: "Vakiotuote",
  noDate: "Ei kirjattu",
  storeConnection: "Kauppayhteys",
  sKaupatStatus:
    'S-kaupat kirjautuu ja hakee tuotteet S-kaupan sivuston kautta Kauppa-näkymässä, joten kirjaudut siellä kerran. S-kaupoissa ei ole verkko-ostoskoria, jota sovellus voisi täyttää, joten Korikone kirjoittaa hyväksytyt tuotteet tilisi ostoslistaan "Korikone". Punnittavat tuotteet ja epäselvät pakkauskoot on tarkistettava kaupassa käsin.',
  sKaupatListInfo:
    'Nämä tuotteet lisätään S-kaupat-tilisi ostoslistaan "Korikone". Listan muut rivit säilyvät, eikä korvaavia tuotteita sallita.',
  sKaupatHandoff:
    'S-kaupat avautuu Korikoneen Ostoslistat-sivulle. Kirjaudu tarvittaessa samalla tilillä, avaa lista "Korikone", paina "Lisää kaikki ostoskoriin", valitse kauppa ja aika ja viimeistele tilaus siellä.',
  browserRequired:
    "S-kaupat tarvitsee tälle koneelle Microsoft Edgen tai Google Chromen.",
  storeBusy: "Kauppayhteys on varattu. Yritä hetken päästä uudelleen.",
  loginInProgress: "Viimeistele ensin kirjautuminen kaupan ikkunassa.",
  chooseStore: "Kauppa ei ole enää saatavilla. Valitse kauppa uudelleen.",
  productUnavailable: "Tuotetta ei myydä tässä kaupassa. Valitse toinen tuote.",
  writeUncertain:
    "Kauppa ei vahvistanut muutosta. Tarkista lista ennen jatkamista.",
  surplus: "Yli jää",
  reasonAccepted: "Tälle ainekselle hyväksymäsi tuote.",
  reasonCheapest:
    "Halvin hyväksymistäsi tuotteista tarvittavalle määrälle kokonaisina pakkauksina.",
  noSelection: "Valitse sopiva tuote, jos haluat sen mukaan siirtoon.",
  noCandidates: "Kaupasta ei löytynyt sopivaa tuotetta.",
  chosen: "Valittu",
  stockUnknown: "Saatavuus ei tiedossa",
  deposit: "pantti",
  perPiece: "kpl",
  needsAttention: "Päätöstä vaativat tuotteet",
  goods: "Tuotteet",
  deposits: "Tiedossa olevat pantit",
  reuseWeek: "Käytä viime viikkoa",
  newWeek: "Aloita uusi viikko",
  noEarlierWeek: "Aiempaa viikkoa ei ole vielä tallennettu.",
  logoutStore: "Kirjaudu ulos tai vaihda tiliä",
  chainsTitle: "Kauppaketjut",
  chainsHelp:
    "Molemmat ketjut voivat pysyä kirjautuneina. Lista ja siirrot käyttävät aktiivista kauppaa; vaihtaminen säilyttää toisen ketjun kaupan ja kirjautumisen.",
  activeStore: "Käytössä",
  noStoreChosen: "Kauppaa ei ole valittu",
  useThisStore: "Käytä tätä kauppaa",
  pickStore: "Valitse kauppa",
  repickStore: "Vaihda kauppa",
  searchStore: "paikkakunta tai kaupan nimi",
  noStoresFound: "Tältä ketjulta ei löytynyt kauppoja.",
  signInChain: "Kirjaudu sisään",
  otherChain: "Toinen kauppaketju",
  diagnostics: "Tallenna vianetsintätiedot (ei henkilötietoja)",
  excludedProducts: "Piilotettu rajoitustesi vuoksi",
  exclusionsHelp:
    "Erota sanat pilkuilla. Tuotteita, joiden nimessä sana esiintyy, ei koskaan valita. Ainesosa- ja allergeenitietoja ei tarkisteta, joten lue tuotteiden merkinnät.",
  reviewTitle: "Tarkista ostoskorin muutokset",
};
