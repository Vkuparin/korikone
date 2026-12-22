import React, { useEffect, useRef, useState } from "react";
import { count } from "./i18n";
import type { AppState } from "../domain/model";
import {
  calendarDays,
  calendarMeals,
  calendarText,
  moveCalendarMeal,
  planCalendar,
  recentCalendar,
  type MealCalendar,
} from "../domain/calendar";

export function MealCalendarView({
  state,
  busy,
  save,
  copy,
}: {
  state: AppState;
  busy: boolean;
  save: (state: AppState) => Promise<boolean>;
  copy: () => Promise<boolean>;
}) {
  const fi = state.language === "fi";
  const tr = (a: string, b: string) => (fi ? a : b);
  const days = calendarDays();
  const meals = calendarMeals(state);
  const dateLabel = (date: string) =>
    new Date(`${date}T12:00:00`).toLocaleDateString(fi ? "fi-FI" : "en-FI", {
      weekday: "long",
      day: "numeric",
      month: "numeric",
    });
  // A day heading names the day ("Sunnuntai 1.11."); the date label above reads within a
  // sentence ("sunnuntaina 1.11.") (B6.7).
  const dayHeading = (date: string) => {
    if (!fi) return dateLabel(date);
    const at = new Date(`${date}T12:00:00`);
    const weekday = at.toLocaleDateString("fi-FI", { weekday: "long" });
    return `${weekday[0].toUpperCase()}${weekday.slice(1)} ${at.toLocaleDateString("fi-FI", { day: "numeric", month: "numeric" })}`;
  };
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [choosingDay, setChoosingDay] = useState<string | null>(null);
  const weekText = calendarText(state);
  useEffect(() => setCopied(false), [weekText]);
  const pendingFocus = useRef<string | null>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const locked = busy || saving;
  useEffect(() => {
    if (pendingFocus.current) {
      buttons.current.get(pendingFocus.current)?.focus();
      pendingFocus.current = null;
    }
  }, [state.calendar, saving]);
  async function persist(calendar: MealCalendar, focus?: string) {
    if (locked) return false;
    setSaving(true);
    try {
      const ok = await save({
        ...state,
        calendar: recentCalendar(calendar),
      });
      if (ok && focus) pendingFocus.current = focus;
      return ok;
    } finally {
      setSaving(false);
    }
  }
  async function move(id: string, date: string | null) {
    const meal = meals.find((m) => m.id === id);
    if (!meal || locked) return;
    const name = state.recipes.find((r) => r.id === meal.recipeId)!.name;
    if (await persist(moveCalendarMeal(state.calendar, id, date), id)) {
      setChoosingDay(null);
      setMessage(
        `${name}: ${date ? dateLabel(date) : tr("Ei päivää", "Unscheduled")}`,
      );
    }
  }
  const drop = (event: React.DragEvent, date: string | null) => {
    event.preventDefault();
    void move(event.dataTransfer.getData("application/x-korikone-meal"), date);
  };
  const mealButton = (meal: AppState["meals"][number], date: string | null) => {
    const recipe = state.recipes.find((r) => r.id === meal.recipeId)!;
    return (
      <React.Fragment key={meal.id}>
        <button
          className="calendar-meal secondary"
          data-meal-id={meal.id}
          ref={(element) => {
            if (element) buttons.current.set(meal.id, element);
            else buttons.current.delete(meal.id);
          }}
          aria-describedby="calendar-help"
          aria-expanded={choosingDay === meal.id}
          disabled={locked}
          draggable={!locked}
          onClick={() =>
            setChoosingDay(choosingDay === meal.id ? null : meal.id)
          }
          onDragStart={(event) => {
            event.dataTransfer.setData("application/x-korikone-meal", meal.id);
            event.dataTransfer.effectAllowed = "move";
          }}
          onKeyDown={(event) => {
            if (event.key === "Delete") {
              event.preventDefault();
              void move(meal.id, null);
              return;
            }
            const direction = {
              ArrowLeft: -1,
              ArrowUp: -1,
              ArrowRight: 1,
              ArrowDown: 1,
            }[event.key];
            if (!direction) return;
            event.preventDefault();
            const index = date ? days.indexOf(date) : -1;
            const next = index < 0 ? 0 : index + direction;
            if (next >= 0 && next < days.length) void move(meal.id, days[next]);
          }}
        >
          <strong>{recipe.name}</strong>
          <span>
            {count(
              meal.servings,
              fi,
              ["annos", "annosta"],
              ["portion", "portions"],
            )}
          </span>
        </button>
        {choosingDay === meal.id && (
          <label className="calendar-day-choice">
            {tr("Siirrä päivälle", "Move to day")}
            <select
              autoFocus
              disabled={locked}
              value={date ?? ""}
              onChange={(event) =>
                void move(meal.id, event.target.value || null)
              }
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setChoosingDay(null);
                  buttons.current.get(meal.id)?.focus();
                }
              }}
            >
              <option value="">{tr("Ei päivää", "Unscheduled")}</option>
              {days.map((day) => (
                <option key={day} value={day}>
                  {dayHeading(day)}
                </option>
              ))}
            </select>
          </label>
        )}
      </React.Fragment>
    );
  };
  const onVisibleDate = new Set(
    days.flatMap((date) => state.calendar[date]?.mealIds ?? []),
  );
  const unscheduled = meals.filter((meal) => !onVisibleDate.has(meal.id));
  return (
    <section>
      <h1>{tr("Viikkosuunnitelma", "Meal schedule")}</h1>
      <p>
        {tr(
          "Jaa ostoslistan ateriat tuleville päiville. Suunnitelma ei muuta ostoslistaa.",
          "Place the shopping list's meals on upcoming days. The schedule does not change the shopping list.",
        )}
      </p>
      <p id="calendar-help" className="muted">
        {tr(
          "Valitse ateria ja sille päivä. Voit myös vetää aterian tai siirtää sitä nuolinäppäimillä. Delete poistaa päivän.",
          "Select a meal to choose its day. You can also drag it or move it with the arrow keys. Delete clears its date.",
        )}
      </p>
      <div className="actions">
        <button
          disabled={locked || !unscheduled.length}
          onClick={() =>
            void persist(
              planCalendar(
                state.calendar,
                meals.map((m) => m.id),
                days,
              ),
            )
          }
        >
          {tr("Luonnostele viikko", "Plan the week")}
        </button>
        <button
          className="secondary"
          disabled={locked}
          onClick={async () => {
            if (await copy()) setCopied(true);
          }}
        >
          {copied
            ? tr("Viikko kopioitu", "Week copied")
            : tr("Kopioi viikko", "Copy week")}
        </button>
      </div>
      {!meals.length && (
        <p>
          {tr(
            "Lisää ensin aterioita ostoslistaan.",
            "Add meals to your shopping list first.",
          )}
        </p>
      )}
      <div
        className="calendar-unscheduled card"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => drop(event, null)}
      >
        <h2>{tr("Ei päivää", "Unscheduled")}</h2>
        {unscheduled.map((meal) => mealButton(meal, null))}
        {meals.length > 0 && !unscheduled.length && (
          <p className="muted">
            {tr("Kaikilla aterioilla on päivä.", "Every meal has a day.")}
          </p>
        )}
      </div>
      <div className="schedule-grid">
        {days.map((date) => (
          <article
            className="card calendar-day"
            key={date}
            data-date={date}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => drop(event, date)}
          >
            <h2>{dayHeading(date)}</h2>
            <label>
              <input
                type="checkbox"
                disabled={locked}
                checked={state.calendar[date]?.leftovers ?? false}
                onChange={(event) =>
                  void persist({
                    ...state.calendar,
                    [date]: {
                      mealIds: state.calendar[date]?.mealIds ?? [],
                      leftovers: event.target.checked,
                    },
                  })
                }
              />
              {tr("Tähteitä", "Leftovers")}
            </label>
            {meals
              .filter((meal) => state.calendar[date]?.mealIds.includes(meal.id))
              .map((meal) => mealButton(meal, date))}
          </article>
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {message}
      </p>
    </section>
  );
}
