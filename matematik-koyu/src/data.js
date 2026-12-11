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
    menu: "Menü", village: "Köy", lang: "EN", sound: "Sesli anlatım", soundOn: "Ses: Açık", soundOff: "Ses: Kapalı",
    passport: "Pasaport", back: "Geri", close: "Kapat", next: "İleri", stopTour: "Turu bitir", pause: "Durdur",
    toVillage: "Köye dön", toHall: "Salona dön", enter: "Eve gir", rooms: "Odalar",
    history: "Tarihçe", origin: "Nereden geldi?", daily: "Günlük hayatta",
    socratic: "Sokratik Sorular", hint: "İpucu", answer: "Cevabı göster", nextQ: "Sonraki soru", restartQ: "Baştan",
    simulator: "Simülatör", openOriginal: "Orijinal materyali aç (yeni sekme)", originalVr: "Orijinal 2B materyal: ",
    look: "Bak", left: "◀ Tarihçe", front: "Simülatör", right: "Sorular ▶",
    stamps: "Damgalar", badge: "Köy Rozeti", badgeText: "8 etkinlik odasının hepsini tamamladın. Köy Rozeti senin!",
    designer: "Tasarımcı", credits: "Hakkında",
    vrHelp: "Tetik: seç / ışınla · Sol çubuk: yürü · Sağ çubuk: dön · B/Y: menü",
    flatHelp: "Sürükle: bak · Dokun veya tıkla: seç · İki parmak: yakınlaş",
    newVisitor: "Yeni ziyaretçi", newVisitorDone: "Pasaport sıfırlandı. Hoş geldin!", exitVR: "VR'dan çık",
    gazeHelp: "Seçmek için bakışını bir düğmede, kapıda ya da evde 1,5 saniye tut. Yere uzun bakarsan oraya ışınlanırsın.",
    full: "Tam oda", short: "Kısa oda", roomsVisited: "Gezilen oda", search: "Ev veya oda ara…",
    welcomeTitle: "Matematik Köyü'ne hoş geldin!", tapToStart: "Başlamak için bir düğmeye dokun",
    houseOf: "Ev", roomOf: "Oda", hallTitle: "Salon", exit: "Çıkış",
    stampGot: "Damga kazandın: ", onlyFlat: "Bu bağlantı telefonda veya bilgisayarda açılır."
  },
  en: {
    start: "Free Roam", tour: "3-Minute Tour", vr: "Enter VR", vrNo: "VR not available on this device",
    menu: "Menu", village: "Village", lang: "TR", sound: "Narration", soundOn: "Voice: On", soundOff: "Voice: Off",
    passport: "Passport", back: "Back", close: "Close", next: "Next", stopTour: "End tour", pause: "Pause",
    toVillage: "Back to village", toHall: "Back to hall", enter: "Enter house", rooms: "Rooms",
    history: "History", origin: "Where did it come from?", daily: "In daily life",
    socratic: "Socratic Questions", hint: "Hint", answer: "Show answer", nextQ: "Next question", restartQ: "Restart",
    simulator: "Simulator", openOriginal: "Open the original material (new tab)", originalVr: "Original 2D material: ",
    look: "Look", left: "◀ History", front: "Simulator", right: "Questions ▶",
    stamps: "Stamps", badge: "Village Badge", badgeText: "You completed all 8 activity rooms. The Village Badge is yours!",
    designer: "Designer", credits: "About",
    vrHelp: "Trigger: select / teleport · Left stick: walk · Right stick: turn · B/Y: menu",
    flatHelp: "Drag: look · Tap or click: select · Pinch: zoom",
    newVisitor: "New visitor", newVisitorDone: "Passport reset. Welcome!", exitVR: "Exit VR",
    gazeHelp: "To select, hold your gaze on a button, door or house for 1.5 seconds. Look at the ground a little longer to teleport there.",
    full: "Full room", short: "Short room", roomsVisited: "Rooms visited", search: "Search a house or room…",
    welcomeTitle: "Welcome to Math Village!", tapToStart: "Tap a button to begin",
    houseOf: "House", roomOf: "Room", hallTitle: "Hall", exit: "Exit",
    stampGot: "Stamp earned: ", onlyFlat: "This link opens on a phone or computer."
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
    tr: "Köy meydanındasın. Beş evden birini seç. Turuncu çatılı ev Sayılar Evi, lacivert çatılı ev Geometri Evi.",
    en: "You are in the village square. Pick one of the five houses. The orange-roofed one is the House of Numbers, the dark blue one is the House of Geometry."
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
  badge: { tr: "Sekiz damganın hepsi tamam. Köy Rozeti artık senin!", en: "All eight stamps are done. The Village Badge is yours!" }
};

const t = (tr, en) => ({ tr, en });
const q = (qtr, qen, htr, hen, atr, aen) => ({ q: t(qtr, qen), h: t(htr, hen), a: t(atr, aen) });

