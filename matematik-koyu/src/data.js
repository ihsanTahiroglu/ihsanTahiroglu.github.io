import { ROOMS } from "./rooms.js";
export { ROOMS };
// ─────────────────────────────────────────────────────────────
// Matematik Köyü · İçerik dosyası (Türkçe + İngilizce)
// Tasarım: İhsan Tahiroğlu
// Yeni ev, oda veya metin eklemek için yalnızca bu dosyayı düzenleyin.
// Her metin { tr: "...", en: "..." } biçimindedir.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  title: { tr: "Matematik Köyü", en: "Math Village" },
  subtitle: {
    tr: "Evlere gir, odaları keşfet, duvardaki simülatörlerle matematiği yaşa.",
    en: "Enter the houses, explore the rooms and experience math through the wall simulators."
  },
  designer: {
    name: "İhsan Tahiroğlu",
    role: { tr: "Matematik Öğretmeni · Bandırma BİLSEM", en: "Mathematics Teacher · Bandırma BİLSEM" }
  },
  hub: "https://ihsantahiroglu.github.io/"
};

// Arayüz metinleri
export const UI = {
  tr: {
    start: "Serbest Dolaş", tour: "3 Dakikalık Tur", vr: "VR'a Gir", vrNo: "Bu cihazda VR yok",
    menu: "Menü", village: "Köy", lang: "EN", sound: "Sesli anlatım", soundOn: "Anlatım: Açık", soundOff: "Anlatım: Kapalı", musicOn: "Müzik: Açık", musicOff: "Müzik: Kapalı", sfxOn: "Ses efekti: Açık", sfxOff: "Ses efekti: Kapalı", sure: "Emin misin? Tekrar bas", houses: "Evler", noVoice: "Bu gözlükte sesli anlatım çalışmıyor. Kübo'nun yazılarını balonda okuyabilirsin.",
    passport: "Pasaport", back: "Geri", close: "Kapat", next: "İleri", stopTour: "Turu bitir", pause: "Durdur",
    toVillage: "Köye dön", toHall: "Salona dön", enter: "Eve gir", rooms: "Odalar",
    history: "Tarihçe", origin: "Nereden geldi?", daily: "Günlük hayatta",
    socratic: "Sokratik Sorular", hint: "İpucu", answer: "Cevabı göster", nextQ: "Sonraki soru", restartQ: "Baştan",
    simulator: "Simülatör", openOriginal: "Orijinal materyali aç (yeni sekme)", originalVr: "Orijinal 2B materyal: ",
    look: "Bak", left: "◀ Tarihçe", front: "Simülatör", right: "Sorular ▶",
    stamps: "Damgalar", badge: "Köy Rozeti", badgeText: "Tüm etkinlik odalarını tamamladın. Köy Rozeti senin!",
    designer: "Tasarımcı", credits: "Hakkında", modelCredits: "3B modeller (CC BY 4.0)", modelNote: "Modeller küçültülüp sıkıştırıldı; avatarın yürüme hareketi kodla eklendi.",
    vrHelp: "Tetik: seç / ışınla · Sol çubuk: yürü · Sağ çubuk: dön · B/Y: menü",
    flatHelp: "W A S D veya oklar: yürü · Sürükle: bak · Yere dokun: oraya yürü · Eve dokun: kapısına git · V: göz görünümü",
    fp: "Göz görünümü", tp: "Avatar görünümü", ggbOpen: "GeoGebra'da çalış", ggbSure: "VR kapanıp GeoGebra açılacak. Tekrar bas", rotate: "Paneli rahat okumak için telefonunu yan çevir.", rotateOk: "Dik tutmaya devam et", ggbVR: "VR'dan çık, GeoGebra'yı aç", openOriginalShort: "Orijinal materyal",
    vrHow: "Bu tarayıcı VR açamıyor. Quest'te Meta Quest Browser ile, telefonda Chrome ile aç; telefonu VR Box'a yerleştirip VR düğmesine dokun.",
    newVisitor: "Yeni ziyaretçi", newVisitorDone: "Pasaport sıfırlandı. Hoş geldin!", exitVR: "VR'dan çık",
    gazeHelp: "Seçmek için bakışını bir düğmede, kapıda ya da evde 1,5 saniye tut. Yere uzun bakarsan oraya ışınlanırsın.",
    full: "Tam oda", short: "Kısa oda", roomsVisited: "Gezilen oda", search: "Ev veya oda ara…",
    welcomeTitle: "Matematik Köyü'ne hoş geldin!", tapToStart: "Başlamak için bir düğmeye dokun",
    houseOf: "Ev", roomOf: "Oda", hallTitle: "Salon", exit: "Çıkış",
    stampGot: "Damga kazandın: ", soon: "Bu evin odaları hazırlanıyor. Yakında burada yeni etkinlikler olacak.", more: "Devamı",
    socraticShort: "❓ Sorular", trial: "Duruşma", trialTitle: "Duruşma: Bu iddia doğru mu?", trialAsk: "İddiayı oku, kararını ver. Sonra gerekçeyi incele.", vTrue: "Doğru", vFalse: "Yanlış", vUnknown: "Bilinmiyor", verdict: "Karar", levels: "Seviyeler", lvlSchool: "Ortaokul (5-8)", lvlBilsem: "BİLSEM: bir adım öte", onlyFlat: "Bu bağlantı telefonda veya bilgisayarda açılır."
  },
  en: {
    start: "Free Roam", tour: "3-Minute Tour", vr: "Enter VR", vrNo: "VR not available on this device",
    menu: "Menu", village: "Village", lang: "TR", sound: "Narration", soundOn: "Narration: On", soundOff: "Narration: Off", musicOn: "Music: On", musicOff: "Music: Off", sfxOn: "Sound effects: On", sfxOff: "Sound effects: Off", sure: "Sure? Press again", houses: "Houses", noVoice: "Spoken narration does not work on this headset. You can read Kübo's words in the bubble.",
    passport: "Passport", back: "Back", close: "Close", next: "Next", stopTour: "End tour", pause: "Pause",
    toVillage: "Back to village", toHall: "Back to hall", enter: "Enter house", rooms: "Rooms",
    history: "History", origin: "Where did it come from?", daily: "In daily life",
    socratic: "Socratic Questions", hint: "Hint", answer: "Show answer", nextQ: "Next question", restartQ: "Restart",
    simulator: "Simulator", openOriginal: "Open the original material (new tab)", originalVr: "Original 2D material: ",
    look: "Look", left: "◀ History", front: "Simulator", right: "Questions ▶",
    stamps: "Stamps", badge: "Village Badge", badgeText: "You completed every activity room. The Village Badge is yours!",
    designer: "Designer", credits: "About", modelCredits: "3D models (CC BY 4.0)", modelNote: "Models were resized and compressed; the avatar's walk is added in code.",
    vrHelp: "Trigger: select / teleport · Left stick: walk · Right stick: turn · B/Y: menu",
    flatHelp: "W A S D or arrows: walk · Drag: look · Tap the ground: walk there · Tap a house: go to its door · V: eye view",
    fp: "Eye view", tp: "Avatar view", ggbOpen: "Work in GeoGebra", ggbSure: "VR will close and GeoGebra open. Press again", rotate: "Turn your phone sideways to read the panel comfortably.", rotateOk: "Keep it upright", ggbVR: "Leave VR, open GeoGebra", openOriginalShort: "Original material",
    vrHow: "This browser cannot open VR. On Quest use Meta Quest Browser, on a phone use Chrome; put the phone in the VR Box and tap the VR button.",
    newVisitor: "New visitor", newVisitorDone: "Passport reset. Welcome!", exitVR: "Exit VR",
    gazeHelp: "To select, hold your gaze on a button, door or house for 1.5 seconds. Look at the ground a little longer to teleport there.",
    full: "Full room", short: "Short room", roomsVisited: "Rooms visited", search: "Search a house or room…",
    welcomeTitle: "Welcome to Math Village!", tapToStart: "Tap a button to begin",
    houseOf: "House", roomOf: "Room", hallTitle: "Hall", exit: "Exit",
    stampGot: "Stamp earned: ", soon: "The rooms of this house are being prepared. New activities will open here soon.", more: "More",
    socraticShort: "❓ Questions", trial: "Trial", trialTitle: "Trial: is this claim true?", trialAsk: "Read the claim and decide. Then study the reasoning.", vTrue: "True", vFalse: "False", vUnknown: "Unknown", verdict: "Verdict", levels: "Levels", lvlSchool: "Middle school (5-8)", lvlBilsem: "Gifted programme: one step further", onlyFlat: "This link opens on a phone or computer."
  }
};

