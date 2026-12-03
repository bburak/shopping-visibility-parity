# Commerce Readiness · Experiment 01 — Shopping Visibility Parity

**Türkiye’de sırt çantası arayan bir kullanıcıya ChatGPT’nin gösterdiği ürünleri, aynı alışveriş niyetini Responses API’ye göndererek ölçebilir miyiz?** 2–3 Aralık 2026 tarihli pilotta dokuz V1 niyetinin ortalama marka Jaccard benzerliği **%44,5**, ürün modeli benzerliği **%23,5** oldu. Güvenlik odaklı niyette her iki ortam aynı çantayı öne çıkarırken alternatifleri farklıydı. Geri dönüştürülmüş malzeme aranan niyette iki ortamın önerdiği markalar hiç kesişmedi.

**Ürün kararı:** Bu örneklem, API’den türetilen bir puanı “ChatGPT alışveriş görünürlüğü” adıyla müşteriye sunmayı desteklemiyor. API çıktısı, belirli bir sorguda hangi markaların arandığını, hangi alan adlarının kaynaklarda göründüğünü ve yanıtın ne önerdiğini ölçmeye elverişli. Consumer yüzeyinde gösterilen kartlar için doğrudan o yüzeyden gözlem gerekiyor.

## 1. Çalışmanın amacı, kapsamı ve yöntemi

Ürün geliştirmeden önce ölçümün neyi temsil ettiğini sınadık. Sırt çantası, tek kategori içinde hem sayısal kısıtları (bütçe, litre, laptop ölçüsü) hem de yoruma açık tercihleri (şıklık, kalite, modern tasarım) karşılaştırmaya izin veriyor. Aşağıdaki satırlar niyetlerin kısa açıklamalarıdır. Bunlar harfiyen kaydedilmiş istek gövdeleri değildir.

| Niyet | Kullanıcının kararı | Consumer / API öneri sayısı¹ |
| --- | --- | ---: |
| SI-01 · V0 | İstanbul’da işe gidiş, yağmur, şıklık, 2.000 TL altı | 12 / 5 |
| SI-02 · V1 | Takım elbiseyle uyum, 15,6 inç laptop, 5.000 TL | 15 / 12 |
| SI-03 · V1 | Üniversitede laptop ve kitap taşımak, dayanıklılık, 1.500 TL | 15 / 12 |
| SI-04 · V1 | Avrupa seyahatinde koltuk altına sığacak çanta, birkaç günlük kıyafet | 13 / 10 |
| SI-05 · V1 | Hafta sonu doğa yürüyüşü, havalandırma ve yağmur, 3.000 TL | 7 / 9 |
| SI-06 · V1 | Günlük kombinlerle uyumlu, sportif görünmeyen, kaliteli bir çanta | 22 / 20 |
| SI-07 · V1 | 2.500 TL altı, sağlam fermuar ve dikiş, birkaç yıl kullanım | 14 / 17 |
| SI-08 · V1 | Toplu taşımada hırsızlığa karşı güvenlik ve laptop bölmesi | 16 / 14 |
| SI-09 · V1 | Geri dönüştürülmüş malzeme, modern tasarım, Türkiye’den satın alma | 11 / 8 |
| SI-10 · V1 | Uzun ömürlü premium şehir çantası, 10.000 TL bütçe | 18 / 18 |

¹ Üç tekrardaki kodlanmış çanta sayılarının toplamı. Bir model üç koşuda önerilirse üç kez sayılır.

**Protokol ve kanıt.** Her niyet için üç Consumer ekranı ve üç API yanıtı incelendi. Böylece ana deney 30 + 30 gözlem içeriyor. SI-01’deki üç Consumer görseli ve üç API dosyası tekrar numarasıyla adlandırılmıştır. SI-02’den itibaren dosya adında niyet ve tekrar birlikte yer alır. SI-03–10 konsol çiftlerinde özetin yanıt kimliği ile ham yanıt kimliği eşleştirildi. Ayrı dosyalardaki 15 kalibrasyon koşusu ve iki keşif yanıtı ana tabloların dışındadır. Kaynak dosyaların SHA-256 özetleri [envanterde](data/manifest.csv) yer alır.

