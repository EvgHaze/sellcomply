/**
 * Compliance checker — runs entirely in the browser.
 * Data is injected by checker.astro as JSON.
 */

const el = (id) => document.getElementById(id);
const DATA = JSON.parse(el('checker-data').textContent);

const state = {
  countries: ['DE', 'FR'],
  category: 'electronics',
  base: 'eu', // 'eu' | 'non-eu'
  role: 'brand', // 'brand' | 'importer' | 'reseller'
  channels: ['amazon'],
};

/* ---------- state <-> url ---------- */
function readUrl() {
  const p = new URLSearchParams(location.search);
  const c = p.get('c');
  if (c) {
    const codes = c.split(',').filter((x) => DATA.countries.some((k) => k.code === x));
    if (codes.length) state.countries = codes;
  }
  const cat = p.get('cat');
  if (cat && DATA.categories.some((k) => k.id === cat)) state.category = cat;
  const b = p.get('base');
  if (b === 'eu' || b === 'non-eu') state.base = b;
  const r = p.get('role');
  if (r) state.role = r;
  const ch = p.get('ch');
  if (ch) state.channels = ch.split(',');
}

function writeUrl() {
  const p = new URLSearchParams();
  p.set('c', state.countries.join(','));
  p.set('cat', state.category);
  p.set('base', state.base);
  p.set('role', state.role);
  p.set('ch', state.channels.join(','));
  history.replaceState(null, '', `${location.pathname}?${p.toString()}`);
}

/* ---------- helpers ---------- */
const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

const flagOf = (code) => DATA.countries.find((c) => c.code === code)?.flag ?? '';

function estimate(country, schemes) {
  // Indicative only: ranges observed across EU schemes for a small seller.
  let lo = 0;
  let hi = 0;
  if (schemes.includes('packaging')) { lo += 40; hi += 250; }
  if (schemes.includes('weee')) { lo += 80; hi += 450; }
  if (schemes.includes('batteries')) { lo += 40; hi += 250; }
  if (schemes.includes('textiles')) { lo += 50; hi += 300; }
  return { lo, hi };
}

/* ---------- core model ---------- */
function build() {
  const cat = DATA.categories.find((c) => c.id === state.category);
  const countries = state.countries
    .map((code) => DATA.countries.find((c) => c.code === code))
    .filter(Boolean);

  const blockers = [];
  const actions = [];

  if (state.base === 'non-eu') {
    blockers.push({
      title: 'No EU responsible person',
      text:
        'A product covered by the GPSR cannot be placed on the EU market unless an economic operator established in the EU is named as the responsible person (GPSR, Article 16(1)). Amazon, eBay, OTTO and most EU marketplaces reject listings without one.',
      fix: 'Appoint an EU-established responsible person — an importer, an authorised representative, or a fulfilment service provider — and put their name, postal address and email on the product, its packaging or an accompanying document (Article 16(3)).',
    });
  }

  const schemesByCountry = countries.map((c) => {
    const schemes = [];
    schemes.push('packaging');
    if (cat.weee) schemes.push('weee');
    if (cat.batteries) schemes.push('batteries');
    if (cat.textiles && c.textiles?.required) schemes.push('textiles');
    return { country: c, schemes };
  });

  const registrationCount = schemesByCountry.reduce((n, x) => n + x.schemes.length, 0);
  const cost = schemesByCountry.reduce(
    (acc, x) => {
      const e = estimate(x.country, x.schemes);
      return { lo: acc.lo + e.lo, hi: acc.hi + e.hi };
    },
    { lo: 0, hi: 0 },
  );

  return { cat, countries, schemesByCountry, blockers, actions, registrationCount, cost };
}

/* ---------- render ---------- */
function schemeCard(country, schemeId) {
  const s = DATA.schemes.find((x) => x.id === schemeId);
  const info = country[schemeId];
  if (!info) return '';
  const link = info.url
    ? `<a href="${esc(info.url)}" target="_blank" rel="noopener nofollow">Official register ↗</a>`
    : '';
  return `
    <div class="obligation">
      <h4>${esc(s.name)} <span class="tag">${esc(info.idLabel || 'Registration')}</span></h4>
      <p>${esc(s.short)}</p>
      <dl class="kv" style="font-size:.9rem">
        <dt>Register with</dt><dd>${esc(info.register || '—')}${info.url ? ` · ${link}` : ''}</dd>
        ${info.authority ? `<dt>Authority</dt><dd>${esc(info.authority)}</dd>` : ''}
        ${info.notes ? `<dt>Watch out</dt><dd>${esc(info.notes)}</dd>` : ''}
      </dl>
    </div>`;
}

