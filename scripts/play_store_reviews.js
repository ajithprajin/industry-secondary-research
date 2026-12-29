// Reads recent written reviews from a Google Play app page, using a browser tool that can run JavaScript.
//
// 1. Open https://play.google.com/store/apps/details?id=<package>&hl=en&gl=<COUNTRY>
// 2. Run COLLECT. It takes about 40 seconds.
// 3. Run SHOW with the first day you want. It returns a one-line count and replaces the page
//    with the review text (your copy of the page only), so a "get page text" tool can read it all.
//    Reading through the script's return value usually gets cut off at about 1,000 characters.
//
// Play's class names (.RHo1pe card, .h3YV2d text, .bp9Aid date) worked in December 2026.
// If the count is 0, inspect a review card and update them.

// ===== COLLECT =====
window.__run = (async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  await sleep(1500);
  [...document.querySelectorAll('button,span')].find(b => /See all reviews/i.test(b.innerText))?.click(); await sleep(2500);
  [...document.querySelectorAll('[role=dialog] div')].find(b => /^Most relevant$/.test(b.innerText?.trim()))?.click(); await sleep(1000);
  [...document.querySelectorAll('span')].find(b => /^Newest$/.test(b.innerText?.trim()))?.click(); await sleep(2500);
  const dlg = document.querySelector('[role=dialog]');
  const sc = [...dlg.querySelectorAll('div')].find(d => d.scrollHeight > d.clientHeight + 50 && getComputedStyle(d).overflowY != 'visible');
  for (let i = 0; i < 45; i++) { sc.scrollTop = sc.scrollHeight; await sleep(600); if (dlg.querySelectorAll('.RHo1pe').length >= 400) break; }
  window.__revs = [...dlg.querySelectorAll('.RHo1pe')].map(r => ({
    s: +((r.querySelector('[role=img]')?.getAttribute('aria-label') || '').match(/Rated (\d)/) || [])[1],
    d: r.querySelector('.bp9Aid')?.innerText, t: r.querySelector('.h3YV2d')?.innerText || '' }));
})().catch(e => window.__err = String(e));
await new Promise(r => setTimeout(r, 38000));
'collected ' + window.__revs?.length + ' ' + (window.__err || '');

// ===== SHOW ===== (set FROM to the first day of the window)
{
  const FROM = '2026-10-01', LOW = 110, HIGH = 20;
  // Signs that someone is working around the product. Extend for the industry.
  const W = /(instead|another (app|account|number|phone)|other (app|upi)|switch|bank app|cash|uninstall|re-?install|screenshot|manually|every time|have to|had to|workaround|so i |now i |i use|only use|just use|wife|father|mother|parents|friend|second|split|email|twitter)/i;
  const title = document.querySelector('h1')?.innerText;
  const rating = (document.body.innerText.match(/(\d\.\d)\s*star?[\s\S]{0,40}reviews/) || [''])[0].replace(/\n/g, ' ');
  const all = window.__revs, seen = new Set();
  const inWindow = all.filter(r => new Date(r.d) >= new Date(FROM));
  const stars = {}; inWindow.forEach(r => stars[r.s] = (stars[r.s] || 0) + 1);
  const L = inWindow.filter(r => r.t.length > 45 && !seen.has(r.t) && seen.add(r.t)).sort((a, b) => new Date(b.d) - new Date(a.d));
  const line = r => r.s + '* ' + r.d + ': ' + r.t.slice(0, 260).replace(/\s+/g, ' ');
  const low = L.filter(r => r.s <= 3), high = L.filter(r => r.s > 3 && W.test(r.t));
  // Every low review shown, workaround-like ones first, so nothing useful is lost to the cap.
  const picked = [...low.filter(r => W.test(r.t)), ...low.filter(r => !W.test(r.t))].slice(0, LOW);
  const a = document.createElement('article');
  a.innerText = ['LOW', ...picked.map(line), 'HIGH', ...high.slice(0, HIGH).map(line)].join('\n');
  document.body.replaceChildren(a);
  [title, rating, 'collected ' + all.length, 'since ' + FROM + ': ' + inWindow.length, 'stars ' + JSON.stringify(stars),
    'low ' + low.length + ', shown ' + picked.length, 'oldest shown ' + L.at(-1)?.d].join(' | ');
}
