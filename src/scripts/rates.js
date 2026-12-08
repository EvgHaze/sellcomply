/**
 * Live conversion for the crypto rail, all from one CORS-friendly endpoint.
 * Best-effort: if the API is unreachable the static "equivalent of €39" stays.
 */
const PRICE_EUR = 39;

async function init() {
  const ethEls = [...document.querySelectorAll('[data-rate="eth"]')];
  const stableEls = [...document.querySelectorAll('[data-rate="stable"]')];
  if (!ethEls.length && !stableEls.length) return;

  try {
    const res = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=ethereum,tether,usd-coin&vs_currencies=eur',
      { headers: { Accept: 'application/json' } },
    );
    if (!res.ok) return;
    const data = await res.json();

    const ethEur = data?.ethereum?.eur;
    const stableEur = data?.['usd-coin']?.eur ?? data?.tether?.eur;

    if (ethEur) {
      const eth = (PRICE_EUR / ethEur).toFixed(5);
      ethEls.forEach((el) => (el.textContent = `≈ ${eth} ETH`));
    }
    if (stableEur) {
      const stable = Math.ceil(PRICE_EUR / stableEur);
      stableEls.forEach((el) => (el.textContent = `≈ ${stable} USDC / USDT`));
    }
    document.querySelectorAll('[data-rate-note]').forEach((el) => {
      el.textContent =
        'Indicative amount from CoinGecko, fetched just now. Send at least the equivalent of €39 in the asset you use.';
    });
  } catch {
    /* keep the static fallback */
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