// ─────────────────────────────────────────────────────────────
// EVLER ve ODALAR
// full: true  → tarihçe + köken + günlük hayat + 4-5 Sokratik soru + damgalı simülatör
// full: false → kısa içerik + simülatör (varsa) ; içerik daha sonra genişletilebilir
// link        → İhsan Tahiroğlu'nun orijinal 2B materyali
// ─────────────────────────────────────────────────────────────
export const HOUSES = [
  {
    id: "sayilar", color: "#F4A261", roof: "#E76F51",
    name: t("Sayılar Evi", "House of Numbers"),
    desc: t("Doğal sayılardan asal sayılara, çarpanlardan işlem önceliğine: sayıların dünyası.",
            "From natural numbers to primes, from factors to order of operations: the world of numbers."),
    rooms: [
      {
        id: "basamak", full: false, sim: "basamak", link: "https://ihsantahiroglu.github.io/sayi-galaksisi/",
        name: t("Basamak Odası", "Place Value Room"),
        intro: t("Bir rakamın değeri, bulunduğu basamağa göre değişir. 5, birler basamağında 5; yüz binler basamağında 500 000 eder.",
                 "A digit's value depends on its place. A 5 in the ones place is 5; in the hundred-thousands place it is 500 000."),
        history: t("Bugün kullandığımız onluk basamak sistemi ve sıfır Hindistan'da gelişti. Brahmagupta, 628 yılında sıfırı bir sayı olarak ele alan kurallar yazdı.",
                   "The base-ten place value system and zero we use today developed in India. In 628 Brahmagupta wrote rules that treated zero as a number."),
        origin: t("Bu rakamlar Harezmî'nin kitaplarıyla İslam dünyasına, Fibonacci'nin 1202 tarihli Liber Abaci kitabıyla Avrupa'ya yayıldı.",
                  "These numerals spread to the Islamic world through al-Khwarizmi's books and to Europe through Fibonacci's Liber Abaci of 1202."),
        daily: t("Banka hesabı, nüfus sayıları, telefon numaraları, fiyat etiketleri.",
                 "Bank balances, population figures, phone numbers, price tags."),
        socratic: [
          q("405 sayısındaki 0 ne işe yarıyor? Silersek ne olur?", "What is the 0 in 405 doing? What happens if we delete it?",
            "0'ı silince 45 olur. Değer değişti mi?", "Deleting it gives 45. Did the value change?",
            "0, onlar basamağının boş olduğunu gösterir. O olmadan 4 yüzler basamağında kalamaz.", "The 0 shows the tens place is empty. Without it the 4 cannot stay in the hundreds place."),
          q("Aynı rakamlarla yazılabilen en büyük ve en küçük üç basamaklı sayı hangisi: 3, 0, 7?", "Using the digits 3, 0, 7, what are the largest and smallest three-digit numbers?",
            "En büyük rakam en soldaki basamağa gitmeli.", "The largest digit should go to the leftmost place.",
            "En büyük 730, en küçük 307. 0 en başa gelemez, yoksa sayı iki basamaklı olur.", "Largest 730, smallest 307. 0 cannot lead, or the number would have two digits.")
        ]
      },
      {
        id: "asal", full: true, sim: "asal",
        name: t("Asal Sayılar Odası · Sayı Kuyusu", "Prime Numbers Room · Number Well"),
        intro: t("Asal sayı, 1'den büyük olup yalnızca 1'e ve kendisine bölünen sayıdır. Eratosthenes eleği ile 1–100 arasındaki asalları bul.",
                 "A prime is a number greater than 1 that is divisible only by 1 and itself. Find the primes from 1 to 100 with the Sieve of Eratosthenes."),
        history: t("Öklid, MÖ 300 civarında yazdığı Elemanlar kitabında asal sayıların sonsuz çok olduğunu ispatladı. Kanıtı bugün de okullarda öğretilir: sonlu bir asal listesi varsayılır ve hepsinin çarpımına 1 eklenerek listede olmayan bir asal çarpan bulunur.",
                   "Around 300 BC Euclid proved in his Elements that there are infinitely many primes. The proof is still taught today: assume a finite list of primes, multiply them all and add 1, and you find a prime factor that is not on the list."),
        origin: t("Elek yöntemi, İskenderiye'de çalışan Kireneli Eratosthenes'e (MÖ yaklaşık 276–194) atfedilir. Eratosthenes aynı zamanda Dünya'nın çevresini gölge ölçümleriyle hesaplayan bilgindir.",
                  "The sieve is credited to Eratosthenes of Cyrene (about 276–194 BC), who worked in Alexandria. He is also the scholar who estimated the Earth's circumference from shadow measurements."),
        daily: t("İnternette alışveriş yaparken kullanılan şifreleme (RSA), çok büyük iki asal sayının çarpımını çarpanlarına ayırmanın zorluğuna dayanır.",
                 "The encryption used when you shop online (RSA) relies on how hard it is to factor the product of two very large primes."),
        socratic: [
          q("1 neden asal sayı değildir?", "Why is 1 not a prime number?",
            "Asal sayının tam olarak kaç farklı böleni vardır?", "Exactly how many different divisors does a prime have?",
            "Asal sayının tam iki farklı böleni vardır: 1 ve kendisi. 1'in tek böleni vardır, bu yüzden asal değildir.", "A prime has exactly two different divisors: 1 and itself. 1 has only one divisor, so it is not prime."),
          q("Elekte 2'nin katlarını sildikten sonra 2 dışında hiç çift sayı kalır mı?", "After crossing out the multiples of 2, is any even number other than 2 left?",
            "Her çift sayı 2'nin bir katıdır.", "Every even number is a multiple of 2.",
            "Hayır. 2 tek çift asal sayıdır; diğer bütün çift sayılar 2'ye bölünür.", "No. 2 is the only even prime; every other even number is divisible by 2."),
          q("1–100 arasında 7'den sonra 11'in katlarını silmeye neden gerek yok?", "Why don't we need to cross out multiples of 11 after 7 in 1–100?",
            "11'in 100'den küçük katlarını düşün: 22, 33, … Bunlar zaten silindi mi?", "Think of multiples of 11 below 100: 22, 33, … Are they already crossed out?",
            "11 × 11 = 121 > 100. 11'in 100'den küçük her katının 11'den küçük bir çarpanı var ve zaten silindi. √100 = 10 olduğu için 10'a kadar olan asallar yeter.", "11 × 11 = 121 > 100. Every multiple of 11 below 100 has a smaller factor and is already crossed out. Since √100 = 10, primes up to 10 are enough."),
          q("1–100 arasında kaç asal sayı kaldı?", "How many primes are left between 1 and 100?",
            "Elekte boyanmamış sayıları say (1 hariç).", "Count the numbers that are not crossed out (except 1).",
            "25 asal sayı var: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97.", "There are 25 primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97.")
        ]
      },
      {
        id: "carpanlar", full: false, sim: "carpanlar", link: "https://ihsantahiroglu.github.io/carpanlar-cubuk/",
        name: t("Çarpanlar Odası", "Factors Room"),
        intro: t("Bir çubuğu artık kalmadan eşit parçalara bölebiliyorsan, parça uzunluğu çubuk uzunluğunun bir çarpanıdır.",
                 "If you can cut a rod into equal pieces with nothing left over, the piece length is a factor of the rod length."),
        history: t("Öklid, Elemanlar'ın VII. kitabında iki sayının en büyük ortak bölenini bulan algoritmayı anlattı. Bu, bugün hâlâ kullanılan en eski algoritmalardan biridir.",
                   "In Book VII of the Elements, Euclid described the algorithm for the greatest common divisor of two numbers. It is one of the oldest algorithms still in use."),
        origin: t("Eşit paylaştırma ve ölçme ihtiyacı; tarlaları, kumaşları ve tahılı eşit bölmek.",
                  "The need to share and measure equally: dividing fields, cloth and grain into equal parts."),
        daily: t("Sınıfı eşit gruplara ayırmak, fayansları duvara artıksız dizmek.", "Splitting a class into equal groups, fitting tiles on a wall with no gaps."),
        socratic: [
          q("12 cm'lik çubuk kaç farklı uzunlukta eşit parçaya bölünebilir?", "In how many different equal piece lengths can a 12 cm rod be cut?",
            "12'yi tam bölen sayıları sırayla dene: 1, 2, 3 …", "Try the numbers that divide 12 exactly: 1, 2, 3 …",
            "6 farklı uzunluk: 1, 2, 3, 4, 6, 12. Bunlar 12'nin çarpanlarıdır.", "6 lengths: 1, 2, 3, 4, 6, 12. These are the factors of 12."),
          q("Çarpanları ikişer ikişer eşleyince ne fark ediyorsun?", "What do you notice when you pair the factors?",
            "1 × 12, 2 × 6 …", "1 × 12, 2 × 6 …",
            "Her çarpanın bir eşi var ve çarpımları sayının kendisi. Tam kare sayılarda bir çarpan kendisiyle eşleşir (36'da 6 × 6).", "Every factor has a partner and their product is the number. In square numbers one factor pairs with itself (6 × 6 for 36).")
        ]
      },
      {
        id: "islem", full: false, sim: "islem", link: "https://ihsantahiroglu.github.io/tahterevalli-oyunu/",
        name: t("İşlem Önceliği Odası", "Order of Operations Room"),
        intro: t("Önce parantez, sonra üslü ifadeler, sonra çarpma-bölme, en son toplama-çıkarma. Tahterevalli iki tarafın sonucunu karşılaştırır.",
                 "First parentheses, then powers, then multiplication-division, last addition-subtraction. The seesaw compares the results of both sides."),
        history: t("İşlem önceliği kuralları, cebirsel gösterimin yaygınlaştığı 16.–18. yüzyıllarda yavaş yavaş ortak bir anlaşma hâline geldi.",
                   "The order of operations became a shared convention gradually, as algebraic notation spread in the 16th–18th centuries."),
        origin: t("Herkesin aynı ifadeden aynı sonucu bulması için konulmuş bir yazım anlaşmasıdır.",
                  "It is a writing agreement so that everyone gets the same result from the same expression."),
        daily: t("Hesap makinesi ve tablo programları bu kurallara göre hesaplar.", "Calculators and spreadsheets compute by these rules."),
        socratic: [
          q("2 + 3 × 4 kaçtır: 20 mi, 14 mü?", "Is 2 + 3 × 4 equal to 20 or 14?",
            "Hangi işlem önce yapılır?", "Which operation comes first?",
            "14. Önce 3 × 4 = 12, sonra 2 + 12 = 14. 20 bulmak için (2 + 3) × 4 yazmak gerekir.", "14. First 3 × 4 = 12, then 2 + 12 = 14. To get 20 you must write (2 + 3) × 4."),
          q("Kurallar olmasaydı ne olurdu?", "What would happen without these rules?",
            "Aynı ifadeyi iki arkadaşın farklı sırayla hesapladığını düşün.", "Imagine two friends computing the same expression in different orders.",
            "Aynı ifade farklı sonuçlar verirdi; matematik dilinde anlaşamazdık.", "The same expression would give different results; we could not agree in the language of math.")
        ]
      }
    ]
  },
  {
    id: "kesirler", color: "#F7D488", roof: "#D4A017",
    name: t("Kesirler Evi", "House of Fractions"),
    desc: t("Bütünün parçaları: kesirler, rasyonel sayılar ve yüzdeler.", "Parts of a whole: fractions, rational numbers and percentages."),
    rooms: [
      {
        id: "kesir", full: true, sim: "kesir",
        name: t("Kesir Fırını", "Fraction Bakery"),
        intro: t("Pizzayı eşit dilimlere böl, istenen kesri hazırla. 2/4 ile 1/2'nin aynı miktar olduğunu dilimlerle gör.",
                 "Cut the pizza into equal slices and prepare the requested fraction. See with slices that 2/4 and 1/2 are the same amount."),
        history: t("Eski Mısırlılar 1/2, 1/3, 1/4 gibi payı 1 olan birim kesirleri kullandı. Yaklaşık MÖ 1650'ye tarihlenen Rhind Papirüsü, ekmek ve bira paylaştırma problemleriyle doludur.",
                   "Ancient Egyptians used unit fractions such as 1/2, 1/3, 1/4. The Rhind Papyrus, dated around 1650 BC, is full of problems about sharing bread and beer."),
        origin: t("Pay ile paydayı ayıran yatay çizgiyi Arap matematikçiler kullandı; Fibonacci 1202'de bu gösterimi Avrupa'ya taşıdı. Ondalık kesirleri 15. yüzyılda Semerkant'ta el-Kâşî sistemli biçimde anlattı.",
                  "Arab mathematicians used the horizontal bar between numerator and denominator; Fibonacci carried it to Europe in 1202. In the 15th century al-Kashi in Samarkand explained decimal fractions systematically."),
        daily: t("Yemek tarifleri (yarım su bardağı), indirimler, saatin çeyrekleri, müzikte nota süreleri.",
                 "Recipes (half a cup), discounts, quarters of an hour, note lengths in music."),
        socratic: [
          q("Bir pizzayı 4 eşit dilime böldün ve 2 dilim yedin. Bunu başka hangi kesirle söyleyebilirsin?", "You cut a pizza into 4 equal slices and ate 2. What other fraction says the same?",
            "Dilimleri ikişer ikişer birleştirsen kaç büyük dilim olur?", "If you joined the slices in pairs, how many big slices would there be?",
            "2/4 = 1/2. Pay ve payda aynı sayıyla bölününce (sadeleştirme) kesrin değeri değişmez.", "2/4 = 1/2. Dividing numerator and denominator by the same number (simplifying) does not change the value."),
          q("Dilimler eşit olmasaydı 1/4 diyebilir miydik?", "If the slices were not equal, could we still say 1/4?",
            "Kesirde payda neyi anlatır?", "What does the denominator tell us?",
            "Hayır. Payda, bütünün kaç EŞİT parçaya bölündüğünü gösterir.", "No. The denominator tells how many EQUAL parts the whole is divided into."),
          q("1/3 mü büyük, 1/4 mü?", "Which is larger, 1/3 or 1/4?",
            "Aynı pizzayı 3 kişiyle mi, 4 kişiyle mi paylaşmak istersin?", "Would you rather share the same pizza with 3 people or 4?",
            "1/3 büyüktür. Pay aynıyken payda büyüdükçe dilim küçülür.", "1/3 is larger. With the same numerator, a bigger denominator means a smaller slice."),
          q("3/4 pizza yüzde kaçtır?", "What percentage is 3/4 of a pizza?",
            "Paydayı 100 yapmayı dene.", "Try making the denominator 100.",
            "3/4 = 75/100 = %75 = 0,75.", "3/4 = 75/100 = 75% = 0.75.")
        ]
      },
      {
        id: "rasyonel", full: false, sim: "rasyonel", link: "https://ihsantahiroglu.github.io/rasyonelsayisiralama/",
        name: t("Rasyonel Sayılar Odası", "Rational Numbers Room"),
        intro: t("Rasyonel sayılar a/b biçiminde yazılabilen sayılardır (b ≠ 0). Kartları küçükten büyüğe seç, sayı doğrusunda yerlerini gör.",
                 "Rational numbers can be written as a/b (b ≠ 0). Pick the cards from smallest to largest and see their places on the number line."),
        history: t("Çin'de Dokuz Bölüm (Jiuzhang Suanshu) kitabında pozitif sayılar kırmızı, negatif sayılar siyah çubuklarla gösterildi. Brahmagupta 628'de negatif sayılarla işlem kurallarını yazdı.",
                   "In China's Nine Chapters (Jiuzhang Suanshu), positive numbers were shown with red rods and negatives with black rods. In 628 Brahmagupta wrote rules for operating with negatives."),
        origin: t("Sayı doğrusunu 1685'te John Wallis cebir kitabında kullandı.", "John Wallis used the number line in his algebra book of 1685."),
        daily: t("Hava sıcaklığı (−3,5 °C), deniz seviyesinin altı, borç ve alacak.", "Temperatures (−3.5 °C), below sea level, debts and credits."),
        socratic: [
          q("−1/2 mi büyük, −1/3 mü?", "Which is larger, −1/2 or −1/3?",
            "Sayı doğrusunda hangisi 0'a daha yakın?", "Which one is closer to 0 on the number line?",
            "−1/3 daha büyüktür; sıfıra daha yakındır, yani daha sağdadır.", "−1/3 is larger; it is closer to zero, so it is further right."),
          q("0 ile 1 arasında kaç rasyonel sayı vardır?", "How many rational numbers are there between 0 and 1?",
            "İki rasyonel sayının ortasını bulmayı dene, sonra tekrar.", "Try finding the midpoint of two rationals, then again.",
            "Sonsuz çok. İki rasyonel sayının arasına her zaman bir tane daha sığar.", "Infinitely many. Between any two rationals there is always another one.")
        ]
      },
      {
        id: "yuzde", full: false, sim: "yuzde",
        name: t("Yüzdeler Odası", "Percentages Room"),
        intro: t("Yüzde, paydası 100 olan kesirdir. 100 karelik ızgarada boyanan her kare %1'dir.",
                 "A percentage is a fraction with denominator 100. Each shaded square of the 100-square grid is 1%."),
        history: t("Roma İmparatorluğu'nda Augustus döneminde satışlardan yüzde birlik vergi alındı. İngilizcedeki percent sözcüğü Latince per centum (yüz başına) ifadesinden gelir.",
                   "Under Emperor Augustus, Rome collected a one-percent tax on sales. The word percent comes from the Latin per centum (by the hundred)."),
        origin: t("Ticaret ve vergide oranları karşılaştırmanın ortak yolu olarak doğdu.", "It arose as a common way to compare rates in trade and taxes."),
        daily: t("İndirim etiketleri, pil göstergesi, oy oranları.", "Discount tags, battery indicators, vote shares."),
        socratic: [
          q("%50 indirimden sonra %50 zam yapılırsa fiyat eski hâline döner mi?", "After a 50% discount and then a 50% increase, is the price back where it started?",
            "100 TL ile dene.", "Try with 100 TL.",
            "Hayır. 100 → 50 → 75 TL olur. İkinci yüzde daha küçük bir sayının yüzdesidir.", "No. 100 → 50 → 75 TL. The second percentage is taken of a smaller number.")
        ]
      }
    ]
  },
  {
    id: "cebir", color: "#D7C3EA", roof: "#7B2CBF",
    name: t("Cebir Evi", "House of Algebra"),
    desc: t("Bilinmeyeni bul, örüntüyü yakala: denklemler, örüntüler ve cebirsel ifadeler.",
            "Find the unknown, catch the pattern: equations, patterns and algebraic expressions."),
    rooms: [
      {
        id: "denge", full: true, sim: "denge",
        name: t("Denge Odası · Tahterevalli", "Balance Room · Seesaw"),
        intro: t("Denklem bir terazidir: iki taraf eşitse denge vardır. x kutusunun ağırlığını tahmin et, tahterevalliyi dengele.",
                 "An equation is a balance: if both sides are equal, it balances. Guess the weight of the x box and balance the seesaw."),
        history: t("Bağdat'taki Beytü'l-Hikme'de çalışan Harezmî, 820 civarında el-Kitâbü'l-Muhtasar fî Hisâbi'l-Cebr ve'l-Mukâbele adlı kitabı yazdı. 'Cebir' (algebra) kelimesi bu kitaptaki el-cebr sözcüğünden, 'algoritma' kelimesi ise Harezmî'nin adından gelir.",
                   "Al-Khwarizmi, working at the House of Wisdom in Baghdad, wrote 'The Compendious Book on Calculation by Completion and Balancing' around 820. The word algebra comes from al-jabr in its title, and algorithm comes from al-Khwarizmi's name."),
        origin: t("el-cebr 'tamamlama', el-mukâbele 'karşılıklı dengeleme' demektir: iki tarafa aynı işlemi yapmak. Eşittir işaretini (=) 1557'de Robert Recorde kullandı, çünkü 'iki paralel çizgiden daha eşit bir şey olamaz' diye düşündü.",
                  "Al-jabr means 'completion' and al-muqabala means 'balancing': doing the same thing to both sides. Robert Recorde introduced the equals sign (=) in 1557, because 'no two things can be more equal' than two parallel lines."),
        daily: t("Bütçe hesabı, tarifte malzeme oranı, taksi ücreti = açılış + km × birim fiyat.",
                 "Budgeting, recipe ratios, taxi fare = starting fee + km × price per km."),
        socratic: [
          q("Terazinin iki kefesinden de 3 birim alırsak denge bozulur mu?", "If we take 3 units from both pans, does the balance break?",
            "İki taraf başta eşitti. Aynı miktar azalınca?", "Both sides were equal. What if each loses the same amount?",
            "Bozulmaz. Eşitliğin iki tarafına aynı işlem yapılırsa eşitlik korunur.", "No. Doing the same operation to both sides keeps the equality."),
          q("2x + 3 = 11 denkleminde ilk adım ne olmalı?", "In 2x + 3 = 11, what should the first step be?",
            "x'i yalnız bırakmak için önce neyi uzaklaştırmalıyız?", "To leave x alone, what should we remove first?",
            "İki taraftan 3 çıkar: 2x = 8. Sonra iki tarafı 2'ye böl: x = 4.", "Subtract 3 from both sides: 2x = 8. Then divide both sides by 2: x = 4."),
          q("Bulduğun x değerinin doğru olduğundan nasıl emin olursun?", "How can you be sure your x is correct?",
            "x'i denklemde yerine koy.", "Substitute x into the equation.",
            "Yerine koyma: 2 · 4 + 3 = 11. İki taraf eşitse cevap doğrudur.", "Substitute: 2 · 4 + 3 = 11. If both sides are equal, the answer is right."),
          q("Tahterevalli sola eğiliyorsa tahminin büyük mü, küçük mü?", "If the seesaw tips left, is your guess too big or too small?",
            "Sol tarafta x kutuları var.", "The x boxes are on the left.",
            "Büyük. Sol taraf daha ağır, yani x'i küçültmelisin.", "Too big. The left side is heavier, so make x smaller.")
        ]
      },
      {
        id: "fibonacci", full: true, sim: "fibonacci",
        name: t("Fibonacci Tarlası", "Fibonacci Field"),
        intro: t("1, 1, 2, 3, 5, 8, 13… Her sayı önceki ikisinin toplamı. Ayçiçeğindeki tohumlar bu dizinin izini taşır.",
                 "1, 1, 2, 3, 5, 8, 13… Each number is the sum of the two before. Sunflower seeds carry the trace of this sequence."),
        history: t("Pisalı Leonardo (Fibonacci), 1202'de yazdığı Liber Abaci kitabında tavşan çiftlerinin aylara göre çoğalmasını soran bir problemle bu diziyi Avrupa'ya tanıttı.",
                   "Leonardo of Pisa (Fibonacci) introduced this sequence to Europe in his Liber Abaci of 1202, with a problem about how rabbit pairs multiply month by month."),
        origin: t("Dizi, Fibonacci'den yüzyıllar önce Hindistan'da şiir ölçülerini sayan Pingala, Virahanka ve Hemachandra gibi bilginlerin çalışmalarında görülür.",
                  "Centuries before Fibonacci, the sequence appears in India in the work of scholars such as Pingala, Virahanka and Hemachandra, who counted poetic meters."),
        daily: t("Ayçiçeği, çam kozalağı ve ananasta sarmal sayıları çoğu zaman ardışık iki Fibonacci sayısıdır (ör. 34 ve 55). Altın oran yaklaşık 1,618'dir.",
                 "In sunflowers, pine cones and pineapples the numbers of spirals are often two consecutive Fibonacci numbers (e.g. 34 and 55). The golden ratio is about 1.618."),
        socratic: [
          q("8'den sonraki iki Fibonacci sayısı nedir?", "What are the two Fibonacci numbers after 8?",
            "Kural: son iki sayıyı topla. 5 + 8 = ?", "Rule: add the last two. 5 + 8 = ?",
            "13 ve 21. (5 + 8 = 13, 8 + 13 = 21)", "13 and 21. (5 + 8 = 13, 8 + 13 = 21)"),
          q("Ardışık iki sayının oranına bak: 8/5, 13/8, 21/13… Ne oluyor?", "Look at the ratio of consecutive terms: 8/5, 13/8, 21/13… What happens?",
            "Hesap makinesiyle ondalık hâllerini bul.", "Find their decimals with a calculator.",
            "1,6; 1,625; 1,615… Oranlar altın orana (φ ≈ 1,618) yaklaşır.", "1.6; 1.625; 1.615… The ratios approach the golden ratio (φ ≈ 1.618)."),
          q("Simülatörde açıyı 90° yapınca tohumlar neden düz kollar oluşturuyor?", "In the simulator, why do the seeds form straight arms at 90°?",
            "90°, 360°'nin kaçta biri?", "What fraction of 360° is 90°?",
            "90° = 360°/4 olduğu için her 4 tohumda bir aynı yöne dönülür ve 4 düz kol oluşur, aralar boş kalır.", "Since 90° = 360°/4, every 4th seed points the same way, so 4 straight arms appear and gaps stay empty."),
          q("Bitki neden yaklaşık 137,5° kullanıyor olabilir?", "Why might the plant use about 137.5°?",
            "Bu açıyla tohumlar hiç tam olarak hizalanıyor mu?", "Do the seeds ever line up exactly at this angle?",
            "137,5° (altın açı) 360°'nin basit bir kesri değildir; tohumlar hiç üst üste binmez ve alan en verimli biçimde dolar.", "137.5° (the golden angle) is not a simple fraction of 360°; seeds never line up and the space fills most efficiently.")
        ]
      },
      {
        id: "ifade", full: false, sim: "ifade",
        name: t("Cebirsel İfadeler Odası", "Algebraic Expressions Room"),
        intro: t("Harfler sayıların yerini tutar. x'i değiştir, ifadenin değerini tablo hâlinde izle.",
                 "Letters stand for numbers. Change x and follow the value of the expression in a table."),
        history: t("François Viète 1591'de bilinmeyenler ve bilinenler için harf kullanmayı sistemleştirdi. Descartes 1637'de bilinmeyenler için x, y, z harflerini yaygınlaştırdı.",
                   "In 1591 François Viète systematized using letters for unknowns and knowns. In 1637 Descartes popularized x, y, z for unknowns."),
        origin: t("Uzun cümlelerle yazılan problemleri kısa ve genel biçimde yazma ihtiyacı.", "The need to write problems that were stated in long sentences in a short, general form."),
        daily: t("Telefon tarifesi: 50 + 2x (x = ek GB).", "Phone plan: 50 + 2x (x = extra GB)."),
        socratic: [
          q("3x + 2 ifadesinde x her 1 arttığında değer kaç artar?", "In 3x + 2, how much does the value grow when x grows by 1?",
            "Tablodaki ardışık değerlerin farkına bak.", "Look at the difference between consecutive values in the table.",
            "3 artar; x'in katsayısı 3'tür.", "It grows by 3; the coefficient of x is 3.")
        ]
      }
    ]
  },
  {
    id: "geometri", color: "#90BEDE", roof: "#2F6690",
    name: t("Geometri Evi", "House of Geometry"),
    desc: t("Şekiller, cisimler ve simetri: uzayı ölçmenin ve düzenin matematiği.", "Shapes, solids and symmetry: the math of measuring space and order."),
    rooms: [
      {
        id: "pisagor", full: true, sim: "pisagor",
        name: t("Pisagor Bahçesi", "Pythagoras Garden"),
        intro: t("Dik üçgende dik kenarlar üzerine kurulan karelerin alanları toplamı, hipotenüs üzerindeki karenin alanına eşittir: a² + b² = c².",
                 "In a right triangle, the areas of the squares on the two legs add up to the area of the square on the hypotenuse: a² + b² = c²."),
        history: t("Sisamlı Pisagor (MÖ yaklaşık 570–495) ve okulu bu bağıntıyla anılır. Öklid, Elemanlar'ın I. kitabının 47. önermesinde bir ispat verdi; bugün yüzlerce farklı ispatı bilinir.",
                   "Pythagoras of Samos (about 570–495 BC) and his school are linked to this relation. Euclid gave a proof in Book I, Proposition 47 of the Elements; hundreds of different proofs are known today."),
        origin: t("Bağıntı Pisagor'dan çok önce biliniyordu: yaklaşık MÖ 1800'e tarihlenen Babil tableti Plimpton 322, Pisagor üçlüleriyle ilgili sayılar içerir. Çin'de bu bağıntı 'gougu' adıyla bilinir.",
                  "The relation was known long before Pythagoras: the Babylonian tablet Plimpton 322, dated around 1800 BC, contains numbers related to Pythagorean triples. In China it is known as the 'gougu' theorem."),
        daily: t("Ekran boyutu (köşegen inç), merdivenin duvara güvenli dayanması, haritada kuş uçuşu mesafe.",
                 "Screen sizes (diagonal inches), leaning a ladder safely, straight-line distance on a map."),
        socratic: [
          q("a = 3 ve b = 4 iken c kaçtır?", "If a = 3 and b = 4, what is c?",
            "3² + 4² = 9 + 16. Hangi sayının karesi bu?", "3² + 4² = 9 + 16. Which number squared gives this?",
            "c² = 25, c = 5. (3, 4, 5) bir Pisagor üçlüsüdür.", "c² = 25, c = 5. (3, 4, 5) is a Pythagorean triple."),
          q("(3, 4, 5) üçlüsünü 2 ile çarparsak yine dik üçgen olur mu?", "If we multiply (3, 4, 5) by 2, is it still a right triangle?",
            "6² + 8² hesapla.", "Compute 6² + 8².",
            "Evet: 36 + 64 = 100 = 10². Bu üçgene benzer her üçgen de dik üçgendir.", "Yes: 36 + 64 = 100 = 10². Every triangle similar to it is also right."),
          q("Hipotenüs neden her zaman en uzun kenardır?", "Why is the hypotenuse always the longest side?",
            "c² = a² + b² ise c², a²'den büyük olabilir mi?", "If c² = a² + b², can c² be bigger than a²?",
            "c² = a² + b², a² ve b²'den büyüktür; o hâlde c, a ve b'den uzundur. Ayrıca en büyük açı (90°) karşısındadır.", "c² = a² + b² is bigger than both a² and b², so c is longer than a and b. It is also opposite the largest angle (90°)."),
          q("a = 1, b = 1 olursa c tam sayı olur mu?", "If a = 1 and b = 1, is c a whole number?",
            "c² = 2. Hangi tam sayının karesi 2'dir?", "c² = 2. Which whole number squared is 2?",
            "Hayır, c = √2 ≈ 1,414. Bu sayı kesir olarak yazılamaz; irrasyoneldir.", "No, c = √2 ≈ 1.414. It cannot be written as a fraction; it is irrational.")
        ]
      },
      {
        id: "acinim", full: true, sim: "acinim", link: "https://ihsantahiroglu.github.io/cisim-atolyesi/",
        name: t("Geometri Atölyesi · Açınımlar", "Geometry Workshop · Nets"),
        intro: t("Odanın ortasındaki cismi kontrolcüyle (veya parmağınla) aç ve kapat. Küp, kare piramit ve üçgen prizmanın açınımlarını incele.",
                 "Fold and unfold the solid in the middle of the room with the controller (or your finger). Explore the nets of a cube, a square pyramid and a triangular prism."),
        history: t("Alman ressam ve matematikçi Albrecht Dürer, 1525'te yayımladığı ölçme kitabında çokyüzlülerin açınımlarını basılı olarak gösteren ilk kişilerden oldu.",
                   "The German painter and mathematician Albrecht Dürer, in his book on measurement published in 1525, was among the first to print nets of polyhedra."),
        origin: t("Leonhard Euler 1750'lerde çokyüzlülerde köşe, ayrıt ve yüz sayıları arasındaki bağıntıyı yazdı: K − A + Y = 2.",
                  "In the 1750s Leonhard Euler wrote the relation between vertices, edges and faces of polyhedra: V − E + F = 2."),
        daily: t("Kargo kutuları, süt kutuları ve hediye paketleri açınımlardan kesilip katlanarak üretilir.",
                 "Shipping boxes, milk cartons and gift boxes are cut from nets and folded."),
        socratic: [
          q("Küpün kaç yüzü, kaç köşesi, kaç ayrıtı var?", "How many faces, vertices and edges does a cube have?",
            "Açınımdaki kareleri say, sonra katlanmış küpte köşeleri say.", "Count the squares in the net, then count the corners of the folded cube.",
            "6 yüz, 8 köşe, 12 ayrıt. 8 − 12 + 6 = 2.", "6 faces, 8 vertices, 12 edges. 8 − 12 + 6 = 2."),
          q("Kare piramitte Euler bağıntısı tutuyor mu?", "Does Euler's relation hold for the square pyramid?",
            "Taban 1 kare, yan yüzler 4 üçgen. Köşeler: tabanın 4 köşesi ve tepe.", "Base 1 square, sides 4 triangles. Vertices: 4 base corners and the apex.",
            "5 köşe − 8 ayrıt + 5 yüz = 2. Evet, tutuyor.", "5 vertices − 8 edges + 5 faces = 2. Yes, it holds."),
          q("Altı kareyi rastgele birleştirirsek her zaman küp olur mu?", "If we join six squares at random, do we always get a cube?",
            "Altı kareyi tek sıra hâlinde dizersen katlanır mı?", "If you put six squares in one row, does it fold?",
            "Hayır. Küpün tam 11 farklı açınımı vardır; altı karelik her şekil katlanmaz.", "No. A cube has exactly 11 different nets; not every six-square shape folds."),
          q("Açınımın alanı ile cismin yüzey alanı arasında nasıl bir ilişki var?", "How is the area of the net related to the surface area of the solid?",
            "Katlarken alan değişir mi?", "Does folding change the area?",
            "Eşittir. Açınımın alanı, cismin yüzey alanıdır.", "They are equal. The area of the net is the surface area of the solid.")
        ]
      },
      {
        id: "cokgen", full: false, sim: "cokgen", link: "https://ihsantahiroglu.github.io/geometricokgen/",
        name: t("Çokgenler Odası", "Polygons Room"),
        intro: t("Kenar sayısını değiştir; köşegen sayısı ve iç açılar toplamı nasıl değişiyor?", "Change the number of sides; how do the diagonals and the sum of interior angles change?"),
        history: t("Gauss 1796'da, henüz 18 yaşındayken, düzgün 17-genin pergel ve cetvelle çizilebileceğini gösterdi.",
                   "In 1796, aged 18, Gauss showed that a regular 17-gon can be drawn with compass and straightedge."),
        origin: t("Arazi ölçümü ve süsleme sanatları; arı peteğindeki altıgenler.", "Land surveying and decorative arts; the hexagons of honeycombs."),
        daily: t("Trafik levhaları (sekizgen DUR levhası), futbol topu desenleri, karo döşemeler.", "Traffic signs (the octagonal STOP sign), football patterns, floor tiles."),
        socratic: [
          q("Bir n-genin iç açılar toplamı neden (n − 2) · 180°?", "Why is the interior angle sum of an n-gon (n − 2) · 180°?",
            "Tek bir köşeden çizilen köşegenler çokgeni kaç üçgene ayırır?", "Into how many triangles do the diagonals from one vertex split the polygon?",
            "Bir köşeden çizilen köşegenler çokgeni n − 2 üçgene ayırır, her üçgen 180° getirir.", "The diagonals from one vertex split it into n − 2 triangles, each contributing 180°.")
        ]
      },
      {
        id: "simetri", full: true, sim: "simetri",
        name: t("Simetri Değirmeni", "Symmetry Mill"),
        intro: t("Izgaraya bir desen çiz; Kübo onu dikey veya yatay eksene göre yansıtsın ya da 90°/180° döndürsün.",
                 "Draw a pattern on the grid; Kübo reflects it in a vertical or horizontal axis or rotates it 90°/180°."),
        history: t("Selçuklu ve Osmanlı taş, çini ve ahşap süslemeleri yansıma ve dönme simetrisinin ustaca örnekleridir. 1228–1229'da yapılan Divriği Ulu Camii ve Darüşşifası UNESCO Dünya Mirası listesindedir.",
                   "Seljuk and Ottoman stone, tile and wood decorations are masterful examples of reflection and rotational symmetry. The Great Mosque and Hospital of Divriği, built in 1228–1229, is on the UNESCO World Heritage list."),
        origin: t("Düzlemi tekrarlayan desenlerin tam 17 farklı simetri türü (duvar kâğıdı grupları) olduğunu 1891'de Evgraf Fedorov kanıtladı.",
                  "In 1891 Evgraf Fedorov proved that patterns repeating across the plane have exactly 17 types of symmetry (the wallpaper groups)."),
        daily: t("Kelebek kanatları, logolar, kar taneleri (6 katlı dönme simetrisi), değirmen pervaneleri.",
                 "Butterfly wings, logos, snowflakes (6-fold rotational symmetry), windmill blades."),
        socratic: [
          q("Bir kareyi kaç farklı eksene göre katlarsan iki yarısı çakışır?", "Along how many different lines can you fold a square so the halves match?",
            "Kenarların orta noktalarından ve köşelerden geçen doğruları düşün.", "Think of lines through the midpoints of sides and through corners.",
            "4 simetri ekseni: 2 tanesi kenar ortalarından, 2 tanesi köşegenlerden geçer.", "4 lines of symmetry: 2 through midpoints of sides, 2 along the diagonals."),
          q("4 kanatlı değirmen pervanesi en az kaç derece dönünce aynı görünür?", "What is the smallest turn that makes a 4-blade windmill look the same?",
            "360°'yi kanat sayısına böl.", "Divide 360° by the number of blades.",
            "90°. Pervanenin 4. dereceden dönme simetrisi vardır.", "90°. The blades have rotational symmetry of order 4."),
          q("Bir şeklin yansıması ile 180° dönmesi her zaman aynı mıdır?", "Is a reflection of a shape always the same as its 180° rotation?",
            "Simülatörde 'L' harfi gibi bir desen çizip iki modu karşılaştır.", "Draw an 'L'-like pattern in the simulator and compare the two modes.",
            "Hayır. Yansıma yönü ters çevirir (ayna görüntüsü), dönme çevirmez. Bazı şekillerde sonuçlar tesadüfen aynı olabilir.", "No. Reflection flips orientation (a mirror image), rotation does not. For some shapes the results can coincidentally match.")
        ]
      }
    ]
  },
  {
    id: "veri", color: "#C5E1A5", roof: "#6A994E",
    name: t("Veri ve Olasılık Evi", "House of Data & Chance"),
    desc: t("Şansı ölç, veriyi oku: olasılık deneyleri ve grafikler.", "Measure chance, read data: probability experiments and graphs."),
    rooms: [
      {
        id: "olasilik", full: true, sim: "olasilik",
        name: t("Olasılık Pazarı", "Probability Market"),
        intro: t("Zarı 1, 10 veya 100 kez at. Deneme sayısı arttıkça deneysel olasılık teorik olasılığa yaklaşma eğilimindedir.",
                 "Roll the die 1, 10 or 100 times. As the number of trials grows, the experimental probability tends to approach the theoretical probability."),
        history: t("Blaise Pascal ve Pierre de Fermat 1654'te mektuplaşarak yarıda kesilen bir oyunda puanların, oyuncuların kazanma olasılığına göre nasıl adilce paylaştırılacağını çözdü; bu yazışma olasılık kuramının başlangıcı sayılır.",
                   "In 1654 Blaise Pascal and Pierre de Fermat solved, by letter, how to share the points of an interrupted game fairly, according to each player's chance of winning; this correspondence is seen as the start of probability theory."),
        origin: t("Gerolamo Cardano 1500'lerde zar atışlarının olası sonuçlarını sayan bir kitap yazdı. Jacob Bernoulli 1713'te yayımlanan Ars Conjectandi'de büyük sayılar yasasını ispatladı.",
                  "In the 1500s Gerolamo Cardano wrote a book that counted the possible outcomes of dice rolls. Jacob Bernoulli proved the law of large numbers in Ars Conjectandi, published in 1713."),
        daily: t("Hava durumu tahmini (%70 yağış), sigorta, ilaç denemeleri, kutu oyunlarında zar.", "Weather forecasts (70% rain), insurance, medical trials, dice in board games."),
        socratic: [
          q("Bir zarda 6 gelme olasılığı nedir?", "What is the probability of rolling a 6 with one die?",
            "Kaç olası sonuç var, kaçı istediğimiz?", "How many outcomes are there, and how many do we want?",
            "1/6 ≈ %16,7. Altı eşit olası sonuçtan biri.", "1/6 ≈ 16.7%. One of six equally likely outcomes."),
          q("10 atışta hiç 6 gelmedi. Bir sonraki atışta 6 gelme olasılığı arttı mı?", "No 6 in 10 rolls. Is a 6 more likely on the next roll?",
            "Zar önceki atışları hatırlar mı?", "Does the die remember previous rolls?",
            "Hayır, yine 1/6. Atışlar birbirinden bağımsızdır; aksini düşünmek yaygın bir yanılgıdır, çünkü zarın hafızası yoktur.", "No, still 1/6. Rolls are independent; believing otherwise is a common misconception, because the die has no memory."),
          q("İki zar atınca toplamın 7 gelmesi neden 2 gelmesinden daha olası?", "With two dice, why is a sum of 7 more likely than a sum of 2?",
            "Toplamı 7 yapan kaç farklı ikili var?", "How many different pairs make 7?",
            "36 eşit olası ikiliden 6'sı 7 eder (1+6, 2+5, …), toplam 2 için yalnızca 1+1 vardır. 6/36 > 1/36.", "Of 36 equally likely pairs, 6 make 7 (1+6, 2+5, …); only 1+1 makes 2. 6/36 > 1/36."),
          q("100 atışta her yüz her seferinde yaklaşık 17 kez mi gelir?", "In 100 rolls, should each face appear about 17 times every time?",
            "Simülatörde 100 atışı birkaç kez tekrarla.", "Repeat 100 rolls a few times in the simulator.",
            "Hayır. 100/6 ≈ 16,7 bir beklentidir; sonuçlar her seferinde dalgalanır. Atış sayısı arttıkça oranlar 1/6 civarında toplanma eğilimindedir.", "No. 100/6 ≈ 16.7 is an expectation; results vary every time. As the number of rolls grows, the proportions tend to gather around 1/6.")
        ]
      },
      {
        id: "veri", full: false, sim: "veri",
        name: t("Grafik Odası", "Graphs Room"),
        intro: t("Sınıfın en sevdiği meyveyi oyla, sütun grafiği büyüsün. Tepe değeri (mod) en yüksek sütundur.",
                 "Vote for the class's favorite fruit and watch the bar chart grow. The mode is the tallest bar."),
        history: t("İskoç mühendis William Playfair sütun grafiğini 1786'da, daire grafiğini 1801'de kullandı. Florence Nightingale 1858'de verilerle hastane koşullarını iyileştirmeyi savundu.",
                   "Scottish engineer William Playfair used the bar chart in 1786 and the pie chart in 1801. In 1858 Florence Nightingale used data to argue for better hospital conditions."),
        origin: t("Çok sayıdaki veriyi bir bakışta anlatma ihtiyacı.", "The need to tell a lot of data at a glance."),
        daily: t("Seçim sonuçları, hava sıcaklıkları, spor istatistikleri.", "Election results, temperatures, sports statistics."),
        socratic: [
          q("Sütunların yüksekliği eşitse mod nedir?", "If all bars are equally tall, what is the mode?",
            "Mod, en sık görülen değerdir.", "The mode is the most frequent value.",
            "Tek bir mod yoktur; hiçbir değer diğerlerinden sık değildir.", "There is no single mode; no value is more frequent than the others.")
        ]
      }
    ]
  }
];

