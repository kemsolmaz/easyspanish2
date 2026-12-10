# Vamos — Premium Güncelleme

## Cloudflare Pages'e Yükleme
1. Cloudflare Dashboard → Workers & Pages → Create → Pages → Upload assets.
2. Bu klasördeki tüm dosyaları (index.html, a1-a2.html, b1.html, b2.html, c1.html, c2.html, assets/) sürükle-bırak yükle.
3. Build command / output directory gerekmiyor — statik site olduğu için doğrudan yayınlanır.
4. Yayınlandıktan sonra kendi domainini "Custom domains" kısmından bağlayabilirsin.

## Bu Güncellemede Neler Değişti

**İçerik**
- Her seviyede kelime sayısı 12'den 76–84'e çıkarıldı (A1-A2: 84, B1: 81, B2: 78, C1: 77, C2: 76).
- Her kelimeye gerçek bağlamda örnek cümle + Türkçe çevirisi eklendi.
- Kelime kartlarının arkasında artık sadece anlam değil, örnek cümle de gösteriliyor.

**Yeni Özellikler**
- 🔊 Telaffuz: her kartta ve bulmaca çözümünde tek tıkla İspanyolca sesli okuma (tarayıcı üstü, ek maliyet yok).
- 🔀 Kart karıştırma butonu.
- 🔥 Günlük çalışma serisi (streak) takibi.
- Seviye tamamlama yüzdesi + ilerleme çubuğu.
- Konfeti animasyonu (eşleştirme oyununu tamamlayınca).
- İlerlemeyi dışa/içe aktarma (JSON dosyası) — öğrenci ilerlemesini öğretmene gönderebilir.

**Teknik / Kritik Düzeltme**
- Eski sistem `window.storage` kullanıyordu — bu sadece Claude Artifacts ortamında çalışır, Cloudflare gibi bağımsız hosting'te **çalışmazdı**. `localStorage`'a çevrildi, artık bağımsız hosting'te sorunsuz çalışıyor.
- Mobilde seviye menüsü (Kelime Kartları / Eşleştirme / Bulmaca / İlerleme sekmeleri) önceden tamamen gizleniyordu ve erişilemiyordu — hamburger menü eklenerek düzeltildi.
- Not: İlerleme artık öğrencinin kendi tarayıcısında saklanıyor (cihaza özel). Merkezi/bulut bir öğretmen paneli istersen bu ayrı bir backend (ör. Cloudflare Workers + D1/KV) gerektirir — istersen bir sonraki adımda bunu da kurabiliriz.


---

## Gramer Bölümü (yeni)

**Ana sayfa:** `gramer.html` · **Üniteler:** `gramer-01.html` … `gramer-35.html`

35 ünite, *Uso de la gramática española – Elemental* kitabının tema sırasını izler (her ünitede kitabın sayfa numarası da yazıyor). Anlatımlar, resimler, örnek cümleler ve alıştırmalar özgün olarak yazıldı; kitaptan metin kopyalanmadı.

Her ünitede beş bölüm var:
1. **Gözlemle** — kodla çizilmiş, konuşma balonlu resimli sahne (balona tıklayınca sesli okunur, Türkçesi açılır kutuda).
2. **Biçim** — çekim tabloları, kalıplar, zaman çizgisi / diyagramlar.
3. **Kullanım** — numaralı kurallar, sesli örnek cümleler, Türk öğrencilere özel notlar (TR kutuları).
4. **Alıştırmalar** — boşluk doldurma, seçmeli, kelime sıralama, eşleştirme, cümle dönüştürme, serbest yazma (örnek cevaplı). Otomatik kontrol, aksan uyarısı, aksan klavyesi, “Cevapları göster”, en iyi puan kaydı.
5. **Özet** — tek bakışta tekrar + sık yapılan hatalar.

İlerleme öğrenci adına göre tarayıcıda (`localStorage`) saklanır; ana sayfada ünite ünite puan çubuğu ve “kaldığın yerden devam et” düğmesi var. Her ünite sayfası “Yazdır” ile çalışma kâğıdı olarak basılabilir.

Eski kısa konu sayfaları (`g-ser-estar.html` vb.) otomatik olarak yeni ünitelere yönlenir. `g-subjuntivo.html` ve `g-futuro-condicional.html` “Ek (B1)” olarak korunuyor.

### İçeriği düzenlemek
- Ünite içerikleri: `assets/grammar/units/t01.js` … `t35.js` (düz metin; boşluklar `[cevap]`, seçmeliler `{doğru*|yanlış}` biçiminde).
- Düzenledikten sonra soru sayılarını güncellemek için site klasöründe: `node tools/build-grammar.mjs`
- `tools/` klasörü sadece senin için; Cloudflare’e yüklemesen de site çalışır.