function render(scroll = true) {
  const m = build();
  const out = el('result');

  const countryCards = m.schemesByCountry
    .map(({ country, schemes }) => {
      const est = estimate(country, schemes);
      const cards = schemes.map((s) => schemeCard(country, s)).join('');
      return `
        <div class="country-block">
          <div class="country-head">
            <h3><span class="flag">${country.flag}</span> ${esc(country.name)}</h3>
            <span class="muted-sm">${schemes.length} registration${schemes.length === 1 ? '' : 's'} · est. €${est.lo}–${est.hi}/yr</span>
          </div>
          ${cards}
          <p class="muted-sm">Details on the <a href="${DATA.base}epr/${country.slug}/">${esc(country.name)} EPR page</a>.</p>
        </div>`;
    })
    .join('');

  const gpsrRows = [];
  gpsrRows.push({
    t: 'Manufacturer identity on the offer',
    d: 'Name, registered trade name or trade mark, postal address and email of the manufacturer (GPSR Article 19(a)).',
  });
  if (state.base === 'non-eu') {
    gpsrRows.push({
      t: 'EU responsible person on the offer',
      d: 'Name, postal and electronic address of the EU responsible person, shown next to the product (Article 19(b)).',
    });
  }
  gpsrRows.push({
    t: 'Product identification',
    d: 'A picture, the type and any other identifier (model, batch, serial) that lets a consumer and an authority identify the product (Article 19(c)).',
  });
  gpsrRows.push({
    t: 'Warnings in the local language',
    d: 'Every warning and safety instruction must be in a language consumers understand in the destination country — German for Germany, French for France, and so on (Article 19(d)).',
  });
  gpsrRows.push({
    t: 'Risk assessment on file',
    d: 'Manufacturers must carry out and keep an internal risk analysis before placing the product on the market (Article 9), and keep technical documentation for 10 years (Article 10).',
  });

  const scoreItems = [
    ...(state.base === 'non-eu'
      ? [{ id: 'rp', w: 30, label: 'EU responsible person appointed and named on the product' }]
      : []),
    { id: 'epr', w: 35, label: 'EPR registrations issued for the selected markets' },
    { id: 'labels', w: 20, label: 'Label and listing text in each destination language' },
    { id: 'risk', w: 15, label: 'Risk assessment and technical file on record' },
  ];
  const scoreHtml = `
        <div class="score-card">
          <div class="score-top">
            <div>
              <div class="score-kicker">Readiness</div>
              <div class="score-line"><span id="score-num">0</span><span class="score-pct">%</span></div>
              <div id="score-label" class="score-label">Tick what you already have</div>
            </div>
            <div class="score-bar"><span id="score-fill"></span></div>
          </div>
          <div class="score-checks">
            ${scoreItems.map((it) => `<label class="score-check"><input type="checkbox" data-w="${it.w}" /> <span>${esc(it.label)}</span></label>`).join('')}
          </div>
        </div>`;

  out.innerHTML = `
    <div class="result-box" id="report">
      <div class="result-head">
        <div class="result-kicker">Your result</div>
        <h2 style="margin:.2em 0 .3em">${m.registrationCount} EPR registration${m.registrationCount === 1 ? '' : 's'} across ${m.countries.length} market${m.countries.length === 1 ? '' : 's'}</h2>
        <p style="margin:0;color:var(--muted)">
          ${state.base === 'non-eu' ? '<strong>1 blocking issue</strong> before you can list — no EU responsible person. ' : ''}
          Estimated annual cost of the registrations below: <strong>€${m.cost.lo}–${m.cost.hi}</strong> for a small seller.
        </p>
      </div>
      <div class="result-body">
        ${scoreHtml}
        ${
          m.blockers.length
            ? `<div class="callout warn"><strong>Fix this first.</strong> ${esc(m.blockers[0].text)}<br><br><strong>How:</strong> ${esc(m.blockers[0].fix)}</div>`
            : `<div class="callout"><strong>No structural blocker found.</strong> You are established in the EU, so the responsible-person requirement under Article 16 is already satisfied by your own company. The remaining work is registration and labelling.</div>`
        }

        <h3 style="margin-top:28px">1. GPSR — what every listing must show</h3>
        <div class="obligation">
          <p style="margin-bottom:10px">The General Product Safety Regulation (EU) 2023/988 has applied since 13 December 2024 and covers every consumer product sold in the EU, including second-hand and marketplace sales.</p>
          <ul class="check-list">
            ${gpsrRows.map((r) => `<li><strong>${esc(r.t)}</strong><br><span class="muted-sm">${esc(r.d)}</span></li>`).join('')}
          </ul>
        </div>

        <h3 style="margin-top:28px">2. EPR — register per country</h3>
        <p>You are the producer in each market where you first make the product available — including when you ship direct to a consumer from outside the EU. Since 12 August 2026 marketplaces must check your registration before allowing a listing (PPWR, Article 45).</p>
        ${countryCards}

        ${
          m.cat.extra.length
            ? `<h3 style="margin-top:28px">3. Product-specific rules for ${esc(m.cat.name.toLowerCase())}</h3>
               <div class="grid grid-2">
                 ${m.cat.extra
                   .map(
                     (x) => `<div class="card" style="box-shadow:none"><h4 style="margin-bottom:6px">${esc(x.label)}</h4><p style="margin:0;font-size:.93rem">${esc(x.detail)}</p></div>`,
                   )
                   .join('')}
               </div>`
            : ''
        }

        <h3 style="margin-top:28px">4. Do this next</h3>
        <ol class="steps">
          <li><div><strong>Generate your label and listing text.</strong> The free generator produces the Article 16(3) and 19 blocks in the languages of the countries you selected. <a href="${DATA.base}gpsr/label-generator/">Open the label generator →</a></div></li>
          <li><div><strong>Collect the registration numbers.</strong> Each register issues a number in a different format; marketplaces validate the format, not just the presence. <a href="${DATA.base}pack/">The compliance pack has the per-country walkthrough</a>.</div></li>
          <li><div><strong>File the risk assessment.</strong> One page per product, dated and signed, kept with the technical file for 10 years.</div></li>
          <li><div><strong>Re-check before each new market.</strong> Adding a country means adding registrations, not just a translation.</div></li>
        </ol>

        <div class="no-print" style="margin-top:26px;display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn btn-ghost" id="print-btn" type="button">Print / save as PDF</button>
          <button class="btn btn-ghost" id="copy-link" type="button">Copy link to this result</button>
          <a class="btn btn-primary" href="${DATA.base}pack/">Get the full compliance pack</a>
        </div>
        <p class="disclaimer">This report is generated from the information you entered and from public sources checked on 8 December 2026. It is not legal advice. Register formats, fees and scheme operators change — always confirm on the official register before paying.</p>
      </div>
    </div>`;

  const updateScore = () => {
    const boxes = [...out.querySelectorAll('.score-check input')];
    const total = boxes.reduce((sum, b) => sum + Number(b.dataset.w), 0) || 1;
    const got = boxes.filter((b) => b.checked).reduce((sum, b) => sum + Number(b.dataset.w), 0);
    const pct = Math.round((got / total) * 100);
    out.querySelector('#score-num').textContent = String(pct);
    out.querySelector('#score-fill').style.width = pct + '%';
    out.querySelector('#score-label').textContent =
      pct >= 100
        ? 'Ready to list in all selected markets'
        : pct >= 60
          ? 'Partly ready — close the remaining items before the next listing'
          : pct >= 30
            ? 'Early stage — start with the EU responsible person'
            : 'Not ready — nothing is in place yet';
  };
  out.querySelectorAll('.score-check input').forEach((b) => b.addEventListener('change', updateScore));
  updateScore();

  el('print-btn')?.addEventListener('click', () => window.print());
  el('copy-link')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    const original = btn.textContent;
    try {
      await navigator.clipboard.writeText(location.href);
      btn.textContent = 'Link copied';
    } catch {
      btn.textContent = location.href;
    }
    setTimeout(() => (btn.textContent = original), 2000);
  });
  if (scroll) out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  writeUrl();
}

