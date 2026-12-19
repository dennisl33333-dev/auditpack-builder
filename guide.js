/*
 * Shared script for the guide pages (compare.html, immunefi-report-template.html,
 * checklist.html). Loads PostHog with anonymous events only and sends one
 * cta_clicked event when a Gumroad offer link is clicked. The page name comes
 * from <html data-page="...">.
 */
(function () {
  var cfg = {
    posthogKey: 'phc_ykdFdcjK9V6jVSnBLwMDfyAzhk3Mm4VsUcn57hZ8r2RA',
    posthogHost: 'https://us.i.posthog.com'
  };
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
    } catch (e) {}
  };
  document.head.appendChild(s);
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href*="gumroad.com"]') : null;
    if (!a || !window.posthog || typeof window.posthog.capture !== 'function') return;
    try {
      window.posthog.capture('cta_clicked', {
        page: document.documentElement.getAttribute('data-page') || '',
        offer: new URL(a.href).pathname.replace('/l/', '')
      });
    } catch (err) {}
  });
})();
