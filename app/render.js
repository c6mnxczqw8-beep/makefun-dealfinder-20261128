// Turning deals into HTML: one card per deal, plus the board's summary line. No state lives
// here — main.js owns the filter state and asks for fresh HTML whenever it changes.

import { VERDICT_LABELS, discountPct, saving } from "./filters.js";

/** Text made safe to drop into HTML. */
export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** A dollar amount the way a price tag writes it: $1,399.99, or $89 when it is whole. */
export function money(amount) {
  const fixed = amount.toFixed(2);
  const [dollars, cents] = fixed.split(".");
  const grouped = dollars.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return cents === "00" ? `$${grouped}` : `$${grouped}.${cents}`;
}

/** One deal as a card: prices, discount, verdict with its evidence, check time and store link. */
export function dealCard(deal) {
  const pct = discountPct(deal);
  return `<article class="card" id="deal-${escapeHtml(deal.id)}">
  <div class="card-top">
    <span class="store">${escapeHtml(deal.store)}</span>
    <span class="discount">−${pct}%</span>
  </div>
  <h2>${escapeHtml(deal.title)}</h2>
  <p class="prices"><span class="price">${money(deal.price)}</span> <span class="was">was ${money(deal.was)}</span></p>
  <p class="saving">You save ${money(saving(deal))} · ${escapeHtml(deal.category)}</p>
  <p class="verdict verdict-${escapeHtml(deal.verdict)}"><span class="verdict-label">${escapeHtml(VERDICT_LABELS[deal.verdict])}</span> ${escapeHtml(deal.verdictNote)}</p>
  <p class="checked">Price checked ${escapeHtml(deal.checked)} · read at: ${escapeHtml(deal.source)}</p>
  <a class="go" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">See it at ${escapeHtml(deal.store)} →</a>
</article>`;
}

/** The line above the grid: how many deals are showing, and how many of them are real bargains. */
export function summaryLine(shownDeals, total) {
  const strong = shownDeals.filter((deal) => deal.verdict === "new-low" || deal.verdict === "strong").length;
  const bargain = strong === 1 ? "1 of them is a new low or a strong price" : `${strong} of them are new lows or strong prices`;
  if (shownDeals.length === total) return `Showing all ${total} checked deals · ${bargain}.`;
  return `Showing ${shownDeals.length} of ${total} checked deals · ${bargain}.`;
}

/** What the grid shows when a filter combination matches nothing. */
export function emptyMessage() {
  return `<p class="empty">No checked deals match that combination. Loosen a filter — lower the minimum discount or clear the search — and the board fills up again.</p>`;
}
