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
 * them. The first block is Mixpanel's official loader snippet (mixpanel-browser
 * 2.58.0, dist/mixpanel-jslib-snippet.min.js): it sets up window.mixpanel,
 * queues calls, and loads the library from cdn.mxpnl.com. The bare library
 * file alone does nothing without it.
 */
(function(f,a){if(!a.__SV){var e,g,i,h;window.mixpanel=a;a._i=[];a.init=function(e,f,c){function g(b,d){var a=d.split(".");2==a.length&&(b=b[a[0]],d=a[1]);b[d]=function(){b.push([d].concat(Array.prototype.slice.call(arguments,0)))}}var b=a;"undefined"!==typeof c?b=a[c]=[]:c="mixpanel";b.people=b.people||[];b.toString=function(b){var d="mixpanel";"mixpanel"!==c&&(d+="."+c);b||(d+=" (stub)");return d};b.people.toString=function(){return b.toString(1)+".people (stub)"};i="disable time_event track track_pageview track_links track_forms track_with_groups add_group set_group remove_group register register_once alias unregister identify name_tag set_config reset opt_in_tracking opt_out_tracking has_opted_in_tracking has_opted_out_tracking clear_opt_in_out_tracking start_batch_senders start_session_recording stop_session_recording people.set people.set_once people.unset people.increment people.append people.union people.track_charge people.clear_charges people.delete_user people.remove".split(" ");
for(h=0;h<i.length;h++)g(b,i[h]);var j="set set_once union unset remove delete".split(" ");b.get_group=function(){function a(c){d[c]=function(){var a=[c].concat(Array.prototype.slice.call(arguments,0));b.push([e,a])}}for(var d={},e=["get_group"].concat(Array.prototype.slice.call(arguments,0)),c=0;c<j.length;c++)a(j[c]);return d};a._i.push([e,f,c])};a.__SV=1.2;e=f.createElement("script");e.type="text/javascript";e.async=!0;e.src="undefined"!==typeof MIXPANEL_CUSTOM_LIB_URL?MIXPANEL_CUSTOM_LIB_URL:
"file:"===f.location.protocol&&"//cdn.mxpnl.com/libs/mixpanel-2-latest.min.js".match(/^\/\//)?"https://cdn.mxpnl.com/libs/mixpanel-2-latest.min.js":"//cdn.mxpnl.com/libs/mixpanel-2-latest.min.js";g=f.getElementsByTagName("script")[0];g.parentNode.insertBefore(e,g)}})(document,window.mixpanel||[]);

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
    // Look it up now: the loader's placeholder is replaced by the real library
    // once it loads, and calls on the old placeholder are silently dropped.
    var live = window.mixpanel;
    if (!live || typeof live.track !== 'function') return;
    live.track('Get the app tapped', {
      page: page,
      store: store,
      link_text: (a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 60),
    }, { transport: 'sendBeacon' });
  });
})();
