// FeeVault – Interactive Savings Planner (Principal Only, Zero Interest)
(function () {
  var m = document.getElementById('monthly');
  var n = document.getElementById('months');
  var k = document.getElementById('kids');
  if (!m || !n || !k) return;

  var monthlyVal = document.getElementById('monthlyVal');
  var monthsVal = document.getElementById('monthsVal');
  var kidsVal = document.getElementById('kidsVal');
  var totalOut = document.getElementById('totalOut');
  var principalOut = document.getElementById('principalOut');
  var durationOut = document.getElementById('durationOut');
  var perKidOut = document.getElementById('perKidOut');
  var loanSavingsTip = document.getElementById('loanSavingsTip');

  var fmt = function (val) {
    return '₹' + Math.round(Number(val)).toLocaleString('en-IN');
  };

  function calculate() {
    var monthly = parseFloat(m.value) || 0;
    var months = parseInt(n.value, 10) || 1;
    var kids = parseInt(k.value, 10) || 1;

    // Display slider values
    if (monthlyVal) monthlyVal.textContent = fmt(monthly) + ' / child';
    if (monthsVal) monthsVal.textContent = months + (months === 1 ? ' month' : ' months');
    if (kidsVal) kidsVal.textContent = kids + (kids === 1 ? ' child' : ' children');

    // Pure principal calculation only (no interest)
    var principalPerKid = monthly * months;
    var totalAllKids = principalPerKid * kids;

    if (totalOut) totalOut.textContent = fmt(totalAllKids);
    if (principalOut) principalOut.textContent = fmt(totalAllKids);
    if (durationOut) durationOut.textContent = months + (months === 1 ? ' month' : ' months');
    if (perKidOut) {
      perKidOut.textContent = fmt(principalPerKid) + ' per child saved and ready before school opens';
    }
    if (loanSavingsTip) {
      loanSavingsTip.textContent = '💡 Save ' + fmt(totalAllKids) + ' steadily with zero debt and earn 100 coins per person when you refer friends!';
    }
  }

  [m, n, k].forEach(function (el) {
    el.addEventListener('input', calculate);
  });

  // Preset Chips handling
  var presetChips = document.querySelectorAll('.preset-chip');
  presetChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      presetChips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      var val = chip.getAttribute('data-value');
      if (val) {
        m.value = val;
        calculate();
      }
    });
  });

  calculate();
})();