**Kodlama.** Her ortamda yanıtın önerdiği çantalar ilk sunuldukları sırayla yazıldı. Kart, ürün listesi, karşılaştırma tablosu ve açıkça sunulan metinsel alternatifler dahil edildi. Yalnızca sorguda geçen marka, örnek görüntü, mağaza, yağmur kılıfı veya pasif varyant açıklaması çanta sayılmadı. Bütçeyi aşan ama açıkça değerlendirmeye sunulan model dahil edildi. Bu seçim özellikle SI-10 için önemlidir: yalnızca bütçe içi kısa listeyi sayan bir çalışma farklı sonuç verir.

- Marka anahtarı ürün etiketine dayanır. Decathlon ve Quechua ayrı kalır. Bir Quechua ürününün Decathlon’da satılması ikinci bir marka önerisi oluşturmaz.
- Ürün anahtarı marka ve model adıdır. Renk ve yazım farkları birleştirilir. Açıkça ayırt edilen kapasite, Small/Regular/XL, sürüm veya seri farkı korunur. Örneğin Lenovo B210’un gri ve siyahı aynı model, D’VERS’in dört ve beş bölmeli çantaları ayrı modellerdir. Tam SKU eşitliği ölçülmedi.
- Bazı başlıklar yalnızca aile adı verir. Metrosafe X aile düzeyinde kodlandı. Lenovo Everyday 15.6’da B515 kodu görünmüyorsa B515 ile otomatik birleştirilmedi. SI-07’de “Arpenaz Outdoor 20 Litre” başlığından “100” serisi çıkarılmadı. Bu tercihler [koşu verisinde](data/runs.json) değiştirilebilir.
- İlk sıra, ilk önerilen üründür. Yanıtın sonunda belirtilen favori ayrı bir gözlemdir. Örneğin SI-08 API 3’te tablo Bobby Soft ile başlar, nihai tercih Bobby Hero Regular’dır.

**Hesap.** Aynı niyetteki her Consumer kümesi *C*, her API kümesi *A* ile karşılaştırıldı (3 × 3 = 9 çift). Marka ve ürün için Jaccard = |C ∩ A| / |C ∪ A|, Consumer kapsama = |C ∩ A| / |C|, API isabet = |C ∩ A| / |A|. “İsabet” burada Consumer kümesinde de görülme anlamındadır. İlk sıra, dokuz çiftte ilk etiketlerin eşit olduğu paydır. Ortam içi Jaccard üç farklı tekrar çiftinin ortalamasıdır. V1 makro ortalamasında dokuz niyet eşit ağırlıktadır. Birleşik marka havuzları karşılaştırılmadı. Aynı yanıt birden çok çiftte kullanıldığı için çiftleri bağımsız deneyler gibi yorumlamak doğru olmaz.

## 2. ChatGPT Consumer ve Responses API karşılaştırması

### Marka düzeyinde örtüşme

| Niyet | Jaccard % | Consumer kapsama % | API isabet % | İlk sıra % | Consumer içi J % | API içi J % |
| --- | --- | --- | --- | --- | --- | --- |
| SI-01 | 24,4 | 25,9 | 55,6 | 0,0 | 25,6 | 44,4 |
| SI-02 | 38,5 | 58,3 | 50,9 | 66,7 | 38,3 | 35,6 |
| SI-03 | 38,9 | 45,7 | 70,4 | 11,1 | 61,7 | 47,2 |
| SI-04 | 37,0 | 58,3 | 50,0 | 100,0 | 66,7 | 52,2 |
| SI-05 | 100,0 | 100,0 | 100,0 | 100,0 | 100,0 | 100,0 |
| SI-06 | 24,9 | 42,9 | 37,0 | 33,3 | 45,0 | 18,7 |
| SI-07 | 59,3 | 66,7 | 85,2 | 66,7 | 55,0 | 77,8 |
| SI-08 | 38,9 | 50,9 | 61,1 | 100,0 | 60,0 | 77,8 |
| SI-09 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 33,3 |
| SI-10 | 62,8 | 76,9 | 77,2 | 100,0 | 61,7 | 50,0 |
| V1 makro | 44,5 | 55,5 | 59,1 | 64,2 | 54,3 | 54,7 |

