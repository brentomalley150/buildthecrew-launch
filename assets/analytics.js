/*
 * Website analytics for buildthecrew.com (Mixpanel project "buildthecrew.com",
 * separate from the app's project so website visitors don't mix into app data).
 *
 * Deliberately small:
 *   - "Page viewed" once per page load, with the page's name
 *   - "Get the app tapped" when someone taps an App Store or Google Play link
 * Visitors stay anonymous: no identify(), no IP-based location, no automatic
 * click capture, no session replay. Mixpanel keeps an anonymous visitor id in
 * localStorage and records utm_ tags and the referring site.
 *
 * The project token is meant to be public: it can only send events, not read
 * them. Loaded after the Mixpanel library (both with defer, in this order).
 */
(function () {
  var TOKEN = 'f07a563c25e4c410c644ecd7cf62e341';
  var mp = window.mixpanel;
  if (!mp || typeof mp.init !== 'function') return;

  try {
    mp.init(TOKEN, {
      ip: false,
      persistence: 'localStorage',
      autocapture: false,
      record_sessions_percent: 0,
      track_pageview: false,
    });
  } catch (e) {
    return;
  }

  // A stable, readable name for each page.
  var path = location.pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
  var NAMES = {
    '/': 'Home',
    '/support': 'Support',
    '/delete-account': 'Delete account',
    '/privacy-policy/': 'Privacy policy',
    '/terms-of-service/': 'Terms of service',
    '/p/PCS26/': 'PCS26 pilot',
    '/p/home-preview/': 'Home header feedback',
    '/p/home-v2/': 'Home (v2 draft)',
  };
  var page = NAMES[path] || path;

  mp.track('Page viewed', { page: page, path: location.pathname });

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var store = /apps\.apple\.com/.test(href) ? 'App Store'
      : /play\.google\.com/.test(href) ? 'Google Play' : null;
    if (!store) return;
    mp.track('Get the app tapped', {
      page: page,
      store: store,
      link_text: (a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 60),
    }, { transport: 'sendBeacon' });
  });
})();
