// ===== 2027 GOAL BAR =====
// To update the goal bar on the website, change the two numbers below
// (raised = money raised so far this year, goal = this year's goal), then commit.
window.LHP_GOAL = { year: 2027, raised: 0, goal: 1500 };
// ==========================

(function () {
  var g = window.LHP_GOAL, pct = Math.max(0, Math.min(100, Math.round((g.raised / g.goal) * 100)));
  var money = function (n) { return '$' + n.toLocaleString('en-US'); };
  document.querySelectorAll('[data-goal]').forEach(function (el) {
    el.querySelector('[data-goal-text]').textContent = money(g.raised) + ' raised of our ' + money(g.goal) + ' goal';
    el.querySelector('[data-goal-year]').textContent = g.year + ' goal';
    el.querySelector('[data-goal-pct]').textContent = g.raised > 0 ? pct + '%' : 'Be one of our first donors this year';
    var bar = el.querySelector('[data-goal-fill]');
    bar.style.width = (g.raised > 0 ? Math.max(pct, 2) : 0) + '%';
    el.querySelector('[role="progressbar"]').setAttribute('aria-valuenow', pct);
    el.hidden = false;
  });
})();