// Rehber robot: Kübo (küp başlı, π antenli özgün rehber)
export const GUIDE = {
  name: "Kübo",
  intro: {
    tr: "Merhaba, ben Kübo! Bu köyde her ev bir matematik konusu, her oda bir alt konu. Bir eve dokun, içeri girelim.",
    en: "Hi, I'm Kübo! In this village every house is a math topic and every room is a subtopic. Tap a house and let's go in."
  },
  village: {
    tr: "Köy meydanındasın. Dört mahallede on bir ev var: Sayılar, Örüntü ve Cebir, Geometri, Veri ve Olasılık. Tabelaları izle, bir evin kapısına yürü ya da eve dokun.",
    en: "You are in the village square. Eleven houses stand in four neighbourhoods: Numbers, Patterns & Algebra, Geometry, Data & Chance. Follow the signs, walk to a door or tap a house."
  },
  hall: {
    tr: "Salondasın. Duvarlardaki kapılar odalara açılıyor. Yıldızlı kapılar tam donanımlı etkinlik odaları.",
    en: "You are in the hall. The doors on the walls open into rooms. Doors with a star are full activity rooms."
  },
  room: {
    tr: "Ön duvarda simülatör, sol duvarda tarihçe, sağ duvarda Sokratik sorular var. Etrafına bak!",
    en: "The simulator is on the front wall, history on the left wall and Socratic questions on the right wall. Look around!"
  },
  stamp: { tr: "Harika iş! Pasaportuna bir damga daha eklendi.", en: "Great work! Another stamp went into your passport." },
  badge: { tr: "Bütün damgalar tamam. Köy Rozeti artık senin!", en: "All the stamps are done. The Village Badge is yours!" }
};

