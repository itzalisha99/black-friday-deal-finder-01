// DealHunt render — turns deal rows into cards and header stats.
// All money math is done here from sale / usual, so the page can never
// show a discount that does not match its two prices.
window.DEALHUNT = window.DEALHUNT || {};
(function (D) {
  "use strict";

  function money(n) {
    return "$" + n.toFixed(2).replace(/\.00$/, "");
  }

  function pct(deal) {
    if (!deal.usual || deal.usual <= deal.sale) return 0;
    return Math.round((1 - deal.sale / deal.usual) * 100);
  }

  function verdict(deal) {
    if (deal.newLow) return { label: "NEW LOW", cls: "newlow" };
    var p = pct(deal);
    if (p >= 50) return { label: "BIG DEAL", cls: "big" };
    if (p >= 30) return { label: "STRONG DEAL", cls: "strong" };
    if (p >= 15) return { label: "GOOD DEAL", cls: "good" };
    return { label: "ROUTINE SALE", cls: "routine" };
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function cardHtml(deal) {
    var v = verdict(deal);
    var saved = deal.usual - deal.sale;
    var note = deal.note ? '<p class="note">' + esc(deal.note) + "</p>" : "";
    return (
      '<article class="card">' +
      '<div class="row"><span class="store">' + esc(deal.store) + '</span>' +
      '<span class="cat">' + esc(deal.cat) + "</span></div>" +
      "<h3>" + esc(deal.name) + "</h3>" +
      '<div class="price"><span class="now">' + money(deal.sale) + "</span>" +
      '<span class="was">' + money(deal.usual) + "</span>" +
      '<span class="save">Save ' + money(saved) + " (" + pct(deal) + "% off)</span></div>" +
      '<div class="row"><i class="chip ' + v.cls + '">' + v.label + "</i></div>" +
      note +
      '<p class="src">Checked ' + esc(D.CHECKED) + " &middot; " + esc(deal.source) + "</p>" +
      '<div class="spacer"></div>' +
      '<a class="go" href="' + esc(deal.url) + '" target="_blank" rel="noopener">View deal at ' + esc(deal.store) + " &rarr;</a>" +
      "</article>"
    );
  }

  function renderList(list) {
    var grid = document.getElementById("grid");
    grid.innerHTML = list.map(cardHtml).join("");
    document.getElementById("empty").hidden = list.length !== 0;
  }

  function renderStats() {
    var deals = D.DEALS;
    var stores = {};
    var totalSaved = 0;
    var best = 0;
    deals.forEach(function (d) {
      stores[d.store] = true;
      totalSaved += d.usual - d.sale;
      if (pct(d) > best) best = pct(d);
    });
    var cats = {};
    deals.forEach(function (d) { cats[d.cat] = true; });
    document.getElementById("stats").innerHTML =
      '<div class="stat"><b>' + deals.length + '</b><span>verified deals</span></div>' +
      '<div class="stat"><b>' + Object.keys(stores).length + '</b><span>stores</span></div>' +
      '<div class="stat"><b>' + Object.keys(cats).length + '</b><span>categories</span></div>' +
      '<div class="stat"><b>' + money(totalSaved) + '</b><span>total savings if you bought one of each</span></div>' +
      '<div class="stat"><b>up to ' + best + '%</b><span>biggest discount</span></div>';
  }

  D.money = money;
  D.pct = pct;
  D.verdict = verdict;
  D.renderList = renderList;
  D.renderStats = renderStats;
})(window.DEALHUNT);
