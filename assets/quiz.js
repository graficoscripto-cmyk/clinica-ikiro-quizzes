(function () {
  'use strict';
  var C = window.QUIZ, NUM = '5511975750186';
  var root = document.getElementById('app'), barra = document.getElementById('barra'), volta = document.getElementById('volta');
  var tr = window.track || function () {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- sequência de telas ---------- */
  var passos = [{ t: 'intro' }];
  C.blocos.forEach(function (b, bi) {
    b.qs.forEach(function (q) { passos.push({ t: 'q', q: q, bloco: bi, tituloBloco: b.titulo }); });
    if (b.depois) passos.push({ t: b.depois.tipo, d: b.depois });
  });
  passos.push({ t: 'nome' }, { t: 'analise' }, { t: 'resultado' });
  var pos = 0, resp = {}, nome = '', iniciou = false, tempoIni = 0;

  var ICONES = {
    respiro: '<svg viewBox="0 0 48 48" fill="none" stroke="#f0cd6a" stroke-width="2.4" stroke-linecap="round"><path d="M6 28c6-8 12-8 18 0s12 8 18 0"/><path d="M6 18c6-8 12-8 18 0s12 8 18 0" opacity=".5"/></svg>',
    sim: '<svg viewBox="0 0 48 48" fill="none" stroke="#f0cd6a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 25l8 8 16-18"/></svg>'
  };

  function pontuacao() {
    var s = 0, max = 0, sem = 0, sinais = [];
    C.blocos.forEach(function (b) {
      b.qs.forEach(function (q) {
        var i = resp[q.id]; if (i == null) return;
        var o = q.o[i];
        if (q.sc) {
          s += o[1]; max += Math.max.apply(null, q.o.map(function (x) { return x[1]; }));
          if (o[1] >= 2) sinais.push({ p: o[1], t: o[2] && o[2] !== 's' ? o[2] : o[0] });
        }
        if (q.tentou && o[2] === 's') sem++;
      });
    });
    sinais.sort(function (a, b) { return b.p - a.p; });
    var pct = max ? s / max : 0;
    return { s: s, max: max, pct: pct, grau: pct <= 0.34 ? 'leve' : pct <= 0.64 ? 'moderado' : 'alto', sem: sem, sinais: sinais.slice(0, 3) };
  }

  /* ---------- troca de telas ---------- */
  function ir(n) {
    var atual = root.firstElementChild;
    var pronto = function () { pos = n; mostrar(); };
    if (atual) { atual.classList.add('sai'); setTimeout(pronto, 200); } else pronto();
  }
  function voltar() { if (pos > 1) { var n = pos - 1; while (n > 1 && ['respiro', 'sim'].indexOf(passos[n].t) > -1) n--; if (passos[n].t === 'q' || n === 0) ir(n); } }
  volta.addEventListener('click', voltar);

  function mostrar() {
    var p = passos[pos], el = document.createElement('section');
    el.className = 'tela ' + p.t; el.setAttribute('aria-live', 'polite');
    barra.style.transform = 'scaleX(' + (pos / (passos.length - 1)) + ')';
    volta.classList.toggle('on', p.t === 'q' && pos > 1 && passos[pos - 1].t !== 'intro');
    if (p.t === 'intro') intro(el); else if (p.t === 'q') pergunta(el, p); else if (p.t === 'respiro' || p.t === 'sim') pausa(el, p);
    else if (p.t === 'nome') telaNome(el); else if (p.t === 'analise') analise(el); else resultado(el);
    [].forEach.call(el.children, function (c, i) { c.style.setProperty('--i', i); });
    root.innerHTML = ''; root.appendChild(el); window.scrollTo(0, 0);
    var h = el.querySelector('h1,h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    tr('view', { passo: p.t === 'q' ? p.q.id : p.t });
  }

  function intro(el) {
    el.innerHTML = '<figure class="foto"><img src="../assets/hero.webp?v=2" alt="Fachada da Clínica IKIRO Esportiva" width="900" height="600" fetchpriority="high"></figure>' +
      '<p class="selo">' + C.selo + '</p><h1' + (C.h1.length > 110 ? ' class="longo"' : '') + '>' + C.h1 + '</h1><p class="sub">' + C.sub + '</p>' +
      '<button type="button" class="btn" id="ini">' + C.botao + '</button><p class="tempo">' + C.tempo + '</p>';
    $('#ini', el).onclick = function () { if (!iniciou) { iniciou = true; tempoIni = Date.now(); tr('quiz_start'); } ir(1); };
  }

  function pergunta(el, p) {
    var q = p.q, html = '<p class="tag">' + esc(p.tituloBloco) + '</p><h2>' + esc(q.t) + '</h2>';
    if (q.dica) html += '<p class="ctx">' + esc(q.dica) + '</p>';
    html += '<div class="ops">' + q.o.map(function (o, i) { return '<button type="button" class="op' + (resp[q.id] === i ? ' sel' : '') + '" data-i="' + i + '">' + esc(o[0]) + '</button>'; }).join('') + '</div>';
    el.innerHTML = html;
    [].forEach.call(el.querySelectorAll('.op'), function (b) {
      b.onclick = function () {
        resp[q.id] = +b.getAttribute('data-i'); [].forEach.call(el.querySelectorAll('.op'), function (x) { x.classList.remove('sel'); }); b.classList.add('sel');
        tr('answer', { passo: q.id, valor: resp[q.id] });
        setTimeout(function () { ir(pos + 1); }, 260);
      };
    });
  }

  function pausa(el, p) {
    el.innerHTML = '<div class="icone">' + ICONES[p.t] + '</div><h2>' + p.d.titulo + '</h2><p>' + p.d.texto + '</p><button type="button" class="btn">' + (p.d.botao || 'Continuar') + '</button>';
    $('.btn', el).onclick = function () { ir(pos + 1); };
  }

  function telaNome(el) {
    el.innerHTML = '<p class="tag">Último passo</p><h2>Como posso te chamar?</h2><p class="sub">Para montar o seu resultado e o seu presente.</p>' +
      '<input class="nome" id="nm" type="text" inputmode="text" autocomplete="given-name" maxlength="40" placeholder="Seu primeiro nome" aria-label="Seu primeiro nome" value="' + esc(nome) + '">' +
      '<button type="button" class="btn" id="go">Ver meu resultado</button><p class="lgpd">Usamos o nome só para personalizar o resultado e a conversa no WhatsApp.</p>';
    var inp = $('#nm', el), go = $('#go', el);
    var ok = function () { go.disabled = inp.value.trim().length < 2; };
    inp.oninput = ok; ok();
    var fim = function () { if (go.disabled) return; nome = inp.value.trim().replace(/\s+/g, ' ').split(' ')[0]; tr('answer', { passo: 'nome' }); ir(pos + 1); };
    go.onclick = fim; inp.onkeydown = function (e) { if (e.key === 'Enter') fim(); };
  }

  function analise(el) {
    var itens = C.analise;
    el.innerHTML = '<div class="icone">' + ICONES.respiro + '</div><h2>Montando o seu resultado</h2><ul>' + itens.map(function (t) { return '<li><i>✓</i><span>' + esc(t) + '</span></li>'; }).join('') + '</ul>';
    var lis = el.querySelectorAll('li');
    [].forEach.call(lis, function (li, i) { setTimeout(function () { li.classList.add('ok'); }, 450 + i * 750); });
    setTimeout(function () { ir(pos + 1); }, 450 + itens.length * 750 + 500);
  }

  function arco(a0, a1, cor) {
    var r = 80, cx = 100, cy = 100, rad = function (a) { return a * Math.PI / 180; };
    var p = function (a) { return (cx + r * Math.cos(rad(a))).toFixed(1) + ' ' + (cy - r * Math.sin(rad(a))).toFixed(1); };
    return '<path d="M' + p(a0) + ' A' + r + ' ' + r + ' 0 0 1 ' + p(a1) + '" fill="none" stroke="' + cor + '" stroke-width="16" stroke-linecap="butt"/>';
  }

  function resultado(el) {
    var sc = pontuacao(), g = C.graus[sc.grau], cor = { leve: '#8fd0a0', moderado: '#f0cd6a', alto: '#ee8a63' }[sc.grau];
    var ang = { leve: -62, moderado: 0, alto: 62 }[sc.grau];
    tr('result_view', { grau: sc.grau, pontos: sc.s, de: sc.max, sem: sc.sem, segundos: tempoIni ? Math.round((Date.now() - tempoIni) / 1000) : 0 });
    var h = '<p class="tag">Resultado do teste gratuito</p><h2>' + esc(nome) + ', este é o seu resultado</h2>';
    h += '<div class="medidor"><svg viewBox="0 0 200 118" role="img" aria-label="Grau ' + g.nome + '">' + arco(180, 122, '#8fd0a0') + arco(118, 62, '#f0cd6a') + arco(58, 0, '#ee8a63') +
      '<g class="ponteiro" id="pt" style="transform:rotate(-90deg)"><path d="M100 100 L100 34" stroke="#f7efda" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="100" r="9" fill="#f7efda"/></g></svg></div>';
    h += '<p class="rotulo-grau">' + esc(C.rotuloGrau) + '</p><p class="grau" style="color:' + cor + '"><b>' + esc(g.nome) + '</b></p>';
    h += '<div class="cartao bloco"><p>' + g.texto + '</p>';
    if (sc.sinais.length) h += '<h3>O que você marcou</h3><ul>' + sc.sinais.map(function (s) { return '<li>' + esc(s.t) + '</li>'; }).join('') + '</ul>';
    h += '</div>';
    if (C.combo) h += '<div class="cartao bloco"><h3>' + esc(C.combo.titulo) + '</h3><ul>' + C.combo.itens.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul><p class="combo-extra">' + esc(C.combo.extra) + '</p></div>';
    if (sc.sem >= 1) h += '<div class="cartao bloco"><h3>Sobre o que você já tentou</h3><p>' + C.experiencia + '</p></div>';
    h += '<div class="cartao bloco"><h3>Primeiros cuidados</h3><ul>' + g.passos.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>';
    h += '<div class="cartao presente bloco"><p class="tag">Presente gratuito liberado</p><h3>' + esc(C.presente.titulo) + '</h3><p>' + C.presente.texto + '</p><a class="btn vazio" id="gf" href="guia/" target="_blank" rel="noopener">Abrir o meu guia</a></div>';
    h += '<p class="aviso"><b>Aviso:</b> este teste é uma autoavaliação educativa e não constitui diagnóstico. Ele não substitui a avaliação de um profissional de saúde. ' + (C.avisoExtra || 'Se houver perda de força, dormência na região íntima, febre, perda de controle da bexiga ou do intestino, ou dor após uma queda forte, procure um pronto atendimento.') + '</p>';
    h += '<div class="fim-acoes"><a class="btn" id="wa" href="' + wa(sc) + '" target="_blank" rel="noopener">Quero uma avaliação individual</a></div>';
    h += '<p class="local">Clínica IKIRO Esportiva · Av. São Miguel, 7920, Vila Norma, São Paulo</p>';
    el.innerHTML = h;
    barra.style.transform = 'scaleX(1)';
    requestAnimationFrame(function () { requestAnimationFrame(function () { var pt = $('#pt', el); if (pt) pt.style.transform = 'rotate(' + ang + 'deg)'; }); });
    $('#wa', el).addEventListener('click', function () { tr('cta_whatsapp', { grau: sc.grau }); });
    $('#gf', el).addEventListener('click', function () { tr('gift_open', { grau: sc.grau }); });
  }

  function wa(sc) {
    var tent = [];
    C.blocos.forEach(function (b) { b.qs.forEach(function (q) { if (q.tentou && resp[q.id] != null && q.o[resp[q.id]][2] === 's') tent.push(q.resumo); }); });
    var m = 'Olá! Sou ' + nome + '. Fiz o teste "' + C.titulo + '" no site da IKIRO e meu resultado foi: ' + C.graus[sc.grau].nome + '.';
    if (sc.sinais.length) m += ' Marquei: ' + sc.sinais.map(function (s) { return s.t.toLowerCase(); }).join('; ') + '.';
    if (tent.length) m += ' Já passei por: ' + tent.join('; ') + '.';
    var prefs = []; C.blocos.forEach(function (b) { b.qs.forEach(function (q) { if (q.pref && resp[q.id] != null) prefs.push(q.pref + ': ' + q.o[resp[q.id]][0].toLowerCase()); }); });
    if (prefs.length) m += ' Minhas preferências: ' + prefs.join('; ') + '.';
    m += ' Quero marcar uma avaliação individual.';
    return 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(m);
  }

  document.title = C.titulo + ' | Clínica IKIRO Esportiva';
  mostrar();
})();