// 3 dakikalık rehberli tur (her adım ~18 sn)
export const TOUR = [
  { go: "arch", text: t("Matematik Köyü'ne hoş geldin! Ben Kübo. Bu turda seni 3 dakikada köyün en ilginç odalarına götüreceğim.", "Welcome to Math Village! I'm Kübo. In this tour I'll take you to the most interesting rooms in 3 minutes.") },
  { go: "board", text: t("Köy meydanındaki pano, bu köyü tasarlayan öğretmenimiz İhsan Tahiroğlu'nu tanıtıyor.", "The board in the square introduces İhsan Tahiroğlu, the teacher who designed this village.") },
  { go: "overview", text: t("Köyde beş ev var: Sayılar, Kesirler, Cebir, Geometri, Veri ve Olasılık. Her ev bir konu, içindeki her oda bir alt konu.", "There are five houses: Numbers, Fractions, Algebra, Geometry, Data & Chance. Each house is a topic, each room a subtopic.") },
  { go: "room:sayilar/asal", wall: "front", text: t("Sayı Kuyusu'ndayız. Eratosthenes eleğiyle 2, 3, 5 ve 7'nin katlarını sildiğinde 1–100 arasındaki 25 asal sayı kalır.", "This is the Number Well. Cross out multiples of 2, 3, 5 and 7 with the Sieve of Eratosthenes and the 25 primes up to 100 remain."), act: "asalDemo" },
  { go: "room:sayilar/asal", wall: "left", text: t("Her odanın sol duvarında tarihçe var: Öklid, asal sayıların sonsuz çok olduğunu 2300 yıl önce ispatladı.", "The left wall of every room shows history: Euclid proved 2300 years ago that there are infinitely many primes.") },
  { go: "room:geometri/acinim", wall: "front", text: t("Geometri Atölyesi'nde cisim odanın ortasında. Tetiğe basınca (ya da cisme dokununca) küpün açınımı katlanıp açılır.", "In the Geometry Workshop the solid is in the middle of the room. Press the trigger (or tap the solid) and the cube's net folds and unfolds."), act: "foldDemo" },
  { go: "room:cebir/denge", wall: "front", text: t("Denge Odası: denklem bir terazidir. x'i doğru tahmin edince tahterevalli dengeye gelir.", "Balance Room: an equation is a balance. Guess x correctly and the seesaw levels out."), act: "dengeDemo" },
  { go: "room:cebir/fibonacci", wall: "front", text: t("Fibonacci Tarlası: ayçiçeği tohumları 137,5°'lik altın açıyla dizilir. Açıyı değiştirip farkı gör.", "Fibonacci Field: sunflower seeds are placed at the golden angle of 137.5°. Change the angle and see the difference."), act: "fiboDemo" },
  { go: "room:veri/olasilik", wall: "front", text: t("Olasılık Pazarı: 100 kez zar atınca her yüz yaklaşık 1/6 oranında gelir.", "Probability Market: roll the die 100 times and each face appears about 1/6 of the time."), act: "zarDemo" },
  { go: "room:veri/olasilik", wall: "right", text: t("Sağ duvardaki Sokratik sorular düşünmeni sağlar: önce ipucu, sonra cevap.", "The Socratic questions on the right wall make you think: first a hint, then the answer.") },
  { go: "village", text: t("Tur bitti! Şimdi istediğin eve girip serbestçe dolaşabilirsin. 8 etkinlik odasını tamamla, Köy Rozeti'ni kazan.", "The tour is over! Now enter any house and roam freely. Complete the 8 activity rooms to earn the Village Badge.") }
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
