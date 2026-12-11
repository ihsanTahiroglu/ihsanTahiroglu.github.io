// Matematik Köyü · yeni odalar (Şifre Evi, Algoritma Evi). Biçim rooms.js ile aynıdır.
// Kaynak: İhsan Tahiroğlu'nun Bandırma BİLSEM Kripto-Matematik, Yapay Zekâ ve Algoritmik Düşünme atölyeleri ve ortaokul etkinlikleri.
const t = (tr, en) => ({ tr, en });
const q = (qtr, qen, htr, hen, atr, aen) => ({ q: t(qtr, qen), h: t(htr, hen), a: t(atr, aen) });
const H = (src, tr, en) => ({ src, text: t(tr, en) });
const trial = (ctr, cen, verdict, wtr, wen) => ({ claim: t(ctr, cen), verdict, why: t(wtr, wen) });
const level = (otr, oen, btr, ben) => ({ ortaokul: t(otr, oen), bilsem: t(btr, ben) });

export const ROOM_LIST2 = [
  // ───── Veri, Olasılık ve Algoritma Mahallesi · Şifre Evi ─────
  {
    id: "sezar", full: true, sim: "sezar",
    name: t("Sezar Çarkı Odası", "Caesar Wheel Room"),
    intro: t("Bir mesajın her harfini alfabede aynı sayıda ileri kaydırırsan okunamaz hâle gelir. Anahtarı bilen geri kaydırır ve okur. Peki anahtarı bilmeyen ne yapar?",
      "Shift every letter of a message the same number of places along the alphabet and it becomes unreadable. Whoever knows the key shifts back and reads it. But what can someone without the key do?"),
    history: [
      H("belge", "Romalı yazar Suetonius, MS 2. yüzyılda yazdığı Sezarların Hayatı kitabında Julius Caesar'ın gizli mektuplarında her harfi üç harf sonrakiyle değiştirdiğini anlatır.", "The Roman writer Suetonius, in his Lives of the Caesars written in the 2nd century AD, says that Julius Caesar replaced each letter of his secret letters with the one three places further on."),
      H("belge", "Aynı kitaba göre imparator Augustus daha da kısa bir kaydırma kullanmış: A yerine B yazmış.", "According to the same book, Emperor Augustus used an even shorter shift: he wrote B for A."),
      H("belge", "9. yüzyılda Bağdat'ta yaşayan el-Kindî, bu tür şifrelerin harf sıklıklarını sayarak kırılabileceğini yazdı. Kitabının bir el yazması İstanbul'daki Süleymaniye Kütüphanesi'nde korunur.", "In 9th-century Baghdad, al-Kindi wrote that such ciphers can be broken by counting letter frequencies. A manuscript of his book is kept in the Süleymaniye Library in Istanbul.")
    ],
    origin: t("Sezar şifresi bir kaydırma şifresidir. Türk alfabesinde 29 harf olduğu için kaydırma mod 29 ile yapılır: Z'den sonra yeniden A gelir.",
      "The Caesar cipher is a shift cipher. The Turkish alphabet has 29 letters, so the shift works mod 29: after Z comes A again."),
    daily: t("Saat (12'den sonra 1 gelir), haftanın günleri, internet bankacılığında ve mesajlaşma uygulamalarında kullanılan çok daha güçlü şifreleme yöntemleri.",
      "Clocks (after 12 comes 1), the days of the week, and the much stronger encryption used in online banking and messaging apps."),
    socratic: [
      q("K = 3 ile şifrelenmiş bir mesajı K = 26 ile yeniden şifrelersen ne olur?", "What happens if you encrypt a K = 3 message again with K = 26?",
        "3 + 26 kaç eder? 29 harflik bir çarkta bu ne demek?", "What is 3 + 26? What does that mean on a 29-letter wheel?",
        "Toplam kaydırma 29 olur, yani çark bir tam tur döner ve mesaj eski hâline gelir. K = 26 ile şifrelemek, K = 3 ile şifrelenmiş mesajı açmakla aynıdır.", "The total shift is 29, a full turn of the wheel, so the message comes back. Encrypting with K = 26 is the same as decrypting a K = 3 message."),
      q("Sezar şifresinde kaç farklı anahtar var? Bu neden bir zayıflık?", "How many different keys does a Caesar cipher have? Why is that a weakness?",
        "K = 0 bir şey değiştirir mi?", "Does K = 0 change anything?",
        "K = 1'den 28'e kadar 28 anahtar var. Hepsini sırayla denemek dakikalar sürer; buna kaba kuvvet yöntemi denir.", "There are 28 keys, K = 1 to 28. Trying them all takes minutes; this is called the brute-force method.")
    ],
    trial: trial("Bir mesajı iki kez farklı anahtarlarla Sezar şifresiyle şifrelersek kırması iki kat zorlaşır.", "Encrypting a message twice with two different Caesar keys makes it twice as hard to break.", "yanlis",
      "İki kaydırma tek bir kaydırmaya eşittir: önce 5, sonra 7 kaydırmak, 12 kaydırmakla aynıdır. Anahtar sayısı yine 28'dir.",
      "Two shifts equal one shift: shifting by 5 and then by 7 is the same as shifting by 12. There are still only 28 keys."),
    level: level("Harfleri sıra numarasıyla eşler, kaydırmayı toplama ve çıkarma ile yapar, Z'den sonra başa dönmeyi saat örneğiyle açıklar.",
      "Matches letters with their positions, shifts by adding and subtracting, and explains the wrap-around after Z with the clock.",
      "Mod 29 aritmetiğiyle şifreleme ve çözme kurallarını yazar; anahtar sayısını hesaplar; daha güçlü bir şifre (her harf için farklı kaydırma) tasarlar.",
      "Writes the encryption and decryption rules in mod 29 arithmetic, counts the keys and designs a stronger cipher with a different shift for each letter.")
  },
  {
    id: "fener", full: true, sim: "fener",
    name: t("Fener Sinyalleri Odası · İkili Sayılar", "Lighthouse Signals Room · Binary Numbers"),
    intro: t("Beş lamba, her biri yalnızca açık ya da kapalı. Bu beş lambayla kaç farklı sinyal gönderebilirsin? Cevap, bilgisayarların sayıları nasıl sakladığını da anlatır.",
      "Five lamps, each only on or off. How many different signals can you send with them? The answer also explains how computers store numbers."),
    history: [
      H("belge", "Francis Bacon, 1623'te yayımladığı bir kitapta her harfi A ve B'den oluşan beşli gruplarla yazan bir şifre anlattı. Beş harfli A-B grupları 32 farklı kalıp verir.", "In a book published in 1623, Francis Bacon described a cipher that writes each letter as a group of five A's and B's. Five-letter A-B groups give 32 different patterns."),
      H("belge", "Gottfried Wilhelm Leibniz 1703'te yalnızca 0 ve 1 ile yazılan ikili sayı sistemini anlatan bir makale yayımladı.", "In 1703 Gottfried Wilhelm Leibniz published a paper describing the binary number system written with only 0 and 1."),
      H("belge", "Deniz fenerleri her gece kendine özgü bir ışık düzeniyle (örneğin belirli aralıklarla birkaç kez çakarak) yanar; denizciler hangi fenere baktıklarını bu düzenden anlar.", "Each lighthouse flashes at night in its own pattern (for example a few flashes at set intervals); sailors tell which lighthouse they are looking at from that pattern.")
    ],
    origin: t("İkili sistemde her basamak bir öncekinin iki katı değerindedir: 1, 2, 4, 8, 16… Bir lamba 0 ya da 1'dir; buna bit denir.",
      "In binary each place is worth twice the one before: 1, 2, 4, 8, 16… A lamp is either 0 or 1; this is called a bit."),
    daily: t("Bilgisayarlar, telefonlar, karekodlar, ışıklı panolar; dijital her şey bitlerle çalışır.",
      "Computers, phones, QR codes, light boards: everything digital runs on bits."),
    socratic: [
      q("Lambaların hepsi yanarsa hangi sayı oluşur? Bir lamba daha ekleseydik en büyük sayı ne olurdu?", "Which number do you get with every lamp on? What would the largest number be with one more lamp?",
        "16 + 8 + 4 + 2 + 1 = ?", "16 + 8 + 4 + 2 + 1 = ?",
        "31 olur; 0 ile birlikte 32 farklı sinyal eder. Altıncı lamba 32 değerinde olur ve en büyük sayı 63'e çıkar; sinyal sayısı 64 olur. Her yeni lamba sinyal sayısını iki katına çıkarır.", "It is 31; with 0 that makes 32 signals. A sixth lamp is worth 32, so the largest number becomes 63 and there are 64 signals. Each new lamp doubles the number of signals."),
      q("Bir sayı neden iki farklı lamba düzeniyle gösterilemez?", "Why can't a number be shown with two different lamp patterns?",
        "En büyük lamba yanmazsa geri kalanların toplamı en çok kaç olur?", "If the largest lamp is off, what is the most the others can add up to?",
        "Küçük lambaların hepsinin toplamı (8 + 4 + 2 + 1 = 15) bir üstteki lambadan (16) bir eksiktir. Bu yüzden her sayının yalnızca bir ikili yazılışı vardır.", "All the smaller lamps together (8 + 4 + 2 + 1 = 15) are one less than the next lamp (16). That is why each number has exactly one binary form.")
    ],
    trial: trial("Türk alfabesinin 29 harfini ayrı ayrı göndermek için 4 lamba yeterlidir.", "Four lamps are enough to send each of the 29 letters of the Turkish alphabet.", "yanlis",
      "4 lamba 2⁴ = 16 farklı sinyal verir; 29 harfe yetmez. 5 lamba 2⁵ = 32 sinyal verir ve yeter.",
      "Four lamps give 2⁴ = 16 different signals, not enough for 29 letters. Five lamps give 2⁵ = 32 signals, which is enough."),
    level: level("Sayıyı 16, 8, 4, 2, 1'in toplamı olarak yazar; ikili yazılışı onluk sayıya çevirir.",
      "Writes a number as a sum of 16, 8, 4, 2, 1 and converts a binary numeral to decimal.",
      "n lambanın 2ⁿ sinyal verdiğini kanıtlar; ikili toplama yapar; ikili ve onaltılık sistemi karşılaştırır.",
      "Proves that n lamps give 2ⁿ signals, adds in binary and compares binary with hexadecimal.")
  },
  {
    id: "frekans", full: true, sim: "frekans",
    name: t("Frekans Dedektifi Odası", "Frequency Detective Room"),
    intro: t("Bir dilde her harf aynı sıklıkta kullanılmaz. Şifreli bir mesajda harfleri sayarsan, anahtarı bilmeden de mesajı çözebilirsin.",
      "Letters are not all used equally often in a language. Count the letters in a cipher text and you can crack it without the key."),
    history: [
      H("belge", "Frekans analizini anlatan bilinen en eski metin, 9. yüzyılda el-Kindî'nin yazdığı Şifreli Mesajları Çözme Üzerine Risale'dir. Araştırmacılar bu el yazmasını Süleymaniye Kütüphanesi'nde inceleyip 1987'de yayımladı.", "The oldest known text describing frequency analysis is al-Kindi's 9th-century Treatise on Deciphering Cryptographic Messages. Researchers studied the manuscript in the Süleymaniye Library and published it in 1987."),
      H("belge", "Edgar Allan Poe'nun 1843 tarihli Altın Böcek öyküsünde kahraman, gömülü bir hazinenin şifresini en sık geçen işaretten başlayarak çözer.", "In Edgar Allan Poe's 1843 story The Gold-Bug, the hero cracks the cipher to a buried treasure by starting from the most frequent symbol."),
      H("belge", "Arthur Conan Doyle'un 1903 tarihli Dans Eden Adamlar öyküsünde Sherlock Holmes da aynı yöntemi kullanır.", "In Arthur Conan Doyle's 1903 story The Adventure of the Dancing Men, Sherlock Holmes uses the same method.")
    ],
    origin: t("Uzun Türkçe metinlerde A ve E en sık geçen harflerdir. Kısa metinlerde sıralama değişebilir; bu yüzden metin ne kadar uzunsa tahmin o kadar güvenilir olur.",
      "In long Turkish texts A and E are the most frequent letters. In short texts the order can change, so the longer the text, the more reliable the guess."),
    daily: t("Klavyelerde harflerin dizilişi (Türkçe F klavye harf sıklığına göre tasarlandı), metin sıkıştırma, yazım düzeltme ve dil tanıma.",
      "Keyboard layouts (the Turkish F keyboard was designed around letter frequency), text compression, spell checking and language detection."),
    socratic: [
      q("En uzun sütunun A olduğunu varsaydın ve metin anlamsız çıktı. Ne yaparsın?", "You assumed the tallest bar was A and the text came out as nonsense. What do you do?",
        "Türkçede en sık ikinci harf hangisi?", "What is the second most frequent letter in Turkish?",
        "Ya en uzun sütunu E kabul edersin ya da ikinci uzun sütunu A kabul edip yeniden denersin. Tahmin, sına, düzelt: dedektifliğin yöntemi budur.", "Either treat the tallest bar as E, or take the second tallest as A and try again. Guess, test, correct: that is the detective's method."),
      q("İki kelimelik bir mesajda frekans analizi neden işe yaramayabilir?", "Why might frequency analysis fail on a two-word message?",
        "\"KÖPRÜ ÜSTÜ\" kelimelerinde A var mı?", "Is there an A in “KÖPRÜ ÜSTÜ”?",
        "Kısa metinde harf sayıları dilin genel düzenini göstermez. Örneklem küçükse sonuç yanıltabilir; istatistikte de aynı kural geçerlidir.", "In a short text the letter counts do not show the language's overall pattern. A small sample can mislead; the same rule holds in statistics.")
    ],
    trial: trial("Her Türkçe metinde en sık geçen harf A'dır.", "In every Turkish text the most frequent letter is A.", "yanlis",
      "Bu, uzun metinler için genellikle doğrudur ama her metin için değil. \"Ülkü güzel bir öykü düşündü\" cümlesinde hiç A yoktur. Genel bir eğilim, her tek örnekte geçerli olmak zorunda değildir.",
      "This is usually true for long texts but not for every text. The sentence “Ülkü güzel bir öykü düşündü” has no A at all. A general trend need not hold in every single case."),
    level: level("Bir metindeki harfleri sayar, sıklık tablosu ve sütun grafiği oluşturur, grafiği yorumlar.",
      "Counts the letters in a text, makes a frequency table and a bar chart, and interprets the chart.",
      "Göreli sıklığı yüzde olarak hesaplar, kısa ve uzun metinleri karşılaştırır, frekans analizine dayanıklı bir şifre önerir.",
      "Computes relative frequencies as percentages, compares short and long texts and proposes a cipher that resists frequency analysis.")
  },
  {
    id: "taban", full: true, sim: "taban",
    name: t("Sayı Tabanları Odası", "Number Bases Room"),
    intro: t("Muhtemelen on parmağımız olduğu için onluk sistemde sayarız. Peki beşlik, sekizlik ya da on altılık sistemde 234 ne demektir? Basamakların gizli ağırlıklarını keşfet.",
      "We count in base ten, perhaps because of our ten fingers. But what does 234 mean in base five, eight or sixteen? Discover the hidden weights of the places."),
    history: [
      H("belge", "Babilliler MÖ 2000 civarında 60 tabanlı bir sistem kullandı. Bir saatin 60 dakika, bir dakikanın 60 saniye olması bu sistemin mirasıdır.", "Around 2000 BC the Babylonians used a base-60 system. An hour having 60 minutes and a minute 60 seconds comes from it."),
      H("belge", "Mayalar 20 tabanlı bir sistem kullandı ve sıfır için ayrı bir işaretleri vardı.", "The Maya used a base-20 system and had a separate sign for zero."),
      H("belge", "William Horner 1819'da bir hesaplama yöntemi yayımladı; çok benzer bir yöntemi Çinli matematikçi Qin Jiushao 1247'de yazmıştı. Bugün sayı tabanı dönüştürmede de bu yöntem kullanılır.", "William Horner published a calculation method in 1819; the Chinese mathematician Qin Jiushao had written a very similar method in 1247. Today it is also used to convert between number bases.")
    ],
    origin: t("b tabanında her basamak b'nin bir kuvvetidir: birler (b⁰), b'ler (b¹), b²'ler… Rakamlar 0'dan b − 1'e kadardır.",
      "In base b each place is a power of b: ones (b⁰), b's (b¹), b²'s… The digits run from 0 to b − 1."),
    daily: t("Saat ve açı ölçüleri (60 tabanı), bilgisayarlar (2 tabanı), renk kodları (#FF8800 gibi, 16 tabanı).",
      "Time and angle measures (base 60), computers (base 2), colour codes such as #FF8800 (base 16)."),
    socratic: [
      q("5 tabanında neden 5 rakamı yoktur?", "Why is there no digit 5 in base five?",
        "Birler basamağında 5 tane birin olsa ne yaparsın?", "What do you do if you have 5 ones in the ones place?",
        "Beş birlik bir üst basamağa bir 'beşlik' olarak geçer, tıpkı onluk sistemde on birliğin bir onluk olması gibi. Bu yüzden rakamlar 0-4'tür.", "Five ones move up as one 'five', just as ten ones become one ten in base ten. So the digits are 0-4."),
      q("(10)₂, (10)₅ ve (10)₁₆ aynı sayı mı?", "Are (10)₂, (10)₅ and (10)₁₆ the same number?",
        "Her birinde 1 rakamı hangi basamakta?", "Which place is the digit 1 in each time?",
        "Hayır: sırasıyla 2, 5 ve 16 eder. 'On' diye okumak yanıltıcıdır; doğru okuma 'bir sıfır, iki tabanında' gibidir.", "No: they are 2, 5 and 16. Reading them as 'ten' is misleading; say 'one zero in base two' instead.")
    ],
    trial: trial("Bir sayının tabanı büyüdükçe aynı sayı daha çok basamakla yazılır.", "The bigger the base, the more digits a number needs.", "yanlis",
      "Tam tersi: taban büyüdükçe basamak sayısı azalır ya da aynı kalır. 255, 2 tabanında 8 basamaklı (11111111), 10 tabanında 3 basamaklı, 16 tabanında 2 basamaklıdır (FF). Taban büyüdükçe her basamak daha çok bilgi taşır.",
      "Quite the opposite: as the base grows, the number of digits shrinks or stays the same. 255 has 8 digits in base 2 (11111111), 3 in base 10 and 2 in base 16 (FF). A larger base packs more into each digit."),
    level: level("Basamak değerini kullanarak bir sayıyı çözümler; 2 ve 5 tabanındaki küçük sayıları onluk sisteme çevirir.",
      "Expands a number by place value and converts small numbers in base 2 and base 5 to decimal.",
      "Horner yöntemiyle ve ardışık bölmeyle tabanlar arası dönüşüm yapar; yöntemin neden doğru çalıştığını açıklar.",
      "Converts between bases with Horner's method and repeated division, and explains why the methods work.")
  },

  // ───── Veri, Olasılık ve Algoritma Mahallesi · Algoritma Evi ─────
  {
    id: "hanoi", full: true, sim: "hanoi",
    name: t("Hanoi Kuleleri Odası", "Towers of Hanoi Room"),
    intro: t("Üç direk ve boyları farklı diskler. Kuralları basit: bir kerede tek disk, büyük disk küçüğün üstüne konmaz. Bütün kuleyi taşımak en az kaç hamle sürer?",
      "Three pegs and disks of different sizes. The rules are simple: one disk at a time, never a larger disk on a smaller one. What is the least number of moves to move the whole tower?"),
    history: [
      H("belge", "Bulmacayı Fransız matematikçi Édouard Lucas 1883'te 'N. Claus de Siam' takma adıyla oyuncak olarak satışa sundu. Bu ad, 'Lucas d'Amiens' adının harfleri karıştırılarak elde edilmişti.", "The French mathematician Édouard Lucas put the puzzle on sale as a toy in 1883 under the pen name 'N. Claus de Siam', an anagram of 'Lucas d'Amiens'."),
      H("efsane", "Oyunla birlikte bir efsane de yayıldı: bir tapınakta rahipler 64 altın diski taşıyormuş ve iş bitince dünyanın sonu gelecekmiş. Hikâyenin oyunu tanıtmak için büyük olasılıkla Lucas tarafından uydurulduğu düşünülür.", "A legend spread with the game: priests in a temple were moving 64 golden disks, and the world would end when they finished. It was most likely invented by Lucas to promote the game.")
    ],
    origin: t("n diski taşımak için önce üstteki n − 1 diski yan direğe taşı, en büyüğü hedefe götür, sonra n − 1 diski onun üstüne taşı. Bu fikir (özyineleme) 2ⁿ − 1 hamle verir.",
      "To move n disks, first move the top n − 1 to the spare peg, take the largest to the target, then move the n − 1 disks onto it. This idea (recursion) gives 2ⁿ − 1 moves."),
    daily: t("Bilgisayar programlarında özyineleme, yedekleme düzenleri, büyük bir işi küçük benzer parçalara bölmek.",
      "Recursion in computer programs, backup schedules, breaking a big job into smaller similar ones."),
    socratic: [
      q("3 disk 7 hamle sürüyor. 4 disk için neden 15 hamle gerekir?", "Three disks take 7 moves. Why do four disks need 15?",
        "4 diskin en büyüğünü taşımadan önce üstteki 3 diske ne olmalı?", "Before the largest of four disks can move, what must happen to the three on top?",
        "Üstteki 3 diski yan direğe (7 hamle), en büyüğü hedefe (1 hamle), 3 diski yeniden üstüne (7 hamle): 7 + 1 + 7 = 15.", "Move the top 3 aside (7 moves), the largest to the target (1 move), the 3 back on top (7 moves): 7 + 1 + 7 = 15."),
      q("Efsanedeki 64 disk saniyede bir hamleyle ne kadar sürer?", "How long would the legend's 64 disks take at one move per second?",
        "2⁶⁴ − 1, 18 ile başlayan 20 basamaklı bir sayıdır (yaklaşık 18 milyar kere milyar).", "2⁶⁴ − 1 is a 20-digit number starting with 18 (about 18 billion billion).",
        "Yaklaşık 585 milyar yıl sürer; bu, evrenin bugünkü yaşının 40 katından fazladır. Her diskle hamle sayısı ikiye katlanır.", "About 585 billion years, more than 40 times the present age of the universe. Each disk doubles the number of moves.")
    ],
    trial: trial("Disk sayısı 2 katına çıkarsa gereken hamle sayısı da yaklaşık 2 katına çıkar.", "If the number of disks doubles, the number of moves roughly doubles too.", "yanlis",
      "Bir disk eklemek hamleyi yaklaşık 2 katına çıkarır. 5 diskten 10 diske çıkınca hamle 31'den 1023'e, yani yaklaşık 33 katına çıkar.",
      "Adding one disk roughly doubles the moves. Going from 5 to 10 disks takes the moves from 31 to 1023, about 33 times as many."),
    level: level("Bulmacayı kurallara uyarak çözer, hamle sayılarını tabloya yazar ve 1, 3, 7, 15 örüntüsünü bulur.",
      "Solves the puzzle by the rules, tabulates the moves and finds the pattern 1, 3, 7, 15.",
      "Özyinelemeli çözümü açıklar, 2ⁿ − 1 formülünü kanıtlar ve üstel büyümeyi doğrusal büyümeyle karşılaştırır.",
      "Explains the recursive solution, proves the formula 2ⁿ − 1 and compares exponential with linear growth.")
  },
  {
    id: "akis", full: true, sim: "akis",
    name: t("Pıtır'ın Sabahı Odası · Akış Şemaları", "Pıtır's Morning Room · Flowcharts"),
    intro: t("Pıtır bir robot: ona ne söylersen harfiyen yapar, fazlasını değil. Okula hazırlanması için doğru sırayı, doğru kararı ve doğru tekrarı yazabilir misin?",
      "Pıtır is a robot: it does exactly what you tell it, nothing more. Can you write the right order, the right decision and the right repetition to get it ready for school?"),
    history: [
      H("belge", "'Algoritma' sözcüğü 9. yüzyılda Bağdat'ta çalışan Harezmî'nin adının Latince yazılışından gelir.", "The word 'algorithm' comes from the Latin form of the name of al-Khwarizmi, who worked in 9th-century Baghdad."),
      H("belge", "Frank ve Lillian Gilbreth 1921'de iş süreçlerini şekillerle gösteren 'süreç şemalarını' bir mühendislik toplantısında tanıttı.", "In 1921 Frank and Lillian Gilbreth presented 'process charts', which show work processes with shapes, at an engineering meeting."),
      H("belge", "Herman Goldstine ve John von Neumann 1947'de bilgisayar programlarını planlamak için akış şemaları kullandı.", "In 1947 Herman Goldstine and John von Neumann used flow diagrams to plan computer programs.")
    ],
    origin: t("Akış şemasında oval başlangıcı ve bitişi, dikdörtgen bir işlemi, eşkenar dörtgen bir kararı (evet/hayır sorusu) gösterir. Okların geri döndüğü yer bir döngüdür.",
      "In a flowchart an oval marks start and end, a rectangle an action and a diamond a decision (a yes/no question). Where the arrows loop back there is a loop."),
    daily: t("Yemek tarifleri, çamaşır makinesi programları, trafik ışıkları, oyunlardaki karakterlerin davranışları.",
      "Recipes, washing-machine programs, traffic lights, the behaviour of characters in games."),
    socratic: [
      q("Pıtır'ın sabahında kaç farklı doğru sıra vardır?", "How many different correct orders are there for Pıtır's morning?",
        "Başı (Uyan) ve sonu (Kapıdan çık) sabit. Ortadaki 6 adım kaç farklı biçimde dizilir? Kaçında çorap ayakkabıdan önce gelir?", "The first (Wake up) and last (Go out) are fixed. In how many ways can the 6 middle steps be arranged? In how many does the sock come before the shoe?",
        "6 adım 6 · 5 · 4 · 3 · 2 · 1 = 720 biçimde dizilir. Yarısında çorap ayakkabıdan önce gelir, onların da yarısında macun fırçalamadan önce gelir: 720 ÷ 2 ÷ 2 = 180.", "The 6 steps can be arranged in 6 · 5 · 4 · 3 · 2 · 1 = 720 ways. In half of them the sock comes before the shoe, and in half of those the paste comes before brushing: 720 ÷ 2 ÷ 2 = 180."),
      q("Merdiven 7 basamaklıysa programı nasıl değiştirirsin?", "If the stairs have 7 steps, how do you change the program?",
        "Bloğu yedi kez mi yazarsın, yoksa bir sayıyı mı değiştirirsin?", "Do you write the block seven times, or change one number?",
        "Yalnızca döngüdeki sayıyı 7 yaparsın. Döngü, aynı komutu tekrar tekrar yazma zahmetinden ve yazım hatalarından kurtarır.", "You only change the loop's number to 7. A loop saves you from writing the same command again and again, and from typing mistakes.")
    ],
    trial: trial("Bir işi yapmanın her zaman tek bir doğru algoritması vardır.", "There is always exactly one correct algorithm for a job.", "yanlis",
      "Pıtır'ın sabahı için 180 farklı doğru sıra var. Algoritmalar aynı sonuca farklı yollardan ulaşabilir; bazıları daha kısa ya da daha hızlıdır.",
      "There are 180 different correct orders for Pıtır's morning. Algorithms can reach the same result by different routes; some are shorter or faster."),
    level: level("Günlük bir işi adımlara ayırır, akış şemasıyla gösterir; karar ve döngü yapılarını tanır.",
      "Breaks an everyday job into steps, shows it as a flowchart and recognises decisions and loops.",
      "Sıra kısıtlarıyla doğru sıraların sayısını hesaplar; iç içe karar ve döngü içeren algoritmalar tasarlar.",
      "Counts the correct orders under ordering constraints and designs algorithms with nested decisions and loops.")
  },
  {
    id: "siralama", full: true, sim: "siralama",
    name: t("Sıralama Ağı Odası", "Sorting Network Room"),
    intro: t("Altı sayı soldan girer, sağdan sıralı çıkar. Aradaki çubuklar yalnızca iki sayıyı karşılaştırıp küçüğü yukarı gönderir. Bu basit adımlar nasıl oluyor da her diziyi sıralıyor?",
      "Six numbers go in on the left and come out sorted on the right. The bars in between only compare two numbers and send the smaller one up. How do such simple steps sort every list?"),
    history: [
      H("belge", "Kenneth Batcher 1968'de, karşılaştırmaları aynı anda yapan sıralama ağları için genel yöntemler yayımladı.", "In 1968 Kenneth Batcher published general methods for sorting networks that make comparisons at the same time."),
      H("belge", "Donald Knuth, 1973'te yayımlanan The Art of Computer Programming kitabının 3. cildinde sıralama ağlarını ayrıntılı inceledi. 6 sayı için en az 12 karşılaştırıcı gerektiği bilinir.", "Donald Knuth studied sorting networks in detail in volume 3 of The Art of Computer Programming, published in 1973. It is known that 6 numbers need at least 12 comparators.")
    ],
    origin: t("Aynı kademedeki karşılaştırıcılar farklı hatlara dokunduğu için aynı anda çalışabilir. 12 karşılaştırma tek tek yapılsaydı 12 adım sürerdi; paralel çalışınca 5 kademe yeter.",
      "Comparators in the same stage touch different lines, so they can work at the same time. Done one by one, 12 comparisons would take 12 steps; in parallel 5 stages are enough."),
    daily: t("Grafik işlemciler, büyük veri sıralama, sınav kâğıtlarını birkaç kişiyle aynı anda sıralamak.",
      "Graphics processors, sorting big data, several people sorting exam papers at the same time."),
    socratic: [
      q("Bir karşılaştırıcıyı çıkarırsak ağ hâlâ her diziyi sıralar mı?", "If we remove one comparator, does the network still sort every list?",
        "Hangi dizi o karşılaştırıcıya ihtiyaç duyar?", "Which list would need that comparator?",
        "Hayır. 6 sayı için en az 12 karşılaştırıcı gerekir; biri eksilirse en az bir dizi sırasız çıkar. Bunu bulmak için o karşılaştırıcının yer değiştirdiği ve sonraki karşılaştırıcıların düzeltemediği bir dizi ara.", "No. Six numbers need at least 12 comparators; with one missing, at least one list comes out unsorted. To find it, look for a list where that comparator swaps and the later ones cannot repair it."),
      q("Ağ zaten sıralı bir diziyi bozabilir mi?", "Can the network spoil a list that is already sorted?",
        "Küçük sayı zaten üstteyse karşılaştırıcı ne yapar?", "What does a comparator do if the smaller number is already on top?",
        "Hiçbir şey yapmaz; bu yüzden sıralı dizi sıralı çıkar. Ters dizide ise birçok karşılaştırıcı yer değiştirir.", "Nothing, so a sorted list comes out sorted. In a reversed list many comparators swap.")
    ],
    trial: trial("Daha çok karşılaştırıcı kullanan ağ her zaman daha yavaştır.", "A network with more comparators is always slower.", "yanlis",
      "Hız, karşılaştırıcı sayısına değil kademe sayısına bağlıdır, çünkü aynı kademedekiler aynı anda çalışır. Bir karşı örnek yeter: 13 karşılaştırıcılı ama 5 kademeli bir ağ, 12 karşılaştırıcılı ama 6 kademeli bir ağdan daha hızlıdır.",
      "Speed depends on the number of stages, not the number of comparators, because those in one stage work at the same time. One counterexample is enough: a network with 13 comparators in 5 stages is faster than one with 12 comparators in 6 stages."),
    level: level("Sayıları karşılaştırıp sıralar, bir ağın adımlarını izler ve her adımdaki diziyi yazar.",
      "Compares and orders numbers, follows a network step by step and writes the list after each step.",
      "0-1 ilkesini (yalnız 0 ve 1 dizileriyle sınama) tartışır, ağın her diziyi sıraladığını sınar ve kendi küçük ağını tasarlar.",
      "Discusses the 0-1 principle (testing with lists of 0s and 1s only), checks that the network sorts every list and designs a small network of their own.")
  },
  {
    id: "terazi", full: true, sim: "terazi",
    name: t("Terazi Yarışı Odası", "Balance Race Room"),
    intro: t("Sekiz kutu aynı görünüyor. Elinde yalnızca iki kefeli bir terazi var. En ağır kutuyu en az kaç tartıyla bulabilirsin?",
      "Eight boxes look the same. All you have is a two-pan balance. What is the least number of weighings to find the heaviest?"),
    history: [
      H("belge", "Terazi bulmacaları çok eskidir. 'On iki madeni paradan biri sahte' bulmacası 1945 civarında yayıldı ve matematik dergilerinde uzun süre tartışıldı.", "Balance puzzles are very old. The 'one of twelve coins is fake' puzzle spread around 1945 and was discussed in mathematics magazines for a long time."),
      H("belge", "John von Neumann 1945'te birleştirmeli sıralama yöntemini ('böl ve yönet' yaklaşımı) tanımladı. Bu yöntem, karşılaştırma sayısını büyük listelerde çok azaltır.", "In 1945 John von Neumann described merge sort (a 'divide and conquer' method). It greatly reduces the number of comparisons on long lists.")
    ],
    origin: t("Her tartıda en fazla bir kutu kaybeder. En ağır kutudan emin olmak için diğer yedi kutunun her biri en az bir kez kaybetmeli; bu yüzden en az 7 tartı gerekir. 'Kazananı tut, sıradakiyle tart' yöntemiyle 7 tartı da yeter.",
      "Each weighing has at most one loser. To be sure of the heaviest, each of the other seven boxes must lose at least once, so at least 7 weighings are needed. Keeping the winner and weighing it against the next box does it in 7."),
    daily: t("Spor turnuvaları (eleme usulü), bir sınıftaki en uzun öğrenciyi bulmak, bilgisayarın bir listedeki en büyük sayıyı bulması.",
      "Sports tournaments (knockout), finding the tallest pupil in a class, a computer finding the largest number in a list."),
    socratic: [
      q("16 kutu olsaydı en ağırını bulmak için en az kaç tartı gerekirdi?", "With 16 boxes, what is the least number of weighings to find the heaviest?",
        "Her tartıda kaç kutu elenir? Kaç kutunun elenmesi gerekir?", "How many boxes are knocked out per weighing? How many must be knocked out?",
        "15 kutunun en az bir kez kaybetmesi gerekir ve her tartıda en fazla bir kutu kaybeder: en az 15 tartı. Genel kural: n kutu için n − 1 tartı.", "Fifteen boxes must lose at least once and each weighing has at most one loser: at least 15 weighings. In general, n boxes need n − 1 weighings."),
      q("Kutuları en hafiften en ağıra sıralamak için 7 tartı yeter mi?", "Are 7 weighings enough to put the boxes in order from lightest to heaviest?",
        "8 kutu kaç farklı biçimde sıralanabilir? Bir tartının kaç sonucu var?", "In how many orders can 8 boxes be arranged? How many outcomes does one weighing have?",
        "Yetmez. 8 kutunun 40.320 farklı dizilişi vardır ve her tartı yalnızca iki sonuç verir; 7 tartı en çok 128 durumu ayırabilir. Sıralamak için en az 16 tartı gerekir.", "No. Eight boxes have 40,320 possible orders and each weighing gives only two outcomes; 7 weighings can tell apart at most 128 cases. Sorting needs at least 16 weighings.")
    ],
    trial: trial("En ağır kutuyu bulan tartılar, ikinci en ağır kutuyu da kendiliğinden gösterir.", "The weighings that find the heaviest box automatically reveal the second heaviest too.", "yanlis",
      "İkinci en ağır kutu, en ağırdan başka bir kutuya hiç yenilmemiş olmalıdır ama hangisi olduğu her zaman belli değildir. En ağıra yenilen kutuları kendi aralarında tartmak gerekir.",
      "The second heaviest must have lost only to the heaviest, but which box that is is not always clear. The boxes beaten by the heaviest must be weighed against each other."),
    level: level("İki kutuyu karşılaştırarak en ağırı bulur, tartıları sayar ve bir strateji anlatır.",
      "Finds the heaviest by comparing two boxes at a time, counts the weighings and explains a strategy.",
      "n − 1 tartının hem gerekli hem yeterli olduğunu kanıtlar; seçerek, ekleyerek ve birleştirerek sıralamanın karşılaştırma sayılarını karşılaştırır.",
      "Proves that n − 1 weighings are both necessary and sufficient, and compares the comparison counts of selection, insertion and merge sort.")
  },
  {
    id: "kibrit", full: true, sim: "kibrit",
    name: t("Kibrit Örüntüsü Odası · Algoritma", "Matchstick Pattern Room · Algorithm"),
    intro: t("Kibritlerle bir örüntü kur, her adımda kaç kibrit eklendiğine bak. Bu kuralı hem bir harfli ifadeyle hem de duran bir akış şemasıyla yazabilir misin?",
      "Build a pattern with matchsticks and see how many are added each step. Can you write the rule both as an expression with a letter and as a flowchart that stops?"),
    history: [
      H("belge", "Fransız matematikçi François Viète 16. yüzyılın sonunda bilinmeyenler ve sabitler için harfleri sistemli biçimde kullanan ilk matematikçilerdendir. Bugün n. adımı 'n' harfiyle yazmamız bu geleneğe dayanır.", "At the end of the 16th century the French mathematician François Viète was among the first to use letters systematically for unknowns and constants. Writing the n-th step with the letter 'n' today goes back to this tradition."),
      H("gorus", "Pisagorcuların sayıları noktalarla şekiller oluşturarak (üçgen sayılar, kare sayılar) incelediği aktarılır. Kibrit örüntüleri bu fikrin günümüzdeki bir benzeridir.", "The Pythagoreans are said to have studied numbers by arranging dots into shapes (triangular and square numbers). Matchstick patterns are a modern cousin of this idea.")
    ],
    origin: t("Her adımda aynı sayıda kibrit ekleniyorsa kural 'fark × n + sabit' biçimindedir. Kare dizisinde her yeni kare 3 kibrit ister ama ilk karede bir kibrit fazladan vardır: 3n + 1.",
      "If the same number of matches is added each step, the rule has the form 'difference × n + constant'. Each new square needs 3 matches but the first square has one extra: 3n + 1."),
    daily: t("Taksi ücreti (açılış + kilometre başına), çit direkleri, yan yana dizilen masalardaki sandalye sayısı, oyunlardaki seviye puanları.",
      "A taxi fare (start fee + per kilometre), fence posts, seats around tables, level points in games."),
    socratic: [
      q("Kare dizisinin 10. adımında kaç kibrit vardır? Tabloyu 10'a kadar yazmadan bulabilir misin?", "How many matches are in step 10 of the row of squares? Can you find it without writing the table up to 10?",
        "Kural 3n + 1. n yerine 10 yaz.", "The rule is 3n + 1. Put 10 in place of n.",
        "3 · 10 + 1 = 31 kibrit. Kural, bir adımı önceki adımlara bakmadan hesaplamamızı sağlar.", "3 · 10 + 1 = 31 matches. The rule lets us work out any step without the earlier ones."),
      q("Akış şemasında 't > 18?' kutusu olmasaydı ne olurdu?", "What would happen without the 't > 18?' box in the flowchart?",
        "Döngüden çıkmanın başka bir yolu var mı?", "Is there another way out of the loop?",
        "Program sonsuza kadar çalışırdı. Her döngünün bir durma koşulu olmalıdır; aksi hâlde algoritma hiç bitmez.", "The program would run forever. Every loop needs a stopping condition, otherwise the algorithm never ends.")
    ],
    trial: trial("Kare dizisinde 5 karede 20 kibrit vardır, çünkü her kare 4 kibritle yapılır.", "Five squares in a row use 20 matches, because each square takes 4.", "yanlis",
      "Yan yana karelerde ortak kenarlar paylaşılır. 5 karede 3 · 5 + 1 = 16 kibrit vardır. Ayrık kareler olsaydı 20 gerekirdi.",
      "Squares in a row share their common sides. Five squares use 3 · 5 + 1 = 16 matches. Separate squares would need 20."),
    level: level("Örüntünün kuralını bulur, harfli ifadeyle yazar ve verilen adımdaki terimi hesaplar; örüntüyü akış şemasıyla gösterir.",
      "Finds the rule of a pattern, writes it with a letter, works out the term at a given step and shows the pattern as a flowchart.",
      "Kuralın neden doğru olduğunu şekil üzerinde kanıtlar; terimin belli bir sayıyı ilk aştığı adımı bulan algoritmalar tasarlar.",
      "Proves on the figure why the rule works and designs algorithms that find the first step where a term exceeds a given number.")
  },
  // ───── Sayılar Mahallesi · Kesirler Evi ─────
  {
    id: "ondalik", full: true, sim: "ondalik",
    name: t("Kesirden Ondalığa Odası · Elanur ve Hasan", "Fractions to Decimals Room · Elanur and Hasan"),
    intro: t("Elanur 7/5'i paydasını 10 yaparak, Hasan da 7'yi 5'e bölerek ondalık gösterime çeviriyor. İkisi aynı sonucu bulur mu? Peki 1/3 neden hiç bitmiyor?",
      "Elanur turns 7/5 into a decimal by making the denominator 10, and Hasan by dividing 7 by 5. Do they get the same answer? And why does 1/3 never end?"),
    history: [
      H("belge", "Semerkant'ta çalışan Gıyaseddin Cemşid el-Kâşî 1427'de yazdığı Aritmetiğin Anahtarı kitabında ondalık kesirleri ayrıntılı biçimde kullandı.", "Jamshid al-Kashi, working in Samarkand, used decimal fractions in detail in his Key to Arithmetic written in 1427."),
      H("belge", "Flaman matematikçi Simon Stevin 1585'te yayımladığı Onda Bir adlı kitapçıkla ondalık kesirlerin Avrupa'da yaygınlaşmasına büyük katkı yaptı.", "With his 1585 booklet The Tenth, the Flemish mathematician Simon Stevin did much to spread decimal fractions in Europe."),
      H("belge", "Ondalık ayracı ülkeden ülkeye değişir: Türkiye'de virgül (0,75), İngilizce konuşulan ülkelerin çoğunda nokta (0.75) kullanılır.", "The decimal separator differs between countries: Türkiye uses a comma (0,75), most English-speaking countries a point (0.75).")
    ],
    origin: t("Bir kesrin paydası 10'un bir kuvvetine (10, 100, 1000…) genişletilebiliyorsa ondalık gösterim biter. Bu, sadeleşmiş paydada yalnızca 2 ve 5 çarpanları olduğunda mümkündür, çünkü 10 = 2 × 5.",
      "If a fraction's denominator can be expanded to a power of ten (10, 100, 1000…), its decimal ends. This is possible only when the simplified denominator has no prime factors other than 2 and 5, because 10 = 2 × 5."),
    daily: t("Fiyatlar (12,50 TL), boy ve kilo ölçüleri, sınav ortalamaları, hesap makinesi ekranı.",
      "Prices (12.50 TL), height and weight, average scores, a calculator display."),
    socratic: [
      q("3/8'i ondalığa çevirmek için paydayı neden 10 ya da 100 değil de 1000 yaparız?", "To turn 3/8 into a decimal, why do we make the denominator 1000 and not 10 or 100?",
        "8'i hangi sayıyla çarparsan 10'un bir kuvveti olur?", "What number times 8 gives a power of ten?",
        "8 = 2 × 2 × 2, yani üç tane 2 çarpanı var. 10'da bir, 100'de iki tane 2 var; üç tane 2 ilk kez 1000 = 2³ × 5³ sayısında bulunur. 8 × 125 = 1000, yani 3/8 = 375/1000 = 0,375.", "8 = 2 × 2 × 2, so it has three factors of 2. 10 has one 2 and 100 has two; three 2s first appear in 1000 = 2³ × 5³. 8 × 125 = 1000, so 3/8 = 375/1000 = 0.375."),
      q("1/3'ü bölerek çevirince kalan hep kaç çıkıyor? Bu ne anlama geliyor?", "When you divide to convert 1/3, what is the remainder every time? What does that mean?",
        "10 ÷ 3 = 3, kalan 1. Sonra yine 10 ÷ 3…", "10 ÷ 3 = 3, remainder 1. Then 10 ÷ 3 again…",
        "Kalan hep 1 olduğu için bölme aynı adımı sonsuza kadar tekrarlar: 0,333… Bu yüzden 1/3'ün ondalık gösterimi devirlidir.", "The remainder is always 1, so the division repeats the same step forever: 0.333… That is why the decimal for 1/3 repeats.")
    ],
    trial: trial("Paydası 3 olan her kesrin ondalık gösterimi devirlidir.", "Every fraction with denominator 3 has a repeating decimal.", "yanlis",
      "3/3 = 1 ve 6/3 = 2 tam sayıdır. Önce kesir sadeleştirilir; sadeleşmiş paydada 3 kalırsa devirli olur.",
      "3/3 = 1 and 6/3 = 2 are whole numbers. Simplify first; if 3 remains in the simplified denominator, the decimal repeats."),
    level: level("Paydası 10'un bir kuvvetine genişletilebilen kesirleri ondalık gösterimle yazar; bölme yoluyla ondalık gösterimi bulur ve iki yolu karşılaştırır.",
      "Writes fractions whose denominators can be expanded to powers of ten as decimals, finds decimals by division and compares the two ways.",
      "Hangi kesirlerin sonlu, hangilerinin devirli ondalık gösterimi olduğunu asal çarpanlarla açıklar; devreden kısmın uzunluğunu araştırır (1/7 neden 6 basamakta devreder?).",
      "Explains with prime factors which fractions have terminating and which have repeating decimals, and investigates the length of the repeating block (why does 1/7 repeat every 6 digits?).")
  },
  {
    id: "kesircarp", full: true, sim: "kesircarp",
    name: t("Kesirlerle Çarpma Odası", "Multiplying Fractions Room"),
    intro: t("2/3'ün 3/4'ü ne kadar eder? Bir kareyi dikine ve enine bölüp iki rengin kesiştiği yere bak: çarpmanın kuralı karşına çıkacak.",
      "How much is 3/4 of 2/3? Cut a square one way and then the other, and look where the two colours overlap: the rule for multiplying appears."),
    history: [
      H("belge", "MÖ 1550 dolaylarına tarihlenen Mısır'ın Rhind Papirüsü'nde birim kesirlerle yapılmış çarpma ve bölme örnekleri vardır.", "The Egyptian Rhind Papyrus, dated to around 1550 BC, contains examples of multiplying and dividing with unit fractions."),
      H("belge", "Hintli matematikçi Brahmagupta 628'de yazdığı kitapta kesirlerle dört işlemin kurallarını verdi.", "The Indian mathematician Brahmagupta gave the rules for the four operations with fractions in his book of 628.")
    ],
    origin: t("a/b × c/d modelinde kare b × d eş parçaya bölünür; iki rengin kesiştiği bölge a × c parçadır. Bu yüzden sonuç (a × c)/(b × d) olur.",
      "In the model of a/b × c/d the square is cut into b × d equal parts and the overlap is a × c parts, so the result is (a × c)/(b × d)."),
    daily: t("Tarifin yarısını yapmak (3/4 su bardağının yarısı), indirimli fiyat, bir tarlanın bir bölümünün bir bölümü.",
      "Halving a recipe (half of 3/4 of a cup), a discounted price, part of a part of a field."),
    socratic: [
      q("1/2 × 1/2 neden 1/4 eder, 1 etmez?", "Why is 1/2 × 1/2 equal to 1/4 and not 1?",
        "\"Yarımın yarısı\" ne kadardır?", "What is \"half of a half\"?",
        "1/2 ile çarpmak yarısını almak demektir. Yarımın yarısı dörtte birdir. Toplama ile karıştırma: 1/2 + 1/2 = 1.", "Multiplying by 1/2 means taking half. Half of a half is a quarter. Don't mix it up with addition: 1/2 + 1/2 = 1."),
      q("2/3 × 3/2 kaç eder?", "What is 2/3 × 3/2?",
        "Pay ve paydaları çarp: 6/6.", "Multiply numerators and denominators: 6/6.",
        "Sonuç 1'dir. Çarpımı 1 olan iki sayıya birbirinin çarpma işlemine göre tersi denir; 3/2, 2/3'ün çarpma işlemine göre tersidir.", "The result is 1. Two numbers whose product is 1 are reciprocals; 3/2 is the reciprocal of 2/3.")
    ],
    trial: trial("Çarpma her zaman sonucu büyütür.", "Multiplication always makes things bigger.", "yanlis",
      "1'den küçük pozitif bir sayıyla çarpınca sonuç küçülür: 8 × 1/2 = 4. Bir şeyin bir parçasını alıyoruz.",
      "Multiplying by a positive number smaller than 1 makes the result smaller: 8 × 1/2 = 4. We are taking part of something."),
    level: level("İki kesri çarpar, alan modeliyle gösterir ve sonucu sadeleştirir.",
      "Multiplies two fractions, shows the product with an area model and simplifies the result.",
      "Çarpmanın sonucu ne zaman büyüttüğünü, ne zaman küçülttüğünü genel olarak açıklar; kesirlerle bölmeyi çarpmaya göre tersle ilişkilendirir.",
      "Explains in general when multiplying makes a result larger or smaller, and links division of fractions to multiplying by the reciprocal.")
  },

  // ───── Geometri Mahallesi · Ölçme Evi ─────
  {
    id: "birim", full: true, sim: "birim",
    name: t("Birim Merdiveni Odası", "Unit Ladder Room"),
    intro: t("Uzunluk merdiveninde tavşan bir basamak aşağı inince sayı 10 ile çarpılıyor, bir basamak yukarı çıkınca 10'a bölünüyor. Alan merdiveninde neden 100?",
      "When the rabbit goes down one step, the number is multiplied by 10; up one step, it is divided by 10. Why is it 100 on the area ladder?"),
    history: [
      H("belge", "Metre 1790'larda Fransa'da, Kuzey Kutbu'ndan Ekvator'a olan uzaklığın on milyonda biri olarak tanımlandı.", "The metre was defined in France in the 1790s as one ten-millionth of the distance from the North Pole to the Equator."),
      H("belge", "Türkiye metrik sistemi 1931'de çıkarılan Ölçüler Kanunu ile kabul etti; arşın, endaze ve okka gibi eski ölçülerin yerini metre ve kilogram aldı.", "Türkiye adopted the metric system with the Law on Measures of 1931; the metre and kilogram replaced old units such as the arşın, endaze and okka."),
      H("belge", "Ön ekler Yunanca ve Latinceden gelir: kilo bin, hekto yüz, deka on; desi onda bir, santi yüzde bir, mili binde bir demektir.", "The prefixes come from Greek and Latin: kilo means thousand, hecto hundred, deca ten; deci a tenth, centi a hundredth, milli a thousandth.")
    ],
    origin: t("Uzunluk birimleri onar onar büyür. Alanda bir karenin hem eni hem boyu 10 kat büyüdüğü için alan birimleri 10 × 10 = 100'er 100'er büyür.",
      "Length units grow in tens. For area, both the length and the width of a square grow 10 times, so area units grow by 10 × 10 = 100."),
    daily: t("Harita ölçekleri, ev planları (m²), boy ölçümü (cm), koşu mesafesi (km), tapu belgelerindeki arazi alanı.",
      "Map scales, floor plans (m²), height (cm), running distances (km), land areas on title deeds."),
    socratic: [
      q("1 m² kaç cm²'dir? Merdivende kaç basamak iner ve her basamakta ne olur?", "How many cm² are in 1 m²? How many steps down the ladder, and what happens at each?",
        "m'den cm'ye iki basamak var. Alan merdiveninde her basamak ×100.", "From m to cm is two steps. On the area ladder each step is ×100.",
        "İki basamak: 1 × 100 × 100 = 10.000 cm². Çünkü 1 m'lik karenin bir kenarı 100 cm, alanı 100 × 100 = 10.000 cm².", "Two steps: 1 × 100 × 100 = 10,000 cm². A 1 m square has sides of 100 cm, so its area is 100 × 100 = 10,000 cm²."),
      q("2,5 km kaç metredir? Virgül hangi yöne kayar?", "How many metres is 2.5 km? Which way does the decimal point move?",
        "km'den m'ye kaç basamak iniyorsun?", "How many steps down from km to m?",
        "Üç basamak aşağı: 2,5 × 1000 = 2500 m. Aşağı inerken sayı büyür, virgül sağa kayar.", "Three steps down: 2.5 × 1000 = 2500 m. Going down makes the number bigger; the decimal point moves right.")
    ],
    trial: trial("1 m² = 10 dm²", "1 m² = 10 dm²", "yanlis",
      "1 m'lik karenin bir kenarı 10 dm'dir; içine 10 × 10 = 100 tane 1 dm²'lik kare sığar. 1 m² = 100 dm².",
      "A 1 m square has sides of 10 dm; 10 × 10 = 100 squares of 1 dm² fit inside. 1 m² = 100 dm²."),
    level: level("Uzunluk ve alan ölçü birimlerini birbirine dönüştürür, virgülün kaymasını basamak sayısıyla açıklar.",
      "Converts between units of length and area and explains the shift of the decimal point by the number of steps.",
      "Hacim birimlerinde basamak başına neden 1000 olduğunu çıkarır; farklı birim sistemlerini (inç, mil) karşılaştırır.",
      "Works out why volume units step by 1000 and compares other unit systems (inch, mile).")
  },

  // ───── Geometri Mahallesi · Şekiller Evi ─────
  {
    id: "paralel", full: true, sim: "paralel",
    name: t("Paralel Doğrular ve Kesen Odası", "Parallel Lines and a Transversal Room"),
    intro: t("İki paralel doğruyu üçüncü bir doğru keserse sekiz açı oluşur. Bunlardan hangileri eş, hangileri bütünler? Doğrular paralel olmasaydı ne değişirdi?",
      "When a third line cuts two parallel lines, eight angles appear. Which are equal and which add up to 180°? What would change if the lines were not parallel?"),
    history: [
      H("belge", "Öklid, MÖ 300 civarında yazdığı Elemanlar kitabında paralel doğrularla ilgili ünlü beşinci postulatı verdi.", "Around 300 BC Euclid stated the famous fifth postulate about parallel lines in his Elements."),
      H("belge", "Lobaçevski ve Bolyai 1820'ler ve 1830'larda beşinci postulatın yerine başka bir varsayım koyarak yeni geometriler kurdu.", "In the 1820s and 1830s Lobachevsky and Bolyai built new geometries by replacing the fifth postulate with a different assumption.")
    ],
    origin: t("Yöndeş açılar eşse kesen iki doğruyu da aynı açıyla keser. Bu, iki doğrunun aynı doğrultuda uzandığı, yani paralel olduğu anlamına gelir.",
      "If corresponding angles are equal, the transversal meets both lines at the same angle. That means the two lines run in the same direction, so they are parallel."),
    daily: t("Tren rayları, merdiven basamakları, yol çizgileri, çatı kirişleri, defter çizgileri.",
      "Railway tracks, stair steps, road markings, roof beams, lines in a notebook."),
    socratic: [
      q("1. açı 60° ise 4. açı kaç derecedir? Neden?", "If angle 1 is 60°, how big is angle 4? Why?",
        "1 ve 4 aynı doğru üzerinde yan yana duruyor.", "Angles 1 and 4 sit side by side on the same line.",
        "120°. Bir doğru üzerindeki komşu açıların toplamı 180°'dir: 180 − 60 = 120.", "120°. Adjacent angles on a line add to 180°: 180 − 60 = 120."),
      q("d₂'yi eğince hangi eşitlikler bozulur, hangileri bozulmaz?", "When you tilt d₂, which equalities break and which survive?",
        "Ters açılar tek bir kesişimde oluşur; yöndeş açılar iki farklı kesişimde.", "Vertical angles are at one crossing; corresponding angles are at two different crossings.",
        "Ters açılar ve komşu bütünler hâlâ doğrudur, çünkü tek bir kesişime aittir. Yöndeş, iç ters ve dış ters açıların eşliği ise doğruların paralel olmasına bağlıdır ve bozulur.", "Vertical angles and linear pairs still hold, because they belong to one crossing. Equal corresponding, alternate interior and alternate exterior angles depend on the lines being parallel, so they break.")
    ],
    trial: trial("Yöndeş açılar her zaman eştir.", "Corresponding angles are always equal.", "yanlis",
      "Yalnızca kesilen iki doğru paralelse eştir. Simülatörde d₂'yi eğince yöndeş açıların eşliği bozulur.",
      "Only when the two lines being cut are parallel. Tilt d₂ in the simulator and the corresponding angles are no longer equal."),
    level: level("Paralel iki doğrunun bir kesenle oluşturduğu açıları tanır, eş ve bütünler açıları belirler ve ölçülerini hesaplar.",
      "Recognises the angles a transversal makes with two parallel lines, identifies equal and supplementary angles and calculates their measures.",
      "Yöndeş açıların eşliğini kullanarak üçgenin iç açıları toplamının 180° olduğunu kanıtlar; paralellik postulatının rolünü tartışır.",
      "Uses equal corresponding angles to prove that the angles of a triangle add to 180° and discusses the role of the parallel postulate.")
  },

  // ───── Sayılar Mahallesi · Doğal Sayılar Evi ─────
  {
    id: "eskicarpma", full: true, sim: "eskicarpma",
    name: t("Eski Çarpma Yöntemleri Odası", "Old Multiplication Methods Room"),
    intro: t("Okulda öğrendiğimiz alt alta çarpma tek yol değil. Kafeslerle, yarılayıp ikiye katlayarak ya da çizgileri kesiştirerek de çarpabilirsin. Hepsi neden aynı sonucu veriyor?",
      "The column method we learn at school is not the only way. You can multiply with lattices, by halving and doubling, or by crossing lines. Why do they all give the same result?"),
    history: [
      H("belge", "Kafes (gelosia) yöntemi, 1478'de İtalya'da basılan Treviso Aritmetiği kitabında yer alır.", "The lattice (gelosia) method appears in the Treviso Arithmetic, printed in Italy in 1478."),
      H("gorus", "Tarihçiler kafes yönteminin İslam dünyasında ve Hindistan'da daha önce de kullanıldığını düşünür.", "Historians think the lattice method was used earlier in the Islamic world and in India."),
      H("belge", "MÖ 1550 dolaylarına tarihlenen Mısır'ın Rhind Papirüsü'nde çarpma, bir sayıyı art arda ikiye katlayıp gereken satırları toplayarak yapılır.", "In the Egyptian Rhind Papyrus, dated to around 1550 BC, multiplication is done by doubling a number again and again and adding the rows needed."),
      H("gorus", "Tarihçiler Rus köylü çarpmasının bu ikiye katlama yönteminin bir çeşidi olduğunu düşünür; 'Rus köylü' adı çok daha sonra verilmiştir.", "Historians see Russian peasant multiplication as a variant of this doubling method; the name 'Russian peasant' was given much later."),
      H("bilinmiyor", "Çizgilerle çarpmanın kökeni belirsizdir. İnternette 'Japon yöntemi' diye anılır ama Japonya'dan çıktığını gösteren bir belge yoktur.", "The origin of line multiplication is unclear. Online it is called the 'Japanese method', but no document shows that it came from Japan.")
    ],
    origin: t("Kafes ve çizgi yöntemleri, alt alta çarpma gibi, sayıları basamaklarına ayırır, parçaları çarpar ve basamak değerine göre toplar. Rus köylü yöntemi ise bir sayıyı ikili sistemde yazar ve diğer sayının 1, 2, 4, 8… katlarından gerekenleri toplar.",
      "The lattice and line methods, like column multiplication, split the numbers into digits, multiply the parts and add them by place value. The Russian peasant method writes one number in binary and adds the needed multiples 1, 2, 4, 8… of the other."),
    daily: t("Zihinden işlem (25 × 16 = 50 × 8 = 100 × 4 = 400), bilgisayarların ikili çarpma devreleri.",
      "Mental arithmetic (25 × 16 = 50 × 8 = 100 × 4 = 400), binary multiplier circuits in computers."),
    socratic: [
      q("Kafes yönteminde köşegenler neden basamaklara karşılık gelir?", "Why do the diagonals of the lattice correspond to place values?",
        "Sağ alt kutuda birler × birler var. Bir köşegen yukarı çıkınca ne değişir?", "The bottom-right box holds ones × ones. What changes one diagonal up?",
        "Her köşegen bir basamak değeridir: en sağdaki birler, sonraki onlar, sonraki yüzler. Kutuların çapraz bölmesi onlar basamağını bir sonraki köşegene gönderir.", "Each diagonal is a place value: the rightmost is ones, the next tens, the next hundreds. The diagonal split in each box sends the tens digit on to the next diagonal."),
      q("Rus köylü yönteminde 13 × 17 yaparken soldaki sütun neden 13'ün ikili yazılışını verir?", "In the Russian peasant method for 13 × 17, why does the left column give 13 in binary?",
        "13, 6, 3, 1: hangileri tek? 13 = 8 + 4 + 1.", "13, 6, 3, 1: which are odd? 13 = 8 + 4 + 1.",
        "Her yarılamada kalan (tek mi çift mi) ikili sistemin bir basamağıdır. Tek satırlar 1, 4 ve 8'e karşılık gelir; toplanan sağ sayılar 17, 68 ve 136'dır: 17 + 68 + 136 = 221.", "Each halving's remainder (odd or even) is a binary digit. The odd rows match 1, 4 and 8, and the right numbers added are 17, 68 and 136: 17 + 68 + 136 = 221.")
    ],
    trial: trial("Farklı çarpma yöntemleri bazen farklı sonuçlar verebilir.", "Different multiplication methods can sometimes give different results.", "yanlis",
      "Doğru uygulanan her yöntem aynı sonucu verir, çünkü hepsi aynı basamak değeri ve dağılma özelliğine dayanır. Farklı sonuç çıkıyorsa bir adımda hata vardır.",
      "Every method carried out correctly gives the same result, because they all rest on place value and the distributive property. A different result means a mistake in some step."),
    level: level("İki basamaklı sayıları farklı yöntemlerle çarpar, sonuçları alt alta çarpmayla karşılaştırır.",
      "Multiplies two-digit numbers in different ways and checks the results against the column method.",
      "Yöntemlerin neden çalıştığını dağılma özelliği ve ikili sistemle kanıtlar; üç basamaklı sayılar için kafesi genişletir.",
      "Proves why the methods work using the distributive property and binary, and extends the lattice to three-digit numbers.")
  }
];