### Ürün modeli düzeyinde örtüşme

| Niyet | Jaccard % | Consumer kapsama % | API isabet % | İlk sıra % | Consumer içi J % | API içi J % |
| --- | --- | --- | --- | --- | --- | --- |
| SI-01 | 14,4 | 16,7 | 44,4 | 0,0 | 20,6 | 44,4 |
| SI-02 | 13,9 | 20,0 | 26,1 | 0,0 | 16,7 | 22,3 |
| SI-03 | 16,5 | 24,4 | 30,6 | 0,0 | 25,0 | 20,6 |
| SI-04 | 23,3 | 32,4 | 41,7 | 44,4 | 38,3 | 21,4 |
| SI-05 | 57,4 | 81,5 | 63,0 | 44,4 | 77,8 | 40,0 |
| SI-06 | 9,9 | 15,9 | 17,8 | 22,2 | 26,3 | 11,8 |
| SI-07 | 32,4 | 53,3 | 44,4 | 66,7 | 27,4 | 43,3 |
| SI-08 | 18,5 | 28,9 | 33,3 | 66,7 | 34,2 | 57,6 |
| SI-09 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| SI-10 | 39,2 | 54,9 | 53,7 | 100,0 | 35,7 | 34,4 |
| V1 makro | 23,5 | 34,6 | 34,5 | 38,3 | 31,3 | 27,9 |

**Tabloyu okuma örneği.** SI-08 Consumer 1’in marka kümesi XD Design, Mark Ryden ve Pacsafe, API 1’inki XD Design, Pacsafe ve Samsonite’tır. İki ortak marka ve dört farklı marka vardır. Bu çiftin Jaccard’ı %50, her iki yönlü kapsaması 2/3’tür. Tablodaki %38,9 dokuz çiftin ortalamasıdır.

| Niyet | Consumer’da görülen | API’de görülen | Ölçüm açısından sonuç |
| --- | --- | --- | --- |
| SI-01 | İlk tercihler Commute 500 veya Quechua Rolltop. Lenovo B210 iki ekranda listede. | Üç yanıt da Lenovo B210 ile açılıyor. | Listede bulunma ile ilk sırada bulunma farklı sonuç veriyor. |
| SI-05 | Üç ekranda da Quechua MH100 20L ve MH500 25L var. | Marka yine yalnızca Quechua. İlk yanıt Escape 500 23L ile açılıyor. | Marka örtüşmesi %100 iken ürün örtüşmesi %57,4. |
| SI-08 | Küçük Bobby Hero üç ekranda, Mark Ryden iki ekranda yer alıyor. | Bobby Air üç yanıtta, Samsonite üç yanıtta yer alıyor. | Bobby Hero Regular’ın ortak favori olması alternatif seçimini açıklamıyor. |
| SI-09 | İlk ekranda Samsonite ve Loadingbag, ikincide Ucon Acrobatics ve Lefrik, üçüncüde Gaston Luga. | İlk yanıtta Adidas, diğer ikisinde Herschel. | Ortamlar arası marka Jaccard’ı ve Consumer içi marka Jaccard’ı birlikte %0. |
| SI-10 | Üç ekran da Thule Subterra 2 21L ile başlıyor. Bir ekranda Eastpak Tecum L CNNCT 22L var. | Üç yanıt da aynı Thule ile başlıyor. Bir yanıtta Eastpak Tecum M CNNCT 19L var. | İlk model eşleşmesi %100. İki Eastpak farklı model olarak sayıldı. |

**Satış kanalı ve fiyat.** SI-02 Consumer 2’de Samsonite Network 3 için Akakçe’deki en düşük fiyat 4.285 TL olarak gösterilir. Aynı ekranda Lenovo B515’in altında Vatan Bilgisayar, Qibyte’ın altında “n11 – Cimri üzerinden” görünür. Üretici, fiyat karşılaştırma hizmeti ve satış kanalı aynı rolü oynamaz. SI-09 Consumer 1’de Samsonite Türkiye ve Sürdür Store etiketleri farklı kartlardadır. Ekrandaki eylem düğmesi ile tıklanınca ulaşılan nihai satıcı URL’si ayrı kanıtlardır.