const t = (tr, en) => ({ tr, en });
const q = (qtr, qen, htr, hen, atr, aen) => ({ q: t(qtr, qen), h: t(htr, hen), a: t(atr, aen) });

// ─────────────────────────────────────────────────────────────
// EVLER ve ODALAR
// full: true  → tarihçe + köken + günlük hayat + 4-5 Sokratik soru + damgalı simülatör
// full: false → kısa içerik + simülatör (varsa) ; içerik daha sonra genişletilebilir
// link        → İhsan Tahiroğlu'nun orijinal 2B materyali
// ─────────────────────────────────────────────────────────────
// ─────────────────────────────────────────────────────────────
// KÖY HARİTASI: mahalle › ev › oda
// Yeni mahalle: listeye bir nesne ekleyin (angle: meydana göre yön, derece; 0 = kuzey).
// Yeni ev: bir mahallenin "houses" listesine ekleyin.
// Yeni oda: içeriğini rooms.js'e yazın, id'sini bir evin "rooms" listesine ekleyin.
// Bir evde en fazla 6 oda kapısı görünür.
// ─────────────────────────────────────────────────────────────

export const MAHALLELER = [
  {
    id: "sayilar", angle: -50, color: "#E76F51",
    name: t("Sayılar Mahallesi", "Numbers Quarter"),
    desc: t("Doğal sayılar, sayıların karakterleri ve kesirler.", "Natural numbers, the characters of numbers, and fractions."),
    houses: [
      { id: "dogal", color: "#F4A261", roof: "#B5452B", name: t("Doğal Sayılar Evi", "House of Natural Numbers"),
        desc: t("Basamaklar, asal sayılar, çarpanlar, bölenler ve eski çarpma yöntemleri.", "Place value, primes, factors, divisors and old multiplication methods."),
        rooms: ["basamak", "asal", "carpanlar", "ulam", "bolen", "eskicarpma"] },
      { id: "karakter", color: "#F2CC8F", roof: "#9C4A1A", name: t("Sayı Karakterleri Evi", "House of Number Characters"),
        desc: t("Palindromlar, mutlu sayılar, Harshad sayıları; mükemmel, bol ve eksik sayılar.", "Palindromes, happy numbers, Harshad numbers; perfect, abundant and deficient numbers."),
        rooms: ["palindrom", "mutlu", "harshad", "kovan"] },
      { id: "kesirler", color: "#F7D488", roof: "#A6761D", name: t("Kesirler Evi", "House of Fractions"),
        desc: t("Bütünün parçaları: kesirler, ondalık gösterim, kesirlerle çarpma, rasyonel sayılar, yüzdeler ve Mısır kesirleri.", "Parts of a whole: fractions, decimals, multiplying fractions, rational numbers, percentages and Egyptian fractions."),
        rooms: ["kesir", "rasyonel", "yuzde", "horus", "ondalik", "kesircarp"] }
    ]
  },
  {
    id: "oruntu", angle: 30, color: "#7B2CBF",
    name: t("Örüntü ve Cebir Mahallesi", "Patterns & Algebra Quarter"),
    desc: t("Örüntüler, diziler ve denklemler.", "Patterns, sequences and equations."),
    houses: [
      { id: "oruntu", color: "#E0C3FC", roof: "#5A189A", name: t("Örüntü Evi", "House of Patterns"),
        desc: t("Fibonacci dizisi, çokgensel sayılar, kayıp kare bulmacası ve Collatz yolculuğu.", "The Fibonacci sequence, polygonal numbers, the missing-square puzzle and the Collatz journey."),
        rooms: ["fibonacci", "leonardo", "kumtahtasi", "kayipkare", "collatz"] },
      { id: "cebir", color: "#D7C3EA", roof: "#7B2CBF", name: t("Cebir Evi", "House of Algebra"),
        desc: t("Denklemler, cebirsel ifadeler ve işlem önceliği.", "Equations, algebraic expressions and order of operations."),
        rooms: ["denge", "ifade", "islem"] }
    ]
  },
  {
    id: "geometri", angle: 130, color: "#2F6690",
    name: t("Geometri Mahallesi", "Geometry Quarter"),
    desc: t("Şekiller, cisimler, simetri ve fraktallar.", "Shapes, solids, symmetry and fractals."),
    houses: [
      { id: "sekiller", color: "#BFD7EA", roof: "#2F6690", name: t("Şekiller Evi", "House of Shapes"),
        desc: t("Çokgenler, Pisagor bağıntısı, açınımlar, simetri, paralel doğrular ve kesen.", "Polygons, Pythagoras, nets, symmetry, parallel lines and a transversal."),
        rooms: ["cokgen", "pisagor", "acinim", "simetri", "paralel"] },
      { id: "olcme", color: "#F2D7C9", roof: "#B5523B", name: t("Ölçme Evi", "House of Measurement"),
        desc: t("Üçgenin açıları, alan, çember ve π, üçgende yardımcı elemanlar ve birim dönüşümleri.", "Angles of a triangle, area, the circle and π, special lines in a triangle and unit conversions."),
        rooms: ["ucgenaci", "alanlar", "cember", "yardimci", "birim"] },
      { id: "fraktal", color: "#CDEAC0", roof: "#3A7D44", name: t("Fraktal Evi", "House of Fractals"),
        desc: t("Kendine benzeyen şekiller ve sonsuzluk: Sierpiński üçgeni, kaos oyunu, Pascal üçgeni ve Hilbert'in sonsuz oteli.", "Self-similar shapes and infinity: the Sierpiński triangle, the chaos game, Pascal's triangle and Hilbert's infinite hotel."),
        rooms: ["sierpinski", "hilbert"] }
    ]
  },
  {
    id: "veri", angle: -130, color: "#6A994E",
    name: t("Veri, Olasılık ve Algoritma Mahallesi", "Data, Chance & Algorithms Quarter"),
    desc: t("Olasılık, sayma, algoritmalar ve şifreler.", "Probability, counting, algorithms and codes."),
    houses: [
      { id: "olasilik", color: "#C5E1A5", roof: "#4F772D", name: t("Olasılık ve Sayma Evi", "House of Chance & Counting"),
        desc: t("Olasılık deneyleri, grafikler, sayma problemleri ve güvercin yuvası ilkesi.", "Probability experiments, graphs, counting problems and the pigeonhole principle."),
        rooms: ["olasilik", "veri", "guvercin"] },
      { id: "algoritma", color: "#B8E0D2", roof: "#2A6F62", name: t("Algoritma Evi", "House of Algorithms"),
        desc: t("Hanoi Kuleleri, akış şemaları, sıralama ağları, terazi yarışı ve örüntü algoritmaları.", "Towers of Hanoi, flowcharts, sorting networks, the balance race and pattern algorithms."),
        rooms: ["hanoi", "akis", "siralama", "terazi", "kibrit"] },
      { id: "sifre", color: "#D6D1E8", roof: "#3D3B6E", name: t("Şifre Evi", "House of Codes"),
        desc: t("Sezar şifresi, fener sinyalleriyle ikili sayılar, frekans analizi, sayı tabanları, Polybius karesi, Maya ve Babil sayıları.", "The Caesar cipher, binary numbers with lighthouse signals, frequency analysis, number bases, the Polybius square, Maya and Babylonian numbers."),
        rooms: ["sezar", "fener", "frekans", "taban", "polybius", "eskisayi"] }
    ]
  }
];

