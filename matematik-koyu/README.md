# Matematik Köyü · VR

Telefonda, bilgisayarda ve Meta Quest 2'de (WebXR) çalışan etkileşimli matematik köyü.
Tasarım: **İhsan Tahiroğlu**

- Adres: https://ihsantahiroglu.github.io/matematik-koyu/
- Bir odaya doğrudan gitmek için: `#asal`, `#kesir`, `#denge`, `#fibonacci`, `#pisagor`, `#acinim`, `#simetri`, `#olasilik` (ör. `.../matematik-koyu/#acinim`)

## Yapı
- `src/data.js` – tüm içerik (evler, odalar, tarihçe, Sokratik sorular, tur, arayüz metinleri; Türkçe + İngilizce). Yeni ev/oda eklemek için yalnızca bu dosya düzenlenir.
- `src/sims.js` – duvar simülatörleri
- `src/ui.js` – kanvas panel arayüzü (aynı panel düz ekranda ve VR'da kullanılır)
- `src/app.js` – köy, iç mekânlar, VR kontrolcüleri, tur
- `app.min.js` – yayımlanan paket (Three.js dahil). Kaynak değişince yeniden üretin:
  `npx esbuild src/app.js --bundle --format=esm --minify --outfile=app.min.js` (three@0.187.0 kurulu olmalı)
