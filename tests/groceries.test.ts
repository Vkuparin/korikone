import { test, expect } from "vitest";
import {
  addGrocery,
  addStaple,
  editedIngredient,
} from "../src/domain/groceries";
import { inferredClassification } from "../src/domain/categories";
import { initialState, type AppState } from "../src/domain/model";
import { requirements } from "../src/domain/planner";
import { Service } from "../src/application/service";

test("manual groceries merge with recipe ingredients and receive a fresh fixture quote", async () => {
  const service = new Service({ get: async () => null, set: async () => {} });
  const state = initialState();
  state.staples = [];
  state.meals = [
    { id: "meal", recipeId: "soup", day: 0, servings: 4, leftovers: false },
  ];
  service.state = state;
  await service.save(addGrocery(state, "  PERUNA  ", "0,5", "kg"));
  await service.buildBasket();
  const potato = service.basket.filter((l) => l.requirement.name === "Peruna");
  expect(potato).toHaveLength(1);
  expect(potato[0].requirement.amount).toBe(1300);
  expect(potato[0].requirement.sources).toEqual([
    "Peruna-porkkanakeitto",
    "extra",
  ]);
  expect(potato[0].packs).toBe(2);
  expect(potato[0].total).toBe(398);
  await service.save(addGrocery(service.state, "Peruna", "200", "g"));
  expect(service.state.extras).toHaveLength(1);
  expect(
    requirements(service.state).find((r) => r.id === "potato")?.amount,
  ).toBe(1500);
});

const amounts = (state: AppState) =>
  Object.fromEntries(
    requirements(state, new Date(), true).map((r) => [
      `${r.id}:${r.unit}`,
      r.amount,
    ]),
  );

test("manual additions retain home status and add to quantity overrides", () => {
  const state = initialState();
  state.staples = [];
  state.quantities["potato:g"] = 2000;
  state.removed = ["carrot:g"];
  state.skipped = ["potato:g"];
  const next = addGrocery(state, "Peruna", "0.125", "kg");
  expect(next.quantities["potato:g"]).toBe(2125);
  expect(next.removed).toEqual(["carrot:g"]);
  expect(next.skipped).toEqual(["potato:g"]);
  expect(requirements(next)).toEqual([]);
  expect(amounts(next)).toEqual({ "potato:g": 2125 });
  expect(state.quantities["potato:g"]).toBe(2000);
});

test("a removed grocery returns with the amount typed, not with its old amount on top", () => {
  let state = initialState();
  state.staples = [];
  state = addGrocery(state, "Leipä", "5", "pcs");
  state = addGrocery(
    { ...state, removed: ["leipä:pcs"], quantities: { "leipä:pcs": 7 } },
    "leipä",
    "1",
    "pcs",
  );
  expect(amounts(state)).toEqual({ "leipä:pcs": 1 });
  expect(state.quantities).toEqual({});
  // A row that a dish also feeds holds the typed amount too.
  state.meals = [
    { id: "meal", recipeId: "soup", day: 0, servings: 4, leftovers: false },
  ];
  state.removed = ["potato:g"];
  state = addGrocery(state, "Peruna", "300", "g");
  expect(amounts(state)["potato:g"]).toBe(300);
  expect(amounts(addGrocery(state, "Peruna", "200", "g"))["potato:g"]).toBe(
    500,
  );
});

test("a typed grocery joins the row on the list and keeps its category", () => {
  const state = initialState();
  state.staples = [];
  const classification = inferredClassification(
    "Ruokakerma",
    "recipe-inferred",
  );
  // The soup recipe, not on the list, has a Ruokakerma of its own without a category.
  state.recipes.push({
    id: "kanapasta",
    name: "Kanapasta",
    servings: 4,
    instructions: "",
    ingredients: [
      {
        id: "ingredient-1",
        name: "Ruokakerma",
        amount: 200,
        unit: "ml",
        classification,
      },
    ],
  });
  state.meals = [
    {
      id: "meal",
      recipeId: "kanapasta",
      day: 0,
      servings: 4,
      leftovers: false,
    },
  ];
  const next = addGrocery(state, "ruokakerma", "2", "l");
  expect(requirements(next)).toMatchObject([
    { id: "ingredient-1", amount: 2200, classification },
  ]);
});

