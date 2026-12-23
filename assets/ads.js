/* Google ads. A page has this file only when content/ads.json holds an AdSense account (see tools/ads.js), so without one nothing here runs.
   Rules: an ad comes after the answer, never next to a button, and its space is kept from the start so the page never jumps.
   The address of a page is cleaned of typed numbers before Google's file is loaded, and nothing that a visitor types is passed on. */
(() => {
  const me = document.currentScript, { client, tool, guide, end, privacy } = me.dataset, TEST = client === 'preview', main = document.querySelector('#main'), QUIET = /\/(debt-order|card)\/$/;
  const box = (slot) => {
    const a = document.createElement('aside'); a.className = 'ad'; a.setAttribute('aria-label', 'Advertisement');
    a.innerHTML = `<p>Advertisement</p>${TEST ? '<div class="ad-test">An ad will be here</div>' : '<ins class="adsbygoogle"></ins>'}`;
    if (!TEST) Object.assign(a.lastChild.dataset, { adClient: client, adSlot: slot });
    return a;
  };
  function place() {
    if (main.querySelector('.ad') || QUIET.test(location.pathname)) return;
    const put = [], add = (el, where, slot) => { if (el && slot) { const a = box(slot); el[where](a); put.push(a); } };
    const notes = main.querySelector('.tool .notes'), read = main.querySelector('article.read');
    if (notes) add(notes, 'after', tool);
    if (read) {
      // Before the third heading: the short answer, the picture and two parts of the guide come first. Short guides get only one ad.
      const h = [...read.children].filter((x) => x.tagName === 'H2'); if (h.length > 2) add(h[2], 'before', guide);
      if (h.length > 4 || h.length < 3) add(read, 'append', end);
    }
    if (!put.length || TEST) return;
    if (/=/.test(location.hash)) history.replaceState(history.state, '', location.pathname);
    load(); for (const _ of put) (window.adsbygoogle = window.adsbygoogle || []).push({});
  }
  let loaded = false;
  function load() {
    if (loaded) return; loaded = true;
    const go = () => { const s = document.createElement('script'); s.async = true; s.crossOrigin = 'anonymous'; s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + client; document.head.append(s); };
    if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true }); // the page itself comes first
  }
  // The choice about ads can be changed at any time, from the bottom of the page or from the privacy policy.
  const choose = () => { const g = window.googlefc = window.googlefc || {}; g.callbackQueue = g.callbackQueue || []; load(); g.callbackQueue.push(() => g.showRevocationMessage()); };
  const button = document.querySelector('#ad-choices'); if (button) button.onclick = choose;
  const list = document.querySelector('footer nav div:last-child ul');
  if (list && !button) { const li = document.createElement('li'); li.innerHTML = `<a href="${privacy}#ad-choices">Privacy and cookie settings</a>`; li.firstChild.onclick = (e) => { if (TEST) return; e.preventDefault(); choose(); }; list.append(li); }
  addEventListener('ee:page', place); place();
})();
