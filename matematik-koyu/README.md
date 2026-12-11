# Matematik Köyü · VR

Telefonda, bilgisayarda, Meta Quest 2'de (kontrolcü ve el takibi) ve telefon + VR Box ile (bakışla seçim) çalışan etkileşimli matematik köyü.
Tasarım: **İhsan Tahiroğlu**

- Adres: https://ihsantahiroglu.github.io/matematik-koyu/
- Bir odaya doğrudan gitmek için adresin sonuna oda kimliğini ekleyin, ör. `.../matematik-koyu/#acinim`, `#ulam`, `#kovan`.

## Yapı: mahalle › ev › oda
- `src/data.js` – arayüz metinleri, rehber Kübo, tur ve **MAHALLELER** listesi (her mahallenin açısı, rengi, evleri ve evlerin oda kimlikleri).
- `src/rooms.js` – oda içerikleri. Her oda 6 köşe taşır: tarihçe (kaynak etiketli: belge, gorus, efsane, anlati, bilinmiyor), köken, günlük hayat, Sokratik sorular, duvar simülatörü (`sim`), Duruşma (`trial`) ve ortaokul + BİLSEM katmanı (`level`). İsteğe bağlı: `link` (orijinal 2B materyal), `ggb` (GeoGebra etkinliği; VR dışında açılır).
- `src/sims.js`, `src/sims2.js`, `src/sims3.js` – duvar simülatörleri. `src/cisim.js` – Cisim Atölyesi 3D çekirdeği (çokyüzlüler, açınımlar, ölçüler).
- `src/ui.js` – kanvas panel arayüzü (aynı panel düz ekranda ve VR'da kullanılır).
- `src/app.js` – köy, avatar, iç mekânlar, VR kontrolcüleri ve el takibi, tur.

## Genişletme
- **Yeni oda:** `rooms.js` içindeki `ROOM_LIST` dizisine bir nesne ekleyin, kimliğini `data.js` içinde bir evin `rooms` listesine yazın. Bir evde en çok 6 oda kapısı vardır.
- **Yeni ev:** `data.js` › `MAHALLELER` içinde ilgili mahallenin `houses` listesine `{ id, color, roof, name, desc, rooms: [] }` ekleyin. Evler mahalle açısının çevresine 24°'lik aralıklarla kendiliğinden yerleşir.
- **Yeni mahalle:** `MAHALLELER` dizisine `{ id, angle, color, name, desc, houses: [...] }` ekleyin. Giriş yolu güneyde (180°) olduğu için açıyı 160°–200° dışında seçin.
- Odası olmayan ev, salonda "hazırlanıyor" mesajı gösterir.

## Derleme
`app.min.js` yayımlanan pakettir (Three.js dahil). Kaynak değişince yeniden üretin:
`npx esbuild src/app.js --bundle --format=esm --minify --target=es2020 --outfile=app.min.js` (three@0.187.0 kurulu olmalı)

## Gezinme
- Bilgisayar: W A S D veya oklar ile yürü, fareyle sürükleyerek bak, V ile göz görünümü / avatar görünümü.
- Telefon: yere dokun, oraya yürür; eve dokun, kapısına gider ve girer.
- VR: tetik ya da çimdik = seç / ışınlan, sol çubuk = yürü, sağ çubuk = dön, B/Y = menü; masadaki cismi tetikle tutup sürükleyerek döndür.

## Sesler
- Etkileşim sesleri ve köydeki doğa sesi (rüzgâr, kuş, koyun, horoz) hazır ses dosyası kullanmaz; hepsi tarayıcıda WebAudio ile üretilir (`src/sfx.js`). Telif ya da lisans gerektiren bir kayıt yoktur.
- "Ses efekti" düğmesi efektleri ve doğa sesini birlikte açıp kapatır; "Anlatım" düğmesi Kübo'nun sesli anlatımını (tarayıcının konuşma sentezi) yönetir.
- Doğa sesi yalnız köyde çalar, bir eve girince kısılır.
