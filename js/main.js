// Page behaviour: language, games grid, game dialog. Depends on i18n.js and games.js globals.
(function () {
  var lang;
  var grid = document.getElementById('game-grid');
  var dialog = document.getElementById('game-dialog');
  var openGameId = null;

  function storedLang() {
    try { return localStorage.getItem('lang'); } catch (e) { return null; }
  }

  function applyLang(next) {
    lang = next;
    try { localStorage.setItem('lang', lang); } catch (e) { /* private mode */ }
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(lang, el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(lang, el.getAttribute('data-i18n-aria')));
    });
    renderGames();
    if (dialog.open && openGameId) fillDialog(findGame(openGameId));
  }

  function findGame(id) {
    return GAMES.filter(function (g) { return g.id === id; })[0];
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function renderGames() {
    grid.textContent = '';
    GAMES.forEach(function (game) {
      var copy = gameCopy(game, lang);
      var li = el('li', 'card' + (game.status === 'live' ? ' card-live' : ''));
      var btn = el('button', 'card-btn');
      btn.type = 'button';
      btn.addEventListener('click', function () { openDialog(game.id); });
      var img = el('img', 'card-img');
      img.src = game.cover;
      img.alt = '';
      img.loading = 'lazy';
      var body = el('div', 'card-body');
      var head = el('div', 'card-head');
      var icon = el('img', 'card-icon');
      icon.src = game.icon;
      icon.alt = '';
      head.appendChild(icon);
      head.appendChild(el('h3', null, copy.name));
      body.appendChild(head);
      body.appendChild(el('p', 'card-tagline', copy.tagline));
      body.appendChild(el('span', 'card-more', t(lang, 'details') + ' →'));
      btn.appendChild(img);
      btn.appendChild(body);
      li.appendChild(btn);
      grid.appendChild(li);
    });
    var pad = (3 - (GAMES.length % 3)) % 3;
    for (var i = 0; i < pad; i++) {
      var soon = el('li', 'card card-soon');
      soon.appendChild(el('strong', null, t(lang, 'coming_soon')));
      soon.appendChild(el('span', null, t(lang, 'coming_soon_body')));
      grid.appendChild(soon);
    }
  }

  function fillDialog(game) {
    var copy = gameCopy(game, lang);
    var main = document.getElementById('dlg-main');
    main.src = game.shots[0] || game.cover;
    main.alt = copy.name + ' — ' + t(lang, 'screenshot') + ' 1';
    document.getElementById('dlg-name').textContent = copy.name;
    document.getElementById('dlg-tagline').textContent = copy.tagline;
    document.getElementById('dlg-desc').textContent = copy.description;
    document.getElementById('dlg-meta').textContent = copy.meta;

    var thumbs = document.getElementById('dlg-thumbs');
    thumbs.textContent = '';
    game.shots.forEach(function (src, i) {
      var b = el('button', 'thumb' + (i === 0 ? ' active' : ''));
      b.type = 'button';
      b.setAttribute('aria-label', t(lang, 'screenshot') + ' ' + (i + 1));
      var im = el('img');
      im.src = src;
      im.alt = '';
      b.appendChild(im);
      b.addEventListener('click', function () {
        main.src = src;
        main.alt = copy.name + ' — ' + t(lang, 'screenshot') + ' ' + (i + 1);
        thumbs.querySelectorAll('.thumb').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
      });
      thumbs.appendChild(b);
    });

    var stores = document.getElementById('dlg-stores');
    stores.textContent = '';
    var links = storeLinks(game);
    links.forEach(function (l, i) {
      var a = el('a', 'btn' + (i > 0 ? ' btn-outline' : ''), t(lang, l.store === 'googlePlay' ? 'google_play' : 'app_store'));
      a.href = l.url;
      a.target = '_blank';
      a.rel = 'noopener';
      stores.appendChild(a);
    });
    if (!links.length) stores.appendChild(el('p', 'dlg-meta', t(lang, 'store_pending')));
  }

  function openDialog(id) {
    openGameId = id;
    fillDialog(findGame(id));
    dialog.showModal();
  }

  document.getElementById('dlg-close').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', function () { openGameId = null; });
  document.getElementById('lang-toggle').addEventListener('click', function () {
    applyLang(lang === 'en' ? 'tr' : 'en');
  });
  document.getElementById('year').textContent = new Date().getFullYear();

  applyLang(pickLang(storedLang(), navigator.languages || [navigator.language]));
})();