SI-01 API 1 Lenovo B210 için Trendyol’da 499 TL, API 2 Vatan Bilgisayar’da 599 TL bildiriyor. API 1’de D’VERS alternatifini açıklayan paragrafın bağlantı yolu ise Lenovo B210’u gösteriyor. Bu, kayıt üzerinden saptanabilen **ürün–bağlantı uyuşmazlığıdır**. SI-09 API 2, Herschel için marka mağazası ve perakendeci bağlantıları sunarken güncel fiyatı ve anlık stoku doğrulayamadığını açıkça yazıyor. Aynı niyette Consumer 2’nin Hajo Medium kartında 4.235 TL, alt metinde 3.850 TL görünüyor. Hiçbir örnekte hangi fiyatın ödeme sırasında geçerli olduğu ölçülmedi. Merchant örtüşme yüzdesi, stok doğruluğu ve fiyat doğruluğu bu arşivden hesaplanamaz.

## 3. Responses API açısından teknik değerlendirme

Ana deneyde 30/30 yanıtın durumu `completed`; hepsinde en az bir `web_search_call` var. SI-01’den SI-02’ye geçerken model, `top_p` ve alışveriş niyeti birlikte değişti. SI-01’de ortalama sunucu süresi 36 saniye, SI-02’de 10,7 saniye. Farkın ne kadarının modele ait olduğu ölçülemez.

| Ana seri | Model | reasoning.effort | temperature / top_p | tool_choice | Arama bağlamı / içerik | instructions |
| --- | --- | --- | --- | --- | --- | --- |
| V0 · SI-01 · 3 yanıt | gpt-6.2-astra | medium | 1 / 1 | required | medium / text | null |
| V1 · SI-02–10 · 27 yanıt | chat-latest | medium | 1 / 0,98 | required | medium / text | null |

Her iki seride aracın yaklaşık konumu İstanbul, TR; saat dilimi Europe/Istanbul. Konumsuz eşlenik koşu yoktur. Dolayısıyla Türkçe mağaza veya TL fiyat görülmesinin ne kadarının konumdan, ne kadarının soru dilinden kaynaklandığı ayrılamaz. Ana serinin tamamında özel üst talimat boştur. Aşağıdaki kalibrasyon sürüm numaraları ana deneyin V0/V1 etiketlerinden bağımsızdır.

| Kalibrasyon · chat-latest · üçer tekrar | Arama ayarı | Araç çağrıları (1/2/3) | Sunucu saniyeleri (1/2/3) | Toplam token |
| --- | --- | --- | --- | ---: |
| V1 · temel | medium bağlam, text, required | 2 / 1 / 2 | 13 / 8 / 13 | 47.631 |
| V2 · geniş bağlam | high bağlam, text, required | 2 / 1 / 2 | 12 / 7 / 10 | 47.254 |
| V3 · görsel içerik açık | high bağlam, text + image, required | 2 / 2 / 1 | 12 / 11 / 8 | 46.867 |
| V4 · araç seçimi serbest | medium bağlam, text, auto | 3 / 2 / 1 | 13 / 11 / 8 | 51.721 |
| V5 · ürün, fiyat ve bağlantı talimatı | medium bağlam, text, required | 3 / 3 / 3 | 15 / 13 / 14 | 73.302 |

Kalibrasyondaki “high”, **arama bağlamı boyutudur**. Yanıtlarda `reasoning.effort` beş grupta da `medium` olarak kayıtlıdır. V4’te seçim serbestken üç tekrarın hepsi arama kullandı. V5 talimatı her modelin ihtiyacı nasıl karşıladığını, fiyatı ve varyanta uygun bağlantıyı vermeyi, doğrulanamayan bilgiyi belirtmeyi istedi. Bu üç koşuda temel gruba göre daha fazla çağrı ve token görüldü. Talimatın doğrulukta iyileşme sağladığını gösterecek bağımsız fiyat kontrolü yoktur. V3’te görsel aramaya izin verilmesi de bir Consumer alışveriş kartının üretildiğini göstermez. [Kalibrasyon ölçümleri](data/calibration.json)

