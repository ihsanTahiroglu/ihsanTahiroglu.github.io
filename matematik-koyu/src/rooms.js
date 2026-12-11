// ─────────────────────────────────────────────────────────────
// Matematik Köyü · ODA İÇERİKLERİ (Türkçe + İngilizce)
// Her oda bir nesnedir. Yeni oda eklemek için buraya bir nesne ekleyin,
// sonra data.js içinde bir evin "rooms" listesine odanın id'sini yazın.
// Alanlar: id, name, intro, history (metin ya da [{src, text}]), origin, daily,
//   socratic [{q,h,a}], trial {claim, verdict: "dogru"|"yanlis"|"bilinmiyor", why},
//   level {ortaokul, bilsem}, sim (sims.js içindeki simülatör adı), full (damga verir mi),
//   link (orijinal 2B materyal adresi, isteğe bağlı)
// history kaynak etiketleri: belge, gorus (tarihçilerin görüşü), efsane, anlati, bilinmiyor
// ─────────────────────────────────────────────────────────────
const t = (tr, en) => ({ tr, en });
const q = (qtr, qen, htr, hen, atr, aen) => ({ q: t(qtr, qen), h: t(htr, hen), a: t(atr, aen) });
const H = (src, tr, en) => ({ src, text: t(tr, en) });
const trial = (ctr, cen, verdict, wtr, wen) => ({ claim: t(ctr, cen), verdict, why: t(wtr, wen) });
const level = (otr, oen, btr, ben) => ({ ortaokul: t(otr, oen), bilsem: t(btr, ben) });

