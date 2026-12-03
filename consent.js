(function () {
  var GA_ID = 'G-WNB1D97BB4';
  var KEY = 'mb-consent';

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var loaded = false;
  function loadGA() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function clearGA() {
    window['ga-disable-' + GA_ID] = true;
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0) {
        ['', '; domain=.' + host, '; domain=' + location.hostname].forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  var css =
    '#mbc{position:fixed;left:16px;right:16px;bottom:16px;z-index:90;max-width:400px;box-sizing:border-box;padding:16px 18px;' +
    'background:#161333;color:#f4f2ff;border:1px solid #3b3260;border-radius:16px;' +
    'font:15px/1.5 "Onest",system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.4)}' +
    '#mbc p{margin:0 0 12px}#mbc a{color:#c9b3ff}' +
    '#mbc .b{display:flex;gap:10px;flex-wrap:wrap}' +
    '#mbc button{font:inherit;font-weight:600;cursor:pointer;border-radius:999px;padding:9px 18px;min-height:44px}' +
    '#mbc .y{background:#ffd23f;color:#0d0b1e;border:0}' +
    '#mbc .n{background:transparent;color:#f4f2ff;border:1px solid #3b3260}' +
    '#mbc button:focus-visible{outline:2px solid #7c5cf0;outline-offset:2px}' +
    '@media (min-width:700px){#mbc{right:auto}}';

  function show() {
    if (document.getElementById('mbc')) return;
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);
    var box = document.createElement('div');
    box.id = 'mbc';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Cookie choice');
    box.innerHTML =
      '<p>Can I use analytics cookies to see how visitors use this site? No ads, and nothing is sold. ' +
      '<a href="/privacy#cookies">Details</a></p>' +
      '<div class="b"><button type="button" class="y">Accept</button><button type="button" class="n">Decline</button></div>';
    box.querySelector('.y').onclick = function () { set('yes'); box.remove(); loadGA(); };
    box.querySelector('.n').onclick = function () { set('no'); box.remove(); clearGA(); };
    document.body.appendChild(box);
  }

  window.mbCookieSettings = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    show();
    var b = document.querySelector('#mbc .y');
    if (b) b.focus();
  };

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (t) { e.preventDefault(); window.mbCookieSettings(); }
  });

  var c = get();
  if (c === 'yes') loadGA();
  else if (c !== 'no') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(show, 1500); });
    else setTimeout(show, 1500);
  }
})();