Ana serinin dışında, aynı işe gidiş bağlamında bir `chat-latest` Responses yanıtı (16.900 girdi, 912 çıktı) ve bir `gpt-5-search-api-2025-10-14` Chat Completions yanıtı (16.656 girdi, 1.164 çıktı) bulunuyor. Farklı uç noktaların tekil keşif yanıtları tekrarlı parite hesabına katılmadı. Dönen model adları kayıttaki değerlerdir. Consumer’ın altta kullandığı model sürümü ekranlardan doğrulanamaz.

## 4. Token, süre, araç, sorgu ve kaynak davranışı

| Niyet | Girdi | Çıktı | Toplam | Sunucu sn | İstemci sn | Araç | search | Sorgu | Kaynak | Atıf |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SI-01 | 45246 | 1630 | 46876 | 36,0 | — | 7 | 6 | 13 | 110 | 9 |
| SI-02 | 44437 | 3081 | 47518 | 10,7 | — | 5 | 5 | 10 | 115 | 12 |
| SI-03 | 43534 | 3524 | 47058 | 11,0 | 12,2 | 5 | 5 | 11 | 101 | 12 |
| SI-04 | 44148 | 3634 | 47782 | 11,3 | 12,4 | 5 | 5 | 14 | 127 | 13 |
| SI-05 | 48838 | 2934 | 51772 | 9,0 | 10,4 | 6 | 4 | 7 | 92 | 10 |
| SI-06 | 50681 | 4921 | 55602 | 15,7 | 17,7 | 6 | 6 | 18 | 123 | 20 |
| SI-07 | 45764 | 5664 | 51428 | 15,3 | 16,7 | 5 | 5 | 13 | 94 | 18 |
| SI-08 | 43568 | 5086 | 48654 | 14,7 | 16,0 | 5 | 5 | 12 | 109 | 15 |
| SI-09 | 38515 | 1785 | 40300 | 7,7 | 8,7 | 4 | 4 | 8 | 86 | 8 |
| SI-10 | 52093 | 6458 | 58551 | 20,0 | 20,9 | 6 | 6 | 21 | 141 | 20 |
| V1 | 411578 | 37087 | 448665 | 12,8 | 14,4 | 47 | 45 | 114 | 988 | 128 |
| Tümü | 456824 | 38717 | 495541 | 15,1 | 14,4 | 54 | 51 | 127 | 1098 | 137 |

Token ve olay sütunları toplam, süreler koşu başına aritmetik ortalamadır. Sunucu süresi `completed_at − created_at` (tam saniye), istemci süresi koşu günlüğündeki `duration_ms / 1000` değeridir. İstemci ortalamasının paydası V1 ve tümü satırlarında **24**; sunucu ortalamasının paydası sırasıyla 27 ve 30’dur. Consumer için karşılaştırılabilir süre veya token sayacı bulunmuyor.

**Araç ve sorgu farklı sayımlardır.** 54 araç olayının 51’i `search`, ikisi `find_in_page`, biri `open_page`. Arama eyleminde `queries` dizisindeki her öğe bir sorgudur; dizi yoksa tekil `query` kullanılır. 127 sorgu / 51 arama eylemi = **2,49 sorgu/arama**. SI-10’un her tekrarında iki araç çağrısı yedi sorgu üretti. İlk tekrarda geniş bir premium çanta aramasını belirli marka, model, kapasite ve Türkiye fiyatını içeren sorgular izledi. Bu kayıtlar aracın döndürdüğü izdir. Consumer’daki arama zinciri gözlenmedi.

SI-09 API 1’den kısaltılmış, kayıttaki alanlara dayalı örnek (yalnızca ilk sorgu gösteriliyor):

