// The deal finder's wiring: it owns the filter state, fills the filter menus from the data,
// renders the board through render.js whenever the state changes, and reads its starting state
// from the page address (?category=TVs&store=Best%20Buy&discount=40&sort=saving) so a view can
// be linked — and screenshotted — exactly as a shopper set it.
//
// window.__shotReady is false while the board renders and true once it is on screen, so a
// screenshot script knows when to capture.

import { deals } from "./data.js";
import { fieldValues, selectDeals } from "./filters.js";
import { dealCard, emptyMessage, summaryLine } from "./render.js";

const grid = document.getElementById("grid");
const summary = document.getElementById("summary");
const controls = {
  query: document.getElementById("f-query"),
  category: document.getElementById("f-category"),
  store: document.getElementById("f-store"),
  discount: document.getElementById("f-discount"),
  verdict: document.getElementById("f-verdict"),
  sort: document.getElementById("f-sort"),
};

function fillMenu(select, values, allLabel) {
  select.innerHTML = "";
  const all = document.createElement("option");
  all.value = "all";
  all.textContent = allLabel;
  select.appendChild(all);
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
}

fillMenu(controls.category, fieldValues(deals, "category"), "All categories");
fillMenu(controls.store, fieldValues(deals, "store"), "All stores");

const params = new URLSearchParams(location.search);
const state = {
  query: params.get("q") ?? "",
  category: params.get("category") ?? "all",
  store: params.get("store") ?? "all",
  minDiscount: Number(params.get("discount") ?? 0),
  verdict: params.get("verdict") ?? "all",
  sort: params.get("sort") ?? "discount",
};

controls.query.value = state.query;
if ([...controls.category.options].some((o) => o.value === state.category)) controls.category.value = state.category;
if ([...controls.store.options].some((o) => o.value === state.store)) controls.store.value = state.store;
controls.discount.value = String(state.minDiscount);
controls.verdict.value = state.verdict;
controls.sort.value = state.sort;

function render() {
  window.__shotReady = false;
  const shown = selectDeals(deals, state);
  summary.textContent = summaryLine(shown, deals.length);
  grid.innerHTML = shown.length ? shown.map(dealCard).join("") : emptyMessage();
  window.__shotReady = true;
}

controls.query.addEventListener("input", () => {
  state.query = controls.query.value;
  render();
});
controls.category.addEventListener("change", () => {
  state.category = controls.category.value;
  render();
});
controls.store.addEventListener("change", () => {
  state.store = controls.store.value;
  render();
});
controls.discount.addEventListener("change", () => {
  state.minDiscount = Number(controls.discount.value);
  render();
});
controls.verdict.addEventListener("change", () => {
  state.verdict = controls.verdict.value;
  render();
});
controls.sort.addEventListener("change", () => {
  state.sort = controls.sort.value;
  render();
});

render();
