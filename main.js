// Menga yoqadigan mahsulotlar ro'yxati
let yoqadiganlar = ["piyoz", "sarimsoq", "qalampir", "sabzi"];

// Menga yoqmaydigan mahsulotlar ro'yxati
let yoqmaydiganlar = ["7up", "buxton", "cheetos", "comfort", "dell", "domestos", "febreze", "givenchy", "hellman s", "kenzo", "lipton", "amazon", "nesquik", "pantene", "pover action", "rexone", "mars", "snickers", "rockster", "ariel", "alpen gold", "merinda", "axe", "areo", "cif", "cornetto", "diet coke", "dr peper", "unilever", "gillete", "hp", "kitkat", "maggi", "nestle", "mcdonalds", "pepsi", "pizza hut", "sadaf foods", "venus", "sodastream", "twix", "rich", "mandelez", "jacobs", "comet", "american eagle", "caterpillar", "coffee matte", "costa coffee", "diaor", "fanta", "felix", "hundai", "lenor", "magnum", "mercades benz", "oasis", "persil", "puma", "sprite", "viber", "fuse tea", "bounty", "bonaqua", "oreo", "lays", "tide", "burger king", "chanel", "coca cola", "curver", "disney", "pairy", "fendi", "head and shoulders", "kfc", "lipton choy", "lipton", "always", "mountain dew", "pampers", "braun", "pure life", "yum brands", "milky way", "m&m's", "p&g", "milka", "nescafe", "dove",];

// Foydalanuvchidan mahsulot nomini so'raymiz
let mahsulot = prompt("Mahsulot nomini kiriting:");

// Kiritilgan mahsulotni kichik harflarga o‘tkazamiz
mahsulot = mahsulot.toLowerCase();

if (yoqadiganlar.includes(mahsulot)) {
  alert("Bu mahsulot baykod emas ✅");
} else if (yoqmaydiganlar.includes(mahsulot)) {
  alert("Bu mahsulot baykod ❌");
} else {
  alert("Mahsulot nomini tog'ri yozganingizga ishonchingiz komilmi 🤔");
}