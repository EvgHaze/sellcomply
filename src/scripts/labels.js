/**
 * GPSR label generator — client side. Nothing typed here leaves the browser.
 */
const DATA = JSON.parse(document.getElementById('label-data').textContent);

const $ = (id) => document.getElementById(id);

const state = { langs: ['de', 'fr'] };

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

function val(id) {
  const node = $(id);
  return node ? String(node.value || '').trim() : '';
}

function lines(...xs) {
  return xs.filter(Boolean).join('\n');
}

function phrases(code) {
  return DATA.langs.find((l) => l.code === code);
}

function selectedWarnings(code) {
  const l = phrases(code);
  const out = [];
  document.querySelectorAll('input[name="warning"]:checked').forEach((i) => {
    const text = l && l.warnings ? l.warnings[i.value] : null;
    if (text) out.push(text);
  });
  const custom = val('custom-warning');
  if (custom) out.push(custom);
  return out;
}

function labelHtml(code) {
  const l = phrases(code);
  if (!l) return '';
  const mfr = lines(val('mfr-name'), val('mfr-address'), val('mfr-email'));
  const rp = lines(val('rp-name'), val('rp-address'), val('rp-email'));
  const product = lines(
    val('product-name'),
    val('product-model') ? 'Model / type: ' + val('product-model') : '',
    val('product-batch') ? l.batch + ': ' + val('product-batch') : '',
  );
  const warns = selectedWarnings(code);
  const madeIn = val('made-in');

  return `
    <article class="label" lang="${code}">
      <div class="label-head">
        <span class="label-brand">${esc(val('brand') || 'PRODUCT LABEL')}</span>
        <span class="label-lang">${esc(l.native)}</span>
      </div>
      <div class="label-row">
        <span class="label-key">${esc(l.manufacturer)}</span>
        <span class="label-val">${esc(mfr || '—')}</span>
      </div>
      ${
        rp
          ? `<div class="label-row">
               <span class="label-key">${esc(l.responsible)}</span>
               <span class="label-val">${esc(rp)}</span>
             </div>`
          : ''
      }
      <div class="label-row">
        <span class="label-key">${esc(l.product)}</span>
        <span class="label-val">${esc(product || '—')}${madeIn ? '<br />Made in ' + esc(madeIn) : ''}</span>
      </div>
      ${
        warns.length
          ? `<div class="label-row">
               <span class="label-key">${esc(l.safety)}</span>
               <span class="label-val label-warn">${warns.map((w) => esc(w)).join('<br />')}</span>
             </div>`
          : ''
      }
    </article>`;
}

function listingText() {
  const out = [];
  out.push('Manufacturer: ' + lines(val('mfr-name'), val('mfr-address'), val('mfr-email')).replace(/\n/g, ', '));
  const rp = lines(val('rp-name'), val('rp-address'), val('rp-email')).replace(/\n/g, ', ');
  if (rp) out.push('EU responsible person: ' + rp);
  out.push(
    'Product: ' +
      (lines(val('product-name'), val('product-model')).replace(/\n/g, ' · ') || '—') +
      (val('product-batch') ? ' · Batch ' + val('product-batch') : ''),
  );
  for (const code of state.langs) {
    const l = phrases(code);
    if (!l) continue;
    const w = selectedWarnings(code);
    if (w.length) out.push('Safety information (' + l.native + '): ' + w.join(' '));
  }
  return out.join('\n');
}

function render() {
  $('labels').innerHTML = state.langs.map(labelHtml).join('') || '<p class="muted">Select at least one language.</p>';
  $('listing-out').value = listingText();
  $('lang-count').textContent = String(state.langs.length);
  $('label-count').textContent = String(state.langs.length);
}

function init() {
  document.querySelectorAll('input[name="lang"]').forEach((i) => {
    i.addEventListener('change', () => {
      state.langs = [...document.querySelectorAll('input[name="lang"]:checked')].map((x) => x.value);
      if (!state.langs.length) state.langs = ['en'];
      render();
    });
  });
  document.querySelectorAll('input[type="text"], input[type="email"], textarea').forEach((i) => {
    i.addEventListener('input', render);
  });
  document.querySelectorAll('input[name="warning"]').forEach((i) => i.addEventListener('change', render));

  $('print-btn') && $('print-btn').addEventListener('click', () => window.print());
  $('copy-btn') &&
    $('copy-btn').addEventListener('click', async () => {
      const btn = $('copy-btn');
      const area = $('listing-out');
      try {
        await navigator.clipboard.writeText(area.value);
        const old = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => (btn.textContent = old), 1600);
      } catch {
        area.select();
      }
    });

  render();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
