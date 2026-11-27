// DealHunt filters — search text, category, store, minimum discount, sort.
// Pure list work: given the deals and the control values, it returns the
// visible list in order. No network, no clock, no stored state.
window.DEALHUNT = window.DEALHUNT || {};
(function (D) {
  "use strict";

  function unique(values) {
    var seen = {};
    var out = [];
    values.forEach(function (v) {
      if (!seen[v]) { seen[v] = true; out.push(v); }
    });
    return out.sort();
  }

  function fillSelects() {
    var cats = unique(D.DEALS.map(function (d) { return d.cat; }));
    var stores = unique(D.DEALS.map(function (d) { return d.store; }));
    var catSel = document.getElementById("cat");
    var storeSel = document.getElementById("store");
    catSel.innerHTML = '<option value="">All categories</option>' +
      cats.map(function (c) { return '<option value="' + c + '">' + c + "</option>"; }).join("");
    storeSel.innerHTML = '<option value="">All stores</option>' +
      stores.map(function (s) { return '<option value="' + s + '">' + s + "</option>"; }).join("");
  }

  function readControls() {
    return {
      q: document.getElementById("q").value.trim().toLowerCase(),
      cat: document.getElementById("cat").value,
      store: document.getElementById("store").value,
      minDisc: Number(document.getElementById("mindisc").value),
      sort: document.getElementById("sort").value
    };
  }

  function applyFilters(deals, c) {
    var out = deals.filter(function (d) {
      if (c.cat && d.cat !== c.cat) return false;
      if (c.store && d.store !== c.store) return false;
      if (D.pct(d) < c.minDisc) return false;
      if (c.q) {
        var hay = (d.name + " " + d.store + " " + d.cat).toLowerCase();
        if (hay.indexOf(c.q) === -1) return false;
      }
      return true;
    });
    var by = {
      disc: function (a, b) { return D.pct(b) - D.pct(a) || a.sale - b.sale; },
      save: function (a, b) { return (b.usual - b.sale) - (a.usual - a.sale); },
      low: function (a, b) { return a.sale - b.sale; },
      high: function (a, b) { return b.sale - a.sale; },
      az: function (a, b) { return a.name < b.name ? -1 : a.name > b.name ? 1 : 0; }
    };
    out.sort(by[c.sort] || by.disc);
    return out;
  }

  function renderCount(list) {
    var total = D.DEALS.length;
    var el = document.getElementById("count");
    el.textContent = list.length === total
      ? "Showing all " + total + " deals."
      : "Showing " + list.length + " of " + total + " deals.";
  }

  D.fillSelects = fillSelects;
  D.readControls = readControls;
  D.applyFilters = applyFilters;
  D.renderCount = renderCount;
})(window.DEALHUNT);
