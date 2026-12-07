// Page behaviour: language, games list, scroll story, game dialog. Depends on i18n.js and games.js globals.
(function () {
  var lang;
  var grid = document.getElementById('game-grid');
  var dialog = document.getElementById('game-dialog');
  var openGameId = null;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.documentElement.classList.add('js');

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
    renderStories();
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
    GAMES.forEach(function (game, n) {
      var copy = gameCopy(game, lang);
      var li = el('li', 'work-item');
      var btn = el('button', 'work-btn');
      btn.type = 'button';
      btn.addEventListener('click', function () { openDialog(game.id); });
      var media = el('span', 'work-media');
      game.shots.slice(0, 3).forEach(function (src) {
        var img = el('img', 'work-shot');
        img.src = src;
        img.alt = '';
        img.loading = 'lazy';
        media.appendChild(img);
      });
      var info = el('span', 'work-info');
      info.appendChild(el('span', 'work-num', String(n + 1).padStart(2, '0')));
      if (copy.genre) info.appendChild(el('span', 'work-genre', copy.genre));
      var title = el('span', 'work-title');
      var icon = el('img', 'work-icon');
      icon.src = game.icon;
      icon.alt = '';
      title.appendChild(icon);
      title.appendChild(document.createTextNode(copy.name));
      info.appendChild(title);
      info.appendChild(el('span', 'work-tagline', copy.tagline));
      info.appendChild(el('span', 'work-more', t(lang, 'details') + ' →'));
      btn.appendChild(media);
      btn.appendChild(info);
      li.appendChild(btn);
      grid.appendChild(li);
    });
    var soon = el('li', 'work-item work-soon');
    soon.appendChild(el('strong', null, t(lang, 'coming_soon')));
    soon.appendChild(el('span', null, t(lang, 'coming_soon_body')));
    grid.appendChild(soon);
    observeReveal();
  }

  // Sentences with [box] and {glow} parts, split into words so the story can light up word by word.
  function renderStories() {
    document.querySelectorAll('[data-story]').forEach(function (node) {
      node.textContent = '';
      parseStory(t(lang, node.getAttribute('data-story'))).forEach(function (part) {
        var holder = part.kind === 'plain' ? node : node.appendChild(el('span', part.kind));
        part.text.split(/(\s+)/).forEach(function (chunk) {
          if (!chunk) return;
          holder.appendChild(/\s/.test(chunk) ? document.createTextNode(chunk) : el('span', 'w', chunk));
        });
      });
    });
    requestAnimationFrame(function () {
      document.querySelectorAll('[data-story] .box').forEach(function (b) {
        b.setAttribute('data-dims', b.offsetWidth + ' × ' + b.offsetHeight);
      });
      updateStory();
    });
  }

  var story = document.getElementById('studio');
  function updateStory() {
    var words = story.querySelectorAll('.story-text .w');
    if (reduceMotion.matches) {
      words.forEach(function (w) { w.classList.add('lit'); });
      return;
    }
    var r = story.getBoundingClientRect();
    var span = Math.max(1, r.height - window.innerHeight);
    var p = Math.min(1, Math.max(0, (-r.top + window.innerHeight * 0.35) / span));
    var lit = Math.round(p * words.length * 1.15);
    words.forEach(function (w, i) { w.classList.toggle('lit', i < lit); });
  }

  var observer = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.15 }) : null;
  function observeReveal() {
    document.querySelectorAll('.work-item:not(.in)').forEach(function (n) {
      if (observer) observer.observe(n); else n.classList.add('in');
    });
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
  window.addEventListener('scroll', updateStory, { passive: true });
  window.addEventListener('resize', renderStories);
  document.getElementById('year').textContent = new Date().getFullYear();

  applyLang(pickLang(storedLang(), navigator.languages || [navigator.language]));
})();
