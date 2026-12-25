(function () {
  var langButton = document.getElementById('lang-toggle');
  var gamePage = document.querySelector('[data-game]');
  var game = gamePage && GAMES.find(function (item) {
    return item.id === gamePage.getAttribute('data-game');
  });
  var lang;

  function apply(next) {
    lang = next;
    try { localStorage.setItem('lang', lang); } catch (e) {}
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(function (article) {
      article.hidden = article.getAttribute('data-lang') !== lang;
    });
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      node.textContent = t(lang, node.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (node) {
      node.setAttribute('aria-label', t(lang, node.getAttribute('data-i18n-aria')));
    });

    if (!game) {
      document.title = t(lang, 'privacy_title') + ' · byEllen Studio';
      return;
    }

    var active = gamePage.querySelector('[data-lang="' + lang + '"]');
    var stores = active.querySelector('[data-game-stores]');
    var links = storeLinks(game);
    stores.textContent = '';
    links.forEach(function (link) {
      var anchor = document.createElement('a');
      anchor.className = 'btn btn--primary';
      anchor.href = link.url;
      anchor.textContent = t(lang, link.store === 'googlePlay' ? 'google_play' : 'app_store');
      stores.appendChild(anchor);
    });
    stores.hidden = links.length === 0;
    active.querySelector('[data-game-status]').hidden = links.length > 0;
  }

  var stored = null;
  try { stored = localStorage.getItem('lang'); } catch (e) {}
  langButton.addEventListener('click', function () { apply(lang === 'en' ? 'tr' : 'en'); });
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
  apply(pickLang(stored, navigator.languages || [navigator.language]));
})();
