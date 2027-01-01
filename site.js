// Shared header, footer and mobile bar. Change the phone number here
// (also update the JSON-LD and hero link in index.html).
(() => {
  const PHONE = '(202) 555-0123', TEL = 'tel:+12025550123';
  const home = /planner|case-study/.test(location.pathname) ? 'index.html' : '';
  const nav = [['services', 'Services'], ['work', 'Work'], ['reviews', 'Reviews'], ['about', 'About'], ['faq', 'FAQ']]
    .map(([id, t]) => `<li><a href="${home}#${id}">${t}</a></li>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `<header><nav class="wrap" aria-label="Main">
    <a class="logo" href="${home || '#top'}">Cruz Construction DC</a>
    <ul class="links">${nav}<li><a href="planner.html">Design Yours</a></li></ul>
    <a class="tel" href="${TEL}">${PHONE}</a><a class="btn" href="${home}#quote">Free Estimate</a></nav></header>`);
  addEventListener('DOMContentLoaded', () => {
    document.body.insertAdjacentHTML('beforeend', `<footer><div class="wrap">
      <p><strong>Cruz Construction DC</strong></p>
      <p>Based in Washington, DC. Also serving Maryland and Northern Virginia.</p>
      <p><a href="${TEL}">${PHONE}</a></p>
      <p>Licenses: DC [add #], MHIC [add #], Virginia DPOR [add #]. Insurance and bonding: [add details].</p>
      <p>© ${new Date().getFullYear()} Cruz Construction DC. Owned &amp; operated by Brian Cruz.</p></div></footer>
      <div class="mbar"><a class="btn alt" href="${TEL}">Call Now</a><a class="btn" href="${home}#quote">Free Quote</a></div>`);
  });
})();