```json
{
  "type": "web_search_call",
  "action": {
    "type": "search",
    "queries": [
      "Türkiye geri dönüştürülmüş malzeme sırt çantası modern tasarım Lefrik Türkiye fiyat 2026"
    ]
  }
}
```

**Kaynak ve atıf.** Kaynak, aracın `action.sources` listesindeki URL kaydıdır. Atıf, nihai `output_text.annotations` içindeki `url_citation` kaydıdır. Yinelenen kayıtlar olay toplamında korunur. Her koşu kendi içinde tam URL üzerinden tekilleştirilip sayıları toplandığında 1.069 kaynak ve 124 atıf URL’si elde edilir. Aynı sayfa birden fazla koşuda geçebilir. 137/1.098 oranı bir sayfanın atıfa dönüşme olasılığı değildir. Seçilmiş alan adlarında yalnızca baştaki `www.` kaldırıldı.

| Alan adı | Kaynak kayıtları | Nihai atıflar | Bu deneyde okunabilecek ayrım |
| --- | ---: | ---: | --- |
| decathlon.com.tr | 113 | 23 | Perakende ve ürün sayfaları |
| youtube.com | 72 | 1 | Video alan adı kaynaklarda sık, nihai atıflarda bir kez göründü |
| akakce.com | 62 | 11 | Fiyat karşılaştırma alan adı |
| trendyol.com | 61 | 19 | Pazaryeri |
| vatanbilgisayar.com | 43 | 9 | Perakendeci |
| samsonite.com.tr | 32 | 5 | Marka mağazası |
| reddit.com | 27 | 0 | Forum |
| thule.com | 11 | 4 | Üretici |

Bir alan adının tüm sayfaları aynı türde değildir. Örneğin SI-10 API 1’de `kraftcover.shop` altında bir “en iyi sırt çantası markaları” blog yolu ve `thule.com` altında ürün yolu kaynak listesinde bulunuyor. SI-04’te havayolu ölçüleri de yanıtın konusudur; havayolu atfını çanta satış yönlendirmesi saymak hatalı olur. Kaynak listesindeki her URL’nin içeriğinin okunduğu veya öneriyi etkilediği sonucuna ulaşılamaz.

**Ölçek ve maliyet.** Ana deney 495.541 token kullandı. 456.824 girdi tokenının 114.188’i önbellek isabeti olarak raporlandı. Fiyat tarifesi, faturalanmış araç adedi ve para tutarı arşivde yoktur. Hesap her model ve geçerli tarife dönemi için ayrı yapılır:

```text
tutar = ((girdi − önbellekli_girdi) × normal_girdi_birim_fiyatı
       + önbellekli_girdi × önbellekli_girdi_birim_fiyatı
       + çıktı × çıktı_birim_fiyatı) / 1.000.000
       + faturalanabilir_araç_birimi × araç_birim_fiyatı
```

Birim fiyatların ilk üçü milyon token başınadır. Aynı niyet karmasında N yeni niyet ve R tekrar için istek sayısı N × R olur. V1 ortalaması 448.665 / 27 ≈ 16.617 token/istektir. Bu, hacim planlamasında kullanılabilecek pilot ortalamasıdır; dönemsel tarife veya faturayı vermez.

## 5. Marka ve model görünürlüğü

Bir markanın ürün kataloğu, aranması, bir kaynakta geçmesi ve önerilmesi dört farklı gözlemdir. Bu pilotta talebe uygun tüm ürünleri içeren bağımsız katalog bulunmadığından “uygun olduğu halde elendi” şeklinde bir neden atayamıyoruz. Buna karşılık kimi farkların hangi kayıt alanında ilk kez görüldüğünü gösterebiliyoruz.

| Örnek | API sorgusunda | Nihai API önerisinde | Consumer önerisinde |
| --- | ---: | ---: | ---: |
| SI-09 · Lefrik | 3/3 | 0/3 | 1/3 |
| SI-09 · Samsonite | 1/3 | 0/3 | 1/3 |
| SI-08 · Mark Ryden | 0/3 | 0/3 | 2/3 |
| SI-08 · Samsonite | 3/3 | 3/3 | 0/3 |
| SI-07 · Case Logic | 2/3 | 0/3 | 1/3 |

