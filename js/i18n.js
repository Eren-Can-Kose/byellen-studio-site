// UI strings and language helpers. Loaded as a classic script (globals) and by Node tests.
// In `story` and `footer_statement`, [text] is drawn with a selection box and {text} glows.
var STRINGS = {
  en: {
    nav_games: 'Games',
    nav_studio: 'Studio',
    nav_faq: 'FAQ',
    nav_contact: 'Contact',
    lang_switch: 'Türkçe',
    lang_switch_label: 'Switch language to Turkish',
    hero_tagline: 'Small, cozy, wildly satisfying mobile games.',
    scroll: 'Scroll',
    story: 'We are a tiny studio making [mobile games] that feel {ridiculously satisfying}.',
    studio_body: 'byEllen Studio is an independent game studio making bright, easy-to-pick-up mobile games you keep coming back to. We sweat the small stuff: the squeak, the sparkle, the satisfying click.',
    games_title: 'Selected games',
    coming_soon: 'More on the way',
    coming_soon_body: 'Something new is cooking.',
    details: 'Details',
    close: 'Close',
    google_play: 'Get it on Google Play',
    app_store: 'Download on the App Store',
    store_pending: 'Store pages coming soon.',
    screenshot: 'Screenshot',
    marquee: 'SCRUB · SPLASH · SHINE · REPEAT ·',
    faq_title: 'Questions, answered.',
    faq_more: 'Anything else?',
    faq_q1: 'Are your games free?',
    faq_a1: 'Yes, they are free to download. Some show ads and offer optional in-app purchases, but you can play without paying.',
    faq_q2: 'Which devices can I play on?',
    faq_a2: 'Our games are on Android right now. Each game page shows where it is available.',
    faq_q3: 'Where is my progress saved?',
    faq_a3: 'On your device. We do not run our own servers, so your save stays with you. See the privacy policy for the details.',
    faq_q4: 'Found a bug or have an idea?',
    faq_a4: 'Tell us! Send an email with your device model and what happened. We read every message.',
    contact_title: 'Say hi.',
    contact_body: 'Feedback, bug reports, press or just a duck pun. We read everything.',
    contact_email: 'Email us',
    footer_statement: 'Games with that {satisfying} click.',
    footer_privacy: 'Privacy Policy',
    footer_rights: 'All rights reserved.',
    privacy_title: 'Privacy Policy',
    back_home: '← Back to home'
  },
  tr: {
    nav_games: 'Oyunlar',
    nav_studio: 'Stüdyo',
    nav_faq: 'SSS',
    nav_contact: 'İletişim',
    lang_switch: 'English',
    lang_switch_label: 'Dili İngilizce yap',
    hero_tagline: 'Küçük, sıcacık ve inanılmaz tatmin edici mobil oyunlar.',
    scroll: 'Kaydır',
    story: 'Küçük bir stüdyoyuz ve {inanılmaz tatmin edici} [mobil oyunlar] yapıyoruz.',
    studio_body: 'byEllen Studio, rengârenk, kolayca başlanan ve tekrar tekrar dönülen mobil oyunlar yapan bağımsız bir oyun stüdyosu. Küçük detayları önemsiyoruz: o gıcırtı, o parıltı, o tatmin edici tık.',
    games_title: 'Oyunlarımız',
    coming_soon: 'Daha fazlası yolda',
    coming_soon_body: 'Yeni bir şeyler pişiyor.',
    details: 'Detaylar',
    close: 'Kapat',
    google_play: "Google Play'den indir",
    app_store: "App Store'dan indir",
    store_pending: 'Mağaza sayfaları çok yakında.',
    screenshot: 'Ekran görüntüsü',
    marquee: 'OV · KÖPÜRT · PARLAT · TEKRARLA ·',
    faq_title: 'Merak edilenler.',
    faq_more: 'Başka bir sorun mu var?',
    faq_q1: 'Oyunlarınız ücretsiz mi?',
    faq_a1: 'Evet, indirmesi ücretsiz. Bazılarında reklam ve isteğe bağlı uygulama içi satın almalar var, ama ödeme yapmadan oynayabilirsin.',
    faq_q2: 'Hangi cihazlarda oynayabilirim?',
    faq_a2: 'Oyunlarımız şu an Android’de. Her oyunun sayfasında nerede bulunduğu yazıyor.',
    faq_q3: 'İlerlemem nerede saklanıyor?',
    faq_a3: 'Cihazında. Kendi sunucumuz yok, kaydın seninle kalır. Ayrıntılar gizlilik politikasında.',
    faq_q4: 'Bir hata mı buldun, bir fikrin mi var?',
    faq_a4: 'Bize yaz! Cihaz modelini ve ne olduğunu e-postayla gönder. Her mesajı okuyoruz.',
    contact_title: 'Merhaba de.',
    contact_body: 'Geri bildirim, hata bildirimi, basın ya da sadece bir ördek esprisi. Hepsini okuyoruz.',
    contact_email: 'E-posta gönder',
    footer_statement: 'O {tatmin edici} tık hissini veren oyunlar.',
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

// 'a [b] {c}' -> [{text:'a ',kind:'plain'},{text:'b',kind:'box'},{text:' ',kind:'plain'},{text:'c',kind:'glow'}]
function parseStory(str) {
  var parts = [];
  var re = /\[([^\]]+)\]|\{([^}]+)\}/g;
  var last = 0, m;
  while ((m = re.exec(str))) {
    if (m.index > last) parts.push({ text: str.slice(last, m.index), kind: 'plain' });
    parts.push(m[1] ? { text: m[1], kind: 'box' } : { text: m[2], kind: 'glow' });
    last = re.lastIndex;
  }
  if (last < str.length) parts.push({ text: str.slice(last), kind: 'plain' });
  return parts;
}

if (typeof module !== 'undefined') module.exports = { STRINGS: STRINGS, LANGS: LANGS, pickLang: pickLang, t: t, parseStory: parseStory };
