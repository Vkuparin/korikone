import type { AppState } from "./model";

export type MealCalendar = AppState["calendar"];

/** Current cooked meals only; stale IDs and other meal kinds stay out of the calendar. */
export function calendarMeals(state: AppState) {
  return state.meals.filter((meal) => {
    const recipe = state.recipes.find((r) => r.id === meal.recipeId);
    return (
      !meal.leftovers && recipe && (!recipe.kind || recipe.kind === "meal")
    );
  });
}

export function calendarText(state: AppState, now = new Date()): string {
  const fi = state.language === "fi";
  const meals = calendarMeals(state);
  return calendarDays(now)
    .map((date) => {
      const weekday = new Date(`${date}T12:00:00`).toLocaleDateString(
        fi ? "fi-FI" : "en-FI",
        { weekday: "long" },
      );
      const entry = state.calendar[date];
      const names = meals
        .filter((meal) => entry?.mealIds.includes(meal.id))
        .map(
          (meal) =>
            state.recipes.find((recipe) => recipe.id === meal.recipeId)!.name,
        );
      if (entry?.leftovers) names.push(fi ? "Tähteitä" : "Leftovers");
      return `${weekday} ${date}: ${names.join(", ") || (fi ? "Vapaa" : "Open")}`;
    })
    .join("\n");
}

/** Local dates stay on the shopper's day, including across daylight-saving changes. */
export function calendarDays(now = new Date()): string[] {
  return Array.from({ length: 7 }, (_, offset) => {
    const date = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + offset,
      12,
    );
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  });
}

/** A meal appears on one date at most. Moving it keeps each day's leftovers flag. */
export function moveCalendarMeal(
  calendar: MealCalendar,
  mealId: string,
  date: string | null,
): MealCalendar {
  const next = Object.fromEntries(
    Object.entries(calendar).map(([day, entry]) => [
      day,
      { ...entry, mealIds: entry.mealIds.filter((id) => id !== mealId) },
    ]),
  );
  if (date) {
    const entry = next[date] ?? { mealIds: [], leftovers: false };
    next[date] = { ...entry, mealIds: [...entry.mealIds, mealId] };
  }
  return next;
}

/**
 * Gives every meal without a day one of these days. Days the shopper already chose stay; the
 * others fill the emptiest days first, and a leftovers day only when every day is one.
 */
export function planCalendar(
  calendar: MealCalendar,
  mealIds: string[],
  days: string[],
): MealCalendar {
  const cooking = days.filter((day) => !calendar[day]?.leftovers);
  const open = cooking.length ? cooking : days;
  if (!open.length) return calendar;
  const placed = new Set(days.flatMap((day) => calendar[day]?.mealIds ?? []));
  const wanted = new Set(mealIds);
  const meals = (from: MealCalendar, day: string) =>
    (from[day]?.mealIds ?? []).filter((id) => wanted.has(id)).length;
  return [...wanted]
    .filter((id) => !placed.has(id))
    .reduce((next, id) => {
      const day = open.reduce((best, candidate) =>
        meals(next, candidate) < meals(next, best) ? candidate : best,
      );
      return moveCalendarMeal(next, id, day);
    }, calendar);
}

/** The week plan without days that passed over eight weeks ago; nothing shows them any more. */
export function recentCalendar(
  calendar: MealCalendar,
  now = new Date(),
): MealCalendar {
  const oldest = calendarDays(
    new Date(now.getFullYear(), now.getMonth(), now.getDate() - 56, 12),
  )[0];
  return Object.fromEntries(
    Object.entries(calendar).filter(([date]) => date >= oldest),
  );
}
