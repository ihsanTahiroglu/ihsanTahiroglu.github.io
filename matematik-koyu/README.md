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
- Etkileşim sesleri ve kuş cıvıltısı hazır ses dosyası kullanmaz; tarayıcıda WebAudio ile üretilir (`src/sfx.js`).
- Koyun, tavuk, horoz ve kapı sesleri ile fon müziği (`assets/sfx/`) İhsan Tahiroğlu'nun ElevenLabs hesabında ses efekti modeliyle üretildi (ElevenLabs, https://elevenlabs.io). Köyde çok kısık ve seyrek çalar (ortalama 40 saniyede bir; horoz en çok 3 dakikada bir), yakındaki ağıla göre biraz güçlenir.
- "Ses efekti" düğmesi efektleri ve doğa sesini birlikte açıp kapatır; "Anlatım" düğmesi Kübo'nun sesli anlatımını (tarayıcının konuşma sentezi) yönetir.
- Doğa sesi yalnız köyde çalar, bir eve girince kısılır.

## 3B modeller ve lisanslar
Köydeki hazır modellerin tümü Sketchfab'den, **CC BY 4.0** lisansıyla (https://creativecommons.org/licenses/by/4.0/) alındı. Modeller küçültüldü, dokuları WebP'ye çevrildi ve meshopt ile sıkıştırıldı (`assets/models/`); bank ve koltuk modellerinde dokular 1024 px JPEG'e küçültüldü; saksı çiçeklerinin üçgen sayısı gltf-transform ile azaltıldı, dokuları 512 px'e küçültüldü ve yalnız renk dokusu bırakıldı. Değişiklik: avatarın durma, yürüme ve yavaş koşu hareketleri Mixamo'dan alınıp avatarın iskeletine uyarlandı (`avatar_anims.json`); horoz, tavuk modelinin büyütülüp renklendirilmiş hâlidir. Künyeler `assets/models/CREDITS.txt` dosyasında da var; uygulama ekranında isim gösterilmez.

| Dosya | Model | Yazar | Kaynak |
|---|---|---|---|
| `avatar.glb` | Free Avatar for iClone | Asfandyar Hesami | https://sketchfab.com/3d-models/free-avatar-for-iclone-4908979179aa43d5835a0509f1519e3b |
| `sheep.glb` | Sheep animation lowpoly | EREMA_GEP | https://sketchfab.com/3d-models/sheep-animation-lowpoly-c6c3e2133cd244f493a704eb8f470a2f |
| `chicken.glb` | fantasy chicken animation | hino | https://sketchfab.com/3d-models/fantasy-chicken-animation-f2b473b72a4048f7b45bc116a00547a3 |
| `butterfly.glb` | BUTTERFLY | Rukh3D | https://sketchfab.com/3d-models/butterfly-d642db74a3fa491a8143bd088b408094 |
| `birds.glb` | Bird | Blender Artist | https://sketchfab.com/3d-models/bird-e93a906eb38343c4a14458a637136329 |
| `bench.glb` | Park Bench | selfie 3D scan | https://sketchfab.com/3d-models/park-bench-a94e6192075548b68af878e57db2ed38 |
| `chair.glb` | Furniture Chair | Indira Trianisa | https://sketchfab.com/3d-models/furniture-chair-8880dca1478c432e8d31eeef62cc666a |
| `armchair.glb` | Soviet Chair | SuperMopsek | https://sketchfab.com/3d-models/soviet-chair-ead3b6ebf8e3448488a61319d8785666 |
| `plant_armeria.glb` | Flower - Armeria maritima | BrushDip | https://sketchfab.com/3d-models/flower-armeria-maritima-19778fa549cd4f21a7e5cdf036859beb |
| `plant_purple.glb` | Low Poly Purple Flowers | Anna Obradow | https://sketchfab.com/3d-models/low-poly-purple-flowers-fa217fe0c7614f73aa9f4bc59685df73 |
| `plant_flower.glb` | Flower | KJ | https://sketchfab.com/3d-models/flower-4ae706aa53c043fa8261ebf40f580303 |
| `plant_pot.glb` | Flower in a pot | Dmitriy Nikonov | https://sketchfab.com/3d-models/flower-in-a-pot-ff5c136753214751904c65a92056ce02 |
| `plant_vase.glb` | Flowers In Pink Vase | Ren Viro Store | https://sketchfab.com/3d-models/flowers-in-pink-vase-bc524d74402c4977be4ad4c5fa50e322 |

Modeller yüklenemezse (ör. çevrimdışı) köy, kodla çizilmiş basit hayvanları, avatarı, bankları ve ev mobilyalarını kullanır.

## Sesli anlatım
- Kübo'nun anlatımı önce `assets/voice/<dil>/index.json` listesine bakar. Listede metnin özeti (FNV-1a, 8 hane) varsa `assets/voice/<dil>/<özet>.mp3` dosyasını çalar; yoksa tarayıcının sesini kullanır.
- Tarayıcı sesinde en doğal Türkçe ses seçilir (Google, Microsoft Natural/Online vb.), simgeler okunur hâle getirilir (=, ², ×, virgül) ve metin cümle cümle okunur.
- Şu an kayıtlı ses dosyası yok; listeler boş.
