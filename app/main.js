// DealHunt boot — wires the controls to the list and draws the first view.
// Runs once at load; every later change re-runs the same refresh.
(function () {
  "use strict";
  var D = window.DEALHUNT;

  function refresh() {
    var list = D.applyFilters(D.DEALS, D.readControls());
    D.renderList(list);
    D.renderCount(list);
  }

  function boot() {
    D.fillSelects();
    D.renderStats();
    ["q", "cat", "store", "mindisc", "sort"].forEach(function (id) {
      var el = document.getElementById(id);
      el.addEventListener(id === "q" ? "input" : "change", refresh);
    });
    refresh();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