export const ROOM_LIST = [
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
        intro: t("Asal sayı, 1'den büyük olup yalnızca 1'e ve kendisine bölünen sayıdır. Eratosthenes kalburu ile 1–100 arasındaki asalları bul.",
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
      },
  {
        id: "kesir", full: true, sim: "kesir",
        name: t("Kesir Fırını", "Fraction Bakery"),
        intro: t("Pizzayı eşit dilimlere böl, istenen kesri hazırla. 2/4 ile 1/2'nin aynı miktar olduğunu dilimlerle gör.",
                 "Cut the pizza into equal slices and prepare the requested fraction. See with slices that 2/4 and 1/2 are the same amount."),
        history: t("Eski Mısırlılar 1/2, 1/3, 1/4 gibi payı 1 olan birim kesirleri kullandı. Yaklaşık MÖ 1550'ye tarihlenen Rhind Papirüsü (daha eski bir metnin kopyası), ekmek ve tahıl paylaştırma problemleriyle doludur.",
                   "Ancient Egyptians used unit fractions such as 1/2, 1/3, 1/4. The Rhind Papyrus, dated around 1550 BC (a copy of an older text), is full of problems about sharing bread and grain."),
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
      },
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
      },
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
        id: "acinim", full: true, sim: "cisim", link: "https://ihsantahiroglu.github.io/cisim-atolyesi/",
        name: t("Cisim Atölyesi · Açınımlar", "Solids Workshop · Nets"),
        intro: t("Masadaki cismi kontrolcüyle, elinle ya da parmağınla katla, aç ve döndür. 10 cisim, küpün 11 farklı açınımı, prizma ve piramitlerin farklı açınımları; alan ve hacim hesaplarıyla.",
                 "Fold, unfold and turn the solid on the table with the controller, your hand or your finger. 10 solids, the 11 different nets of the cube and several nets of prisms and pyramids, with area and volume."),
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
      },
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
      },
  // ▼ YENİ ODALAR ▼
  // ───── Sayılar Mahallesi · Doğal Sayılar Evi ─────
  {
    id: "ulam", full: true, sim: "ulam",
    name: t("Ulam Sarmalı Odası", "Ulam Spiral Room"),
    intro: t("Sayıları ortadan başlayarak kare bir sarmal üzerinde dizersen asal sayılar çapraz çizgilerde toplanıyor gibi görünür. Bu bir örüntü mü, bir kanıt mı?",
      "Write the numbers on a square spiral starting from the centre and the primes seem to gather on diagonal lines. Is it a pattern or a proof?"),
    history: [
      H("anlati", "Anlatılana göre matematikçi Stanisław Ulam 1963'te bir toplantıda sıkılınca kâğıda sayıları sarmal biçiminde yazdı ve asalları işaretledi.", "The story goes that in 1963 the mathematician Stanisław Ulam, bored in a meeting, wrote the numbers in a spiral on paper and marked the primes."),
      H("belge", "Martin Gardner, Scientific American dergisinin Mart 1964 sayısındaki yazısıyla sarmalı geniş kitlelere tanıttı.", "Martin Gardner introduced the spiral to a wide audience in his column in the March 1964 issue of Scientific American."),
      H("belge", "Leonhard Euler 1772'de n² + n + 41 ifadesinin n = 0'dan 39'a kadar hep asal verdiğini yazdı. 41'den başlayan sarmalda bu sayılar tek bir köşegende dizilir.", "In 1772 Leonhard Euler wrote that n² + n + 41 gives a prime for every n from 0 to 39. On a spiral starting at 41 these numbers line up on one diagonal."),
      H("belge", "Hardy ve Littlewood 1923'te bazı ikinci dereceden ifadelerin neden daha çok asal ürettiğine dair bir varsayım yayımladı. Varsayım bugün kanıtlanmış değil.", "In 1923 Hardy and Littlewood published a conjecture about why some quadratic expressions produce more primes. The conjecture is still unproved.")
    ],
    origin: t("Ulam ve arkadaşları sarmalı sonra bilgisayarda binlerce sayı için çizdirdi; çapraz çizgiler kaybolmadı. Çizgiler n² + bn + c biçimindeki ifadelere karşılık gelir.",
      "Ulam and his colleagues later plotted the spiral on a computer for thousands of numbers; the diagonal lines did not vanish. The lines correspond to expressions of the form n² + bn + c."),
    daily: t("Veride örüntü aramak, büyük asal sayılarla çalışan şifreleme, 'gördüğüm örüntü gerçekten var mı?' diye sorgulamak.",
      "Looking for patterns in data, encryption that uses large primes, and asking whether a pattern we see is really there."),
    socratic: [
      q("Simülatörde 'Kareler'e bas. 1, 4, 9, 16… hangi çizgilerde toplanıyor?", "Press 'Squares' in the simulator. Which lines do 1, 4, 9, 16… gather on?",
        "Tek kareler ile çift kareleri ayrı ayrı izle.", "Follow the odd squares and the even squares separately.",
        "Tek kareler (1, 9, 25, …) bir köşegende, çift kareler (4, 16, 36, …) karşı yöndeki, merkezin hemen yanından geçen köşegende dizilir. Sarmal her turda bir kareyi tamamlar.", "Odd squares (1, 9, 25, …) sit on one diagonal and even squares (4, 16, 36, …) on the opposite-direction diagonal just beside the centre. Each turn of the spiral completes a square."),
      q("Bazı köşegenlerde neden hiç asal yok?", "Why do some diagonals have no primes at all?",
        "O köşegendeki sayıların hepsi çift olabilir mi?", "Could every number on that diagonal be even?",
        "Bazı köşegenlerdeki sayıların hepsi çifttir; 2 dışında orada asal olamaz. 3'ün katlarının nasıl toplandığını 6 sütunlu görünümde göreceksin.", "On some diagonals every number is even, so apart from 2 no prime can sit there. You will see how the multiples of 3 gather in the 6-column view."),
      q("n² + n + 41, n = 0'dan 39'a kadar asal. n = 40 için ne olur?", "n² + n + 41 is prime from n = 0 to 39. What happens at n = 40?",
        "40² + 40 + 41 = 40 · 41 + 41.", "40² + 40 + 41 = 40 · 41 + 41.",
        "41 · 41 = 1681 çıkar, asal değil. 40 doğru örnek bir genellemeyi kanıtlamaz.", "It is 41 · 41 = 1681, not prime. Forty true examples do not prove a general rule."),
      q("6 sütunlu görünümde asallar neden yalnız iki sütunda?", "In the 6-column view, why are the primes in only two columns?",
        "6k, 6k+2, 6k+3, 6k+4 hangi sayılara bölünür?", "Which numbers divide 6k, 6k+2, 6k+3, 6k+4?",
        "Bu sütunlar 2'ye ya da 3'e bölünür. 2 ve 3 dışındaki asallar 6k+1 ya da 6k−1 biçimindedir. Ama bu biçimdeki her sayı asal değildir: 25 = 6·4 + 1.", "Those columns are multiples of 2 or 3. Every prime except 2 and 3 has the form 6k+1 or 6k−1. But not every number of that form is prime: 25 = 6·4 + 1.")
    ],
    trial: trial("n² + n + 41 her doğal sayı için asal bir sayı verir.", "n² + n + 41 gives a prime for every natural number n.", "yanlis",
      "n = 40 için 1681 = 41 · 41 çıkar; n = 41 için 1763 = 41 · 43. Çok sayıda doğru örnek genel bir iddiayı kanıtlamaz, tek bir karşı örnek yanlışlamaya yeter.",
      "For n = 40 it is 1681 = 41 · 41; for n = 41 it is 1763 = 41 · 43. Many true examples do not prove a general claim; one counterexample is enough to disprove it."),
    level: level("Asal ve bileşik sayıları ayırt eder, tam kareleri tanır, 2 ve 3 ile bölünebilmeyi kullanarak örüntüyü açıklar.",
      "Tells primes from composites, recognises perfect squares, and uses divisibility by 2 and 3 to explain the pattern.",
      "6k ± 1 biçimini kanıtlar, n² + n + 41 için karşı örnek bulur, 'örüntü' ile 'kanıt' arasındaki farkı tartışır. Araştırma sorusu: başka hangi ifade uzun bir asal dizisi verir?",
      "Proves the 6k ± 1 form, finds a counterexample for n² + n + 41 and discusses the difference between a pattern and a proof. Research question: which other expression gives a long run of primes?")
  },
  {
    id: "bolen", full: true, sim: "bolen",
    name: t("Bölen Fabrikası Odası", "Divisor Factory Room"),
    intro: t("Bir sayıyı asal çarpanlarına ayırınca bölenlerini tek tek yazmadan bölen sayısını bulabilirsin: 72 = 2³ · 3², bölen sayısı (3+1) · (2+1) = 12.",
      "Once a number is split into prime factors you can count its divisors without listing them: 72 = 2³ · 3², so it has (3+1) · (2+1) = 12 divisors."),
    history: [
      H("belge", "Öklid, MÖ 300 dolaylarında yazdığı Elemanlar'ın VII. kitabında bölünebilmeyi ve en büyük ortak böleni ele aldı.", "Around 300 BC Euclid discussed divisibility and the greatest common divisor in Book VII of the Elements."),
      H("belge", "Carl Friedrich Gauss 1801'de yayımlanan Disquisitiones Arithmeticae'de her doğal sayının asal çarpanlarına tek bir biçimde ayrıldığını kanıtladı.", "In his Disquisitiones Arithmeticae, published in 1801, Carl Friedrich Gauss proved that every natural number splits into prime factors in only one way."),
      H("gorus", "Tarihçiler aritmetiğin temel teoreminin ilk eksiksiz kanıtını genellikle Gauss'a verir; fikir Öklid'de parça parça vardır.", "Historians usually credit Gauss with the first complete proof of the fundamental theorem of arithmetic; the idea appears in pieces in Euclid.")
    ],
    origin: t("Fikir bir sayma ilkesidir: 4 tişört ve 3 pantolondan 4 · 3 = 12 kıyafet çıkar. 72'nin her böleni de 2'nin bir kuvveti ile 3'ün bir kuvvetinin çarpımıdır.",
      "The idea is a counting principle: 4 shirts and 3 trousers give 4 · 3 = 12 outfits. Every divisor of 72 is a power of 2 times a power of 3."),
    daily: t("Sınıfı eşit gruplara ayırmak, oturma düzeni kurmak, bir alanı eş karolarla döşemek.",
      "Splitting a class into equal groups, setting up seating rows, covering a floor with equal tiles."),
    socratic: [
      q("72'nin kaç böleni var? Tek tek saymadan bulabilir misin?", "How many divisors does 72 have? Can you find out without listing them?",
        "72 = 2³ · 3². Her bölen 2ᵃ · 3ᵇ biçiminde. a kaç değer alabilir?", "72 = 2³ · 3². Every divisor is 2ᵃ · 3ᵇ. How many values can a take?",
        "a: 0, 1, 2, 3 (4 seçenek); b: 0, 1, 2 (3 seçenek). 4 · 3 = 12 bölen.", "a: 0, 1, 2, 3 (4 choices); b: 0, 1, 2 (3 choices). 4 · 3 = 12 divisors."),
      q("7200'ün kaç böleni var?", "How many divisors does 7200 have?",
        "7200 = 2⁵ · 3² · 5².", "7200 = 2⁵ · 3² · 5².",
        "(5+1) · (2+1) · (2+1) = 54.", "(5+1) · (2+1) · (2+1) = 54."),
      q("36'nın bölenlerini çiftler hâlinde eşleştir: 1–36, 2–18… Hangi bölen eşsiz kalır?", "Pair up the divisors of 36: 1–36, 2–18… Which divisor is left without a partner?",
        "6 · 6 = 36.", "6 · 6 = 36.",
        "6 kendisiyle eşleşir; bu yüzden 36'nın bölen sayısı tektir (9). Bölen sayısı tek olan sayılar tam karelerdir.", "6 pairs with itself, so 36 has an odd number of divisors (9). Numbers with an odd number of divisors are perfect squares."),
      q("1 ile 100 arasında bölen sayısı tek olan kaç sayı var?", "How many numbers from 1 to 100 have an odd number of divisors?",
        "Tam kareleri say.", "Count the perfect squares.",
        "1, 4, 9, …, 100: 10 sayı.", "1, 4, 9, …, 100: 10 numbers.")
    ],
    trial: trial("Bölen sayısı tek olan sayılar yalnızca tam karelerdir.", "Only perfect squares have an odd number of divisors.", "dogru",
      "Bölenler d ve sayı ÷ d olarak çiftlenir. Bir bölen eşsiz kalırsa d = sayı ÷ d, yani sayı = d · d olur. Tam kare olmayan sayılarda her bölenin farklı bir eşi vardır ve bölen sayısı çifttir.",
      "Divisors pair up as d and number ÷ d. A divisor is unpaired only when d = number ÷ d, that is when the number is d · d. For other numbers every divisor has a different partner, so the count is even."),
    level: level("Çarpanları ve katları bulur, sayıları asal çarpanlarına ayırır, üslü gösterimi kullanır.",
      "Finds factors and multiples, splits numbers into prime factors and uses exponent notation.",
      "Bölen sayısı formülünü çarpma ilkesiyle kanıtlar; 100'den küçük en çok bölenli sayıları (60, 72, 84, 90, 96: 12'şer bölen) bulur.",
      "Proves the divisor-count formula with the multiplication principle and finds the numbers below 100 with the most divisors (60, 72, 84, 90, 96: 12 each).")
  },
  // ───── Sayılar Mahallesi · Sayı Karakterleri Evi ─────
  {
    id: "palindrom", full: true, sim: "palindrom",
    name: t("Palindrom Odası", "Palindrome Room"),
    intro: t("Bir sayıyı tersiyle topla; iki yönden aynı okunan bir sayı (palindrom) çıkana kadar sürdür: 57 + 75 = 132, 132 + 231 = 363.",
      "Add a number to its reverse and keep going until you get a number that reads the same both ways (a palindrome): 57 + 75 = 132, 132 + 231 = 363."),
    history: [
      H("belge", "John Walker 1987-1990 arasında 196 sayısıyla bilgisayarda 2 415 836 adım ilerledi; bir milyon basamaklı sayıya ulaştı, palindrom bulamadı.", "Between 1987 and 1990 John Walker ran 196 on a computer for 2,415,836 steps, reached a million-digit number and found no palindrome."),
      H("belge", "Palindroma hiç ulaşmayacağı düşünülen sayılara 2002 dolaylarında Wade VanLandingham 'Lychrel sayısı' adını verdi.", "Around 2002 Wade VanLandingham named numbers that are thought never to reach a palindrome 'Lychrel numbers'."),
      H("bilinmiyor", "196'nın hiçbir zaman palindroma ulaşmayacağı kanıtlanmadı. Onluk tabanda tek bir Lychrel sayısının varlığı bile kanıtlanmış değil.", "Nobody has proved that 196 never reaches a palindrome. In base ten not a single Lychrel number has been proved to exist.")
    ],
    origin: t("Palindrom sözcüğü Yunanca 'geri koşan' anlamına gelir. Sözcüklerde de vardır: 'Ey Edip Adana'da pide ye.'",
      "The word palindrome comes from Greek for 'running back'. Words can be palindromes too: 'Was it a car or a cat I saw?'"),
    daily: t("Saat 12:21, 22.02.2022 tarihi, sayı ve tarih örüntüleri; DNA'daki ters tekrarlar.",
      "The time 12:21, the date 22.02.2022, number and date patterns; reversed repeats in DNA."),
    socratic: [
      q("İki basamaklı bir sayıyı tersiyle toplayınca sonuç neden hep 11'in katı?", "Why is a two-digit number plus its reverse always a multiple of 11?",
        "ab = 10a + b, ba = 10b + a.", "ab = 10a + b, ba = 10b + a.",
        "Toplam 11a + 11b = 11 · (a + b).", "The sum is 11a + 11b = 11 · (a + b)."),
      q("89'u dene. Kaç adımda palindrom olur?", "Try 89. How many steps until a palindrome?",
        "Makinede adım adım ilerle.", "Step through it in the machine.",
        "24 adımda 8 813 200 023 188 sayısına ulaşır. Küçük bir sayı bile uzun yol alabilir.", "It reaches 8,813,200,023,188 after 24 steps. Even a small number can take a long road."),
      q("196 ile 100 adım dene. Palindrom çıkmadı diye 'hiç çıkmaz' diyebilir miyiz?", "Try 196 for 100 steps. Since no palindrome appeared, can we say one never will?",
        "Bilgisayarlar milyonlarca adım denedi.", "Computers have tried millions of steps.",
        "Hayır. Milyonlarca adımda çıkmaması bir kanıt değildir. Bu soru bugün açık: cevabını kimse bilmiyor.", "No. Not finding one in millions of steps is not a proof. The question is open today: nobody knows the answer.")
    ],
    trial: trial("Ters çevir ve topla süreci her sayıyı eninde sonunda palindroma götürür.", "Reverse-and-add eventually turns every number into a palindrome.", "bilinmiyor",
      "10-99 arasındaki her sayı palindroma ulaşır. 196 için milyonlarca adım denendi, palindrom çıkmadı; hiç çıkmayacağı da kanıtlanmadı. Matematikte cevabı bilinmeyen sorular da vardır.",
      "Every number from 10 to 99 reaches a palindrome. For 196 millions of steps have been tried without one, yet nobody has proved there is none. Mathematics has open questions too."),
    level: level("Basamak değeri ve toplama ile çalışır, sayı örüntüsünü tabloya döker, 11'in katlarını tanır.",
      "Works with place value and addition, puts a number pattern in a table and recognises multiples of 11.",
      "11 · (a + b) sonucunu cebirle kanıtlar, 10-99 için adım sayısı haritasını yorumlar, 'açık problem' kavramını tartışır.",
      "Proves the 11 · (a + b) result with algebra, interprets the step map for 10-99 and discusses what an open problem is.")
  },
  {
    id: "mutlu", full: true, sim: "mutlu",
    name: t("Sayı Adası Odası · Mutlu Sayılar", "Number Island Room · Happy Numbers"),
    intro: t("Rakamların karelerini topla, sonuçla devam et. 1'e ulaşan sayılar mutludur: 7 → 49 → 97 → 130 → 10 → 1. Ulaşamayanlar 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4 döngüsüne girer.",
      "Add the squares of the digits and repeat. Numbers that reach 1 are happy: 7 → 49 → 97 → 130 → 10 → 1. The others fall into the loop 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4."),
    history: [
      H("anlati", "Richard Guy'ın aktardığına göre bu sayıları Reg Allenby'nin kızı okulda öğrenip eve getirdi; kavram böylece İngiltere'de yayıldı.", "According to Richard Guy, Reg Allenby's daughter learned about these numbers at school and brought them home, and the idea spread in Britain."),
      H("efsane", "Oyunun Rusya'dan geldiği de anlatılır; bunu doğrulayan bir belge yok.", "It is also said that the game came from Russia; no document confirms this."),
      H("belge", "Arthur Porges 1945'te American Mathematical Monthly'de rakam kareleri toplamıyla kurulan her dizinin ya 1'e ya da aynı sekiz sayılık döngüye vardığını gösterdi.", "In 1945 Arthur Porges showed in the American Mathematical Monthly that every sequence built from sums of squared digits reaches either 1 or the same eight-number loop."),
      H("bilinmiyor", "'Mutlu sayı' adını ilk kimin verdiği bilinmiyor.", "Who first called them 'happy numbers' is unknown.")
    ],
    origin: t("Üç ve daha çok basamaklı sayılarda rakam kareleri toplamı sayıdan küçüktür. Bu yüzden süreç sonsuza büyüyemez; ya 1'e ya da bir döngüye girer.",
      "For numbers with three or more digits the sum of squared digits is smaller than the number. So the process cannot grow forever; it reaches 1 or a loop."),
    daily: t("Programlamada döngü yakalama (aynı yere geri dönüldüğünü fark etme); kontrol rakamı hesapları.",
      "Loop detection in programming (noticing that you have come back to the same place); check-digit calculations."),
    socratic: [
      q("Bir tekne ya fenere (1) ya da girdaba (döngü) varıyor. Üçüncü bir ihtimal var mı?", "A boat reaches either the lighthouse (1) or the whirlpool (the loop). Is there a third option?",
        "Dört basamaklı bir sayının rakam kareleri toplamı en çok kaç olabilir?", "What is the largest possible sum of squared digits for a four-digit number?",
        "9999 için 4 · 81 = 324. Büyük sayılar hızla küçülür ve değerler sınırlı bir aralıkta kalır. Bu aralıktaki her sayı denenince yalnızca 1 ve o tek döngü çıkar.", "For 9999 it is 4 · 81 = 324. Large numbers shrink quickly and the values stay in a limited range. Checking every number in that range gives only 1 and that single loop."),
      q("13 mutlu mu?", "Is 13 happy?",
        "1² + 3² = 10.", "1² + 3² = 10.",
        "13 → 10 → 1. Mutlu. 31 de mutlu, çünkü rakamları aynı.", "13 → 10 → 1. Happy. 31 is happy too, because it has the same digits."),
      q("Ardışık iki mutlu sayı bulabilir misin?", "Can you find two consecutive happy numbers?",
        "31 ile 32'yi dene.", "Try 31 and 32.",
        "31 → 10 → 1 ve 32 → 13 → 10 → 1. İkisi de mutlu.", "31 → 10 → 1 and 32 → 13 → 10 → 1. Both are happy.")
    ],
    trial: trial("Her sayı ya 1'e ya da 4 → 16 → … → 20 → 4 döngüsüne ulaşır.", "Every number reaches either 1 or the loop 4 → 16 → … → 20 → 4.", "dogru",
      "Rakam kareleri toplamı büyük sayıları küçültür, bu yüzden her dizi küçük sayılara iner. Küçük sayıların hepsi denenmiştir: hepsi 1'e ya da bu sekiz sayılık döngüye varır (Porges, 1945).",
      "The sum of squared digits shrinks large numbers, so every sequence comes down to small numbers. All small numbers have been checked: each reaches 1 or this eight-number loop (Porges, 1945)."),
    level: level("Kare alır, işlem sırasını izler, dizileri tabloya döker ve tahminini sınar.",
      "Squares numbers, follows the order of operations, records sequences in a table and tests a prediction.",
      "Sürecin neden sonsuza büyüyemeyeceğini kanıtlar, 1-100 arasındaki 20 mutlu sayıyı bulur, rakamların küplerini toplayınca ne olduğunu araştırır.",
      "Proves why the process cannot grow forever, finds the 20 happy numbers from 1 to 100 and investigates what happens with cubes of digits.")
  },
  {
    id: "harshad", full: true, sim: "harshad",
    name: t("Sevinç Çarşısı Odası · Harshad Sayıları", "Joy Bazaar Room · Harshad Numbers"),
    intro: t("Rakamlarının toplamına tam bölünen sayılara Harshad sayısı denir: 18'in rakamlarının toplamı 9'dur ve 18 ÷ 9 = 2.",
      "A Harshad number is divisible by the sum of its digits: the digits of 18 add up to 9, and 18 ÷ 9 = 2."),
    history: [
      H("belge", "Hint matematikçi D. R. Kaprekar (1905-1986) uzun yıllar Devlali'de okul öğretmenliği yaptı, bu sayıları inceledi ve onlara Sanskritçe 'sevinç veren' anlamında harshad adını verdi.", "The Indian mathematician D. R. Kaprekar (1905-1986) taught school in Devlali for many years, studied these numbers and named them harshad, Sanskrit for 'joy-giver'."),
      H("belge", "Aynı sayılar Batı'da 'Niven sayıları' adıyla da bilinir.", "In the West the same numbers are also known as 'Niven numbers'."),
      H("belge", "1993-94'te yayımlanan çalışmalar art arda en çok 20 Harshad sayısı gelebileceğini, 21 tane gelemeyeceğini gösterdi.", "Papers published in 1993-94 showed that at most 20 Harshad numbers can come in a row, never 21.")
    ],
    origin: t("3'e ve 9'a bölünebilme kuralı rakamlar toplamına dayanır. Harshad fikri bu kuralların bir akrabasıdır.",
      "The divisibility rules for 3 and 9 rely on the digit sum. The Harshad idea is a relative of these rules."),
    daily: t("Fındık, kalem, kart gibi şeyleri artmadan paylaştırmak; bölünebilme kurallarıyla zihinden kontrol.",
      "Sharing nuts, pencils or cards with none left over; checking divisibility in your head."),
    socratic: [
      q("21 Harshad mı? 19 peki?", "Is 21 a Harshad number? What about 19?",
        "Rakamlarının toplamı: 2 + 1 = 3 ve 1 + 9 = 10.", "Digit sums: 2 + 1 = 3 and 1 + 9 = 10.",
        "21 ÷ 3 = 7, Harshad. 19 ÷ 10 tam bölünmez, Harshad değil.", "21 ÷ 3 = 7, Harshad. 19 ÷ 10 does not divide evenly, so 19 is not."),
      q("Rakamlarının toplamı 9 olan her sayı neden Harshad?", "Why is every number with digit sum 9 a Harshad number?",
        "Rakamlarının toplamı 9'a bölünen sayı 9'a bölünür mü?", "Is a number divisible by 9 when its digit sum is?",
        "Evet. 9'a bölünebilme kuralına göre sayı 9'a bölünür; 9 da rakamlarının toplamıdır.", "Yes. By the rule for 9 the number is divisible by 9, and 9 is its digit sum."),
      q("Her 10'un katı Harshad mı? 130'u dene.", "Is every multiple of 10 a Harshad number? Try 130.",
        "1 + 3 + 0 = 4.", "1 + 3 + 0 = 4.",
        "130 ÷ 4 = 32,5. Değil. 10'dan 120'ye kadarki 10'un katları Harshad, ama 130 değil.", "130 ÷ 4 = 32.5. It is not. The multiples of 10 up to 120 are Harshad, but 130 is not."),
      q("110, 111, 112 art arda Harshad mı?", "Are 110, 111, 112 consecutive Harshad numbers?",
        "Rakamlarının toplamları 2, 3 ve 4.", "Their digit sums are 2, 3, 4.",
        "110 ÷ 2 = 55, 111 ÷ 3 = 37, 112 ÷ 4 = 28. Üçü de Harshad. 510-513 dört ardışık Harshad sayısıdır.", "110 ÷ 2 = 55, 111 ÷ 3 = 37, 112 ÷ 4 = 28. All three are. 510-513 are four consecutive Harshad numbers.")
    ],
    trial: trial("Her 10'un katı bir Harshad sayısıdır.", "Every multiple of 10 is a Harshad number.", "yanlis",
      "130'un rakamlarının toplamı 4'tür ve 130, 4'e tam bölünmez. 10'dan 120'ye kadar 10'un katları Harshad olduğu için genelleme çekici görünür; ama tek bir karşı örnek yeter.",
      "The digits of 130 add up to 4, and 130 is not divisible by 4. The rule looks tempting because the multiples of 10 up to 120 are Harshad, but one counterexample is enough."),
    level: level("2, 3, 5, 9 ve 10 ile bölünebilme kurallarını kullanır, bölmeyi ve kalanı yorumlar.",
      "Uses the divisibility rules for 2, 3, 5, 9 and 10 and interprets division and remainders.",
      "Rakamlarının toplamı 9 olan sayıların neden hep Harshad olduğunu kanıtlar (99'un neden olmadığını açıklar), en uzun ardışık Harshad dizilerini arar, ikilik tabanda durumu inceler.",
      "Proves why numbers with digit sum 9 are always Harshad (and explains why 99 is not), searches for the longest runs and looks at the question in base two.")
  },
  {
    id: "kovan", full: true, sim: "kovan",
    name: t("Kusursuz Kovan Odası", "Perfect Hive Room"),
    intro: t("Bir sayının kendisi dışındaki bölenlerini topla. Toplam sayıya eşitse mükemmel (6 = 1 + 2 + 3), büyükse bol (12), küçükse eksik (8) sayıdır.",
      "Add the divisors of a number other than itself. If the sum equals the number it is perfect (6 = 1 + 2 + 3), if it is larger the number is abundant (12), if smaller it is deficient (8)."),
    history: [
      H("belge", "Öklid, Elemanlar'ın IX. kitabında 2ᵖ − 1 asal ise 2ᵖ⁻¹ · (2ᵖ − 1) sayısının mükemmel olduğunu gösterdi (MÖ 300 dolayları).", "In Book IX of the Elements (around 300 BC) Euclid showed that if 2ᵖ − 1 is prime, then 2ᵖ⁻¹ · (2ᵖ − 1) is perfect."),
      H("belge", "Nikomakhos MS 100 dolaylarında Aritmetiğe Giriş kitabında sayıları eksik, bol ve mükemmel diye ayırdı ve ilk dört mükemmel sayıyı (6, 28, 496, 8128) verdi.", "Around AD 100 Nicomachus sorted numbers into deficient, abundant and perfect in his Introduction to Arithmetic and listed the first four perfect numbers (6, 28, 496, 8128)."),
      H("belge", "Beşinci mükemmel sayı 33 550 336, 1456-1461 yıllarına tarihlenen bir elyazmasında yer alır. 1536'da Regius bunu yayımladı ve 2¹¹ − 1 = 2047 = 23 · 89'un asal olmadığını gösterdi.", "The fifth perfect number, 33,550,336, appears in a manuscript dated 1456-1461. In 1536 Regius published it and showed that 2¹¹ − 1 = 2047 = 23 · 89 is not prime."),
      H("belge", "Euler 1700'lerde her çift mükemmel sayının Öklid'in formülüne uyduğunu kanıtladı.", "In the 1700s Euler proved that every even perfect number fits Euclid's formula."),
      H("bilinmiyor", "Tek mükemmel sayı var mı? Bugün hâlâ bilinmiyor.", "Is there an odd perfect number? It is still unknown.")
    ],
    origin: t("Antik Yunanlar sayılara karakter yükledi; 'mükemmel', 'bol' ve 'eksik' adları buradan gelir. Nikomakhos birkaç örneğe bakarak yanlış genellemeler de yaptı.",
      "The ancient Greeks gave numbers characters; the names perfect, abundant and deficient come from there. Nicomachus also made false generalisations from a few examples."),
    daily: t("Bölenleri bulmak eşit paylaştırmada işe yarar. Bugün gönüllülerin bilgisayarları birlikte çok büyük asal ve mükemmel sayılar arıyor.",
      "Finding divisors helps with equal sharing. Today volunteers' computers work together to search for huge primes and perfect numbers."),
    socratic: [
      q("28 mükemmel mi?", "Is 28 perfect?",
        "28'in kendisi hariç bölenleri: 1, 2, 4, 7, 14.", "The divisors of 28 other than itself: 1, 2, 4, 7, 14.",
        "1 + 2 + 4 + 7 + 14 = 28. Evet.", "1 + 2 + 4 + 7 + 14 = 28. Yes."),
      q("12 neden bol bir sayı?", "Why is 12 abundant?",
        "1 + 2 + 3 + 4 + 6 = ?", "1 + 2 + 3 + 4 + 6 = ?",
        "16 > 12. Bölenlerin toplamı sayıyı aşıyor.", "16 > 12. The divisors add up to more than the number."),
      q("Öklid makinesinde p = 11 için 2¹¹ − 1 = 2047. Mükemmel sayı çıkar mı?", "In Euclid's machine, p = 11 gives 2¹¹ − 1 = 2047. Does it make a perfect number?",
        "2047'yi 23'e böl.", "Divide 2047 by 23.",
        "2047 = 23 · 89, asal değil. Makine yalnızca 2ᵖ − 1 asal olduğunda mükemmel sayı verir.", "2047 = 23 · 89, not prime. The machine gives a perfect number only when 2ᵖ − 1 is prime."),
      q("İlk tek bol sayı kaç?", "What is the first odd abundant number?",
        "Tek sayıların bölenleri de tektir. 3, 5 ve 7'ye birlikte bölünen sayıları dene: 105, 315, 945…", "Odd numbers have only odd divisors. Try numbers divisible by 3, 5 and 7: 105, 315, 945…",
        "945. Kendisi hariç bölenlerinin toplamı 975.", "945. Its proper divisors add up to 975.")
    ],
    trial: trial("Tek mükemmel sayı yoktur.", "There is no odd perfect number.", "bilinmiyor",
      "Bilgisayarlar çok büyük sayılara kadar taradı ve tek mükemmel sayı bulamadı. Ama tarama kanıt değildir: aranmayan daha büyük sayılar hep vardır. Nikomakhos da birkaç örnekten yanlış genellemeler yaptı. Bu soru bugün açık.",
      "Computers searched up to huge numbers and found no odd perfect number. But a search is not a proof: there are always larger numbers left unchecked. Nicomachus also generalised wrongly from a few examples. The question is open today."),
    level: level("Bölenleri bulur, toplar ve sayıyla karşılaştırır; üslü ifadeleri hesaplar.",
      "Finds divisors, adds them and compares the sum with the number; evaluates powers.",
      "Öklid formülünü uygular, 2047 tuzağını açıklar, 1-100 arasındaki bol sayıları sınıflandırır, gözlem-varsayım-kanıt ayrımını tartışır.",
      "Applies Euclid's formula, explains the 2047 trap, classifies the abundant numbers up to 100 and discusses observation, conjecture and proof.")
  },
  // ───── Sayılar Mahallesi · Kesirler Evi ─────
  {
    id: "horus", full: true, sim: "horus",
    name: t("Horus'un Gözü Odası · Mısır Kesirleri", "Eye of Horus Room · Egyptian Fractions"),
    intro: t("Eski Mısır'da kesirler çoğunlukla 1/n biçimindeki birim kesirlerin toplamıyla yazıldı: 3/4 = 1/2 + 1/4.",
      "In ancient Egypt fractions were usually written as sums of unit fractions 1/n: 3/4 = 1/2 + 1/4."),
    history: [
      H("belge", "Rhind Papirüsü (MÖ 1550 dolayları, kâtip Ahmes) 2/n kesirlerini birim kesirlerin toplamı olarak veren bir tablo içerir: 2/5 = 1/3 + 1/15.", "The Rhind Papyrus (about 1550 BC, the scribe Ahmes) contains a table giving 2/n as sums of unit fractions: 2/5 = 1/3 + 1/15."),
      H("efsane", "Horus'un Gözü'nün altı parçasının 1/2, 1/4, 1/8, 1/16, 1/32 ve 1/64'ü ve altı duyuyu simgelediği anlatılır.", "It is said that the six parts of the Eye of Horus stand for 1/2, 1/4, 1/8, 1/16, 1/32 and 1/64 and for the six senses."),
      H("gorus", "Bazı tarihçiler (örneğin Jim Ritter) bu göz-kesir eşleştirmesinin Mısırlıların kesirleri türetme yolu olmadığını, sonradan kurulan bir yorum olduğunu savunur.", "Some historians (for example Jim Ritter) argue that this eye-fraction link was not how Egyptians made fractions but a later interpretation."),
      H("belge", "Fibonacci 1202'de Liber Abaci'de her kesri birim kesirlerle yazan 'açgözlü' bir yöntem verdi; yöntemin her zaman bittiğini 1880'de Sylvester kanıtladı.", "In 1202 Fibonacci gave a 'greedy' method in Liber Abaci for writing every fraction with unit fractions; Sylvester proved in 1880 that it always ends.")
    ],
    origin: t("1/2 + 1/4 + 1/8 + 1/16 + 1/32 + 1/64 = 63/64. Bir bütün için 1/64 eksik kalır.",
      "1/2 + 1/4 + 1/8 + 1/16 + 1/32 + 1/64 = 63/64. It is 1/64 short of a whole."),
    daily: t("5 ekmeği 8 kişiye paylaştırmak: herkese 1/2 + 1/8. Her parçayı kesmek ve karşılaştırmak kolaylaşır.",
      "Sharing 5 loaves among 8 people: everyone gets 1/2 + 1/8. Each piece becomes easy to cut and compare."),
    socratic: [
      q("Gözün tüm parçalarını topla. Tam 1 eder mi?", "Add all the parts of the eye. Do they make exactly 1?",
        "Ortak payda 64.", "The common denominator is 64.",
        "32 + 16 + 8 + 4 + 2 + 1 = 63, yani 63/64. 1/64 eksik.", "32 + 16 + 8 + 4 + 2 + 1 = 63, so 63/64. One sixty-fourth is missing."),
      q("4/5'i açgözlü yöntemle birim kesirlere ayır.", "Write 4/5 as unit fractions with the greedy method.",
        "4/5'e sığan en büyük birim kesir 1/2. Kalan kaç?", "The largest unit fraction that fits in 4/5 is 1/2. What is left?",
        "4/5 − 1/2 = 3/10; 3/10'a sığan en büyük birim kesir 1/4, kalan 1/20. 4/5 = 1/2 + 1/4 + 1/20.", "4/5 − 1/2 = 3/10; the largest unit fraction in 3/10 is 1/4, leaving 1/20. 4/5 = 1/2 + 1/4 + 1/20."),
      q("Mısırlılar neden 2/5'i '1/5 + 1/5' diye yazmadı?", "Why did the Egyptians not write 2/5 as '1/5 + 1/5'?",
        "Aynı birim kesir iki kez kullanılır mı?", "Was the same unit fraction used twice?",
        "Mısır yazımında aynı birim kesir tekrar edilmezdi. Rhind Papirüsü 2/5 = 1/3 + 1/15 verir.", "In Egyptian writing the same unit fraction was not repeated. The Rhind Papyrus gives 2/5 = 1/3 + 1/15.")
    ],
    trial: trial("Horus'un Gözü'nün altı parçasının toplamı tam 1'dir.", "The six parts of the Eye of Horus add up to exactly 1.", "yanlis",
      "1/2 + 1/4 + 1/8 + 1/16 + 1/32 + 1/64 = 63/64. Mısır mitolojisindeki bir öyküye göre eksik 1/64'ü Thoth tamamlar; bu bir mit, hesap değil.",
      "1/2 + 1/4 + 1/8 + 1/16 + 1/32 + 1/64 = 63/64. In an Egyptian myth Thoth supplies the missing 1/64; that is a myth, not a calculation."),
    level: level("Birim kesri tanır, kesirleri karşılaştırır, ortak paydayla toplar.",
      "Recognises unit fractions, compares fractions and adds them with a common denominator.",
      "Açgözlü yöntemi uygular ve neden sonlu adımda bittiğini tartışır; aynı kesrin farklı Mısır yazımlarını karşılaştırır.",
      "Applies the greedy method, discusses why it always ends, and compares different Egyptian forms of the same fraction.")
  },
];


