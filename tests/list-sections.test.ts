import { expect, test } from "vitest";
import { listSection, type ListSection } from "../src/domain/list-sections";

test.each<[ListSection, string[]]>([
  [
    "meat",
    [
      "Jauheliha",
      "Naudan jauheliha",
      "Nakki",
      "Kanan fileesuikale",
      "Lihapullat",
      "Kirjolohi",
    ],
  ],
  ["bakery", ["Leipä", "Ruisleipä", "Pirkka ruisleipä 500 g", "Sämpylät"]],
  [
    "dairy",
    [
      "Voi",
      "Ruokakerma",
      "Kananmuna",
      "Leipäjuusto",
      "Jogurtti vanilja",
      "Kahvikerma",
    ],
  ],
  ["produce", ["Porkkana", "Peruna", "Tomaatit", "Valkosipuli", "Herkkusieni"]],
  [
    "pantry",
    [
      "Kanaliemi",
      "Tomaattimurska",
      "Kahvi",
      "Maapähkinävoi",
      "Kookosmaito",
      "Kaurahiutale",
      "Tee",
    ],
  ],
  ["treats", ["Perunalastu", "Maitosuklaa", "Voileipäkeksi"]],
  ["frozen", ["Pakastepizza", "Suklaajäätelö", "Pakasteherneet"]],
  ["other", ["Hammastahna", "Kumisaappaat", ""]],
])("groceries under %s", (section, names) => {
  for (const name of names)
    expect([name, listSection(name)]).toEqual([name, section]);
});
