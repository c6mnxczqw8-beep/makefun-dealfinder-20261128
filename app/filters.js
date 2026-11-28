// Filtering and sorting the deals board: pure functions over the data in data.js, no DOM here.
// A filter state is { query, category, store, minDiscount, verdict, sort } and every control on
// the page maps to one field of it.

export const VERDICT_LABELS = {
  "new-low": "New low",
  strong: "Strong price",
  routine: "Routine sale",
  inflated: "Inflated — skip",
};

/** Verdicts from most to least worth a shopper's attention, for the "best verdict" sort. */
const VERDICT_RANK = { "new-low": 0, strong: 1, routine: 2, inflated: 3 };

/** The discount a deal offers, as a whole percentage: (was - price) / was. */
export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

/** The dollars a deal saves against its usual price. */
export function saving(deal) {
  return deal.was - deal.price;
}

/** The distinct values of a field across the board, in the order they first appear. */
export function fieldValues(allDeals, field) {
  const seen = [];
  for (const deal of allDeals) {
    if (!seen.includes(deal[field])) seen.push(deal[field]);
  }
  return seen;
}

function matchesQuery(deal, query) {
  if (!query) return true;
  const haystack = `${deal.title} ${deal.store} ${deal.category}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}

/** The deals that pass every active filter in `state`, in data order. */
export function applyFilters(allDeals, state) {
  return allDeals.filter(
    (deal) =>
      matchesQuery(deal, state.query) &&
      (state.category === "all" || deal.category === state.category) &&
      (state.store === "all" || deal.store === state.store) &&
      (state.verdict === "all" || deal.verdict === state.verdict) &&
      discountPct(deal) >= state.minDiscount,
  );
}

/** A sorted copy of `list` for the sort key the shopper picked. */
export function sortDeals(list, sort) {
  const sorted = [...list];
  if (sort === "discount") sorted.sort((a, b) => discountPct(b) - discountPct(a) || saving(b) - saving(a));
  else if (sort === "saving") sorted.sort((a, b) => saving(b) - saving(a));
  else if (sort === "price-low") sorted.sort((a, b) => a.price - b.price);
  else if (sort === "verdict") sorted.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountPct(b) - discountPct(a));
  return sorted;
}

/** The board filtered and sorted for one filter state: what the page shows. */
export function selectDeals(allDeals, state) {
  return sortDeals(applyFilters(allDeals, state), state.sort);
}
