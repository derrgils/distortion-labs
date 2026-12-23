(() => {
  const local = ['localhost', '127.0.0.1'].includes(location.hostname);
  if (local) {
    const key = 'distortion_lab_events';
    const events = JSON.parse(sessionStorage.getItem(key) || '[]');
    const page = location.pathname;
    const source = new URLSearchParams(location.search).get('utm_source');
    if (!events.length) events.push({ event: 'session_start', source: source || 'direct' });
    events.push({ event: 'page_view', page });
    if (page === '/contacts.html') events.push({ event: 'contact_view', page });
    sessionStorage.setItem(key, JSON.stringify(events));
    return;
  }

  const config = window.distortionAnalytics || {};
  function load(src) {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    document.head.append(script);
  }
  if (/^G-[A-Z0-9]+$/.test(config.ga4Id || '')) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    const params = new URLSearchParams(location.search);
    const debug = params.get('lab_debug') === '1';
    gtag('config', config.ga4Id, debug ? { debug_mode: true } : {});
    if (location.pathname === '/distortion-labs/contacts.html') {
      gtag('event', 'contact_view', debug ? { debug_mode: true } : {});
    }
    load('https://www.googletagmanager.com/gtag/js?id=' + config.ga4Id);
  }
  if (/^\d+$/.test(config.metricaId || '')) {
    window.ym = window.ym || function () { (ym.a = ym.a || []).push(arguments); };
    ym.l = Date.now();
    ym(Number(config.metricaId), 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true });
    load('https://mc.yandex.ru/metrika/tag.js');
  }
})();