/* ---------- form wiring ---------- */
function syncForm() {
  document.querySelectorAll('input[name="country"]').forEach((i) => {
    i.checked = state.countries.includes(i.value);
  });
  document.querySelectorAll('input[name="category"]').forEach((i) => {
    i.checked = i.value === state.category;
  });
  document.querySelectorAll('input[name="base"]').forEach((i) => {
    i.checked = i.value === state.base;
  });
  document.querySelectorAll('input[name="role"]').forEach((i) => {
    i.checked = i.value === state.role;
  });
  document.querySelectorAll('input[name="channel"]').forEach((i) => {
    i.checked = state.channels.includes(i.value);
  });
  el('country-count').textContent = String(state.countries.length);
}

function init() {
  readUrl();
  syncForm();

  document.querySelectorAll('input[name="country"]').forEach((i) =>
    i.addEventListener('change', () => {
      state.countries = [...document.querySelectorAll('input[name="country"]:checked')].map((x) => x.value);
      if (!state.countries.length) state.countries = ['DE'];
      syncForm();
      render();
    }),
  );
  document.querySelectorAll('input[name="category"]').forEach((i) =>
    i.addEventListener('change', () => {
      if (i.checked) state.category = i.value;
      render();
    }),
  );
  document.querySelectorAll('input[name="base"]').forEach((i) =>
    i.addEventListener('change', () => {
      if (i.checked) state.base = i.value;
      render();
    }),
  );
  document.querySelectorAll('input[name="role"]').forEach((i) =>
    i.addEventListener('change', () => {
      if (i.checked) state.role = i.value;
      render();
    }),
  );
  document.querySelectorAll('input[name="channel"]').forEach((i) =>
    i.addEventListener('change', () => {
      state.channels = [...document.querySelectorAll('input[name="channel"]:checked')].map((x) => x.value);
      render();
    }),
  );

  el('select-all')?.addEventListener('click', () => {
    state.countries = DATA.countries.filter((c) => c.tier === 1).map((c) => c.code);
    syncForm();
    render();
  });
  el('clear-all')?.addEventListener('click', () => {
    state.countries = ['DE'];
    syncForm();
    render();
  });

  render(false);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
