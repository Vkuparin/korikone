import React, { useEffect, useRef, useState } from "react";
import type { Snapshot } from "../application/service";
import type { Review } from "../domain/model";
import { candidateSuitability, purchasable } from "../domain/matching";
import { compareTransfers, hasChanges } from "../domain/changes";
import { priceRises } from "../domain/prices";
import { isLive } from "../stores/provider";
import { count as counted, en, fi, unitLabel, type Key } from "./i18n";
import { priceMetrics } from "../domain/price-ranking";
import { omittedReviewItems } from "./transfer-summary";
import { CheckoutButton, type CheckoutOrder } from "./checkout";

const chainName = (review: Review) =>
  review.context.providerId === "k-ruoka"
    ? "K-Ruoka"
    : review.context.providerId === "s-kaupat"
      ? "S-kaupat"
      : review.context.storeName;

/** Rows the shopper should look at before confirming; everything else is in "Show all rows". */
export function attention(
  review: Review,
  budget: number,
  history: { prices: Record<string, number> }[] = [],
) {
  const cheaper = review.quotes.flatMap((line) => {
    if (!line.product || line.total === null) return [];
    const best = line.candidates
      .filter(
        (p) =>
          p.id !== line.product!.id &&
          purchasable(line.requirement, p) &&
          (line.matching
            ? line.matching.decisions.some(
                (d) => d.id === p.id && d.status === "eligible",
              )
            : candidateSuitability(line.requirement, p, {
                context: review.context,
              }).status === "eligible"),
      )
      .map((p) => ({
        product: p,
        total: priceMetrics(line.requirement, p)?.payable ?? Infinity,
      }))
      .sort((a, b) => a.total - b.total)[0];
    return best && best.total < line.total
      ? [{ line, product: best.product, saving: line.total - best.total }]
      : [];
  });
  return {
    unresolved: review.unresolved ?? [],
    unresolvedIntents: review.unresolvedIntents ?? [],
    manual: review.manual ?? [],
    overBudget: Math.max(review.total - budget, 0),
    inCart: review.targets.filter((target) => target.before > 0),
    cheaper,
    risen: priceRises(review.quotes, history),
  };
}

/**
 * Confirmation and result of a transfer, in the list column above the total bar.
 * Nothing is written to the store until the confirm button is pressed.
 */
