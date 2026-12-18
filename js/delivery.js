(function () {
  'use strict';

  const limits = {
    shirts: [0, 9999], crates: [0, 9999], bmats: [0, 999999], slots: [1, 15]
  };
  function valid(name, value) {
    const [min, max] = limits[name];
    return Number.isInteger(value) && value >= min && value <= max;
  }

  // Standard Factory recipe and general-purpose trucks, Foxhole 1.68.
  function plan(input) {
    for (const name of Object.keys(limits)) {
      if (!input || !valid(name, input[name])) throw new RangeError('Invalid ' + name);
    }
    const { shirts, crates, bmats, slots } = input;
    const send = Math.ceil(shirts / 10);
    const extra = send * 10 - shirts;
    const make = Math.max(0, send - crates);
    const orders = Math.ceil(make / 4);
    const cost = make * 80;
    const refine = Math.max(0, cost - bmats);
    const salvage = refine * 2;
    const rawLoads = Math.ceil(salvage / (100 * slots));
    const materialLoads = Math.ceil(refine / (100 * slots));
    const deliveryLoads = Math.ceil(send / slots);
    return { send, extra, make, orders, cost, refine, salvage, rawLoads, materialLoads, deliveryLoads };
  }

  function pack(total, capacity) {
    const full = Math.floor(total / capacity);
    const last = total % capacity;
    if (!full) return last ? String(last) : 'skip';
    return (full === 1 ? String(capacity) : full.toLocaleString('en-US') + ' × ' + capacity.toLocaleString('en-US')) +
      (last ? ' + ' + last.toLocaleString('en-US') : '');
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { plan, pack };
  if (typeof document === 'undefined') return;
  const form = document.getElementById('delivery-form');
  if (!form) return;
  const error = document.getElementById('delivery-error');
  const result = document.getElementById('delivery-result');
  const print = document.getElementById('delivery-print');
  const checks = document.getElementById('delivery-steps');

  function update(focus) {
    const data = {};
    let first;
    for (const name of Object.keys(limits)) {
      const field = form.elements.namedItem(name);
      const raw = field.value.trim();
      data[name] = /^\d+$/.test(raw) ? Number(raw) : NaN;
      const ok = valid(name, data[name]);
      field.setAttribute('aria-invalid', String(!ok));
      if (!ok && !first) first = field;
    }
    result.hidden = !!first;
    print.disabled = !!first;
    error.hidden = !first;
    checks.disabled = !!first;
    if (first) {
      const [min, max] = limits[first.name];
      error.textContent = first.labels[0].textContent.trim() + ' needs a whole number from ' + min + ' to ' + max + '.';
      if (focus) first.focus();
      return;
    }
    const values = plan(data);
    const manifest = document.getElementById('delivery-manifest');
    if (manifest) {
      manifest.hidden = !values.send;
      manifest.textContent = 'Salvage: ' + pack(values.salvage, data.slots * 100) +
        ' · Loose Bmats: ' + pack(values.refine, data.slots * 100) +
        ' · Medical orders (crates): ' + pack(values.make, 4) +
        ' · Base runs (crates): ' + pack(values.send, data.slots);
    }
    const fmt = n => n.toLocaleString('en-US');
    for (const el of result.querySelectorAll('[data-result]')) {
      el.textContent = fmt(values[el.dataset.result]);
    }
    document.getElementById('delivery-summary').textContent =
      !values.send ? 'No shirts requested. No transport needed.' :
      !values.make ? 'Use the crates already at dispatch. Skip production.' :
      !values.refine ? 'Use the Bmats on site. Skip the Salvage and Refinery legs.' :
      'Refine the shortfall, then collect each Medical order before starting the next.';
    document.getElementById('delivery-note').textContent =
      fmt(data.shirts) + ' shirts requested · ' + fmt(data.crates) + ' crates ready · ' +
      fmt(data.bmats) + ' Bmats on site · ' + fmt(data.slots) + ' free slots';
  }

  function startOver() {
    for (const el of checks.querySelectorAll('input')) el.checked = false;
    update(false);
  }
  form.addEventListener('input', startOver);
  form.addEventListener('reset', () => setTimeout(startOver, 0));
  form.addEventListener('submit', e => { e.preventDefault(); update(true); });
  print.addEventListener('click', () => window.print());
  update(false);
  form.hidden = false;
}());
