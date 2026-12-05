/* Rastreamento do quiz. Preencha PIXEL_ID (Meta) e, se houver, GA_ID para ativar. Vazio = nada é carregado. */
(function () {
  'use strict';
  var PIXEL_ID = '';
  var GA_ID = '';
  window.dataLayer = window.dataLayer || [];
  if (PIXEL_ID) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID); fbq('track', 'PageView');
  }
  if (GA_ID) {
    var g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(g);
    window.gtag = function () { window.dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', GA_ID);
  }
  var PADRAO = { quiz_start: 'ViewContent', result_view: 'CompleteRegistration', cta_whatsapp: 'Lead' };
  window.track = function (nome, dados) {
    dados = dados || {};
    window.dataLayer.push({ event: nome, quiz: window.QUIZ && window.QUIZ.id, dados: dados });
    if (window.fbq) {
      if (PADRAO[nome]) fbq('track', PADRAO[nome], { content_name: window.QUIZ && window.QUIZ.id });
      fbq('trackCustom', nome, dados);
    }
    if (window.gtag) gtag('event', nome, dados);
  };
})();
