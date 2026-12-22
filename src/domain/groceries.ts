import {
  ingredientSchema,
  parseAmount,
  type AppState,
  type Ingredient,
  type Unit,
} from "./model";
import { requirements } from "./planner";

const rowKey = (item: { id: string; unit: Unit }) => `${item.id}:${item.unit}`;
const groceryName = (value: string) =>
  value.trim().replace(/\s+/g, " ").toLocaleLowerCase("fi");
/** Whether two names are the same grocery, ignoring case and extra spaces. */
export const sameGroceryName = (a: string, b: string) =>
  groceryName(a) === groceryName(b);

/**
 * The saved ingredient that a name and unit stand for: the one with a row on the list first, so
 * a typed grocery joins the row the shopper sees, then any other one in recipes, extras or
 * regular items. Undefined when the name is new.
 */
export function knownGrocery(
  state: AppState,
  name: string,
  unit: Unit,
  now = new Date(),
): Ingredient | undefined {
  const known = [
    ...state.recipes.flatMap((r) => r.ingredients),
    ...state.extras,
    ...state.staples,
  ].filter((i) => i.unit === unit && sameGroceryName(i.name, name));
  if (known.length < 2) return known[0];
  const listed = new Set(requirements(state, now, true).map(rowKey));
  return known.find((i) => listed.has(rowKey(i))) ?? known[0];
}

/**
 * The explicit quantities that make a returning row hold exactly `amount`, whatever meals and
 * regular items also feed it. The shopper removed the old amount; it does not come back.
 */
export function returningQuantities(
  state: AppState,
  key: string,
  amount: number,
  now = new Date(),
): AppState["quantities"] {
  const quantities = { ...state.quantities };
  delete quantities[key];
  const row = requirements({ ...state, quantities }, now, true).find(
    (r) => rowKey(r) === key,
  );
  if (row && row.amount !== amount) quantities[key] = amount;
  return quantities;
}

/** Add a manual grocery to the same row as an existing ingredient, when possible. */
export function addGrocery(
  state: AppState,
  name: string,
  rawAmount: string,
  inputUnit: Unit | "kg" | "l",
  now = new Date(),
): AppState {
  const unit = inputUnit === "kg" ? "g" : inputUnit === "l" ? "ml" : inputUnit;
  const cleanName = name.trim().replace(/\s+/g, " ");
  const existing = knownGrocery(state, cleanName, unit, now);
  const id = existing?.id ?? groceryName(cleanName);
  if (!cleanName || !ingredientSchema.shape.id.safeParse(id).success)
    throw new Error("invalidGroceryName");
  const amount = parseAmount(rawAmount, inputUnit);
  const key = rowKey({ id, unit });
  const returning = state.removed.includes(key);
  const previous = state.extras.filter((i) => rowKey(i) === key);
  const merchandise = previous.find((i) => i.merchandise)?.merchandise;
  const combined = ingredientSchema.parse({
    id,
    name: existing?.name ?? cleanName,
    amount: returning
      ? amount
      : previous.reduce((sum, i) => sum + i.amount, amount),
    unit,
    // An existing row keeps what is known about it: its category or its non-food request.
    ...(merchandise
      ? { merchandise }
      : existing?.classification
        ? { classification: existing.classification }
        : {}),
  });
  const next = {
    ...state,
    extras: [...state.extras.filter((i) => rowKey(i) !== key), combined],
    removed: state.removed.filter((k) => k !== key),
  };
  if (returning)
    return { ...next, quantities: returningQuantities(next, key, amount, now) };
  // An explicit row quantity otherwise masks ingredients added to that row.
  if (state.quantities[key] === undefined) return next;
  return {
    ...next,
    quantities: {
      ...state.quantities,
      [key]: parseAmount(String(state.quantities[key] + amount), unit),
    },
  };
}

/**
 * What the recipe editor saves for one ingredient line. An unchanged name keeps its ingredient,
 * with its identity and category; a new or renamed line takes the identity of its own name, so
 * "Riisi" typed where "Pasta" was is never bought as pasta.
 */
export function editedIngredient(
  state: AppState,
  original: Ingredient | undefined,
  line: { name: string; amount: string; unit: Unit | "kg" | "l" },
): Ingredient {
  const unit = line.unit === "kg" ? "g" : line.unit === "l" ? "ml" : line.unit;
  const name = line.name.trim().replace(/\s+/g, " ");
  const amount = parseAmount(line.amount, line.unit);
  if (original && sameGroceryName(original.name, name))
    return ingredientSchema.parse({ ...original, name, amount, unit });
  const known = knownGrocery(state, name, unit);
  return ingredientSchema.parse({
    id: known?.id ?? groceryName(name),
    name: known?.name ?? name,
    amount,
    unit,
    ...(known?.classification ? { classification: known.classification } : {}),
  });
}

/**
 * Adds one regular item to the list now, in its usual amount. After a new list the regular items
 * are paused; adding one resumes them, so the others that would appear with it are kept off the
 * list, and rows they share keep their amount. Each can still be added the same way.
 */
export function addStaple(
  state: AppState,
  id: string,
  now = new Date(),
): AppState {
  const staple = state.staples.find((s) => s.id === id);
  if (!staple) return state;
  const key = rowKey(staple);
  const amounts = (s: AppState) =>
    new Map(requirements(s, now, true).map((r) => [rowKey(r), r.amount]));
  const before = amounts(state);
  const next: AppState = {
    ...state,
    recurringPaused: false,
    staples: state.staples.map((item) =>
      item.id === id ? { ...item, enabled: true, lastPurchased: null } : item,
    ),
    skipped: state.skipped.filter((k) => k !== key),
    removed: state.removed.filter((k) => k !== key),
    quantities: { ...state.quantities },
  };
  if (state.recurringPaused)
    for (const [other, amount] of amounts(next)) {
      if (other === key || before.get(other) === amount) continue;
      if (before.has(other)) next.quantities[other] = before.get(other)!;
      else next.removed.push(other);
    }
  if (!before.has(key))
    next.quantities = returningQuantities(next, key, staple.amount, now);
  return next;
}

/**
 * The amount and unit last used for a grocery of this name: from the latest transferred lists,
 * then the current list and regular items (B7.3). Quick add starts from it instead of "1 kpl",
 * so milk typed after an earlier "1 l" is asked for in litres. Null when the name is new.
 */
export function lastGroceryAmount(
  state: AppState,
  name: string,
): { amount: string; unit: Unit | "kg" | "l" } | null {
  const wanted = groceryName(name);
  if (!wanted) return null;
  const found = [
    ...state.listHistory.flatMap(
      (entry) => entry.sentGroceries ?? entry.extras,
    ),
    ...state.extras,
    ...state.staples,
  ].find((item) => groceryName(item.name) === wanted);
  if (!found) return null;
  const whole = (n: number) => String(n).replace(".", ",");
  if (found.unit === "ml" && found.amount % 100 === 0 && found.amount >= 1000)
    return { amount: whole(found.amount / 1000), unit: "l" };
  if (found.unit === "g" && found.amount % 100 === 0 && found.amount >= 1000)
    return { amount: whole(found.amount / 1000), unit: "kg" };
  return { amount: whole(found.amount), unit: found.unit };
}
