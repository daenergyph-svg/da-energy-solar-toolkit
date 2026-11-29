(function () {
  var RATE = 13;            // PHP per kWh, DASURECO
  var SUN = 3.5;            // conservative peak sun hours
  var DOD = 0.85;           // depth of discharge
  var PANEL_W = 620;        // watts
  var INVERTER_MARGIN = 1.25; // peak load + 25%

  var kwhEl = document.getElementById('kwh');
  var billEl = document.getElementById('bill');
  var nightEl = document.getElementById('nightPct');
  var nightOut = document.getElementById('nightPctOut');
  var resultsEl = document.getElementById('results');
  var addBtn = document.getElementById('addAppliance');
  var rowsEl = document.getElementById('applianceRows');

  function round5(n) { return Math.ceil(n / 5) * 5; }

  function fmt(n) { return n.toLocaleString('en-PH', { maximumFractionDigits: 1 }); }

  function appliancePeak() {
    var peak = 0;
    var rows = rowsEl.querySelectorAll('.appliance-row');
    rows.forEach(function (r) {
      var w = parseFloat(r.querySelector('.ap-w').value) || 0;
      var qty = parseFloat(r.querySelector('.ap-qty').value) || 0;
      var time = r.querySelector('.ap-time').value;
      if (time === 'night' || time === 'both') peak += w * qty;
    });
    return peak / 1000; // kW
  }

  function compute() {
    var kwh = parseFloat(kwhEl.value);
    if (!kwh && billEl.value) { kwh = parseFloat(billEl.value) / RATE; }

    if (!kwh || kwh <= 0) {
      resultsEl.innerHTML = '<p class="results-empty">Enter your monthly usage (or bill) to see an estimate.</p>';
      return;
    }

    var nightPct = parseInt(nightEl.value, 10) / 100;
    var daily = kwh / 30;
    var night = daily * nightPct;
    var day = daily * (1 - nightPct);

    var battery = night / DOD;
    var arrayKw = daily / SUN;
    var panels = Math.ceil((arrayKw * 1000) / PANEL_W);
    var peak = appliancePeak();
    var inverter = peak > 0 ? peak * INVERTER_MARGIN : null;

    var items = [
      ['Daily usage', fmt(daily) + ' kWh'],
      ['Day usage', fmt(day) + ' kWh'],
      ['Night usage', fmt(night) + ' kWh'],
      ['Battery (recommended)', round5(battery) + ' kWh'],
      ['Solar array', fmt(arrayKw) + ' kWp'],
      ['Panels (' + PANEL_W + 'W)', panels + ' pcs'],
    ];
    if (inverter) items.push(['Inverter (peak load + 25%)', fmt(inverter) + ' kW']);

    var html = items.map(function (it) {
      return '<div class="result-item"><span class="r-label">' + it[0] + '</span><span class="r-value">' + it[1] + '</span></div>';
    }).join('');
    if (!inverter) {
      html += '<p class="result-note">Add your appliances above to estimate the inverter size from your peak load.</p>';
    }
    html += '<p class="result-note">Estimate only, not a quotation. Final sizing comes from a site assessment and load analysis.</p>';
    resultsEl.innerHTML = html;
  }

  function addRow() {
    var row = document.createElement('div');
    row.className = 'appliance-row';
    row.innerHTML =
      '<input class="ap-name" type="text" placeholder="Appliance">' +
      '<input class="ap-w" type="number" min="0" placeholder="Watts">' +
      '<input class="ap-qty" type="number" min="0" value="1" placeholder="Qty">' +
      '<select class="ap-time"><option value="day">Day</option><option value="night">Night</option><option value="both">Both</option></select>' +
      '<button type="button" class="rm" aria-label="Remove">×</button>';
    row.querySelector('.rm').addEventListener('click', function () { row.remove(); compute(); });
    ['ap-w', 'ap-qty', 'ap-name'].forEach(function (c) {
      row.querySelector('.' + c).addEventListener('input', compute);
    });
    row.querySelector('.ap-time').addEventListener('change', compute);
    rowsEl.appendChild(row);
  }

  kwhEl.addEventListener('input', compute);
  billEl.addEventListener('input', compute);
  nightEl.addEventListener('input', function () {
    nightOut.textContent = nightEl.value + '%';
    compute();
  });
  addBtn.addEventListener('click', addRow);

  var copyBtn = document.getElementById('copyPrompt');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var t = document.getElementById('promptText').innerText;
      navigator.clipboard.writeText(t).then(function () {
        copyBtn.textContent = 'Copied!';
        setTimeout(function () { copyBtn.textContent = 'Copy prompt'; }, 1500);
      });
    });
  }
})();
