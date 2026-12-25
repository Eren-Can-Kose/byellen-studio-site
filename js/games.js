// Studio game catalog.
// To add a released or upcoming game: append an entry to GAMES and place its assets under assets/img/<id>/.
// - status: 'live' (released) or 'upcoming' (in development / announced)
// - featured: true pins a live game to the main showcase spotlight
// - Empty store URLs automatically hide that store button.
var GAMES = [
  {
    id: 'duck-wash',
    page: 'duck-wash-3d.html',
    status: 'live',
    featured: true,
    icon: 'assets/img/duck-wash/icon.png',
    cover: 'assets/img/duck-wash/shot-1.jpg',
    shots: [
      'assets/img/duck-wash/shot-1.jpg',
      'assets/img/duck-wash/shot-2.jpg',
      'assets/img/duck-wash/shot-3.jpg',
      'assets/img/duck-wash/shot-4.jpg',
      'assets/img/duck-wash/shot-5.jpg'
    ],
    links: { googlePlay: '', appStore: '' },
    en: {
      name: 'Duck Wash 3D',
      tagline: 'Scrub the ducks. Build the factory.',
      description: 'Grab your brush and scrub muddy rubber ducks until they sparkle. Unlock automated washers, collect rare ducks with silly hats, complete daily quests and grow your bathroom into a humming duck-washing factory.',
      genre: 'Cleaning · Tycoon',
      meta: 'Free · Android',
      highlights: [
        {
          title: 'Scrub by Hand',
          body: 'Wash muddy ducks right in the tub until every last speck shines.'
        },
        {
          title: 'Automate the Factory',
          body: 'Unlock collectors and washers, then upgrade speed, value and parallel slots.'
        },
        {
          title: 'Collect Rare Ducks',
          body: 'Fill your shelf with rare rubber ducks wearing silly hats and golden finishes.'
        },
        {
          title: 'Daily Quests',
          body: 'Complete wash orders and seven-day reward streaks to grow faster.'
        }
      ]
    },
    tr: {
      name: 'Duck Wash 3D',
      tagline: 'Ördekleri parlat, fabrikanı büyüt.',
      description: 'Fırçanı kap, çamurlu lastik ördekleri pırıl pırıl olana kadar ov. Otomatik yıkayıcıları aç, komik şapkalı nadir ördekleri topla, günlük görevleri tamamla ve banyonu tam otomatik bir ördek yıkama fabrikasına dönüştür.',
      genre: 'Temizlik · İşletme',
      meta: 'Ücretsiz · Android',
      highlights: [
        {
          title: 'Elle Ovarak Temizle',
          body: 'Çamurlu ördekleri küvette köpürtüp tek tek parlayana kadar yıka.'
        },
        {
          title: 'Fabrikanı Otomatikleştir',
          body: 'Toplayıcı ve yıkayıcıları aç; hız, değer ve paralel yuvaları yükselt.'
        },
        {
          title: 'Nadir Ördekleri Topla',
          body: 'Komik şapkalı nadir ördeklerle ve altın sürümlerle koleksiyonunu tamamla.'
        },
        {
          title: 'Günlük Görevler',
          body: 'Yıkama siparişlerini ve 7 günlük giriş ödüllerini toplayarak hızla ilerle.'
        }
      ]
    }
  },
  {
    id: 'lane-heroes',
    page: 'lane-heroes.html',
    status: 'upcoming',
    icon: 'assets/img/lane-heroes/icon.svg',
    cover: 'assets/img/lane-heroes/cover.svg',
    shots: [],
    links: { googlePlay: '', appStore: '' },
    en: {
      name: 'Lane Heroes',
      window: 'In Development',
      genre: '2D Idle Lane RPG',
      tagline: 'Six heroes, three sunlit realms and twilight boss fights.',
      description: 'Send your hero down a single scrolling battle lane, trigger skills manually or on auto, chain elemental combos and loot chests across six rarity tiers. Built for quick mobile sessions with offline gold earnings.',
      meta: 'Android · Landscape · Free to Play',
      highlights: [
        {
          title: 'Six Playable Heroes',
          body: 'Guardian, Scout, Elementalist, Oracle, Mechanist and Raider—each with 4 active skills, an ultimate and a 4-tier talent tree.'
        },
        {
          title: 'Three Parallax Realms',
          body: 'Fight across Whispering Forest, Crimson Canyon and Frost Citadel through 4 difficulty tiers and twilight boss stages.'
        },
        {
          title: 'Combos & 6-Tier Loot',
          body: 'Chain Steam Burst and Shatter combos while equipping 8 gear slots, socketing gems and merging upgrades.'
        },
        {
          title: 'Rift, Dungeons & Offline Gold',
          body: 'Climb cursed Rift floors, enter four daily dungeons and collect offline earnings when you return.'
        }
      ]
    },
    tr: {
      name: 'Lane Heroes',
      window: 'Geliştiriliyor',
      genre: '2D Tek Şeritli Idle RPG',
      tagline: 'Altı kahraman, üç paralaks bölge ve alacakaranlık boss savaşları.',
      description: 'Aktif kahramanını tek şeritli savaş yoluna gönder; yetenekleri ister otomatik ister elle tetikle, element komboları kur ve altı nadirlik kademesinde ganimet topla. Kısa mobil oturumlar ve çevrimdışı altın kazancı için tasarlandı.',
      meta: 'Android · Yatay Ekran · Ücretsiz',
      highlights: [
        {
          title: 'Altı Özgün Kahraman',
          body: 'Muhafız, İzci, Elementalist, Kâhin, Mekanist ve Yağmacı; her biri 4 aktif yetenek, 1 özel yetenek ve 4 kademeli yetenek ağacıyla.'
        },
        {
          title: 'Üç Paralaks Bölge',
          body: 'Fısıltı Ormanı, Kızıl Kanyon ve Buzul Kalesi boyunca 4 zorluk kademesi ve alacakaranlık boss aşamaları.'
        },
        {
          title: 'Kombolar ve 6 Kademeli Ganimet',
          body: 'Buhar Patlaması ve Buz Kırılması komboları kur; 8 ekipman yuvasını kuşan, mücevher tak ve birleştir.'
        },
        {
          title: 'Yarık, Zindanlar ve Çevrimdışı Altın',
          body: 'Lanetli Yarık katlarına tırman, dört günlük zindana gir ve oyuna döndüğünde çevrimdışı altınını topla.'
        }
      ]
    }
  }
];

function storeLinks(game) {
  var out = [];
  ['googlePlay', 'appStore'].forEach(function (store) {
    var url = game && game.links && game.links[store];
    if (url) out.push({ store: store, url: url });
  });
  return out;
}

function gameCopy(game, lang) {
  return (game && game[lang]) || (game && game.en) || {};
}

function liveGames(list) {
  return (list || GAMES).filter(function (g) { return g.status !== 'upcoming'; });
}

function upcomingGames(list) {
  return (list || GAMES).filter(function (g) { return g.status === 'upcoming'; });
}

function featuredGame(list) {
  var live = liveGames(list);
  for (var i = 0; i < live.length; i++) {
    if (live[i].featured) return live[i];
  }
  return live[0] || (list || GAMES)[0] || null;
}

if (typeof module !== 'undefined') {
  module.exports = {
    GAMES: GAMES,
    storeLinks: storeLinks,
    gameCopy: gameCopy,
    liveGames: liveGames,
    upcomingGames: upcomingGames,
    featuredGame: featuredGame
  };
}
