import { search } from "./model";
import reducer, { toggle } from "../favourites/slice";
const peru = {
  alpha2Code: "PE",
  name: "Peru",
  region: "Americas",
  capital: "Lima",
};
const list = [
  peru,
  { alpha2Code: "PT", name: "Portugal", region: "Europe", capital: "Lisbon" },
];
test("combines region with capital search", () =>
  expect(search(list, "  LI ", "Americas")).toEqual([peru]));
test("returns no matches for a conflicting chip", () =>
  expect(search(list, "Peru", "Europe")).toEqual([]));
test("search handles accents", () =>
  expect(search([{ ...peru, name: "Perú" }], "peru", "All")).toHaveLength(1));
test("removes the same country by code even if data changed", () => {
  const saved = reducer(undefined, toggle(peru));
  expect(saved).toMatchObject([peru]);
  expect(reducer(saved, toggle({ ...peru, capital: "Updated" }))).toEqual([]);
});
