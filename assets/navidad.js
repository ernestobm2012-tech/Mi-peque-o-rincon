/* Decoración de Navidad de la web.
   Se activa sola del 1 de diciembre al 5 de enero (hora de España);
   el 6 de enero la web vuelve a su aspecto normal.
   Para probar: ?navidad=1 la fuerza, ?navidad=0 la quita. */
(function () {
  var q = new URLSearchParams(location.search).get('navidad');
  var now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Madrid' }));
  var m = now.getMonth(), d = now.getDate();
  var season = m === 11 || (m === 0 && d <= 5);
  if (q === '0' || (q !== '1' && !season)) return;

  var RED = '#A8322D', RED2 = '#C9483F', GOLD = '#B4924E', PINE = '#3F5A2A';
  var enc = function (s) { return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")'; };

  // Fondo: copos y estrellitas muy suaves sobre el crema
  var flake = function (x, y, r, c, o) {
    var a = '';
    for (var i = 0; i < 3; i++) {
      a += '<line x1="' + x + '" y1="' + (y - r) + '" x2="' + x + '" y2="' + (y + r) + '" transform="rotate(' + (i * 60) + ' ' + x + ' ' + y + ')"/>';
    }
    return '<g stroke="' + c + '" stroke-width="1.2" stroke-linecap="round" opacity="' + o + '">' + a + '</g>';
  };
  var star = function (x, y, r, c, o) {
    return '<path d="M' + x + ' ' + (y - r) + ' Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + ' Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'Z" fill="' + c + '" opacity="' + o + '"/>';
  };
  var pattern = '<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220">' +
    flake(30, 34, 9, GOLD, .32) + star(120, 22, 5, GOLD, .38) + flake(186, 70, 6, '#7C9A44', .28) +
    star(64, 112, 4, RED, .22) + flake(150, 140, 10, GOLD, .26) + star(22, 176, 6, GOLD, .32) +
    flake(98, 196, 6, '#7C9A44', .26) + star(204, 192, 4, GOLD, .34) + '</svg>';

  // Guirnalda bajo el menú: rama de abeto con bolas rojas y doradas
  var garland = '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="38" viewBox="0 0 240 38">' +
    '<path d="M0 6 Q60 22 120 6 T240 6" fill="none" stroke="' + PINE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M0 6 Q60 22 120 6 T240 6" fill="none" stroke="#6F8F3E" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round"/>' +
    '<line x1="40" y1="13" x2="40" y2="19" stroke="' + GOLD + '" stroke-width="1"/><circle cx="40" cy="25" r="6" fill="' + RED + '"/><circle cx="38" cy="23" r="1.8" fill="#fff" opacity=".55"/>' +
    '<line x1="90" y1="12" x2="90" y2="16" stroke="' + GOLD + '" stroke-width="1"/><circle cx="90" cy="21" r="5" fill="' + GOLD + '"/><circle cx="88.5" cy="19.5" r="1.4" fill="#fff" opacity=".6"/>' +
    '<line x1="160" y1="13" x2="160" y2="19" stroke="' + GOLD + '" stroke-width="1"/><circle cx="160" cy="25" r="6" fill="' + RED2 + '"/><circle cx="158" cy="23" r="1.8" fill="#fff" opacity=".55"/>' +
    '<line x1="210" y1="12" x2="210" y2="16" stroke="' + GOLD + '" stroke-width="1"/><circle cx="210" cy="21" r="5" fill="' + GOLD + '"/><circle cx="208.5" cy="19.5" r="1.4" fill="#fff" opacity=".6"/>' +
    '</svg>';

  // Gorro de Papá Noel para el logo grande
  var hat = '<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<path d="M14 74 C 26 30, 58 6, 92 18 C 104 22, 112 34, 108 50 C 98 40, 86 38, 80 44 C 92 56, 96 66, 98 74 Z" fill="' + RED + '"/>' +
    '<path d="M30 60 C 44 34, 66 22, 88 24" fill="none" stroke="#fff" stroke-width="3" opacity=".18" stroke-linecap="round"/>' +
    '<rect x="6" y="68" width="100" height="20" rx="10" fill="#FBF8F1" stroke="#E4DCCB"/>' +
    '<circle cx="108" cy="54" r="10" fill="#FBF8F1" stroke="#E4DCCB"/></svg>';

  var css = '' +
    'body.xmas{background-image:' + enc(pattern) + ';background-size:220px;}' +
    'body.xmas .section-alt{background-image:' + enc(pattern) + ';background-size:220px;background-position:110px 60px;}' +
    'body.xmas header.site::after{content:"";position:absolute;left:0;right:0;top:100%;height:38px;pointer-events:none;' +
      'background:' + enc(garland) + ' repeat-x 0 0/240px 38px;}' +
    '.xmas-ribbon{display:inline-flex;align-items:center;gap:10px;margin:0 0 18px;padding:8px 16px 8px 12px;' +
      'background:' + RED + ';color:#FBF6EC;font-size:13px;letter-spacing:.03em;text-decoration:none;border-radius:2px;' +
      'box-shadow:0 2px 0 rgba(0,0,0,.08);transition:background .2s;}' +
    '.xmas-ribbon:hover{background:#8E2925;}' +
    '.xmas-ribbon b{font-weight:600;}' +
    '.xmas-ribbon .arr{opacity:.8;}' +
    '.xmas-ribbon svg{width:18px;height:18px;flex:none;}' +
    '.hero-logo-wrap{position:relative;width:max-content;margin:0 auto;}' +
    '.xmas-hat{position:absolute;width:62px;left:6px;top:-22px;transform:rotate(-16deg);pointer-events:none;' +
      'filter:drop-shadow(0 2px 2px rgba(0,0,0,.12));}' +
    'body.xmas .branch-divider ellipse:nth-of-type(3){fill:' + RED + ';}' +
    '.xmas-berries circle{fill:' + RED + ';}' +
    '#xmasSnow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40;}' +
    'body.xmas .hero-figure{border-color:rgba(168,50,45,.35);box-shadow:inset 0 0 0 6px rgba(255,255,255,.35);}' +
    '@media (max-width:520px){.xmas-ribbon{font-size:12px;}}';

  function start() {
    var st = document.createElement('style');
    st.id = 'xmasStyle';
    st.textContent = css;
    document.head.appendChild(st);
    document.body.classList.add('xmas');

    // Bayas de acebo en las ramitas separadoras
    document.querySelectorAll('.branch-divider svg').forEach(function (svg) {
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'xmas-berries');
      [[89, 12, 2.4], [93, 15, 2.2], [97, 12.5, 2.3]].forEach(function (p) {
        var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]); c.setAttribute('r', p[2]);
        g.appendChild(c);
      });
      svg.appendChild(g);
    });

    // Gorro en el logo grande
    var logo = document.querySelector('.hero-logo');
    if (logo && !logo.parentNode.classList.contains('hero-logo-wrap')) {
      var w = document.createElement('div');
      w.className = 'hero-logo-wrap';
      logo.parentNode.insertBefore(w, logo);
      w.appendChild(logo);
      var h = document.createElement('div');
      h.className = 'xmas-hat';
      h.innerHTML = hat;
      w.appendChild(h);
    }

    // Cinta de felicitación en la portada
    var eyebrow = document.querySelector('.hero .eyebrow');
    if (eyebrow) {
      var a = document.createElement('a');
      a.className = 'xmas-ribbon';
      a.href = '#reserva';
      a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">' +
        '<path d="M12 2.5l1.2 2.4 2.6.4-1.9 1.8.5 2.6L12 8.5 9.6 9.7l.5-2.6-1.9-1.8 2.6-.4z" fill="currentColor"/>' +
        '<path d="M12 9.5l-4.5 6h2.5L6 21h12l-4-5.5h2.5z"/></svg>' +
        '<span><b>¡Felices fiestas!</b> Celebra aquí tu comida o cena de Navidad</span><span class="arr">→</span>';
      eyebrow.parentNode.insertBefore(a, eyebrow);
    }

    snow();
  }

  // Nieve suave (dorada y blanca para que se vea sobre el crema)
  function snow() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var cv = document.createElement('canvas');
    cv.id = 'xmasSnow';
    cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    var ctx = cv.getContext('2d'), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), flakes = [];
    function size() {
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size();
    addEventListener('resize', size);
    var n = W < 700 ? 22 : 42;
    for (var i = 0; i < n; i++) flakes.push(mk(true));
    function mk(any) {
      return {
        x: Math.random() * W, y: any ? Math.random() * H : -10,
        r: 1.4 + Math.random() * 2.8, vy: .25 + Math.random() * .6,
        sw: Math.random() * Math.PI * 2, gold: Math.random() < .45
      };
    }
    var last = 0, running = true;
    document.addEventListener('visibilitychange', function () {
      running = !document.hidden;
      if (running) requestAnimationFrame(tick);
    });
    function tick(t) {
      if (!running) return;
      var dt = Math.min((t - last) / 16.7 || 1, 3); last = t;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.vy * dt; f.sw += .012 * dt; f.x += Math.sin(f.sw) * .35 * dt;
        if (f.y > H + 10) flakes[i] = f = mk(false);
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.gold ? 'rgba(180,146,78,.45)' : 'rgba(255,255,255,.95)';
        ctx.shadowColor = f.gold ? 'rgba(180,146,78,.0)' : 'rgba(120,110,90,.35)';
        ctx.shadowBlur = f.gold ? 0 : 2;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
