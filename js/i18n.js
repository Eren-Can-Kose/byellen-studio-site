// UI strings and language helpers. Loaded as a classic script (globals) and by Node tests.
var STRINGS = {
  en: {
    nav_games: 'Games',
    nav_studio: 'Studio',
    nav_contact: 'Contact',
    lang_switch: 'Türkçe',
    lang_switch_label: 'Switch language to Turkish',
    hero_tagline: 'Small, cozy, wildly satisfying mobile games.',
    hero_cta: 'See our games',
    games_title: 'Games',
    coming_soon: 'Coming soon',
    coming_soon_body: 'Something new is cooking.',
    details: 'Details',
    close: 'Close',
    google_play: 'Get it on Google Play',
    app_store: 'Download on the App Store',
    store_pending: 'Store pages coming soon.',
    screenshot: 'Screenshot',
    studio_title: 'Who we are',
    studio_body: 'byEllen Studio is an independent game studio making bright, easy-to-pick-up mobile games you keep coming back to. We sweat the small stuff: the squeak, the sparkle, the satisfying click.',
    contact_title: 'Say hi',
    contact_body: 'Feedback, bug reports, press or just a duck pun. We read everything.',
    contact_email: 'Email us',
    footer_privacy: 'Privacy Policy',
    footer_rights: 'All rights reserved.',
    privacy_title: 'Privacy Policy',
    back_home: '← Back to home'
  },
  tr: {
    nav_games: 'Oyunlar',
    nav_studio: 'Stüdyo',
    nav_contact: 'İletişim',
    lang_switch: 'English',
    lang_switch_label: 'Dili İngilizce yap',
    hero_tagline: 'Küçük, sıcacık ve inanılmaz tatmin edici mobil oyunlar.',
    hero_cta: 'Oyunlarımızı gör',
    games_title: 'Oyunlar',
    coming_soon: 'Yakında',
    coming_soon_body: 'Yeni bir şeyler pişiyor.',
    details: 'Detaylar',
    close: 'Kapat',
    google_play: "Google Play'den indir",
    app_store: "App Store'dan indir",
    store_pending: 'Mağaza sayfaları çok yakında.',
    screenshot: 'Ekran görüntüsü',
    studio_title: 'Biz kimiz?',
    studio_body: 'byEllen Studio, rengârenk, kolayca başlanan ve tekrar tekrar dönülen mobil oyunlar yapan bağımsız bir oyun stüdyosu. Küçük detayları önemsiyoruz: o gıcırtı, o parıltı, o tatmin edici tık.',
    contact_title: 'Merhaba de',
    contact_body: 'Geri bildirim, hata bildirimi, basın ya da sadece bir ördek esprisi. Hepsini okuyoruz.',
    contact_email: 'E-posta gönder',
    footer_privacy: 'Gizlilik Politikası',
    footer_rights: 'Tüm hakları saklıdır.',
    privacy_title: 'Gizlilik Politikası',
    back_home: '← Ana sayfaya dön'
  }
};

var LANGS = ['en', 'tr'];

function pickLang(stored, browserLangs) {
  if (LANGS.indexOf(stored) !== -1) return stored;
  var first = (browserLangs && browserLangs[0]) || '';
  return first.toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en';
}

function t(lang, key) {
  return (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key;
}

if (typeof module !== 'undefined') module.exports = { STRINGS: STRINGS, LANGS: LANGS, pickLang: pickLang, t: t };