test("a source without a category joins a row that has one", () => {
  const state = initialState();
  const classification = inferredClassification("Maito", "model-assumed")!;
  state.staples = [
    {
      id: "maito",
      name: "Maito",
      amount: 1000,
      unit: "ml",
      everyDays: 7,
      lastPurchased: null,
      enabled: true,
    },
  ];
  state.extras = [
    { id: "maito", name: "Maito", amount: 500, unit: "ml", classification },
  ];
  expect(requirements(state)).toMatchObject([{ amount: 1500, classification }]);
  // Two different claims still never merge.
  state.staples[0].classification = { ...classification, category: "cream" };
  expect(() => requirements(state)).toThrow("conflictingRequirement");
});

test("quick add keeps a non-food request on its row", () => {
  const state = initialState();
  state.staples = [];
  const merchandise = {
    version: 1 as const,
    family: "t-paita",
    attributes: [
      {
        kind: "size" as const,
        value: "M",
        provenance: "explicit-note" as const,
      },
    ],
    missing: [],
  };
  state.extras = [
    { id: "t-paita", name: "T-paita", amount: 1, unit: "pcs", merchandise },
  ];
  expect(addGrocery(state, "T-paita", "2", "pcs").extras).toEqual([
    { id: "t-paita", name: "T-paita", amount: 3, unit: "pcs", merchandise },
  ]);
});

test("one regular item added after a new list brings only itself", () => {
  const state = initialState();
  const staple = (id: string, name: string, amount: number) => ({
    id,
    name,
    amount,
    unit: "g" as const,
    everyDays: 14,
    lastPurchased: null,
    enabled: true,
  });
  state.staples = [
    staple("coffee", "Kahvi", 500),
    staple("butter", "Voi", 400),
    staple("potato", "Peruna", 1000),
  ];
  state.meals = [
    { id: "meal", recipeId: "soup", day: 0, servings: 4, leftovers: false },
  ];
  state.recurringPaused = true;
  const before = amounts(state);
  const next = addStaple(state, "coffee");
  expect(amounts(next)).toEqual({ ...before, "coffee:g": 500 });
  expect(amounts(addStaple(next, "butter"))).toEqual({
    ...before,
    "coffee:g": 500,
    "butter:g": 400,
  });
  // A regular item taken off the list comes back in its usual amount.
  const removed = {
    ...next,
    removed: [...next.removed, "coffee:g"],
    quantities: { ...next.quantities, "coffee:g": 2000 },
  };
  expect(amounts(addStaple(removed, "coffee"))["coffee:g"]).toBe(500);
});

test("an edited ingredient line takes the identity of its own name", () => {
  const state = initialState();
  const [pasta, tomato] = state.recipes.find(
    (r) => r.id === "pasta",
  )!.ingredients;
  const classification = inferredClassification("Maito", "recipe-inferred");
  // Same name: the ingredient, its identity and its category stay.
  expect(
    editedIngredient(
      state,
      { ...tomato, classification },
      {
        name: ` ${tomato.name} `,
        amount: "0,5",
        unit: "kg",
      },
    ),
  ).toEqual({ ...tomato, classification, amount: 500 });
  // Renamed or new: never the ingredient that was on that line.
  for (const original of [pasta, undefined])
    expect(
      editedIngredient(state, original, {
        name: "Riisi",
        amount: "300",
        unit: "g",
      }),
    ).toEqual({ id: "riisi", name: "Riisi", amount: 300, unit: "g" });
  // A name that another recipe already uses shares its row.
  expect(
    editedIngredient(state, undefined, {
      name: "peruna",
      amount: "1",
      unit: "kg",
    }),
  ).toMatchObject({ id: "potato", name: "Peruna", amount: 1000 });
  expect(() =>
    editedIngredient(state, undefined, {
      name: "Riisi",
      amount: "",
      unit: "g",
    }),
  ).toThrow("invalidQuantity");
});

test("manual amounts use base units and never merge incompatible units", () => {
  let state = initialState();
  state.staples = [];
  state = addGrocery(state, "Maito", "1,25", "l");
  state = addGrocery(state, "Maito", "2", "pcs");
  expect(state.extras.map((i) => [i.amount, i.unit])).toEqual([
    [1250, "ml"],
    [2, "pcs"],
  ]);
  for (const value of ["0", "-1", "NaN", "1e3", "0,0001", "10001"])
    expect(() => addGrocery(state, "Kahvi", value, "kg")).toThrow();
  expect(() => addGrocery(state, "Kahvi", "1,5", "pcs")).toThrow();
  expect(() => addGrocery(state, " ", "1", "g")).toThrow();
  state.quantities["milk:ml"] = 10_000_000;
  expect(() => addGrocery(state, "Maito", "1", "ml")).toThrow();
});