export function ConfirmPanel({
  snapshot,
  busy,
  call,
  money,
  onClose,
  onAddItem,
  order,
  onRecover,
  onOpenStore,
}: {
  snapshot: Snapshot;
  busy: boolean;
  call: (method: string, input?: unknown) => Promise<boolean>;
  money: (cents: number) => string;
  onClose: () => void;
  onAddItem: () => void;
  order?: CheckoutOrder;
  onRecover: () => void;
  /** Shows the store tab that "Open store cart" loaded. */
  onOpenStore: (chain: "k-ruoka" | "s-kaupat") => void;
}) {
  const { state, review, journal } = snapshot;
  const language = state.language;
  const t = (key: Key) => (language === "fi" ? fi : en)[key];
  const tr = (a: string, b: string) => (language === "fi" ? a : b);
  const u = (unit: string) => unitLabel(unit, language);
  const confirm = useRef<HTMLButtonElement>(null);
  const [accepted, setAccepted] = useState(false);
  useEffect(() => setAccepted(false), [review?.id]);
  const section = useRef<HTMLElement>(null);
  const changes = review && compareTransfers(review, state.listHistory);
  const items =
    review && attention(review, state.household.budget, state.listHistory);
  const leftOut = review ? omittedReviewItems(review) : [];
  const additionsChanged = snapshot.transferException === "additionsChanged";
  const quiet =
    !!items &&
    !additionsChanged &&
    !leftOut.length &&
    !items.manual.length &&
    !items.overBudget &&
    !items.inCart.length &&
    !items.cheaper.length &&
    !items.risen.length;
  useEffect(() => {
    section.current?.scrollIntoView({ block: "nearest" });
    if (quiet) confirm.current?.focus();
  }, [review?.id, quiet]);

  if (review && items) {
    const count = review.targets.length;
    return (
      <section
        ref={section}
        className="confirm-panel transfer-decision"
        aria-label={tr("Siirron vahvistus", "Transfer confirmation")}
      >
        <h3>
          {tr("Siirto", "Transfer to")} {review.context.storeName}
        </h3>
        {!!review.alreadySent?.length && (
          <p>
            {tr(
              "Aiemmasta siirrosta jo kaupassa",
              "Still at the store from the last transfer",
            )}
            {" · "}
            {review.alreadySent
              .map((item) => `${item.name} × ${item.quantity}`)
              .join(", ")}
          </p>
        )}
        {isLive(review.context.providerId) && (
          <p className="muted">
            {t("account")}: {review.baseline.accountName || t("signedIn")}
          </p>
        )}
        {quiet ? (
          <p>{tr("Ei huomautettavaa.", "Nothing needs attention.")}</p>
        ) : (
          <ul className="attention-list">
            {additionsChanged && (
              <li>
                {tr(
                  "Kaupassa on aiemmin siirrettyjä tuotteita odotettua vähemmän. Tarkista täydennettävät määrät ennen siirtoa.",
                  "The store holds fewer of your previously sent items than expected. Check the quantities below before sending.",
                )}
              </li>
            )}
            {leftOut.length > 0 && (
              <li>
                {tr("Jää pois siirrosta:", "Left out of this transfer:")}{" "}
                {leftOut.join(", ")}
              </li>
            )}
            {items.manual.length > 0 && (
              <li className="manual-handoff">
                {tr(
                  "Ei siirretä, lisää itse kaupan sivulla:",
                  "Not transferred, add on the store's own page:",
                )}{" "}
                {items.manual.map((m) => m.productName).join(", ")}
              </li>
            )}
            {items.overBudget > 0 && (
              <li>
                {tr("Viikkobudjetti ylittyy", "Over the weekly budget by")}{" "}
                {money(items.overBudget)}
              </li>
            )}
            {items.inCart.map((target) => (
              <li key={`cart:${target.productId}`}>
                {tr("Jo korissa:", "Already in the cart:")} {target.name}{" "}
                {target.before} → {target.quantity} {u(target.unit)}
              </li>
            ))}
            {items.risen.map((rise) => (
              <li key={`rise:${rise.productId}`}>
                {tr("Hinta noussut:", "Price rose:")} {rise.name}{" "}
                {money(rise.before)} → {money(rise.now)}
              </li>
            ))}
            {items.cheaper.map(({ line, product, saving }) => (
              <li
                key={`cheaper:${line.requirement.id}:${line.requirement.unit}`}
              >
                {tr("Halvempi vaihtoehto", "Cheaper option")}{" "}
                {line.requirement.name}: {product.name} ({money(saving)}{" "}
                {tr("halvempi", "less")})
              </li>
            ))}
          </ul>
        )}
        {review.context.providerId === "s-kaupat" && (
          <p className="muted">{t("sKaupatListInfo")}</p>
        )}
        {review.quotes.some((line) => line.approximate) && (
          <p className="muted">
            {tr(
              "Punnittavat tuotteet tilataan kappaleina. Lopullinen paino ja hinta voivat muuttua.",
              "Weighed products are ordered in pieces. Final weight and price may change.",
            )}
          </p>
        )}
        {changes && (
          <details open={hasChanges(changes)} key={review.id}>
            <summary>
              {tr("Muutokset edelliseen", "Changes since last time")}
            </summary>
            {changes.storeChanged ? (
              <p className="muted">
                {tr(
                  "Edellinen siirto meni toiseen kauppaan.",
                  "The last transfer went to another store.",
                )}
              </p>
            ) : !hasChanges(changes) ? (
              <p className="muted">{tr("Ei muutoksia.", "No changes.")}</p>
            ) : (
              <ul>
                {changes.added.map((l) => (
                  <li key={`new:${l.productId}`}>
                    {tr("Uusi:", "New:")} {l.name}
                  </li>
                ))}
                {changes.dropped.map((l) => (
                  <li key={`gone:${l.productId}`}>
                    {tr("Pois:", "Dropped:")} {l.name}
                  </li>
                ))}
                {changes.quantity.map((c) => (
                  <li key={`qty:${c.name}`}>
                    {tr("Määrä:", "Quantity:")} {c.name} {c.before} → {c.now}{" "}
                    {u(c.unit)}
                  </li>
                ))}
                {changes.price.map((c) => (
                  <li key={`price:${c.name}`}>
                    {tr("Hinta:", "Price:")} {c.name} {money(c.before)} →{" "}
                    {money(c.now)}
                  </li>
                ))}
              </ul>
            )}
          </details>
        )}
        <details open={additionsChanged || undefined}>
          <summary>{tr("Näytä kaikki rivit", "Show all rows")}</summary>
          <ul>
            {review.targets.map((target) => (
              <li key={target.productId}>
                {target.name}: {target.before} → {target.quantity}{" "}
                {u(target.unit)}
              </li>
            ))}
          </ul>
          <p className="muted">{t("retained")}</p>
        </details>
        {items.overBudget > 0 && (
          <label className="check">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
            />
            {t("confirmBudget")}
          </label>
        )}
        <div className="actions">
          <button
            ref={confirm}
            disabled={busy || (items.overBudget > 0 && !accepted)}
            onClick={() =>
              void call("execute", {
                id: review.id,
                acknowledged: accepted,
              })
            }
          >
            {tr("Vahvista", "Confirm")}:{" "}
            {counted(
              count,
              language === "fi",
              ["tuote", "tuotetta"],
              ["product", "products"],
            )}{" "}
            → {chainName(review)} ·{" "}
            {review.quotes.some((line) => line.approximate) &&
              tr("noin ", "about ")}
            {money(review.total)}
          </button>
          <button className="text" disabled={busy} onClick={onClose}>
            {tr("Peru", "Cancel")}
          </button>
        </div>
      </section>
    );
  }

  if (snapshot.transferException === "manualOnly")
    return (
      <section className="confirm-panel transfer-exception" role="status">
        <p>{t("manualOnly")}</p>
        <button className="text" onClick={onClose}>
          {tr("Sulje", "Close")}
        </button>
      </section>
    );
  if (
    snapshot.transferException === "priceChanged" ||
    snapshot.transferException === "unresolved"
  )
    return (
      <section className="confirm-panel transfer-exception" role="alert">
        <p>{t(snapshot.transferException)}</p>
        <button
          disabled={busy}
          onClick={async () => {
            if (await call("buildBasket")) onClose();
          }}
        >
          {tr("Hae tuotteet ja hinnat", "Get products and prices")}
        </button>
        <button className="text" onClick={onClose}>
          {tr("Peru", "Cancel")}
        </button>
      </section>
    );
  if (!journal) return null;
  const left = omittedReviewItems(journal.review);
  const live = isLive(journal.review.context.providerId);
  return (
    <section
      ref={section}
      className={`confirm-panel transfer-result ${journal.status}`}
      aria-label={tr("Siirron tulos", "Transfer result")}
    >
      <h3 role="status">
        {order?.placed
          ? tr("Tilaus merkitty tehdyksi", "Order marked as placed")
          : t(journal.status === "verified" ? "verified" : "partial")}
      </h3>
      <p>
        {t("verifiedLines")}: {journal.verified.length} /{" "}
        {journal.review.targets.length}
      </p>
      {(journal.review.alreadySent?.length ?? 0) > 0 && (
        <p className="already-sent">
          {tr(
            "Jo siirretty aiemmin tästä listasta, ei lisätty uudelleen:",
            "Already sent earlier from this list, not added again:",
          )}{" "}
          {journal.review.alreadySent!.map((item) => item.name).join(", ")}
        </p>
      )}
      {!order?.placed && left.length > 0 && (
        <p>
          {tr(
            "Lisää tarvittaessa itse kaupassa:",
            "Add these at the store if you still need them:",
          )}{" "}
          {left.join(", ")}
        </p>
      )}
      {!order?.placed && (journal.review.manual?.length ?? 0) > 0 && (
        <p className="manual-handoff">
          {tr(
            "Ei siirretty, lisää itse kaupan sivulla:",
            "Not transferred, add on the store's own page:",
          )}{" "}
          {journal.review.manual!.map((m) => m.productName).join(", ")}
        </p>
      )}
      {journal.uncertain && (
        <p className="warning">
          {t("uncertain")}:{" "}
          {journal.review.targets.find(
            (target) => target.productId === journal.uncertain,
          )?.name ?? journal.uncertain}
        </p>
      )}
      {journal.status === "verified" ? (
        <>
          {snapshot.handoffError && (
            <p role="alert">
              {tr(
                "Siirto tarkistettu, mutta kaupan avaaminen epäonnistui. Avaa kauppa uudelleen alla.",
                "Transfer verified, but the store could not open. Retry opening below.",
              )}
            </p>
          )}
          {!order?.placed && (
            <p className="muted">
              {snapshot.developmentMode
                ? tr(
                    "Kehitystila: siirto tarkistettiin testikorissa. Oikeaa kaupan ikkunaa ei avata. Avauspainike testaa avaamisen lisäämättä tuotteita.",
                    "Development mode: transfer verified in the test basket. No real store window opens. The open button tests opening without adding products.",
                  )
                : journal.review.context.providerId === "s-kaupat"
                  ? t("sKaupatHandoff")
                  : tr(
                      "Viimeistele tilaus kaupan ostoskorissa. Tarvittaessa voit avata sen uudelleen.",
                      "Complete checkout in the store basket. You can reopen it if needed.",
                    )}
            </p>
          )}
          {snapshot.developmentMode && (
            <p aria-live="polite">
              {tr("Testatut avaukset", "Tested openings")}:{" "}
              {snapshot.developmentHandoffs.length}
            </p>
          )}
          <div className="actions">
            {live && (
              <button
                disabled={busy}
                onClick={async () => {
                  const chain = journal.review.context.providerId;
                  if (
                    (chain === "k-ruoka" || chain === "s-kaupat") &&
                    (await call("openStoreCart"))
                  )
                    onOpenStore(chain);
                }}
              >
                {journal.review.context.providerId === "s-kaupat"
                  ? tr("Avaa S-kaupat-lista uudelleen", "Reopen S-kaupat list")
                  : tr(
                      "Avaa K-Ruoan ostoskori uudelleen",
                      "Reopen K-Ruoka basket",
                    )}
              </button>
            )}
            {!order?.placed && (
              <button className="secondary" disabled={busy} onClick={onAddItem}>
                {tr("Lisää unohtunut tuote", "Add a forgotten item")}
              </button>
            )}
            {order && <CheckoutButton order={order} language={language} />}
            {!order?.placed && (
              <button
                className="text"
                disabled={busy}
                onClick={() => void call("prepare", { allowMissing: true })}
              >
                {tr(
                  "Tarkista kaupan määrät uudelleen…",
                  "Recheck store quantities…",
                )}
              </button>
            )}
            <button className="text" onClick={onClose}>
              {tr("Sulje", "Close")}
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="forget-hint">
            {tr(
              "Jos siirtoa ei voi jatkaa, unohda se. Kaupan koriin jo lisätyt tuotteet jäävät sinne, joten tarkista kori ennen uutta siirtoa.",
              "If the transfer cannot continue, forget it. Products already added stay in the store cart, so check the cart before transferring again.",
            )}
          </p>
          <div className="actions">
            <button disabled={busy} onClick={onRecover}>
              {t("recover")}
            </button>
            <button
              className="text"
              disabled={busy}
              onClick={() => void call("forgetTransfer")}
            >
              {tr(
                "Unohda keskeytynyt siirto",
                "Forget the interrupted transfer",
              )}
            </button>
            <button className="text" onClick={onClose}>
              {tr("Sulje", "Close")}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
