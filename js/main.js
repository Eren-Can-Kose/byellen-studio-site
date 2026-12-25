// Page behaviour: coastal-dusk hero parallax, bilingual EN/TR toggle,
// flagship game spotlight, upcoming horizon cards, lightbox gallery and game dialog.
(function () {
  var lang;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var nav = document.getElementById('site-nav');
  var navToggle = document.getElementById('nav-toggle');
  var navSheet = document.getElementById('nav-sheet');
  var hero = document.getElementById('hero');
  var heroTitleWrap = document.getElementById('hero-title-wrap');
  var heroSubtitle = document.getElementById('hero-subtitle');
  var heroLayers = hero ? Array.prototype.slice.call(hero.querySelectorAll('.hero__layer[data-speed]')) : [];

  var heroActionsEl = document.getElementById('hero-actions');
  var spotlightEl = document.getElementById('featured-spotlight');
  var moreGamesWrap = document.getElementById('more-games-wrap');
  var moreGamesList = document.getElementById('more-games-list');
  var horizonList = document.getElementById('horizon-list');

  var galleryDialog = document.getElementById('gallery-dialog');
  var galleryImg = document.getElementById('gallery-img');
  var galleryCounter = document.getElementById('gallery-counter');
  var galleryThumbs = document.getElementById('gallery-thumbs');
  var galleryState = { game: null, index: 0 };

  var gameDialog = document.getElementById('game-dialog');
  var openGameId = null;

  function storedLang() {
    try { return localStorage.getItem('lang'); } catch (e) { return null; }
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function findGame(id) {
    for (var i = 0; i < GAMES.length; i++) {
      if (GAMES[i].id === id) return GAMES[i];
    }
    return null;
  }

  function storeSvg(store) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    if (store === 'googlePlay') {
      var p1 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p1.setAttribute('d', 'M3.6 2.4c-.4.4-.6 1-.6 1.8v15.6c0 .8.2 1.4.6 1.8l.1.1 8.8-8.8v-.2L3.7 2.3l-.1.1z');
      p1.setAttribute('fill', '#6cb7da');
      var p2 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p2.setAttribute('d', 'M15.4 15.8l-2.9-2.9v-.2l2.9-2.9.1.1 3.5 2c1 .6 1 1.5 0 2l-3.5 2-.1-.1z');
      p2.setAttribute('fill', '#ebb17a');
      var p3 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p3.setAttribute('d', 'M15.5 15.7L12.5 12.7 3.6 21.6c.3.4.9.4 1.6 0l10.3-5.9z');
      p3.setAttribute('fill', '#dd8779');
      var p4 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p4.setAttribute('d', 'M15.5 9.9L5.2 4c-.7-.4-1.3-.3-1.6 0l8.9 8.9 3-3z');
      p4.setAttribute('fill', '#87c9a6');
      svg.appendChild(p1);
      svg.appendChild(p2);
      svg.appendChild(p3);
      svg.appendChild(p4);
    } else {
      var ap = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      ap.setAttribute('d', 'M16.6 12.6c0-2.1 1.7-3.1 1.8-3.2-1-1.5-2.6-1.7-3.1-1.7-1.3-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.9-.8-1.5 0-2.9.9-3.6 2.2-1.6 2.7-.4 6.7 1.1 8.9.7 1.1 1.6 2.3 2.8 2.2 1.1 0 1.6-.7 2.9-.7 1.3 0 1.7.7 2.9.7 1.2 0 2-1.1 2.7-2.2.9-1.3 1.2-2.5 1.2-2.6-.1 0-2.5-1-2.5-3.6zM14.4 6.2c.6-.8 1-1.8.9-2.9-.9 0-2 .6-2.6 1.4-.6.7-1.1 1.7-.9 2.8 1 .1 2-.5 2.6-1.3z');
      ap.setAttribute('fill', 'currentColor');
      svg.appendChild(ap);
    }
    return svg;
  }

  function makeStoreBadge(link) {
    var a = el('a', 'store-badge');
    a.href = link.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.appendChild(storeSvg(link.store));
    var text = el('span', 'store-badge__text');
    var isPlay = link.store === 'googlePlay';
    text.appendChild(el('span', 'store-badge__sub', t(lang, isPlay ? 'google_play_sub' : 'app_store_sub')));
    text.appendChild(el('span', 'store-badge__name', t(lang, isPlay ? 'google_play_name' : 'app_store_name')));
    a.appendChild(text);
    return a;
  }

  function renderHeroActions() {
    if (!heroActionsEl) return;
    heroActionsEl.textContent = '';
    var feat = featuredGame(GAMES);
    var links = feat ? storeLinks(feat) : [];

    if (links.length) {
      links.forEach(function (l) {
        heroActionsEl.appendChild(makeStoreBadge(l));
      });
    } else {
      var primary = el('a', 'btn btn--primary', t(lang, 'hero_cta_primary'));
      primary.href = '#games';
      heroActionsEl.appendChild(primary);
    }

    var secondary = el('a', 'btn btn--secondary', t(lang, 'hero_cta_secondary'));
    secondary.href = '#upcoming';
    heroActionsEl.appendChild(secondary);
  }

  function renderFeaturedSpotlight() {
    if (!spotlightEl) return;
    spotlightEl.textContent = '';
    var feat = featuredGame(GAMES);
    if (!feat) return;
    var copy = gameCopy(feat, lang);

    // Header
    var head = el('div', 'spotlight__head');
    var eyebrowText = t(lang, 'featured_eyebrow') + (copy.genre ? ' · ' + copy.genre : '');
    head.appendChild(el('p', 'eyebrow', eyebrowText));

    var titleRow = el('div', 'game-badge-row');
    if (feat.icon) {
      var tile = el('span', 'game-icon-tile');
      var iconImg = el('img');
      iconImg.src = feat.icon;
      iconImg.alt = '';
      tile.appendChild(iconImg);
      titleRow.appendChild(tile);
    }
    var h2 = el('h2', 'section-title', copy.name);
    h2.id = 'featured-game-title';
    titleRow.appendChild(h2);
    head.appendChild(titleRow);

    if (copy.tagline) head.appendChild(el('p', 'spotlight__tagline', copy.tagline));
    if (copy.description) head.appendChild(el('p', 'spotlight__desc', copy.description));
    spotlightEl.appendChild(head);

    // Theatrical 3-phone center stage
    var shots = feat.shots || [];
    if (shots.length) {
      var stage = el('div', 'showcase-stage');
      var phones = el('div', 'showcase-phones');
      var trioIndices = shots.length >= 3 ? [1, 0, 3 < shots.length ? 3 : 2] : shots.map(function (_, i) { return i; });

      trioIndices.forEach(function (shotIndex, pos) {
        var isCenter = trioIndices.length === 1 || pos === 1;
        var btn = el('button', 'phone-shot' + (isCenter ? ' phone-shot--center' : ' phone-shot--side'));
        btn.type = 'button';
        btn.setAttribute('aria-label', copy.name + ' — ' + t(lang, 'screenshot') + ' ' + (shotIndex + 1));
        btn.addEventListener('click', function () { openGallery(feat, shotIndex); });

        var frame = el('span', 'phone-shot__frame');
        var img = el('img');
        img.src = shots[shotIndex];
        img.alt = copy.name + ' — ' + t(lang, 'screenshot') + ' ' + (shotIndex + 1);
        img.loading = pos === 1 ? 'eager' : 'lazy';
        frame.appendChild(img);
        btn.appendChild(frame);
        phones.appendChild(btn);
      });

      stage.appendChild(phones);
      spotlightEl.appendChild(stage);

      // Complete screenshot thumbnail strip
      var strip = el('ul', 'shot-strip');
      shots.forEach(function (src, idx) {
        var li = el('li');
        var thumbBtn = el('button', 'shot-thumb');
        thumbBtn.type = 'button';
        thumbBtn.setAttribute('aria-label', copy.name + ' — ' + t(lang, 'screenshot') + ' ' + (idx + 1));
        thumbBtn.addEventListener('click', function () { openGallery(feat, idx); });

        var thumbImg = el('img');
        thumbImg.src = src;
        thumbImg.alt = copy.name + ' — ' + t(lang, 'screenshot') + ' ' + (idx + 1);
        thumbImg.loading = 'lazy';
        thumbBtn.appendChild(thumbImg);
        li.appendChild(thumbBtn);
        strip.appendChild(li);
      });
      spotlightEl.appendChild(strip);
    }

    // Gameplay highlights
    if (copy.highlights && copy.highlights.length) {
      var list = el('ul', 'highlights');
      copy.highlights.forEach(function (item) {
        var li = el('li', 'highlights__item');
        li.appendChild(el('h3', null, item.title));
        li.appendChild(el('p', null, item.body));
        list.appendChild(li);
      });
      spotlightEl.appendChild(list);
    }

    // Platform meta & store badges
    var metaBar = el('div', 'spotlight__meta-bar');
    if (copy.meta) {
      metaBar.appendChild(el('span', 'meta-pill', copy.meta));
    }
    var links = storeLinks(feat);
    if (links.length) {
      var row = el('div', 'store-row');
      links.forEach(function (l) { row.appendChild(makeStoreBadge(l)); });
      metaBar.appendChild(row);
    } else {
      var pending = el('div', 'store-pending-row');
      pending.appendChild(el('p', 'store-pending-text', t(lang, 'store_pending')));
      metaBar.appendChild(pending);
    }
    appendGamePageLink(metaBar, feat);
    spotlightEl.appendChild(metaBar);

    // Additional live games shelf (renders automatically once a 2nd live game is added)
    var others = liveGames(GAMES).filter(function (g) { return g.id !== feat.id; });
    if (moreGamesWrap && moreGamesList) {
      moreGamesList.textContent = '';
      if (others.length) {
        moreGamesWrap.hidden = false;
        others.forEach(function (game) {
          var gCopy = gameCopy(game, lang);
          var li = el('li', 'catalog-card');
          var btn = el('button', 'catalog-card__btn');
          btn.type = 'button';
          btn.addEventListener('click', function () { openGameDialog(game.id); });

          var media = el('span', 'catalog-card__media');
          if (game.cover || (game.shots && game.shots[0])) {
            var img = el('img');
            img.src = game.cover || game.shots[0];
            img.alt = gCopy.name || '';
            img.loading = 'lazy';
            media.appendChild(img);
          }
          var body = el('span', 'catalog-card__body');
          if (gCopy.genre) body.appendChild(el('span', 'catalog-card__meta', gCopy.genre));
          body.appendChild(el('h4', 'catalog-card__name', gCopy.name));
          if (gCopy.tagline) body.appendChild(el('p', 'catalog-card__tagline', gCopy.tagline));
          btn.appendChild(media);
          btn.appendChild(body);
          li.appendChild(btn);
          moreGamesList.appendChild(li);
        });
      } else {
        moreGamesWrap.hidden = true;
      }
    }
  }

  function appendGamePageLink(container, game) {
    if (!game.page) return;
    var link = el('a', 'text-link', t(lang, 'game_details') + ' →');
    link.href = game.page;
    container.appendChild(link);
  }

  function createHorizonArtSvg() {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 480 320');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML =
      '<defs>' +
        '<linearGradient id="hSky" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#132539"/>' +
          '<stop offset="52%" stop-color="#3c5064"/>' +
          '<stop offset="86%" stop-color="#ca7d65"/>' +
          '<stop offset="100%" stop-color="#ebb17a"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<rect width="480" height="320" fill="url(#hSky)"/>' +
      '<circle cx="240" cy="192" r="42" fill="#fae0b5" opacity="0.9"/>' +
      '<circle cx="110" cy="64" r="1.4" fill="#faf4ec" opacity="0.6"/>' +
      '<circle cx="182" cy="48" r="1.1" fill="#faf4ec" opacity="0.45"/>' +
      '<circle cx="332" cy="58" r="1.5" fill="#faf4ec" opacity="0.65"/>' +
      '<circle cx="394" cy="84" r="1.2" fill="#faf4ec" opacity="0.5"/>' +
      '<path d="M0 320V214l56-26 62 20 68-34 54 18 54-18 68 34 62-20 56 26v106z" fill="#2c4154" opacity="0.88"/>' +
      '<path d="M0 320V242l78-30 74 28 88 22 88-22 74-28 78 30v78z" fill="#122232"/>' +
      '<rect x="206" y="264" width="68" height="3" rx="1.5" fill="#ebb17a" opacity="0.45"/>' +
      '<rect x="220" y="274" width="40" height="2.5" rx="1.2" fill="#ebb17a" opacity="0.28"/>';
    return svg;
  }

  function renderUpcoming() {
    if (!horizonList) return;
    horizonList.textContent = '';
    var list = upcomingGames(GAMES);

    if (!list.length) {
      var li = el('li', 'horizon-card horizon-card--solo');
      var art = el('div', 'horizon-card__art');
      art.appendChild(createHorizonArtSvg());
      var content = el('div', 'horizon-card__content');

      var status = el('span', 'horizon-card__status');
      status.appendChild(el('span', 'horizon-card__dot'));
      status.appendChild(document.createTextNode(t(lang, 'upcoming_card_label') + ' · ' + t(lang, 'upcoming_status')));
      content.appendChild(status);
      content.appendChild(el('h3', 'horizon-card__title', t(lang, 'upcoming_card_title')));
      content.appendChild(el('p', 'horizon-card__body', t(lang, 'upcoming_card_body')));
      content.appendChild(el('p', 'horizon-card__meta', t(lang, 'upcoming_card_meta')));

      var actionWrap = el('div', 'horizon-card__action');
      var link = el('a', 'text-link', t(lang, 'upcoming_card_cta') + ' →');
      link.href = '#contact';
      actionWrap.appendChild(link);
      content.appendChild(actionWrap);

      li.appendChild(art);
      li.appendChild(content);
      horizonList.appendChild(li);
      return;
    }

    if (list.length === 1 && list[0].en && list[0].en.highlights && list[0].en.highlights.length) {
      var solo = list[0];
      var sCopy = gameCopy(solo, lang);
      var feature = el('li', 'horizon-feature');

      var head = el('div', 'horizon-feature__head');
      var statusBadge = el('p', 'horizon-feature__status');
      statusBadge.appendChild(el('span', 'horizon-card__dot'));
      statusBadge.appendChild(document.createTextNode([sCopy.window || t(lang, 'upcoming_status'), sCopy.genre].filter(Boolean).join(' · ')));
      head.appendChild(statusBadge);

      var titleRow = el('div', 'game-badge-row');
      if (solo.icon) {
        var tile = el('span', 'game-icon-tile');
        var iconImg = el('img');
        iconImg.src = solo.icon;
        iconImg.alt = '';
        tile.appendChild(iconImg);
        titleRow.appendChild(tile);
      }
      titleRow.appendChild(el('h3', 'horizon-feature__title', sCopy.name));
      head.appendChild(titleRow);

      if (sCopy.tagline) head.appendChild(el('p', 'spotlight__tagline', sCopy.tagline));
      if (sCopy.description) head.appendChild(el('p', 'spotlight__desc', sCopy.description));
      feature.appendChild(head);

      var artFrame = el('div', 'horizon-feature__art');
      if (solo.cover) {
        var coverImg = el('img');
        coverImg.src = solo.cover;
        coverImg.alt = sCopy.name || '';
        coverImg.loading = 'lazy';
        artFrame.appendChild(coverImg);
      } else {
        artFrame.appendChild(createHorizonArtSvg());
      }
      feature.appendChild(artFrame);

      if (sCopy.highlights && sCopy.highlights.length) {
        var hList = el('ul', 'highlights');
        sCopy.highlights.forEach(function (item) {
          var hLi = el('li', 'highlights__item');
          hLi.appendChild(el('h4', null, item.title));
          hLi.appendChild(el('p', null, item.body));
          hList.appendChild(hLi);
        });
        feature.appendChild(hList);
      }

      var foot = el('div', 'spotlight__meta-bar');
      if (sCopy.meta) foot.appendChild(el('span', 'meta-pill', sCopy.meta));
      var links = storeLinks(solo);
      if (links.length) {
        var sRow = el('div', 'store-row');
        links.forEach(function (l) { sRow.appendChild(makeStoreBadge(l)); });
        foot.appendChild(sRow);
      } else {
        var ctaRow = el('div', 'store-pending-row');
        if (solo.shots && solo.shots.length) {
          var gBtn = el('button', 'btn btn--secondary', t(lang, 'view_gallery'));
          gBtn.type = 'button';
          gBtn.addEventListener('click', function () { openGallery(solo, 0); });
          ctaRow.appendChild(gBtn);
        }
        if (ctaRow.childNodes.length) foot.appendChild(ctaRow);
      }
      appendGamePageLink(foot, solo);
      feature.appendChild(foot);
      horizonList.appendChild(feature);
      return;
    }

    list.forEach(function (game) {
      var copy = gameCopy(game, lang);
      var li = el('li', 'horizon-card' + (list.length === 1 ? ' horizon-card--solo' : ''));
      var art = el('div', 'horizon-card__art');
      if (game.cover) {
        var img = el('img');
        img.src = game.cover;
        img.alt = copy.name || '';
        img.loading = 'lazy';
        art.appendChild(img);
      } else {
        art.appendChild(createHorizonArtSvg());
      }

      var content = el('div', 'horizon-card__content');
      var status = el('span', 'horizon-card__status');
      status.appendChild(el('span', 'horizon-card__dot'));
      status.appendChild(document.createTextNode(copy.window || t(lang, 'upcoming_status')));
      content.appendChild(status);
      content.appendChild(el('h3', 'horizon-card__title', copy.name));
      if (copy.description || copy.tagline) {
        content.appendChild(el('p', 'horizon-card__body', copy.description || copy.tagline));
      }
      if (copy.genre || copy.meta) {
        content.appendChild(el('p', 'horizon-card__meta', [copy.genre, copy.meta].filter(Boolean).join(' · ')));
      }
      if (game.shots && game.shots.length) {
        var actionWrap = el('div', 'horizon-card__action');
        var viewBtn = el('button', 'btn btn--secondary', t(lang, 'details'));
        viewBtn.type = 'button';
        viewBtn.addEventListener('click', function () { openGameDialog(game.id); });
        actionWrap.appendChild(viewBtn);
        content.appendChild(actionWrap);
      }

      li.appendChild(art);
      li.appendChild(content);
      horizonList.appendChild(li);
    });
  }

  /* Lightbox */
  function renderGalleryFrame() {
    if (!galleryState.game || !galleryState.game.shots || !galleryState.game.shots.length) return;
    var shots = galleryState.game.shots;
    var copy = gameCopy(galleryState.game, lang);
    var idx = (galleryState.index + shots.length) % shots.length;
    galleryState.index = idx;

    galleryImg.src = shots[idx];
    galleryImg.alt = copy.name + ' — ' + t(lang, 'screenshot') + ' ' + (idx + 1);
    galleryCounter.textContent = (idx + 1) + ' / ' + shots.length;

    galleryThumbs.textContent = '';
    shots.forEach(function (src, i) {
      var b = el('button', 'lightbox__thumb' + (i === idx ? ' is-active' : ''));
      b.type = 'button';
      b.setAttribute('aria-label', t(lang, 'screenshot') + ' ' + (i + 1));
      var im = el('img');
      im.src = src;
      im.alt = '';
      b.appendChild(im);
      b.addEventListener('click', function () {
        galleryState.index = i;
        renderGalleryFrame();
      });
      galleryThumbs.appendChild(b);
    });
  }

  function openGallery(game, index) {
    if (!galleryDialog) return;
    galleryState.game = game;
    galleryState.index = index || 0;
    renderGalleryFrame();
    galleryDialog.showModal();
  }

  /* Multi-game detail dialog */
  function fillGameDialog(game) {
    if (!game) return;
    var copy = gameCopy(game, lang);
    var main = document.getElementById('dlg-main');
    var shots = game.shots && game.shots.length ? game.shots : (game.cover ? [game.cover] : []);
    main.src = shots[0] || '';
    main.alt = copy.name + ' — ' + t(lang, 'screenshot') + ' 1';
    document.getElementById('dlg-name').textContent = copy.name || '';
    document.getElementById('dlg-tagline').textContent = copy.tagline || '';
    document.getElementById('dlg-desc').textContent = copy.description || '';
    document.getElementById('dlg-meta').textContent = copy.meta || '';

    var thumbs = document.getElementById('dlg-thumbs');
    thumbs.textContent = '';
    shots.forEach(function (src, i) {
      var b = el('button', 'lightbox__thumb' + (i === 0 ? ' is-active' : ''));
      b.type = 'button';
      b.setAttribute('aria-label', t(lang, 'screenshot') + ' ' + (i + 1));
      var im = el('img');
      im.src = src;
      im.alt = '';
      b.appendChild(im);
      b.addEventListener('click', function () {
        main.src = src;
        main.alt = copy.name + ' — ' + t(lang, 'screenshot') + ' ' + (i + 1);
        thumbs.querySelectorAll('.lightbox__thumb').forEach(function (x) { x.classList.remove('is-active'); });
        b.classList.add('is-active');
      });
      thumbs.appendChild(b);
    });

    var stores = document.getElementById('dlg-stores');
    stores.textContent = '';
    var links = storeLinks(game);
    if (links.length) {
      links.forEach(function (l) { stores.appendChild(makeStoreBadge(l)); });
    } else {
      stores.appendChild(el('p', 'game-dlg-meta', t(lang, 'store_pending')));
    }
  }

  function openGameDialog(id) {
    var game = findGame(id);
    if (!game || !gameDialog) return;
    openGameId = id;
    fillGameDialog(game);
    gameDialog.showModal();
  }

  /* Language application */
  function applyLang(next) {
    lang = next;
    try { localStorage.setItem('lang', lang); } catch (e) { /* private mode */ }
    document.documentElement.lang = lang;
    document.title = t(lang, 'meta_title');
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t(lang, 'meta_description'));

    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      node.textContent = t(lang, node.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (node) {
      node.setAttribute('aria-label', t(lang, node.getAttribute('data-i18n-aria')));
    });

    renderHeroActions();
    renderFeaturedSpotlight();
    renderUpcoming();
    if (galleryDialog && galleryDialog.open) renderGalleryFrame();
    if (gameDialog && gameDialog.open && openGameId) fillGameDialog(findGame(openGameId));
  }

  /* Hero Parallax & Scroll State */
  var ticking = false;
  function updateScroll() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset || 0;
    if (nav) nav.classList.toggle('is-scrolled', y > 36);

    if (!hero || reduceMotion.matches) return;
    var heroHeight = hero.offsetHeight;
    if (y > heroHeight + 120) return;

    heroLayers.forEach(function (layer) {
      var speed = parseFloat(layer.getAttribute('data-speed')) || 0;
      if (speed === 0) return;
      var offset = Math.round(y * speed * 0.55 * 10) / 10;
      layer.style.transform = 'translate3d(0,' + offset + 'px,0)';
    });

    if (heroTitleWrap) {
      var titleOffset = Math.round(y * 0.24 * 10) / 10;
      heroTitleWrap.style.transform = 'translate3d(0,' + titleOffset + 'px,0)';
    }
    if (heroSubtitle) {
      var fade = Math.max(0, 1 - y / 340);
      heroSubtitle.style.opacity = String(fade);
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScroll);
    }
  }

  /* Mobile nav sheet */
  function setMenuOpen(open) {
    if (!navToggle || !navSheet) return;
    navSheet.hidden = !open;
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', t(lang, open ? 'nav_menu_close' : 'nav_menu_open'));
  }

  if (navToggle && navSheet) {
    navToggle.addEventListener('click', function () {
      setMenuOpen(navSheet.hidden);
    });
    navSheet.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenuOpen(false); });
    });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !navSheet.hidden) setMenuOpen(false);
    });
  }

  /* Lightbox & Dialog listeners */
  if (galleryDialog) {
    document.getElementById('gallery-close').addEventListener('click', function () { galleryDialog.close(); });
    document.getElementById('gallery-prev').addEventListener('click', function () {
      galleryState.index -= 1;
      renderGalleryFrame();
    });
    document.getElementById('gallery-next').addEventListener('click', function () {
      galleryState.index += 1;
      renderGalleryFrame();
    });
    galleryDialog.addEventListener('click', function (e) {
      if (e.target === galleryDialog) galleryDialog.close();
    });
    galleryDialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        galleryState.index -= 1;
        renderGalleryFrame();
      } else if (e.key === 'ArrowRight') {
        galleryState.index += 1;
        renderGalleryFrame();
      }
    });
  }

  if (gameDialog) {
    document.getElementById('dlg-close').addEventListener('click', function () { gameDialog.close(); });
    gameDialog.addEventListener('click', function (e) {
      if (e.target === gameDialog) gameDialog.close();
    });
    gameDialog.addEventListener('close', function () { openGameId = null; });
  }

  var langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLang(lang === 'en' ? 'tr' : 'en');
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyLang(pickLang(storedLang(), navigator.languages || [navigator.language]));
  updateScroll();
})();
