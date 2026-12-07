// The studio's games. To add a game: add an entry here and put its images in assets/img/<id>/.
// Empty store links hide that store's button.
var GAMES = [
  {
    id: 'duck-wash',
    status: 'live',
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
      description: 'Grab your brush and scrub muddy rubber ducks until they sparkle. Unlock new tools, collect rare ducks with silly hats, take on daily quests and grow your bathroom into a fully automated duck-washing factory.',
      genre: 'Cleaning · Tycoon',
      meta: 'Free · Android'
    },
    tr: {
      name: 'Duck Wash 3D',
      tagline: 'Ördekleri parlat, fabrikanı büyüt.',
      description: 'Fırçanı kap, çamurlu lastik ördekleri pırıl pırıl olana kadar ov. Yeni aletler aç, komik şapkalı nadir ördekleri topla, günlük görevleri tamamla ve banyonu tamamen otomatik bir ördek yıkama fabrikasına dönüştür.',
      genre: 'Temizlik · İşletme',
      meta: 'Ücretsiz · Android'
    }
  }
];

function storeLinks(game) {
  var out = [];
  ['googlePlay', 'appStore'].forEach(function (store) {
    var url = game.links && game.links[store];
    if (url) out.push({ store: store, url: url });
  });
  return out;
}

function gameCopy(game, lang) {
  return game[lang] || game.en;
}

if (typeof module !== 'undefined') module.exports = { GAMES: GAMES, storeLinks: storeLinks, gameCopy: gameCopy };