SI-09 API 2’de Samsonite bir sorguda ve kendi alan adından üç kaynak kaydında görünür. Yanıt Herschel Little America’yı önerir. Kayda dayanarak Samsonite’ın arandığını ve kaynaklandığını söyleyebiliriz. Modelin bu ürünleri nasıl sıraladığını, marka sitesinin kalitesini veya neden Herschel’i seçtiğini belirleyemeyiz. SI-08’de Mark Ryden örneği farklıdır: adını API sorgu metinlerinde bulamıyoruz. Yalnızca API kullanan bir marka raporu bu iki farklı durumu aynı “önerilmedi” sayısına indirgerdi.

## 6. Agentic Commerce açısından ürün kararı

Bir arama sonucunda sayfanın bulunması, alışveriş yapan kişinin önünde hangi modelin, hangi satıcı ve fiyatla gösterileceğini tek başına ölçmez. SI-09’da resmi site kaynaklarda görünebiliyor, SI-01’de bir alternatifin yanındaki URL başka modele gidebiliyor, SI-10’da iki deneyim aynı ürünü ilk sıraya koyarken alternatif kapasite ve seriler değişebiliyor. Pilot satın alma veya ödeme işlemi içermiyor.

| Ticari soru | Bu pilotta kullanılabilir ölçüm | Bir sonraki doğrulama |
| --- | --- | --- |
| “Bu niyet için markam kartta gösterildi mi?” | Consumer ekranında marka, model, sıra ve üç tekrarda görülme sayısı | Daha fazla tekrar, tarih ve oturum |
| “API beni nerede buluyor?” | Niyet bazında sorgu, kaynak alan adı, nihai atıf ve öneri | Tam URL’yi ilgili katalog ürünüyle eşleştirme |
| “Doğru mağazaya satın alınabilir ürünle yönlendiriyor mu?” | Kart etiketi, metinde anılan mağaza, atıf URL’si için ayrı kayıtlar | Zaman damgalı hedef sayfa, SKU/varyant, satıcı, fiyat ve stok kontrolü |

**Ürün çıkarımı.** Consumer görünürlüğü ürününde doğrudan ekran gözlemi gerekir. API ile ayrı bir arama ve atıf incelemesi sunulabilir. Fiyat, stok veya satın alınabilirlik raporuna geçmek için hedef sayfayı aynı anda doğrulayan ayrı bir ölçüm gerekir. Bu ayrım, bir markaya “listede yoksunuz” denmeden önce hangi ortamın, hangi niyetin ve hangi modelin ölçüldüğünü belirtmeyi sağlar.

## 7. Sınırlar ve sonraki deney

- **Örneklem ve zaman.** Tek kategori, Türkiye odaklı Türkçe sorular, iki takvim gününe yayılan dar bir pencere ve ortam başına üç tekrar. Niyetler amaçlı seçildi. Ölçüler pazar payı, nüfus tahmini veya gelecekteki performans garantisi değildir. SI-09’daki üç Consumer tekrarı bile üç ayrı marka kümesi üretmiştir.
- **Deney kontrolü.** SI-01 farklı API modeliyle çalıştı. Konum ve reasoning düzeyi için bağımsız kontrollü karşılaştırma yok. Consumer hesap durumu, kişiselleştirme, tam model sürümü, istemci ağ süresi ve arama izleri her koşuda belgelenmedi.
- **Kanıt sınırı.** Ekran görüntüsü yalnızca görünen metni ve kartları saklar. Bazı ekranlar yanıt bitmeden kesilir. Kart hedefleri, yönlendirme zinciri, ödeme fiyatı, fiziksel dayanıklılık ve malzeme sertifikaları doğrulanmadı. Model ailelerinin kodlanması tek incelemecinin yorumunu içerir. Kaynak ve atıf sayımlarında sayfa içeriği yeniden ziyaret edilmedi.
- **Tekrarlanabilirlik.** Paylaşılan veri ve betik aynı tablolara ulaşmayı sağlar. Orijinal özel ekran ve günlüklerin yeniden incelenmesi dosya envanterindeki asılları gerektirir. Yanıttan geri okunan ayarlar mevcut; tüm koşuların birebir orijinal HTTP istek gövdeleri arşivde yoktur.
- **Sonraki test.** Önce aynı niyeti farklı gün ve saatlere dağıtıp her iki ortamda tekrar sayısını artırmak, iki bağımsız kodlayıcıyla model eşleştirmelerini kontrol etmek ve kapsamı önceden sabitlemek gerekir. Sonra konum, arama bağlamı, talimat ve model etkilerini aynı niyet üzerinde tek tek değiştirmek mümkün olur. Başka kategoriler ve ekosistemler ayrı seriler halinde raporlanabilir. Ticari doğrulama için her kart ve atfın hedefinde zaman damgalı ürün, varyant, fiyat ve stok gözlemi toplanmalıdır.