// Düz ev listesi (uygulama içinde kullanılır)
export const HOUSES = MAHALLELER.flatMap(m => m.houses.map(h => Object.assign(h, { mahalle: m.id, rooms: h.rooms.map(id => ROOMS[id]).filter(Boolean) })));


// 3 dakikalık rehberli tur (her adım ~18 sn)
export const TOUR = [
  { go: "arch", text: t("Matematik Köyü'ne hoş geldin! Ben Kübo. Bu turda seni 3 dakikada köyün en ilginç odalarına götüreceğim.", "Welcome to Math Village! I'm Kübo. In this tour I'll take you to the most interesting rooms in 3 minutes.") },
  { go: "board", text: t("Köy meydanındaki pano, bu köyü tasarlayan öğretmenimiz İhsan Tahiroğlu'nu tanıtıyor.", "The board in the square introduces İhsan Tahiroğlu, the teacher who designed this village.") },
  { go: "overview", text: t("Köyde dört mahalle ve on bir ev var: Sayılar, Örüntü ve Cebir, Geometri, Veri-Olasılık-Algoritma. Her ev bir konu, içindeki her oda bir alt konu.", "There are four neighbourhoods and eleven houses: Numbers, Patterns & Algebra, Geometry, Data-Chance-Algorithms. Each house is a topic and each room inside it is a subtopic.") },
  { go: "room:sayilar/asal", wall: "front", text: t("Sayı Kuyusu'ndayız. Eratosthenes kalburuyla 2, 3, 5 ve 7'nin katlarını sildiğinde 1–100 arasındaki 25 asal sayı kalır.", "This is the Number Well. Cross out multiples of 2, 3, 5 and 7 with the Sieve of Eratosthenes and the 25 primes up to 100 remain."), act: "asalDemo" },
  { go: "room:sayilar/asal", wall: "left", text: t("Her odanın sol duvarında tarihçe var: Öklid, asal sayıların sonsuz çok olduğunu 2300 yıl önce ispatladı.", "The left wall of every room shows history: Euclid proved 2300 years ago that there are infinitely many primes.") },
  { go: "room:geometri/acinim", wall: "front", text: t("Cisim Atölyesi'nde cisim masanın üstünde. Tetiğe basınca (ya da cisme dokununca) küpün açınımı katlanıp açılır.", "In the Solids Workshop the solid is on the table. Press the trigger (or tap the solid) and the cube's net folds and unfolds."), act: "foldDemo" },
  { go: "room:cebir/denge", wall: "front", text: t("Denge Odası: denklem bir terazidir. x'i doğru tahmin edince tahterevalli dengeye gelir.", "Balance Room: an equation is a balance. Guess x correctly and the seesaw levels out."), act: "dengeDemo" },
  { go: "room:oruntu/fibonacci", wall: "front", text: t("Fibonacci Tarlası: ayçiçeği tohumları 137,5°'lik altın açıyla dizilir. Açıyı değiştirip farkı gör.", "Fibonacci Field: sunflower seeds are placed at the golden angle of 137.5°. Change the angle and see the difference."), act: "fiboDemo" },
  { go: "room:veri/olasilik", wall: "front", text: t("Olasılık Pazarı: 100 kez zar atınca her yüz yaklaşık 1/6 oranında gelir.", "Probability Market: roll the die 100 times and each face appears about 1/6 of the time."), act: "zarDemo" },
  { go: "room:veri/olasilik", wall: "right", text: t("Sağ duvardaki Sokratik sorular düşünmeni sağlar: önce ipucu, sonra cevap.", "The Socratic questions on the right wall make you think: first a hint, then the answer.") },
  { go: "village", text: t("Tur bitti! Şimdi istediğin eve girip serbestçe dolaşabilirsin. Etkinlik odalarındaki damgaları topla, Köy Rozeti'ni kazan.", "The tour is over! Now enter any house and roam freely. Collect the stamps of the activity rooms to earn the Village Badge.") }
];

