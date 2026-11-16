// FeeVault – Interactive Savings & Interest Calculator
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
  var interestOut = document.getElementById('interestOut');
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

    // Recurring deposit interest calculation at 6.8% p.a.
    var annualRate = 0.068;
    var principalPerKid = monthly * months;
    // Standard RD Interest formula: P * [n*(n+1) / 2] * (r / 12)
    var interestPerKid = monthly * (months * (months + 1) / 2) * (annualRate / 12);
    
    var totalPerKid = principalPerKid + interestPerKid;
    var totalAllKids = totalPerKid * kids;
    var totalPrincipal = principalPerKid * kids;
    var totalInterest = interestPerKid * kids;

    // Credit card / personal loan 15% interest avoidance
    var loanAvoided = totalPrincipal * 0.15 * (months / 12);

    if (totalOut) totalOut.textContent = fmt(totalAllKids);
    if (principalOut) principalOut.textContent = fmt(totalPrincipal);
    if (interestOut) interestOut.textContent = '+' + fmt(totalInterest);
    if (perKidOut) {
      perKidOut.textContent = fmt(totalPerKid) + ' per child (' + fmt(principalPerKid) + ' saved + ' + fmt(interestPerKid) + ' interest)';
    }
    if (loanSavingsTip) {
      loanSavingsTip.textContent = '💡 You earn ' + fmt(totalInterest) + ' in escrow yield and avoid ~' + fmt(loanAvoided) + ' in high-interest emergency loan fees!';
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