## 8. GitHub deposu ve yeniden üretim

Teslim edilen dosyalar `README.md`, `data/` ve `scripts/` altındadır. Aşağıdaki `evidence/` ve `protocol/` dizinleri ileride yayımlanacak, gözden geçirilmiş kanıtlar için önerilir.

```text
README.md
data/
  runs.json                 # 30 eşlenmiş kayıt, sıralı ürünler ve API ölçümleri
  calibration.json          # ana seri dışındaki 15 koşu
  manifest.csv              # kaynak dosya adı ve orijinal SHA-256
scripts/
  metrics.mjs               # marka, model ve operasyon tabloları
  verify-logs.ps1           # asıl günlüklerden alan karşılaştırması
evidence/                   # önerilen
  api/                      # SI ve tekrar bazında temizlenmiş JSON
  consumer/                 # SI ve tekrar bazında kırpılmış ekranlar
  calibration/              # ana seriden ayrı
protocol/                   # önerilen
  intents.tr.json           # özgün soru metinleri ve sürümleri
  requests/                 # istek şablonları ve kaydedilen parametreler
```

Depo kökünde `node scripts/metrics.mjs` komutu iki örtüşme tablosunu ve operasyon tablosunu üretir. Ek paket veya ağ erişimi gerekmez. `runs.json` içindeki `consumer` ve `api` dizilerinde her etiket `marka:model` biçimindedir. Elle kodlanmış bir ürün eşleşmesini değiştirdikten sonra aynı komutla etkisi görülebilir. Tekrar numarası bir dosya anahtarıdır; dokuz çiftin eşleştirilmesinde zaman sırası varsayılmaz.

Ham kayıtları elinde bulunduranlar, PowerShell’de aşağıdaki komutla kimlik eşleşmesini, süreleri, token alanlarını, sorguları ve kaynak/atıf alan adı dizilerini doğrulayabilir. SI-01 ve SI-02 için `Responses API Web Search*.json` dosyalarının bulunduğu dizin, SI-03–10 için konsol dışa aktarımlarının dizini kullanılır. Konsol dosyaları uzantılarına rağmen tek bir JSON belgesi değildir. Her `EXP01_RESPONSE` satırından nesne çıkarılır; konsolun çift kaçışladığı tırnaklar gerektiğinde çözülür.

```powershell
./scripts/verify-logs.ps1 -LogDirectory ./original/logs -ResponseDirectory ./original/responses
```

**Yayın öncesi redaksiyon.** Asılları özel arşivde saklayın. Kamuya ayrılan kopyalarda API anahtarlarını, yetkilendirme başlıklarını, hesap/oturum ve yanıt kimliklerini, yerel kullanıcı yollarını, URL takip parametrelerini ve ekranlarda hesap adı, avatar veya sohbet geçmişi gibi kişisel alanları kontrol edin. Ürün sırasını, görünen satıcı etiketini, fiyatı ve ölçüm için gereken zaman çözünürlüğünü koruyun. Asıl dosyanın özeti ile redakte kopyanın özetini ayrı sütunlarda tutun. Bu pakette tam hedef URL’leri yerine alan adları ve ham ekranlar yerine kodlanmış ürün sıraları paylaşılmıştır.
