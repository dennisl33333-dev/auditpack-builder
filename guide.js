/*
 * Shared analytics script for the site: the guide pages (compare.html,
 * immunefi-report-template.html, cantina-finding-template.html,
 * codehawks-report-template.html, checklist.html) and the home page builder.
 * It loads PostHog with anonymous events only, exposes window.UltiwriteTrack
 * for the builder events, and sends one cta_clicked event when a Gumroad offer
 * link on a guide page is clicked. The guide page name comes from
 * <html data-page="...">; the home page tracks its own upsell_clicked events.
 */
(function () {
  var cfg = {
    posthogKey: 'phc_ykdFdcjK9V6jVSnBLwMDfyAzhk3Mm4VsUcn57hZ8r2RA',
    posthogHost: 'https://us.i.posthog.com'
  };
  var queue = [];
  var ready = false;
  function capture(event, props) {
    if (ready && window.posthog && typeof window.posthog.capture === 'function') {
      try { window.posthog.capture(event, props || {}); } catch (e) {}
    } else if (queue.length < 50) {
      queue.push([event, props || {}]);
    }
  }
  window.UltiwriteTrack = capture;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://us-assets.i.posthog.com/static/array.js';
  s.onload = function () {
    try {
      window.posthog.init(cfg.posthogKey, {
        api_host: cfg.posthogHost,
        ui_host: 'https://us.posthog.com',
        capture_pageview: true,
        person_profiles: 'identified_only'
      });
      ready = true;
      var pending = queue;
      queue = [];
      for (var i = 0; i < pending.length; i++) capture(pending[i][0], pending[i][1]);
    } catch (e) {
      ready = false;
    }
  };
  document.head.appendChild(s);
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href*="gumroad.com"]') : null;
    if (!a) return;
    var page = document.documentElement.getAttribute('data-page') || '';
    if (!page) return;
    try {
      capture('cta_clicked', {
        page: page,
        offer: new URL(a.href).pathname.replace('/l/', '')
      });
    } catch (err) {}
  });
})();
