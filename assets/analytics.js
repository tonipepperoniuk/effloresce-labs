(function () {
  var POSTHOG_KEY = '__POSTHOG_API_KEY__';
  var POSTHOG_HOST = 'https://eu.i.posthog.com';

  if (!POSTHOG_KEY || POSTHOG_KEY.indexOf('__POSTHOG') === 0) return;

  !function (t, e) {
    var o, n, p, r;
    e.__SV || (window.posthog = e, e._i = [], e.init = function (i, s, a) {
      function g(t, e) {
        var o = e.split('.');
        2 == o.length && (t = t[o[0]], e = o[1]);
        t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); };
      }
      (p = t.createElement('script')).type = 'text/javascript';
      p.crossOrigin = 'anonymous';
      p.async = true;
      p.src = s.api_host.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/array.js';
      (r = t.getElementsByTagName('script')[0]).parentNode.insertBefore(p, r);
      var u = e;
      for (void 0 !== a ? u = e[a] = [] : a = 'posthog', u.people = u.people || [],
        Object.defineProperty(u, 'toString', { configurable: true, enumerable: true, writable: true, value: function (t) { var e = 'posthog'; return 'posthog' !== a && (e += '.' + a), t || (e += ' (stub)'), e; } }),
        Object.defineProperty(u.people, 'toString', { configurable: true, enumerable: true, writable: true, value: function () { return u.toString(1) + '.people (stub)'; } }),
        o = 'init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug'.split(' '), n = 0; n < o.length; n++) {
        g(u, o[n]);
      }
      e._i.push([i, s, a]);
    }, e.__SV = 1);
  }(document, window.posthog || []);

  window.posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    defaults: '2026-08-30',
    persistence: 'memory'
  });

  document.addEventListener('click', function (event) {
    var link = event.target && event.target.closest ? event.target.closest('a') : null;
    if (!link) return;
    var href = link.getAttribute('href') || '';
    var props = { page: window.location.pathname };

    if (href.indexOf('apps.apple.com') !== -1) {
      props.store = 'app_store';
      props.app = 'listi';
      window.posthog.capture('store_link_clicked', props);
    } else if (href.indexOf('play.google.com') !== -1) {
      props.store = 'google_play';
      props.app = href.indexOf('freezi') !== -1 ? 'freezi' : 'listi';
      window.posthog.capture('store_link_clicked', props);
    } else if (href.indexOf('mailto:efflorescelabs@gmail.com') !== -1) {
      props.channel = href.indexOf('Stacki') !== -1 ? 'stacki_closed_testing' : 'studio_email';
      window.posthog.capture('contact_clicked', props);
    }
  });
})();
