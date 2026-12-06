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
  /* Contagem anônima para a página /metricas/ (só números, sem nome nem telefone). */
  var API = 'https://n8n.187.53.124.11.sslip.io/webhook/ikiro-quiz-evento';
  var CONTA = true, TESTE = false;
  try { if (localStorage.getItem('ikiro_noc')) CONTA = false; if (localStorage.getItem('ikiro_teste')) TESTE = true; } catch (e) {}
  var vistos = {};
  try { vistos = JSON.parse(sessionStorage.getItem('ikiro_vistos') || '{}'); } catch (e) {}
  function contar(chave, unico) {
    var id = window.QUIZ && window.QUIZ.id;
    if (!CONTA || !id) return;
    if (unico) { if (vistos[id + chave]) return; vistos[id + chave] = 1; try { sessionStorage.setItem('ikiro_vistos', JSON.stringify(vistos)); } catch (e) {} }
    try { fetch(API + '?q=' + encodeURIComponent(TESTE ? 'teste' : id) + '&k=' + encodeURIComponent(chave), { mode: 'no-cors', keepalive: true }).catch(function () {}); } catch (e) {}
  }  function contagem(nome, d) {
    var id = window.QUIZ && window.QUIZ.id; if (!id) return;
    if (nome === 'view' && /^(intro|nome|resultado|q\d+)$/.test(d.passo || '')) contar('v_' + d.passo, true);
    else if (nome === 'quiz_start') contar('start', true);
    else if (nome === 'result_view') contar('res_' + d.grau, true);
    else if (nome === 'cta_whatsapp') contar('cta');
    else if (nome === 'gift_open') contar('gift');
  }
  var PADRAO = { quiz_start: 'ViewContent', result_view: 'CompleteRegistration', cta_whatsapp: 'Lead' };
  window.track = function (nome, dados) {
    dados = dados || {};
    contagem(nome, dados);
    window.dataLayer.push({ event: nome, quiz: window.QUIZ && window.QUIZ.id, dados: dados });
    if (window.fbq) {
      if (PADRAO[nome]) fbq('track', PADRAO[nome], { content_name: window.QUIZ && window.QUIZ.id });
      fbq('trackCustom', nome, dados);
    }
    if (window.gtag) gtag('event', nome, dados);
  };
})();