// Var olan odalara Duruşma ve Seviye köşeleri (2. aşama)
const EXTRA = {
  basamak: { trial: trial("Daha çok rakamı olan sayı her zaman daha büyüktür.", "A number with more digits is always larger.", "yanlis",
      "0,125'in rakamı 0,5'ten çok ama 0,125 < 0,5. Tek karşı örnek iddiayı çürütür. Başında sıfır olmayan doğal sayılarda ise kural işler: 1000 > 999. Karşılaştırırken basamak değerine bakılır.",
      "0.125 has more digits than 0.5, yet 0.125 < 0.5. One counterexample disproves the claim. For natural numbers without leading zeros the rule does work: 1000 > 999. Compare place values."),
    level: level("Doğal sayıları basamak değerleriyle okur, yazar ve çözümler; verilen rakamlarla en büyük ve en küçük sayıyı kurar.", "Reads, writes and expands natural numbers by place value; builds the largest and smallest number from given digits.",
      "Başka tabanlarda (2'lik, 5'lik) basamak değerini inceler; sıfırın neden bir buluş olduğunu Roma rakamlarıyla karşılaştırarak tartışır.", "Explores place value in other bases (2 and 5) and discusses why zero was an invention by comparing with Roman numerals.") },
  asal: { trial: trial("1 bir asal sayıdır.", "1 is a prime number.", "yanlis",
      "Asal sayının tam iki farklı böleni vardır: 1 ve kendisi. 1'in yalnız bir böleni var. 1 asal sayılsaydı asal çarpanlara ayırma tek biçimde olmazdı: 6 = 2 · 3 = 1 · 2 · 3.",
      "A prime has exactly two different divisors: 1 and itself. 1 has only one. If 1 were prime, prime factorisation would not be unique: 6 = 2 · 3 = 1 · 2 · 3."),
    level: level("Asal ve bileşik sayıları ayırt eder, Eratosthenes kalburunu uygular, sayıları asal çarpanlarına ayırır.", "Tells primes from composites, uses the sieve of Eratosthenes and splits numbers into prime factors.",
      "Asal sayıların sonsuz olduğunu Öklid'in yöntemiyle kanıtlar; ikiz asalları araştırır.", "Proves with Euclid's method that there are infinitely many primes and investigates twin primes.") },
  carpanlar: { trial: trial("Büyük sayının çarpanı daha çoktur.", "A larger number has more factors.", "yanlis",
      "97 asal olduğu için yalnızca 2 çarpanı var; 60'ın ise 12 çarpanı var. Çarpan sayısını sayının büyüklüğü değil, asal çarpanlarının yapısı belirler.",
      "97 is prime, so it has only 2 factors, while 60 has 12. The number of factors depends on the prime factorisation, not on size."),
    level: level("Çarpanları ve katları bulur, EBOB ve EKOK ile problem çözer.", "Finds factors and multiples and solves problems with GCD and LCM.",
      "Bölen sayısı formülünü keşfeder; EBOB · EKOK = a · b ilişkisini kanıtlar.", "Discovers the divisor-count formula and proves GCD · LCM = a · b.") },
  kesir: { trial: trial("Paydası büyük olan kesir daha büyüktür.", "The fraction with the larger denominator is larger.", "yanlis",
      "Paylar eşitse tersi doğrudur: 1/8 < 1/3, çünkü bütün daha çok parçaya bölünür. Kesirleri karşılaştırırken pay ve paydaya birlikte bakılır.",
      "With equal numerators the opposite is true: 1/8 < 1/3, because the whole is cut into more pieces. Look at numerator and denominator together."),
    level: level("Kesirleri modelle gösterir, denk kesir üretir, karşılaştırır ve sıralar.", "Models fractions, makes equivalent fractions, compares and orders them.",
      "Kesirleri sayı doğrusunda yerleştirir; iki kesir arasında her zaman başka bir kesir bulunduğunu gösterir.", "Places fractions on the number line and shows there is always another fraction between two fractions.") },
  rasyonel: { trial: trial("−3/4, −1/2'den büyüktür, çünkü 3 > 1.", "−3/4 is larger than −1/2, because 3 > 1.", "yanlis",
      "Negatif sayılarda sıfıra daha uzak olan daha küçüktür: −3/4 = −0,75 < −0,5.",
      "Among negative numbers the one farther from zero is smaller: −3/4 = −0.75 < −0.5."),
    level: level("Rasyonel sayıları sayı doğrusunda gösterir, sıralar ve ondalık gösterime çevirir.", "Shows rational numbers on the number line, orders them and converts them to decimals.",
      "Devirli ondalıkların rasyonel olduğunu gösterir ve 0,999… = 1 sorusunu tartışır.", "Shows that repeating decimals are rational and discusses whether 0.999… = 1.") },
  acinim: { trial: trial("Küpün yalnızca bir açınımı vardır.", "A cube has only one net.", "yanlis",
      "Döndürülmüş ve ayna görüntüsü olanları aynı sayarsak küpün birbirinden farklı 11 açınımı vardır. Atölyedeki 1-11 düğmelerinin her biri bir açınım. Altı kare yan yana dizilince ise küp kapanmaz.",
      "Counting rotations and mirror images as the same, a cube has 11 different nets. Each of the buttons 1-11 in the workshop is one of them. Six squares in a row, however, do not fold into a cube."),
    level: level("Prizma, piramit, silindir ve koninin açınımlarını tanır ve çizer; dik prizma ve silindirin yüzey alanını ve hacmini hesaplar.", "Recognises and draws the nets of prisms, pyramids, cylinders and cones; calculates the surface area and volume of right prisms and cylinders.",
      "Küpün 11 açınımını sistemli biçimde bulur; Euler bağıntısını (K − A + Y = 2) farklı çokyüzlülerde sınar; kürenin neden açınımı olmadığını tartışır.", "Finds the 11 cube nets systematically, tests Euler's formula (V − E + F = 2) on different polyhedra and discusses why a sphere has no net.") },
  yuzde: { ggb: [{ id: "wbxpt3fq", title: { tr: "Kesirlerde ondalık gösterim ve yüzdeler", en: "Fractions, decimals and percentages" } }], trial: trial("Bir fiyat önce %20 artıp sonra %20 azalırsa ilk fiyata döner.", "If a price rises by 20% and then falls by 20%, it returns to the starting price.", "yanlis",
      "100 → 120 → 96. İkinci yüzde, değişmiş fiyat üzerinden hesaplanır.",
      "100 → 120 → 96. The second percentage is taken of the new price."),
    level: level("Bir çokluğun yüzdesini hesaplar; yüzdeyi kesir ve ondalık gösterimle ilişkilendirir.", "Calculates a percentage of an amount and links percentages with fractions and decimals.",
      "Art arda yüzde değişimlerini çarpanla modeller: 1,2 · 0,8 = 0,96.", "Models successive percentage changes with multipliers: 1.2 · 0.8 = 0.96.") }
};
export const ROOMS = {};
ROOM_LIST.forEach(r => (ROOMS[r.id] = r));
Object.entries(EXTRA).forEach(([id, e]) => ROOMS[id] && Object.assign(ROOMS[id], e));