// Simülatör metinleri
export const SIM = {
  asal: {
    tr: { title: "Eratosthenes Eleği (1–100)", step: "{pG} katlarını ele", done: "Eleme bitti!", reset: "Baştan", found: "Kalan asal sayılar: {n}", info: "Sırayla 2, 3, 5 ve 7'nin katlarını ele. 1 asal değildir.", why: "√100 = 10. 10'dan küçük asalların katlarını silmek yeterli." },
    en: { title: "Sieve of Eratosthenes (1–100)", step: "Cross out multiples of {p}", done: "Sieving done!", reset: "Reset", found: "Primes left: {n}", info: "Cross out multiples of 2, 3, 5 and 7 in turn. 1 is not prime.", why: "√100 = 10. Crossing out multiples of primes below 10 is enough." }
  },
  pisagor: {
    tr: { title: "Pisagor Bahçesi", triple: "Pisagor üçlüsü buldun!", notInt: "c tam sayı değil", tip: "a ve b'yi değiştir; karelerin alanlarını karşılaştır." },
    en: { title: "Pythagoras Garden", triple: "You found a Pythagorean triple!", notInt: "c is not a whole number", tip: "Change a and b; compare the areas of the squares." }
  },
  kesir: {
    tr: { title: "Kesir Fırını", order: "Sipariş: pizzanın {f} kadarı", slices: "Dilim sayısı", chosen: "Seçilen", check: "Teslim et", ok: "Doğru! {a} = {b}", no: "Henüz değil. Seçtiğin: {a}", next: "Yeni sipariş", tap: "Dilimlere dokunarak seç", served: "Teslim edilen sipariş: {n}/3", simple: "sade hâli", decimal: "ondalık", percent: "yüzde" },
    en: { title: "Fraction Bakery", order: "Order: {f} of a pizza", slices: "Slices", chosen: "Chosen", check: "Serve", ok: "Correct! {a} = {b}", no: "Not yet. You chose: {a}", next: "New order", tap: "Tap slices to choose", served: "Orders served: {n}/3", simple: "simplest", decimal: "decimal", percent: "percent" }
  },
  acinim: {
    tr: { title: "Açınım Atölyesi", cube: "Küp", pyr: "Kare piramit", prism: "Üçgen prizma", fold: "Katla", unfold: "Aç", amount: "Katlanma", F: "Yüz", V: "Köşe", E: "Ayrıt", euler: "K − A + Y = {v} − {e} + {f} = 2", tip: "Ortadaki cisme dokunarak da katlayabilirsin (VR'da tetikle)." },
    en: { title: "Net Workshop", cube: "Cube", pyr: "Square pyramid", prism: "Triangular prism", fold: "Fold", unfold: "Unfold", amount: "Folding", F: "Faces", V: "Vertices", E: "Edges", euler: "V − E + F = {v} − {e} + {f} = 2", tip: "You can also fold it by tapping the solid in the middle (trigger in VR)." }
  },
  denge: {
    tr: { title: "Denklem Tahterevallisi", guess: "x tahmini", left: "Sol ağır: x'i küçült", right: "Sağ ağır: x'i büyüt", bal: "Denge! x = {x}", steps: "Çözüm adımları", next: "Yeni denklem", solved: "Çözülen denklem: {n}/3", sub: "İki taraftan {b} çıkar", div: "İki tarafı {aD} böl" },
    en: { title: "Equation Seesaw", guess: "Guess x", left: "Left is heavier: make x smaller", right: "Right is heavier: make x bigger", bal: "Balanced! x = {x}", steps: "Solution steps", next: "New equation", solved: "Equations solved: {n}/3", sub: "Subtract {b} from both sides", div: "Divide both sides by {a}" }
  },
  olasilik: {
    tr: { title: "Olasılık Pazarı", one: "Tek zar", two: "İki zar (toplam)", roll: "{n} kez at", reset: "Sıfırla", total: "Toplam atış: {n}", theory: "Teorik", exp: "Deneysel", tip: "100 atıştan sonra damga kazanırsın." },
    en: { title: "Probability Market", one: "One die", two: "Two dice (sum)", roll: "Roll {n}×", reset: "Reset", total: "Total rolls: {n}", theory: "Theoretical", exp: "Experimental", tip: "You earn a stamp after 100 rolls." }
  },
  fibonacci: {
    tr: { title: "Fibonacci Tarlası", angle: "Dönme açısı", seeds: "Tohum", golden: "Altın açı ≈ 137,5°", seq: "Dizi", ratio: "Oran", more: "Sonraki terim", tip: "Açıyı 137,5° yap ve sarmalları gör." },
    en: { title: "Fibonacci Field", angle: "Turn angle", seeds: "Seeds", golden: "Golden angle ≈ 137.5°", seq: "Sequence", ratio: "Ratio", more: "Next term", tip: "Set the angle to 137.5° and see the spirals." }
  },
  simetri: {
    tr: { title: "Simetri Değirmeni", v: "Dikey eksen", h: "Yatay eksen", r90: "90° dönme", r180: "180° dönme", clear: "Temizle", tip: "Sol ızgaraya dokunarak desen çiz.", preset: "Örnek desen", draw: "Çizimin", res: "Sonuç" },
    en: { title: "Symmetry Mill", v: "Vertical axis", h: "Horizontal axis", r90: "90° rotation", r180: "180° rotation", clear: "Clear", tip: "Tap the left grid to draw a pattern.", preset: "Sample pattern", draw: "Your drawing", res: "Result" }
  },
  basamak: {
    tr: { title: "Basamak Tablosu", places: ["Yüz binler", "On binler", "Binler", "Yüzler", "Onlar", "Birler"], read: "Okunuşu", expand: "Çözümleme", random: "Rastgele sayı" },
    en: { title: "Place Value Chart", places: ["Hundred thousands", "Ten thousands", "Thousands", "Hundreds", "Tens", "Ones"], read: "In words", expand: "Expanded form", random: "Random number" }
  },
  carpanlar: {
    tr: { title: "Çubuk Kesme", rod: "Çubuk uzunluğu", piece: "Parça uzunluğu", cut: "Kes", ok: "{p} cm'lik {k} parça. {p}, {nG} çarpanıdır.", rest: "{p} cm ile kesince {r} cm artıyor. {p}, {nG} çarpanı değil.", found: "Bulunan çarpanlar", all: "Hepsini buldun!" },
    en: { title: "Rod Cutting", rod: "Rod length", piece: "Piece length", cut: "Cut", ok: "{k} pieces of {p} cm. {p} is a factor of {n}.", rest: "Cutting by {p} cm leaves {r} cm. {p} is not a factor of {n}.", found: "Factors found", all: "You found them all!" }
  },
  islem: {
    tr: { title: "İşlem Önceliği Tahterevallisi", leftSide: "Sol taraf", pick: "Sağ tarafa bir kart seç", eq: "Denge! İki taraf da {v}", heavyL: "Sol ağır ({l} > {r})", heavyR: "Sağ ağır ({l} < {r})", next: "Yeni soru", steps: "Adımlar" },
    en: { title: "Order of Operations Seesaw", leftSide: "Left side", pick: "Pick a card for the right side", eq: "Balanced! Both sides are {v}", heavyL: "Left is heavier ({l} > {r})", heavyR: "Right is heavier ({l} < {r})", next: "New question", steps: "Steps" }
  },
  rasyonel: {
    tr: { title: "Rasyonel Sayıları Sırala", tip: "Kartlara küçükten büyüğe dokun.", ok: "Doğru sıra!", no: "{a} sırada değil. Daha küçük bir sayı var.", next: "Yeni kartlar" },
    en: { title: "Order the Rational Numbers", tip: "Tap the cards from smallest to largest.", ok: "Correct order!", no: "{a} is not next. There is a smaller number.", next: "New cards" }
  },
  yuzde: {
    tr: { title: "Yüzde Izgarası", tip: "Kareleri boya veya düğmeleri kullan." },
    en: { title: "Percent Grid", tip: "Shade squares or use the buttons." }
  },
  ifade: {
    tr: { title: "İfade Makinesi", pick: "İfade seç", table: "Değer tablosu" },
    en: { title: "Expression Machine", pick: "Choose an expression", table: "Table of values" }
  },
  cokgen: {
    tr: { title: "Çokgen Laboratuvarı", n: "Kenar sayısı", diag: "Köşegenler", show: "Köşegenleri göster", sum: "İç açılar toplamı", one: "Bir iç açı (düzgün)", names: { 3: "Üçgen", 4: "Dörtgen", 5: "Beşgen", 6: "Altıgen", 7: "Yedigen", 8: "Sekizgen", 9: "Dokuzgen", 10: "Ongen", 11: "Onbirgen", 12: "Onikigen" } },
    en: { title: "Polygon Lab", n: "Number of sides", diag: "Diagonals", show: "Show diagonals", sum: "Interior angle sum", one: "One interior angle (regular)", names: { 3: "Triangle", 4: "Quadrilateral", 5: "Pentagon", 6: "Hexagon", 7: "Heptagon", 8: "Octagon", 9: "Nonagon", 10: "Decagon", 11: "Hendecagon", 12: "Dodecagon" } }
  },
  veri: {
    tr: { title: "Sütun Grafiği", cats: ["Elma", "Muz", "Çilek", "Portakal"], vote: "+1 oy", reset: "Sıfırla", total: "Toplam oy: {n}", mode: "Mod: {m}", nomode: "Tek bir mod yok" },
    en: { title: "Bar Chart", cats: ["Apple", "Banana", "Strawberry", "Orange"], vote: "+1 vote", reset: "Reset", total: "Total votes: {n}", mode: "Mode: {m}", nomode: "No single mode" }
  }
};
