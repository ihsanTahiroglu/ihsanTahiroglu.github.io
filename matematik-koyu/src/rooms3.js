// 3. parti odaları: Polybius karesi ve Maya-Babil sayıları (Şifre Evi), güvercin yuvası ilkesi (Olasılık ve Sayma Evi),
// Hilbert'in sonsuz oteli (Fraktal Evi). Kaynak: İhsan Tahiroğlu'nun BİLSEM çalışmaları.
const t = (tr, en) => ({ tr, en });
const q = (qtr, qen, htr, hen, atr, aen) => ({ q: t(qtr, qen), h: t(htr, hen), a: t(atr, aen) });
const H = (src, tr, en) => ({ src, text: t(tr, en) });
const trial = (ctr, cen, verdict, wtr, wen) => ({ claim: t(ctr, cen), verdict, why: t(wtr, wen) });
const level = (otr, oen, btr, ben) => ({ ortaokul: t(otr, oen), bilsem: t(btr, ben) });

export const ROOM_LIST3 = [
  // ───── Şifre Evi ─────
  {
    id: "polybius", full: true, sim: "polybius",
    name: t("Polybios Karesi Odası", "Polybius Square Room"),
    intro: t("Harfleri bir tabloya dizersen her harf iki sayıyla anlatılabilir: satırı ve sütunu. Böylece bir mesajı ışıkla, sesle ya da vuruşla harf harf gönderebilirsin.",
      "Arrange the letters in a table and every letter can be told with two numbers: its row and its column. Then you can send a message letter by letter with lights, sounds or knocks."),
    history: [
      H("belge", "Yunan tarihçi Polybios MÖ 2. yüzyılda yazdığı Tarihler kitabında, harfleri 5 × 5'lik bir tabloya yerleştirip iki grup meşaleyle satır ve sütunu göstererek haber iletmeyi anlatır; yöntemi Kleoksenos ile Demokleitos'un bulduğunu, kendisinin geliştirdiğini yazar.", "In his Histories, written in the 2nd century BC, the Greek historian Polybius describes placing the letters in a 5 × 5 table and signalling the row and column with two groups of torches; he writes that Cleoxenus and Democleitus invented the method and that he improved it."),
      H("belge", "Bu tabloya dayanan 'vurma kodu', 20. yüzyılda tutsakların duvara vurarak haberleşmesinde kullanıldı.", "The 'tap code', based on this table, was used in the 20th century by prisoners who communicated by knocking on walls."),
      H("belge", "Arthur Conan Doyle'un 1903'te yayımlanan Dans Eden Adamlar öyküsünde Sherlock Holmes, harflerin yerine çöp adam resimleri kullanılan bir şifreyi harf sıklıklarına bakarak çözer.", "In Arthur Conan Doyle's story The Dancing Men, published in 1903, Sherlock Holmes breaks a cipher that uses stick-figure drawings in place of letters by looking at letter frequencies.")
    ],
    origin: t("Her harf iki sayıyla (satır, sütun) gösterilir. Türk alfabesinin 29 harfi için 6 × 5 = 30 kutu yeter.",
      "Every letter is shown with two numbers (row, column). For the 29 letters of the Turkish alphabet, 6 × 5 = 30 boxes are enough."),
    daily: t("Satranç tahtasındaki kareler (e4), sinema koltukları (F sırası 7), haritadaki kareler, hesap tablosundaki hücreler (B3).",
      "Squares on a chessboard (e4), cinema seats (row F, seat 7), map grids, spreadsheet cells (B3)."),
    socratic: [
      q("Türk alfabesi için tablo neden 6 × 5? 5 × 5 yeter miydi?", "Why is the table 6 × 5 for the Turkish alphabet? Would 5 × 5 have been enough?",
        "5 × 5 tabloda kaç kutu var?", "How many boxes does a 5 × 5 table have?",
        "25 kutu 29 harfe yetmez. 6 × 5 = 30 kutu yeter, bir kutu boş kalır. İngilizce sürümlerde 26 harf 25 kutuya sığsın diye I ile J aynı kutuya konur.", "25 boxes are not enough for 29 letters. 6 × 5 = 30 boxes are enough, with one box left empty. In English versions I and J share a box so that 26 letters fit into 25 boxes."),
      q("Bu şifre Sezar şifresinden daha mı güvenli?", "Is this cipher safer than the Caesar cipher?",
        "Bir harf her seferinde aynı sayı çiftine mi dönüşüyor?", "Does a letter turn into the same pair of numbers every time?",
        "Hayır. Her harf hep aynı koda dönüştüğü için frekans analizi burada da işe yarar: en sık geçen sayı çifti büyük olasılıkla A ya da E'dir.", "No. Every letter always becomes the same code, so frequency analysis works here too: the most common pair is probably E in an English text (A in a Turkish one).")
    ],
    trial: trial("Polybios karesiyle yazılmış bir mesajı tabloyu bilmeyen biri asla çözemez.", "Someone who does not know the table can never read a message written with the Polybius square.", "yanlis",
      "Tablo değişmedikçe her harf hep aynı sayı çiftine dönüşür. Harf sıklıklarına bakarak mesaj çözülebilir.",
      "As long as the table stays the same, each letter always becomes the same pair. The message can be broken by looking at letter frequencies."),
    level: level("Harfleri satır-sütun koordinatlarıyla kodlar ve çözer; koordinat fikrini günlük hayattaki örneklerle ilişkilendirir.",
      "Encodes and decodes letters with row-column coordinates and links the idea of coordinates to everyday examples.",
      "Yerine koyma şifrelerinin anahtar sayısını hesaplar (29! ≈ 8,8 × 10³⁰) ve bu kadar çok anahtara rağmen frekans analizine karşı neden zayıf kaldıklarını açıklar.",
      "Calculates the number of keys of substitution ciphers (29! ≈ 8.8 × 10³⁰) and explains why they stay weak against frequency analysis despite so many keys.")
  },
  {
    id: "eskisayi", full: true, sim: "eskisayi",
    name: t("Maya ve Babil Sayıları Odası", "Maya and Babylonian Numbers Room"),
    intro: t("Mayalar sayıları noktalar, çizgiler ve deniz kabuklarıyla; Babilliler kil tabletlere çivilerle yazdı. İkisi de bizim gibi basamak değeri kullandı. Peki neden biri 20'li, öbürü 60'lı gruplarla saydı?",
      "The Maya wrote numbers with dots, bars and shells; the Babylonians pressed wedges into clay tablets. Both used place value, just as we do. So why did one group numbers in twenties and the other in sixties?"),
    history: [
      H("belge", "Babilliler MÖ 2000 dolaylarından itibaren kil tabletlere çivi yazısıyla 60 tabanında, basamak değerli sayılar yazdı.", "From about 2000 BC the Babylonians wrote place-value numbers in base 60 in cuneiform on clay tablets."),
      H("belge", "Babilliler uzun süre sıfır işareti kullanmadı; geç dönemde (MÖ 4.–3. yüzyıllar dolayı) boş basamak için yer tutucu bir işaret ortaya çıktı, ama sayının sonunda kullanılmadı.", "For a long time the Babylonians used no zero sign; a placeholder for an empty place appeared only in a late period (around the 4th–3rd centuries BC), and it was not used at the end of a number."),
      H("belge", "Mayalar 20 tabanını kullandı ve boş basamağı kabuğa benzeyen bir işaretle gösterdi. Takvimlerindeki Uzun Sayım'da üçüncü basamak 400 değil 360'tır (18 × 20), çünkü bu sayım günleri yıla yaklaştırır.", "The Maya used base 20 and showed an empty place with a shell-like sign. In the Long Count of their calendar the third place is 360 (18 × 20), not 400, because this count brings days close to a year."),
      H("gorus", "Bir saatin 60 dakika, bir dakikanın 60 saniye olmasının Babil'in 60 tabanından, Yunan gökbilimciler aracılığıyla geldiği düşünülür.", "It is thought that an hour having 60 minutes and a minute 60 seconds comes from the Babylonian base 60, by way of Greek astronomers.")
    ],
    origin: t("İki sistem de basamak değerlidir: bir işaretin değeri bulunduğu yere göre değişir. Babil'de basamaklar 1, 60, 3600; Maya sayma düzeninde 1, 20, 400 diye büyür.",
      "Both systems use place value: a sign's value depends on where it stands. In Babylon the places grow 1, 60, 3600; in Maya counting 1, 20, 400."),
    daily: t("Saat ve dakika (60), açıların derece ve dakikası, Fransızcada 80'in 'dört kere yirmi' diye söylenmesi.",
      "Hours and minutes (60), degrees and minutes of angles, French saying 80 as 'four twenties'."),
    socratic: [
      q("Maya kulesinde bir kat boşsa neden deniz kabuğu çizilir?", "Why is a shell drawn on an empty level of the Maya tower?",
        "Kabuk olmasaydı 20 ile 1'i nasıl ayırırdın?", "Without the shell, how would you tell 20 from 1?",
        "20 sayısında birler katı boştur. Kabuk olmasa yalnızca tek bir nokta görünür ve 1 sanılır. Sıfır işareti 'bu basamak boş' demektir.", "In 20 the ones level is empty. Without the shell only a single dot would show and it would be read as 1. The zero sign says 'this place is empty'."),
      q("60 tabanının bir üstünlüğü var mı?", "Does base 60 have an advantage?",
        "60'ın kaç böleni var? 10'un kaç böleni var?", "How many divisors does 60 have? How many does 10 have?",
        "60'ın 12 böleni var (1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60), 10'un yalnızca 4. Bu yüzden 1/3, 1/4, 1/6 gibi kesirler 60 tabanında kısa ve düzgün yazılır.", "60 has 12 divisors (1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60), 10 has only 4. So fractions like 1/3, 1/4, 1/6 are short and neat in base 60.")
    ],
    trial: trial("Babilliler sıfırı bugünkü gibi bir sayı olarak kullandı.", "The Babylonians used zero as a number, as we do today.", "yanlis",
      "Babilliler geç dönemde yalnızca boş basamağı gösteren bir yer tutucu kullandı. Sıfırı işlemlerde kendi başına bir sayı olarak kullanmak Hindistan'da gelişti; Brahmagupta 628'de sıfırla işlem kurallarını yazdı.",
      "In a late period the Babylonians used only a placeholder for an empty place. Using zero as a number in its own right developed in India; Brahmagupta wrote rules for calculating with zero in 628."),
    level: level("Sayıları 20 ve 60 tabanındaki eski gösterimlerle yazar ve okur; basamak değerini kendi onluk sistemimizle karşılaştırır.",
      "Writes and reads numbers in the old base-20 and base-60 notations and compares place value with our own decimal system.",
      "Sıfırın ve basamak değerinin farklı tabanlardaki rolünü tartışır; 60 tabanının bölen çokluğunu kesirlerle ilişkilendirir.",
      "Discusses the role of zero and place value in different bases and links the many divisors of 60 to fractions.")
  },
  // ───── Olasılık ve Sayma Evi ─────
  {
    id: "guvercin", full: true, sim: "guvercin",
    name: t("Güvercin Yuvası Odası", "Pigeonhole Room"),
    intro: t("5 güvercin 4 yuvaya giriyor. Nasıl dağılırlarsa dağılsınlar, bir yuvada en az iki güvercin olmak zorunda. Bu basit fikirle 'kesin' olan şeyleri kanıtlayabiliriz.",
      "Five pigeons fly into four holes. However they spread out, some hole must hold at least two. With this simple idea we can prove things that are certain."),
    history: [
      H("belge", "Fransız Jean Leurechon'un 1622 tarihli bir kitabında, dünyada saç sayısı aynı olan en az iki kişi bulunması gerektiği bu fikirle gösterilir.", "In a 1622 book by the Frenchman Jean Leurechon, this idea is used to show that at least two people in the world must have the same number of hairs."),
      H("belge", "Alman matematikçi Peter Gustav Lejeune Dirichlet 1834'te bu ilkeyi kullandı; bu yüzden ilkeye Dirichlet ilkesi ya da 'çekmece ilkesi' de denir.", "In 1834 the German mathematician Peter Gustav Lejeune Dirichlet used this principle, which is why it is also called Dirichlet's principle or the 'drawer principle'.")
    ],
    origin: t("n güvercin k yuvaya konursa ve n > k ise, bir yuvada en az iki güvercin vardır. Genel hâli: en kalabalık yuvada en az n ÷ k'nın yukarı yuvarlanmış hâli kadar güvercin vardır.",
      "If n pigeons go into k holes and n > k, some hole holds at least two. In general, the fullest hole holds at least n ÷ k rounded up."),
    daily: t("Doğum ayları, çekmecede eşleşen çoraplar, bir okulda aynı gün doğanlar, sınırlı sayıda şifre ve plaka.",
      "Birth months, matching socks in a drawer, people in a school born on the same day, limited numbers of passwords and number plates."),
    socratic: [
      q("367 kişilik bir okulda doğum günü aynı olan iki kişi kesin var mı?", "In a school of 367 people, are there certainly two with the same birthday?",
        "Bir yılda en çok kaç gün var?", "What is the largest number of days in a year?",
        "Evet. Artık yılda bile 366 gün var. 367 kişi 366 güne dağılırsa en az bir günde iki kişi olur.", "Yes. Even a leap year has 366 days. If 367 people are spread over 366 days, some day has at least two."),
      q("İlke, hangi yuvada iki güvercin olduğunu söyler mi?", "Does the principle tell us which hole holds two pigeons?",
        "İlke 'var' mı diyor, 'şurada' mı?", "Does the principle say 'there is' or 'it is here'?",
        "Hayır. Yalnızca böyle bir yuvanın kesin olarak var olduğunu söyler; hangisi olduğunu bilmeyiz. Matematikte buna varlık kanıtı denir.", "No. It only says that such a hole certainly exists; we don't know which one. In mathematics this is called an existence proof.")
    ],
    trial: trial("12 öğrencilik bir sınıfta aynı ayda doğan iki öğrenci kesin vardır.", "In a class of 12 students, two were certainly born in the same month.", "yanlis",
      "12 öğrenci 12 aya birer birer dağılabilir. Kesin olması için en az 13 öğrenci gerekir.",
      "Twelve students can be spread one per month. To be certain you need at least 13 students."),
    level: level("Güvercin yuvası ilkesini günlük durumlarda kullanır; 'kesin' ile 'olası' arasındaki farkı açıklar.",
      "Uses the pigeonhole principle in everyday situations and explains the difference between 'certain' and 'possible'.",
      "Genelleştirilmiş ilkeyle (en az n ÷ k'nın yukarı yuvarlanmışı) problemler çözer ve ilkenin bir varlık kanıtı olduğunu tartışır.",
      "Solves problems with the generalised principle (at least n ÷ k rounded up) and discusses why it is an existence proof.")
  },
  // ───── Fraktal Evi ─────
  {
    id: "hilbert", full: true, sim: "hilbert",
    name: t("Hilbert'in Sonsuz Oteli Odası", "Hilbert's Infinite Hotel Room"),
    intro: t("Sonsuz sayıda odası olan bir otel düşün. Her oda dolu. Yeni bir misafir geliyor, sonra sonsuz sayıda yolcusu olan bir otobüs. Herkese yer bulunabilir mi?",
      "Imagine a hotel with infinitely many rooms, every one of them full. A new guest arrives, then a bus with infinitely many passengers. Can everyone get a room?"),
    history: [
      H("belge", "Georg Cantor 1870'ler ve 1880'lerde sonsuz kümelerin birebir eşleme ile karşılaştırılabileceğini gösterdi.", "In the 1870s and 1880s Georg Cantor showed that infinite sets can be compared by pairing their elements one to one."),
      H("belge", "David Hilbert sonsuz odalı otel örneğini 1924'te verdiği bir derste anlattı.", "David Hilbert described the hotel with infinitely many rooms in a lecture he gave in 1924."),
      H("belge", "George Gamow 1947'de yayımlanan Bir, İki, Üç… Sonsuz kitabıyla bu oteli geniş kitlelere tanıttı.", "George Gamow brought the hotel to a wide audience in his book One Two Three… Infinity, published in 1947.")
    ],
    origin: t("İki küme birebir eşlenebiliyorsa aynı büyüklüktedir. Doğal sayılar ile çift sayılar n → 2n kuralıyla birebir eşlenir; bu yüzden ikisi aynı büyüklükte sonsuzdur.",
      "Two sets that can be paired one to one have the same size. The natural numbers and the even numbers are paired by the rule n → 2n, so they are infinite in the same way."),
    daily: t("Hiç bitmeyen sayma, 0,333… gibi sonsuza giden ondalıklar, Sierpiński üçgeninin her büyütmede yeniden çıkan ayrıntısı.",
      "Counting that never ends, decimals such as 0.333… that go on forever, the detail of the Sierpiński triangle that reappears at every zoom."),
    socratic: [
      q("Otel doluyken 1 yeni misafir nasıl yerleşir? Sonlu bir otelde bu olur muydu?", "With the hotel full, how does 1 new guest get a room? Would this work in a finite hotel?",
        "Son odadaki misafir nereye gider?", "Where does the guest in the last room go?",
        "Herkes bir sonraki odaya geçer (n → n + 1), 1. oda boşalır. Sonlu bir otelde son odadaki misafirin gidecek yeri kalmazdı; bu yalnızca sonsuz otelde işler.", "Everyone moves to the next room (n → n + 1) and room 1 becomes empty. In a finite hotel the guest in the last room would have nowhere to go; this only works in an infinite hotel."),
      q("Çift sayılar mı daha çok, doğal sayılar mı?", "Are there more even numbers or more natural numbers?",
        "Her doğal sayıyı tek bir çift sayıyla eşleyebilir misin?", "Can you pair every natural number with exactly one even number?",
        "1'den 100'e kadar doğal sayılar daha çoktur. Ama sonsuzlukta n → 2n eşlemesi her doğal sayıya tam bir çift sayı verir ve hiçbir çift sayı açıkta kalmaz. Cantor'un ölçütüne göre bu iki küme aynı büyüklüktedir.", "From 1 to 100 there are more natural numbers. But with infinity, the pairing n → 2n gives every natural number exactly one even number and leaves no even number out. By Cantor's definition, the two sets are the same size.")
    ],
    trial: trial("Sonsuz odalı dolu bir otele yeni bir misafir yerleştirilemez.", "A full hotel with infinitely many rooms cannot take a new guest.", "yanlis",
      "Herkes bir sonraki odaya geçerse 1. oda boşalır ve yeni misafir oraya yerleşir.",
      "If everyone moves to the next room, room 1 becomes empty and the new guest moves in."),
    level: level("Sonsuz kümelerde birebir eşleme fikrini Hilbert Oteli üzerinden açıklar; n → n + 1 ve n → 2n kurallarını uygular.",
      "Explains one-to-one pairing of infinite sets through Hilbert's Hotel and applies the rules n → n + 1 and n → 2n.",
      "Tam sayıların ve kesirlerin de doğal sayılarla eşlenebildiğini araştırır; her sonsuzluğun aynı büyüklükte olmadığını (Cantor) tartışır.",
      "Investigates how the integers and the fractions can also be paired with the natural numbers, and discusses Cantor's result that not every infinity is the same size.")
  }
];
