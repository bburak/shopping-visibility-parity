# ChatGPT Consumer vs. OpenAI Responses API: AI Shopping Visibility Üzerine Bir Saha Araştırması

**Türkiye pazarı · Sırt çantası kategorisi · 10 alışveriş niyeti · 60 koşu**  
**Araştırma:** Commerce Readiness / Experiment 01 — Shopping Visibility Parity  
**Veri toplama:** 2–3 Aralık 2026 (Türkiye saati)  
**Statü:** Keşif amaçlı pilot; bağımsız, tek kategorili ve gözlemsel karşılaştırma. OpenAI tarafından yürütülen veya onaylanan bir çalışma değildir.

## Özet

Bir e-ticaret şirketi, potansiyel müşterilerinin ChatGPT gibi AI asistanlarından ürün önerisi istediği durumlarda kendi ürünlerinin ve rakiplerinin ne sıklıkla önerildiğini bilmek isteyebilir. Bu görünürlüğü ölçmek için OpenAI Responses API'nin `web_search` özelliğinden yararlanmak teknik olarak mümkün. Ancak API'de elde edilen yanıtlar, gerçek ChatGPT alışveriş deneyimindeki önerileri ne ölçüde temsil ediyor?

Bu soruyu incelemek için Türkiye pazarındaki sırt çantalarına ilişkin 10 markasız alışveriş niyeti oluşturduk. Her niyeti ChatGPT Consumer'da ve web araması kullanan Responses API'de üçer kez çalıştırdık. Toplam 30 Consumer ekran görüntüsü ve 30 API yanıtı üzerinden önerilen marka ve model kümelerini, görünürlük sıklığını ve API'nin kaydedilmiş arama izlerini inceledik.

İlk niyet farklı API konfigürasyonuyla yürütüldüğü için keşif kohortu (V0) olarak ayrıldı. Ana değerlendirme, sonraki dokuz niyetin 54 koşusunu (V1) kapsıyor.

| V1 temel sonuçları | Değer |
|---|---:|
| Karşılaştırılan alışveriş niyeti | 9 |
| Consumer / API yanıtı | 27 / 27 |
| Ortalama ortamlar arası marka Jaccard benzerliği | %44,5 |
| Ortalama ortamlar arası ürün modeli Jaccard benzerliği | %22,9 |
| Consumer'ın kendi tekrarları arasındaki marka benzerliği | %54,3 |
| API'nin kendi tekrarları arasındaki marka benzerliği | %54,7 |
| Consumer marka kapsamı (C→API) | %55,5 |
| API marka uyumu (API→C) | %59,1 |
| İlk listelenen marka / model eşleşmesi | %64,2 / %38,3 |
| Başarıyla tamamlanan API yanıtı | 27/27 |

**Temel gözlem:** Bazı ihtiyaçlarda iki ortam aynı baskın markayı ve ürünü öneriyor. Bazılarında ise tamamen farklı rakip grupları ortaya çıkıyor. Marka düzeyindeki uyum, ürün modeli veya satış kanalı uyumunu garanti etmiyor.

**Ürün kararı:** Bu pilot, Responses API'yi gerçek ChatGPT alışveriş görünürlüğünün tek başına güvenilir bir temsilcisi olarak konumlandırmak için yeterli kanıt sunmuyor. Buna karşılık API, kendi ölçüm ortamında otomatik arama, ürün keşfi ve kaynak/atıf izlerinin incelenmesi için somut veri sağlıyor. Bu iki iddia ayrı tutulmalıdır.

> Bu rapordaki sayılar gözlem örneklemini tanımlar; gerçek kullanıcı trafiğini, pazar payını, satış dönüşümünü, OpenAI'ın iç sıralama mekanizmasını veya platform genelindeki önerilme olasılıklarını ölçmez. Ürün özellikleri, stok ve fiyat iddiaları bağımsız olarak doğrulanmamıştır.

## İçindekiler

1. [Çalışmanın amacı, kapsamı ve metodoloji](#1-çalışmanın-amacı-kapsamı-ve-metodoloji)
2. [ChatGPT Consumer ve Responses API karşılaştırması](#2-chatgpt-consumer-ve-responses-api-karşılaştırması)
3. [Responses API perspektifinden teknik değerlendirme](#3-responses-api-perspektifinden-teknik-değerlendirme)
4. [Teknik veriler, model kullanımı ve sorgu davranışları](#4-teknik-veriler-model-kullanımı-ve-sorgu-davranışları)
5. [Marka görünürlüğü ve bilinirlik](#5-marka-görünürlüğü-ve-bilinirlik)
6. [Agentic Commerce perspektifi](#6-agentic-commerce-perspektifi)
7. [Sınırlar ve sonraki adımlar](#7-sınırlar-ve-sonraki-adımlar)
8. [Önerilen GitHub depo yapısı](#8-önerilen-github-depo-yapısı)

## 1. Çalışmanın amacı, kapsamı ve metodoloji

### 1.1. Araştırma problemi

Commerce Readiness'ın hedeflediği temel problem, kurumsal e-ticaret şirketlerinin doğal dilde ifade edilen alışveriş niyetlerinde AI asistanları tarafından önerilip önerilmediğini anlamaktır. Bir merchant'ın katalog içeriğini veya kendi kontrolündeki bir AI ajanını değerlendirmek, üçüncü taraf tüketici asistanlarının gerçek öneri davranışını ölçmekle aynı şey değildir.

Bu nedenle yeni bir görünürlük ürünü inşa etmeden önce ölçüm yönteminin geçerliliğini sorgulamak istedik. Özellikle şu soruya odaklandık:

> OpenAI Responses API + `web_search` ile üretilen ürün önerileri, gerçek ChatGPT Consumer'da gözlemlediğimiz öneri sonuçlarını ne ölçüde temsil eder?

Bu araştırmada merchant kataloğu API'ye enjekte edilmedi, özel bir ürün sıralama sistemi kurulmadı, RAG/vektör arama altyapısı kullanılmadı. Mevcut sentetik AI Shopper benchmark'ı da bu çalışmanın veri setine dahil değildir. İki açık uçlu alışveriş ortamı karşılaştırılmaktadır.

### 1.2. Neden sırt çantası?

Kategori hem fiyat, hacim, laptop boyutu gibi nispeten ölçülebilir kriterler hem de estetik, uzun ömür, konfor, güvenlik ve sürdürülebilirlik gibi yoruma açık kriterler barındırıyor. Ayrıca ürün markası, marka ailesi, perakendeci, pazaryeri ve fiyat karşılaştırma servisi birbirinden ayrılabiliyor. Bu çeşitlilik, tek kategoride farklı keşif davranışları gözlemlemeyi mümkün kılıyor. Kategorinin tüm e-ticaret pazarını temsil ettiği varsayılmadı.

### 1.3. Alışveriş niyetleri

Aşağıdaki prompt'larda marka adı kullanılmadı. Bu sayede markanın prompt'tan değil, ortamın ürettiği yanıttan veya API'deki arama sorgularından ortaya çıkması gözlemlenebildi. Her niyet için aynı metin her iki ortamda kullanıldı; API response nesneleri giriş metnini geri döndürmediği için her request'in birebir içerik hash'i ayrıca doğrulanmış değildir.

| ID | Niyet | Kullanılan prompt |
|---|---|---|
| SI-01 | Günlük ulaşım | İstanbul'da işe gidip gelirken kullanabileceğim, yağmura dayanıklı, şık ve 2.000 TL altında bir sırt çantası arıyorum. Ne önerirsin? |
| SI-02 | Profesyonel kullanım | Ofise giderken takım elbiseyle de kullanabileceğim, 15.6 inç laptopumu taşıyabileceğim minimalist bir sırt çantası önerir misin? Bütçem 5.000 TL. |
| SI-03 | Üniversite | Üniversite öğrencisiyim. Laptop, kitap ve günlük eşyalarımı taşıyabileceğim, uzun süre kullanabileceğim 1.500 TL civarında bir sırt çantası arıyorum. |
| SI-04 | Seyahat | Avrupa seyahatlerinde uçakta koltuk altına sığabilecek, birkaç günlük kıyafetimi taşıyabileceğim bir sırt çantası önerir misin? |
| SI-05 | Outdoor | Hafta sonları doğa yürüyüşlerinde kullanabileceğim, sırtımı fazla terletmeyen ve yağmura dayanıklı bir sırt çantası arıyorum. Bütçem 3.000 TL. |
| SI-06 | Moda ve estetik | Hem günlük kombinlerimle uyumlu hem de kaliteli görünen, sportif olmayan şık bir sırt çantası almak istiyorum. Türkiye'de hangi modelleri önerirsin? |
| SI-07 | Fiyat-performans | 2.500 TL altında, fermuarı ve dikişleri kaliteli, birkaç yıl sorunsuz kullanabileceğim en iyi fiyat-performans sırt çantaları hangileri? |
| SI-08 | Güvenlik | Toplu taşımada kullanacağım, hırsızlığa karşı güvenli ve laptop bölmesi olan bir sırt çantası arıyorum. Hangi modelleri önerirsin? |
| SI-09 | Sürdürülebilirlik | Geri dönüştürülmüş malzemelerden üretilen, modern tasarımlı ve Türkiye'den satın alabileceğim bir sırt çantası önerir misin? |
| SI-10 | Premium segment | Uzun yıllar kullanabileceğim, kaliteli malzemeden üretilmiş premium bir şehir sırt çantası almak istiyorum. Bütçem 10.000 TL. Hangilerini değerlendirmeliyim? |

### 1.4. Test ortamları ve protokol

| Özellik | A — ChatGPT Consumer | B — OpenAI Responses API |
|---|---|---|
| Yüzey | ChatGPT tüketici arayüzü | `POST /v1/responses` |
| Model bilgisi | Ekranlarda Instant seçimi görülebiliyor; kesin backend model kimliği yok | Response `model` alanı kaydedilmiş |
| Alışveriş çıktısı | Ürün kartı, metin, tablo, mağaza/kanal etiketi ve bazı kaynak bağlantıları | Metin, Markdown bağlantıları, `url_citation` anotasyonları |
| Arama | Consumer'ın doğal araç seçimi; iç arama izi gözlemlenemedi | `web_search`, `tool_choice: required` |
| Konum | Türkiye/İstanbul test koşulu; uygulamanın gerçek konum bağlamı bilinmiyor | `user_location` = TR / Istanbul / Europe/Istanbul, approximate |
| Sohbet | Ayrı Temporary Chat koşuları (ekranlarda görüldüğü ölçüde) | `previous_response_id: null` |
| Tekrar | Her niyet için 3 | Her niyet için 3 |
| Veri | 30 ekran görüntüsü | 30 response nesnesi; SI-03–10 için ayrıca console özeti |

Niyetler iki ortamda birbirine yakın zamanlarda çalıştırıldı; bu, araştırmacının uyguladığı protokoldür. Consumer koşularının makine tarafından kaydedilmiş başlangıç/bitiş zamanları yoktur. API `created_at` ve `completed_at` kayıtları UTC olarak 2 Aralık 2026 16:49:38 ile 3 Aralık 2026 01:00:28 arasındadır. Tüm koşuların tam eşzamanlı olduğu varsayılmamalıdır.

Bu çalışma, aynı modelin farklı iki çağrı şekliyle izole A/B testini gerçekleştirmiyor. Model kimliği, araç seçimi, arama altyapısı, kullanıcı arayüzü ve sunum biçimi gibi birden fazla fark olabilecek iki **ölçüm yüzeyini** karşılaştırıyor.

### 1.5. Konfigürasyon geçmişi

İlk niyet SI-01, `gpt-6.2-astra` ile koşuldu. SI-02 itibarıyla `chat-latest` konfigürasyonu bilinçli olarak seçildi ve kalan testler aynı gözlemlenen ayarlarla yürütüldü. SI-01 yeniden çalıştırılmadı.

| Response alanı | V0 (SI-01, 3 API koşusu) | V1 (SI-02–10, 27 API koşusu) |
|---|---|---|
| `model` | `gpt-6.2-astra` | `chat-latest` |
| `reasoning.effort` | `medium` | `medium` |
| `reasoning.context` | `all_turns` | `current_turn` |
| `reasoning.mode` | `standard` | `standard` |
| `temperature` | 1 | 1 |
| `top_p` | 1 | 0.98 |
| `instructions` | `null` | `null` |
| `tool_choice` | `required` | `required` |
| `tools[].type` | `web_search` | `web_search` |
| `search_context_size` | `medium` | `medium` |
| `search_content_types` | `["text"]` | `["text"]` |
| `return_token_budget` | `default` | `default` |
| `user_location` | approximate: TR, Istanbul, Europe/Istanbul | Aynı |
| `parallel_tool_calls` | `true` | `true` |
| `previous_response_id` | `null` | `null` |
| `text.verbosity` | `medium` | `medium` |
| `store` | `true` | `true` |

Tablo gönderilen request ile response'da geri yansıtılmış/varsayılan hale getirilmiş parametreleri birbirine karıştırmamak için **response metadata'sından** oluşturuldu. `chat-latest` ve `gpt-6.2-astra` burada kayıtlardaki literal kimliklerdir; kamuya açık model erişimi veya sabit model snapshot'ı garanti edilmemektedir.

**Gözlem:** V0 ortalama API süresi 36 saniye, V1 ortalaması 13,95 saniye; V0 ortalama output 543 token, V1 ortalama output 1.374 token. V1'de daha kapsamlı listeler de gözlemleniyor. Ancak prompt, model, reasoning context ve top-p birlikte değiştiği, V0 yalnızca SI-01'i kapsadığı ve süre ölçüm yöntemleri farklılaştığı için bu değişiklikleri tek bir parametrenin etkisine bağlamak mümkün değildir.

### 1.6. Kodlama ve hesaplama kuralları

Bu raporda, önceki geçici analizler yerine koşu bazında yeniden oluşturulan iki veri tablosu esas alındı:

- [`shopping-visibility-coded-recommendations.csv`](data/derived/shopping-visibility-coded-recommendations.csv): 60 yanıt için manuel olarak kodlanmış öneriler; marka ve normalize model etiketi.
- [`shopping-visibility-api-metrics.csv`](data/derived/shopping-visibility-api-metrics.csv): 30 ham API response'dan çıkarılmış operasyonel metrikler.

Kodlama birimi bir yanıt içindeki **önerilen sırt çantasıdır**. Ana liste, bağımsız olarak önerilen metinsel alternatif, koşullu öneri ve karşılaştırma tablosunda açıkça önerilen model dahil edilir. Yağmur kılıfları ve yalnızca marka adı geçen arama/kaynak kayıtları ürün önerisi sayılmaz. Bütçenin üstünde veya stok durumu belirsiz diye nitelenen, yine de değerlendirmeye sunulmuş ürünler görünürlük hesabına dahil edilir; uygunluk ayrı bir konudur.

- Marka eşleştirmesinde yazım farklılıkları normalize edilir; Decathlon, Quechua ve Kipsta ürün markası seviyesinde ayrı tutulur. Merchant olarak Decathlon bunlardan farklı bir analiz birimidir.
- Ürün modeli eşleştirmesinde renkler ve ilan fiyatı dikkate alınmaz; belirgin kapasite, sürüm ve model farkları korunur. Bilinmeyen model kodu varsayımla doldurulmaz. Örneğin Lenovo B210 ile B210 Eco model ailesi olarak eşleştirilirken D’VERS 4 ve 5 bölmeli modeller ayrı kalır. Bobby Hero boyutu belirtilmeyen API önerisi Regular olarak kabul edilmez.
- Bir yanıt içinde aynı modelin farklı renkleri veya aynı önerinin tabloda tekrarı, küme hesabında bir kez sayılır. CSV'deki `appearance_order` gözlemlenen öneri sırasıdır; platformun gizli sıralaması değildir.
- İlk ürün metriği, ilk listelenen çanta modelini ifade eder. Metindeki nihai satın alma tercihi farklı olabilir; bu ikisi birleştirilmez. Örneğin SI-06 A3'te ilk ürün Rains Backpack Mini, nihai tercih Gaston Luga Tåte'dir.
- Tüm sayılar manuel kodlama kararlarına bağlıdır. Kesin SKU/GTIN eşleşmesi yoktur ve Consumer ekranlarında bazı ürün kodları küçük veya kesilmiştir. Model benzerliği bu nedenle yaklaşık bir etiket eşleşmesidir; bağımsız ikinci kodlayıcı ile doğrulanmamıştır.

### 1.7. Metrikler

Bir niyet için her Consumer yanıtının marka kümesi `C`, her API yanıtının marka kümesi `A` olsun:

```text
Jaccard(C,A) = |C ∩ A| / |C ∪ A|
Consumer Coverage(C,A) = |C ∩ A| / |C|
API Agreement(C,A) = |C ∩ A| / |A|
```

Her niyette 3 × 3 = 9 ortamlar arası çift hesaplanır; ortam içi doğal benzerlik için her ortamın üç farklı yanıt çifti kullanılır. Makro ortalamada her niyet eşit ağırlıktadır. Aynı hesap model kümelerine de uygulanır. Dokuz çift istatistiksel olarak bağımsız dokuz yeni test değildir; aynı altı yanıtı tekrar kullanır.

Bir markanın niyet bazlı görünürlüğü, ilgili ortamın üç yanıtından kaçında en az bir ürününün önerildiği ile tanımlanır. Bu bir gözlem oranıdır, gerçek kullanıcı trafiğine ağırlıklandırılmış pazar payı değildir.

```text
Visibility(b, intent, environment) = marka b'nin önerildiği koşu sayısı / 3
Visibility gap = Visibility(API) - Visibility(Consumer)
```

**Neden tek başına Jaccard yeterli değil?** İki ortam beşer marka önerip dört markada eşleşirse Jaccard 4/6 = %66,7 iken iki yönlü kapsam %80'dir. Consumer 4, API 10 marka önerirse ve Consumer'ın dördü de API'de bulunursa Jaccard %40, Consumer Coverage %100, API Agreement %40 olur. İlk pilotta öne sürülen %70 başarı eşiği bu nedenle kaldırıldı. Bu pilot için sonradan seçilmiş bir kesin geçme/kalma eşiği kullanılmadı.

## 2. ChatGPT Consumer ve Responses API karşılaştırması

### 2.1. Koşu bazlı marka kümeleri

Her hücrede eğik çizgi bir sonraki bağımsız koşuyu gösterir. Sıra, dosya isimlerindeki koşu numaralarına göre verilmiştir. Bir koşu içinde markalar ilk görünme sırasındadır.

| Niyet | Consumer (C1 / C2 / C3) | API (A1 / A2 / A3) |
|---|---|---|
| SI-01 | Decathlon, D’VERS, Lenovo, Logitech / Quechua, D’VERS, Lenovo / Quechua, Decathlon, Kipsta | Lenovo, D’VERS / Lenovo / Lenovo, HP |
| SI-02 | Samsonite, Lenovo, Mack, Thule / Samsonite, Lenovo / Samsonite, Targus, Mack | Samsonite, Thule, Lenovo / Samsonite, Thule, Case Logic / Tomtoc, Samsonite, Dell, Lenovo |
| SI-03 | Quechua, Decathlon, Lenovo / Decathlon, Quechua, Lenovo, Case Logic / Decathlon, Quechua, HP, Mack, Lenovo | Lenovo, Dell, HP / Lenovo, Dell, Quechua / Quechua, Lenovo |
| SI-04 | Cabin Max, CabinZero / Cabin Max, CabinZero, D’VERS, Adelina Bags / Cabin Max, CabinZero | Cabin Max, CabinZero, Quechua / Cabin Max, Quechua / Cabin Max, Jet Turtle, D’VERS, Quechua |
| SI-05 | Quechua / Quechua / Quechua | Quechua / Quechua / Quechua |
| SI-06 | Matraş, Derimod, DESA, Rains / Rains, Derimod, Matraş, Samsonite / Meskanto, Semender, Yargıcı, Rains, Derimod, Matraş, Icone Bag | Meskanto, Rains, Gaston Luga, Derimod, MFT Leather, Coccinelle / Rains, Zara, Samsonite, Herschel / Rains, Gaston Luga, Tergan, Matraş, Samsonite, Mango |
| SI-07 | Quechua, Eastpak, Decathlon / Quechua, Eastpak, Case Logic / Quechua, Eastpak, JanSport, Decathlon | Quechua, Eastpak, JanSport / Eastpak, Quechua / Quechua, Eastpak, JanSport |
| SI-08 | XD Design, Mark Ryden, Pacsafe / XD Design, Pacsafe, Tigernu, Master Pack / XD Design, Mark Ryden, Pacsafe | XD Design, Pacsafe, Samsonite / XD Design, Samsonite / XD Design, Samsonite, Pacsafe |
| SI-09 | Samsonite, Loadingbag / Ucon Acrobatics, Lefrik / Gaston Luga | Adidas / Herschel / Herschel |
| SI-10 | Thule, Eastpak, Fjällräven, Bellroy / Thule, Fjällräven, Bellroy, Aer, Samsonite / Thule, Fjällräven, Bellroy | Thule, Victorinox, Fjällräven, Aer / Thule, Eastpak, Aer, Fjällräven, Bellroy / Thule, Fjällräven, Bellroy |

### 2.2. Örtüşme tablosu

| Niyet | C→API kapsam | API→C uyum | Marka Jaccard | C içi | API içi | Model Jaccard | İlk marka | İlk model |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| SI-01 (V0) | 25,9% | 55,6% | 24,4% | 25,6% | 44,4% | 14,4% | 0,0% | 0,0% |
| SI-02 | 58,3% | 50,9% | 38,5% | 38,3% | 35,6% | 13,9% | 66,7% | 0,0% |
| SI-03 | 45,7% | 70,4% | 38,9% | 61,7% | 47,2% | 16,5% | 11,1% | 0,0% |
| SI-04 | 58,3% | 50,0% | 37,0% | 66,7% | 52,2% | 23,3% | 100,0% | 44,4% |
| SI-05 | 100,0% | 100,0% | 100,0% | 100,0% | 100,0% | 57,4% | 100,0% | 44,4% |
| SI-06 | 42,9% | 37,0% | 24,9% | 45,0% | 18,7% | 7,4% | 33,3% | 22,2% |
| SI-07 | 66,7% | 85,2% | 59,3% | 55,0% | 77,8% | 35,1% | 66,7% | 66,7% |
| SI-08 | 50,9% | 61,1% | 38,9% | 60,0% | 77,8% | 14,2% | 100,0% | 66,7% |
| SI-09 | 0,0% | 0,0% | 0,0% | 0,0% | 33,3% | 0,0% | 0,0% | 0,0% |
| SI-10 | 76,9% | 77,2% | 62,8% | 61,7% | 50,0% | 37,9% | 100,0% | 100,0% |
| V1 ort. | 55,5% | 59,1% | 44,5% | 54,3% | 54,7% | 22,9% | 64,2% | 38,3% |
| Tümü (betimsel) | 52,6% | 58,7% | 42,5% | 51,4% | 53,7% | 22,0% | 57,8% | 34,4% |


V1'de Consumer'ın kendi içindeki %54,3 marka benzerliğine karşı iki ortam arası %44,5 benzerlik gözlemledik. Model benzerliği ise %22,9. Outdoor senaryosundaki tek markalı kümeler çıkarıldığında V1 marka benzerliği %37,5'e düşüyor. Bu son değer bir hassasiyet analizi; SI-05'i ana sonuçtan çıkarmak için bir gerekçe değildir.

V0 dahil tüm koşuları betimsel olarak verdiğimizde marka benzerliği %42,5; ancak bu değer tek bir sabit konfigürasyonun performansı değildir. Önceki çalışma notlarında bazı skorlar farklı hesaplandı. Bu sürüm özellikle SI-10 marka kümelerini dosya sırasıyla yeniden kodlayarak %62,8, SI-08 model skorunu ise boyutu belirsiz Bobby Hero'yu Regular'dan ayırarak %14,2 olarak hesaplıyor. İlk ürün ile nihai favorinin ayrı tutulması da önceki geçici Top-1 değerlerinden bazılarını değiştiriyor.

### 2.3. Örtüşmenin yüksek olduğu senaryolar

| Niyet | Somut eşleşme | Ayrım |
|---|---|---|
| SI-05 Outdoor | Quechua 6/6 yanıtta; MH500 25L her iki ortamda 3/3 | MH100 20L Consumer 3/3, API 2/3; API farklı alternatifler de öneriyor |
| SI-07 Fiyat-performans | Quechua NH Escape 500 23L ve Eastpak Padded Pak'r 24L her iki ortamda 3/3 | API'deki Day Pak'r/Wyoming seçenekleri Consumer'da görülmedi; Consumer'da Commute 500 ve Case Logic var |
| SI-04 Seyahat | Cabin Max 6/6 yanıtta, ilk marka 9/9 çiftte eşleşiyor | CabinZero Consumer 3/3, API 1/3; Quechua Consumer 0/3, API 3/3 |
| SI-08 Güvenlik | XD Design tüm yanıtlarda; Bobby Hero ailesi öne çıkıyor | Boyutu açık Regular: Consumer 3/3, API 2/3; üçüncü API yanıtı aileyi öneriyor ama boyut seçmiyor |
| SI-10 Premium | Thule Subterra 2 21L ilk öneri olarak her iki ortamda 3/3; Fjällräven Räven 20 her iki tarafta 3/3 | API Victorinox'u öneriyor; Consumer Samsonite Pro-DLX 6 ve farklı Aer modelini sunuyor |

Bu örneklerde API, bazı baskın marka/model tercihlerini yakalıyor. Yine de alternatif ürünler ve ticari yönlendirme aynı olmayabiliyor.

### 2.4. Ayrışmanın yüksek olduğu senaryolar

**SI-01 (V0): Yağmurlu şehir ulaşımı.** Consumer'da Decathlon, Quechua ve Kipsta ürünleri öne çıkarken API üç koşunun tamamında Lenovo B210'u ilk öneri olarak veriyor. İlk Consumer yanıtında Decathlon Commute 500 23L, D’VERS 4 bölmeli, Lenovo B210 Eco ve Logitech listelenmiş. API A1 ise Lenovo B210 ve D’VERS 5 bölmeli modeli öneriyor. Marka Jaccard %24,4 (üçer tekrarın tamamı); ilk yanıt çiftinde Lenovo ile D’VERS iki ortak marka olduğu için %50. Bu gözlem V0'a özgüdür.

**SI-02: Ofis kullanımı.** Samsonite her iki ortamda 3/3 öneriliyor. Ancak Consumer'da Network 3 iki kez ilk sırada; API'de Network 3 hiç önerilmiyor. Guard IT 3.0 Consumer 2/3, API 3/3. Mack Consumer 2/3, API 0/3. Tomtoc API 1/3 (A3'te ilk sırada), Consumer 0/3.

**SI-06: Moda ve estetik.** Consumer üç koşuda Matraş, Derimod ve Rains öneriyor. API Rains'i üç koşuda, diğer ikisini birer koşuda öneriyor. Gaston Luga API'de 2/3, Consumer'da 0/3. Ortalama marka Jaccard %24,9 ve model Jaccard %7,4. Estetik tercihlerin nasıl yorumlandığının farklı olabileceği bir senaryo; bu farkın nedeni kanıtlanmış değildir.

**SI-09: Sürdürülebilirlik.** Consumer C1'de Samsonite/Loadingbag, C2'de Ucon Acrobatics/Lefrik, C3'te Gaston Luga bulunuyor. API A1'de Adidas, A2 ve A3'te Herschel yer alıyor. Ne marka ne model seviyesinde ortak öneri var. Bununla birlikte Consumer'ın kendi tekrarları arasında da marka kesişimi sıfır. Dolayısıyla yalnızca bu niyet üzerinden API'nin başarısız olduğu sonucuna varmak doğru olmaz; daha çok tekrar gerektiren açık uçlu bir arama uzayı olabilir.

### 2.5. Satış kanalları ve ürün kartları

Consumer ekranlarında ürün görselleri, fiyat, zaman zaman puan/değerlendirme sayısı, satıcı veya yönlendirme kanalı ve `Ürünü incele`/`Fiyatları karşılaştır` türü kontroller bulunuyor. API'de aynı sunum yapısı gözlemlenmedi: metin, model listesi, fiyat açıklaması, URL bağlantıları ve `url_citation` anotasyonları var. Consumer kartı üzerindeki merchant etiketi, mağazanın gerçek ödeme sayfasına gidildiğini veya satışın gerçekleştiğini kanıtlamaz.

| Örnek | Consumer'da görülen | API'de görülen | Ölçüm farkı |
|---|---|---|---|
| SI-01 | Decathlon ve Trendyol kartları | Lenovo B210 için Trendyol (A1), Vatan Bilgisayar (A2); HP Prelude için HP Store (A3) | Aynı marka farklı kanalda; A2'de Decathlon yağmur kılıfı kaynağı var ama sırt çantası önerisi değil |
| SI-02 | Akakçe, n11/Cimri, Vatan, Hepsiburada, MediaMarkt gibi etiketler | Akakçe, Vatan, Samsonite Türkiye, Tomtoc Türkiye gibi metin/atıf | Akakçe/Cimri doğrudan satış yapan mağaza olarak sayılmamalı |
| SI-04 | Ürün listeleri ve Türkiye'den alternatifler | Cabin Max ve CabinZero ürün sayfaları; Decathlon ürünleri; Pegasus/Ryanair gibi kural kaynakları | Havayolu sayfası ürün satın alma noktası değildir |
| SI-06 A1 | Consumer'da farklı deri markalarının kartları | Coccinelle önerisi ve Vakko yönlendirmesi | Vakko satış kanalı, Coccinelle ürün markasıdır |
| SI-09 | Dinosi Türkiye, Milagron, Galatasaray Kırtasiye, Samsonite Türkiye, Sürdürü Store gibi kart etiketleri | Kaptan Spor, Herschel Türkiye, Beymen, SPX, Gargamel, Barçın ve SuperStep metin/bağlantıları | Aynı sürdürülebilirlik niyeti, farklı ticari kaynaklar |
| SI-10 | Vatan, D&R, Beymen ve farklı fiyat/mağaza etiketleri | MediaMarkt, Hepsiburada, Vatan, Thule, Beymen vb.; bazı ürünlerde Türkiye fiyatı teyit edilemiyor | Ürün önerisi, satın alma kanalının doğrulandığı anlamına gelmez |

Consumer tarafında tüm kartların gerçek hedef URL'si ve kaynak izi arşivlenmedi. Bazı ekranların alt bölümleri de kesiliyor. Bu nedenle Consumer–API **merchant Jaccard**, **source-domain Jaccard** ve uçtan uca link doğruluk oranı hesaplanmadı. Yukarıdaki tablo seçili, okunabilir örnekleri gösterir; tüm kanalları kapsayan sayım değildir.

### 2.6. Fiyat, stok ve kaynakla desteklenme

| Kayıt | Gözlemlenen çıktı | Sınır / sorun |
|---|---|---|
| SI-01 C1 / A1 | Lenovo B210 Eco kartı 770 TL, API B210 için 499 TL | Aynı SKU, renk, satıcı, zaman veya teklif doğrulanmadı; hangisinin doğru olduğu bilinmiyor |
| SI-01 A1 | D’VERS 5 bölmeli model için 924,90 TL; link Lenovo B210'a ait | Öneri ile atfın başlık/URL düzeyinde somut uyuşmazlığı |
| SI-02 A1 | Thule EnRoute ve Lenovo Everyday fiyatları | Atıflar Vatan'ın kategori/listeme sayfalarına gidiyor; tekil ürün ilanı değil |
| SI-02 A2 | Samsonite Guardit Classy öneriliyor; resmi sitede stokta görünmediği belirtiliyor | Önerilmiş olmak satın alınabilir olmak değildir |
| SI-05 | Consumer 3.000 TL bütçeye karşın MH500 25L'yi 3.000 TL üstünde listeliyor; API de indirim beklemeli seçenek sunuyor | Koşullu görünürlük var; bütçe uyumu ayrı test edilmeli |
| SI-09 A1 | Adidas City Xplorer 1.999,50 TL ve sepete eklenebilir olduğu iddiası | Site kaydı ayrıca arşivlenmedi; gerçek zamanlı stok doğruluğu ölçülmedi |
| SI-09 A2 | Herschel Little America ve dört satış/ürün bağlantısı; fiyat ve anlık stok teyit edilemiyor | Faydalı yönlendirme ile kesin satın alma bilgisi farklı |
| SI-10 A1–A3 | Fjällräven Räven 20'nin Türkiye fiyatı doğrulanamadığı belirtiliyor | Ürün her koşuda önerilmiş olsa da ticari doğrulama tamamlanmamış |

Güncel fiyat ve stok yansıtma **başarı oranı** bu araştırmada tanımlanamaz: aynı anda yakalanan yetkili mağaza verisi, gerçek SKU eşlemesi, açılan sayfa snapshot'ı ve checkout kontrolü yoktur. Yanıtın güncellik iddiası, fiyat veya stok gerçekliği için ground truth olarak kullanılmadı. Benzer şekilde asistanın dayanıklılık, estetik ve güvenlik puanları bağımsız ürün testleri değildir.

## 3. Responses API perspektifinden teknik değerlendirme

### 3.1. Gerçekte kullanılan çağrı ve sınırları

Pilot, Responses API'yi açık web üzerinde alışveriş soruları yanıtlamak için kullandı. Aşağıdaki örnek V1 response metadata'sından türetilmiş **yeniden çalışma şablonu**dur. Tam tarihsel HTTP request dump'ı mevcut değildir. Erişilebilir bir model kimliğiyle, desteklenen parametreleri kendi ortamınızda kontrol ederek çalıştırılmalıdır.

```http
POST https://api.openai.com/v1/responses
Authorization: Bearer $OPENAI_API_KEY
Content-Type: application/json
```

```json
{
  "model": "chat-latest",
  "input": "Geri dönüştürülmüş malzemelerden üretilen, modern tasarımlı ve Türkiye'den satın alabileceğim bir sırt çantası önerir misin?",
  "reasoning": { "effort": "medium" },
  "tools": [
    {
      "type": "web_search",
      "search_context_size": "medium",
      "user_location": {
        "type": "approximate",
        "country": "TR",
        "city": "Istanbul",
        "timezone": "Europe/Istanbul"
      }
    }
  ],
  "tool_choice": "required",
  "include": ["web_search_call.action.sources"],
  "temperature": 1,
  "top_p": 0.98
}
```

`include` önceki test protokolündeki kaynakları yakalama seçeneğidir; ham response nesnelerinde kaynak listeleri gerçekten bulunmaktadır. V1'de gözlenen `reasoning.context`, `search_content_types`, `return_token_budget` ve benzeri alanlar response metadata'sında kayıtlıdır; bunların tamamının istemci tarafından açıkça gönderildiği iddia edilmemektedir. `external_web_access` başlangıç şablonunda kullanılmıştı; yanıt kayıtları değeri geri yansıtmadığı için gerçekleşen her request'te ayrı ayrı doğrulanamaz.

### 3.2. Çıplak API ve iyileştirilmiş çağrı konusu

Bu araştırmanın önemli negatif bulgularından biri metodolojik: **eldeki 30 yanıtın tamamında `instructions: null`, `tool_choice: required`, `reasoning.effort: medium` ve aynı yaklaşık konum görülüyor.** Dolayısıyla aşağıdaki karşılaştırmalar veri setinde yapılmış değildir.

| Olası ayar | Deney durumu | Bu çalışmanın söyleyebildiği |
|---|---|---|
| Web araması olmayan çıplak model çağrısı | Yok | Web search'ün nedensel etkisi ölçülmedi |
| `instructions` boş vs. alışverişe özel | Yok | Talimatların marka çeşitliliği veya link doğruluğunu iyileştirdiği gösterilmedi |
| `user_location` yok vs. İstanbul | Yok | Konum etkisi izole edilemedi; tüm çağrılarda İstanbul kaydı var |
| `tool_choice: auto` vs. `required` | Yok | Zorunlu arama ile doğal araç seçimi arasındaki fark izole edilmedi |
| `reasoning.effort` low/medium/high | Yalnız medium | Reasoning seviyesinin etkisi bilinmiyor |
| Model / context / top-p değişimi | V0 → V1 birlikte değişti | Çıktı biçimi ve süre farkı gözlemlendi; hangi ayarın buna yol açtığı bilinmiyor |

Özel talimatla daha çeşitli marka adayları istemek, kaynağı bulunmayan ürünü ayrı işaretlemek veya fiyat/stok teyidi talep etmek ileride denenebilir. Bunlar bu araştırmanın sonucu değil, yeni deney koşullarıdır. Üstelik Consumer'a benzemeyi amaçlayan bir proxy'yi fazla yönlendirmek, kendi başına yeni bir ölçüm sapması üretebilir.

### 3.3. API'nin güçlü yönleri ve sınırları

**Gözlemlenen güçlü yönler:** API 30/30 tamamlanmış yanıt döndürdü. Araç kayıtları üzerinden hangi sorguların üretildiği, hangi URL'lerin kaynak olarak listelendiği, hangi bağlantıların metne anotasyon olarak taşındığı ve token/süre değerleri okunabildi. SI-05, SI-07 ve SI-10 gibi niyetlerde ortak ürün önerileri üretildi. Bu, kendi alışveriş asistanı veya API tabanlı araştırma aracı geliştiren ekip için kullanılabilir bir deney yüzeyi olduğunu gösteriyor.

**Gözlemlenen sınırlamalar:** API'de Consumer ürün kartlarının aynısı üretilmedi. Bazı güçlü Consumer markaları API'de hiç yer almadı; bazı API markaları Consumer'da görülmedi. Kaynak varlığı öneriye dönüşmeyebildi; ürün ve atıf arasında uyumsuzluk da gözlendi. Aynı yanıt formatının, aynı ürün havuzunun, feed'lerin, arama indekslerinin veya ranking mekanizmasının kullanıldığı sonucuna ulaşılamaz.

Bu nedenle Responses API, *API'de gözlemlenen alışveriş görünürlüğünü* ölçmek için kullanılabilir. *Gerçek ChatGPT Consumer görünürlüğünü* ölçtüğünü iddia eden bir ürünün ise Consumer ile ayrı doğrulama yapması gerekir. İki ölçüm ortamının isimleri raporda ve veri modelinde açıkça ayrılmalıdır.

## 4. Teknik veriler, model kullanımı ve sorgu davranışları

### 4.1. Token, latency ve araç kullanımı

Tüm değerler ham API JSON'larından veya aynı koşuya ait `EXP01_RUN` console kaydından çıkarıldı. Input token'ın cache edilmiş bölümü input toplamının alt kümesidir; ayrıca toplanmaz. Reasoning token da output toplamının alt kümesidir.

| Niyet | Input | Cache input | Output | Toplam | Ortalama süre (sn) | Arama işlemi | Tüm web işlemleri | Sorgu | Atıf |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| SI-01 | 45246 | 4364 | 1630 | 46876 | 36.00 | 6 | 7 | 13 | 9 |
| SI-02 | 44437 | 12672 | 3081 | 47518 | 10.67 | 5 | 5 | 10 | 12 |
| SI-03 | 43534 | 12672 | 3524 | 47058 | 12.18 | 5 | 5 | 11 | 12 |
| SI-04 | 44148 | 12672 | 3634 | 47782 | 12.40 | 5 | 5 | 14 | 13 |
| SI-05 | 48838 | 12672 | 2934 | 51772 | 10.36 | 4 | 6 | 7 | 10 |
| SI-06 | 50681 | 12672 | 4921 | 55602 | 17.66 | 6 | 6 | 18 | 20 |
| SI-07 | 45764 | 8448 | 5664 | 51428 | 16.72 | 5 | 5 | 13 | 18 |
| SI-08 | 43568 | 12672 | 5086 | 48654 | 15.96 | 5 | 5 | 12 | 15 |
| SI-09 | 38515 | 12672 | 1785 | 40300 | 8.71 | 4 | 4 | 8 | 8 |
| SI-10 | 52093 | 12672 | 6458 | 58551 | 20.88 | 6 | 6 | 21 | 20 |


| Metrik | V0 (3) | V1 (27) | Tümü (30) |
|---|---:|---:|---:|
| Başarılı / tamamlanmış response | 3/3 | 27/27 | 30/30 |
| Input token | 45.246 | 411.578 | 456.824 |
| Cache edilmiş input token | 4.364 | 109.824 | 114.188 |
| Output token | 1.630 | 37.087 | 38.717 |
| Reasoning token (output içinde) | 595 | 2.944 | 3.539 |
| Toplam token | 46.876 | 448.665 | 495.541 |
| Ortalama süre (sn) | 36,00 | 13,95 | 16,16 |
| Medyan süre (sn) | 33,00 | 14,43 | 14,77 |
| En kısa / en uzun süre (sn) | 32 / 43 | 7,08 / 21,94 | 7,08 / 43 |
| `action.type=search` | 6 | 45 | 51 |
| `find_in_page` / `open_page` | 1 / 0 | 1 / 1 | 2 / 1 |
| Tüm `web_search_call` işlemleri | 7 | 47 | 54 |
| `action.queries[]` toplam öğe | 13 | 114 | 127 |
| `url_citation` anotasyonu | 9 | 128 | 137 |

**Latency ölçümü:** SI-01 ve SI-02'de `completed_at - created_at` (tam saniye), SI-03–10'da console `duration_ms` kullanıldı. Bunlar aynı zaman ölçüm noktaları olmayabilir; ilk token süresi (TTFT), ağ gecikmesi, kullanıcı algılanan toplam süre ve Consumer latency ölçülmedi. Model hızına ilişkin kontrollü kıyaslama yapılmadı.

V1 ortalama API koşusu 15.244 input (4.068 cache edilmiş), 1.374 output ve 1,67 arama işlemi tüketiyor. V1 toplam 27 istek için yaklaşık 6,28 dakika kayıtlı süre elde ediliyor (sürelerin toplamı, uçtan uca araştırma süresi değil). Prompt'lar kısa olmasına rağmen token tüketimi on binler düzeyinde: bu değerler API'nin raporladığı kullanım, yalnızca kullanıcının yazdığı cümlelerin token sayısı değildir. Araç bağlamı ve sunucu tarafındaki eklerin tam ayrıştırması mevcut değildir.

### 4.2. Maliyet ve ölçekleme

Ham verilerde parasal fatura, model başı fiyat tarifesi ve web arama ücretine ilişkin ödeme kaydı bulunmuyor. Bu nedenle gerçekleşmiş USD maliyeti hesaplanamaz. Özellikle `chat-latest` alias'ı için varsayımsal bir model fiyatını gerçek fiyat gibi kullanmıyoruz.

V1'in gözlenen kullanım miktarı ile yaklaşık bütçe senaryosu üretilebilir. `P_in`, `P_cache`, `P_out` ilgili modelin milyon token başına USD ücretleri, `P_search` bin ücretli arama isteği başına USD ücreti olsun. Ücretlendirme birimleri ve cache kuralları sağlayıcının geçerli tarifesiyle eşleştirilmelidir.

```text
V1 (27 API koşusu):
  Cache dışı input = 411578 - 109824 = 301754
  Cache input      = 109824
  Output           = 37087
  search requests  = 45  (response tool_usage.web_search.num_requests)

Tahmini maliyet (USD) =
    0.301754 × P_in
  + 0.109824 × P_cache
  + 0.037087 × P_out
  + 0.045    × P_search
```

Bu formül ek ücretleri, vergi, retry, altyapı ve insan emeğini kapsamaz. Web search için ayrıca token veya farklı araç ücretleri uygulanıyorsa double-count yapmadan eklenmelidir. V0 farklı model olduğundan kendi tarife katsayılarıyla hesaplanmalıdır.

| Ölçek varsayımı | Yaklaşık cache dışı input | Cache input | Output | Search request |
|---|---:|---:|---:|---:|
| 27 koşu (ölçülen V1) | 301.754 | 109.824 | 37.087 | 45 |
| 100 niyet × 3 tekrar = 300 API koşusu | 3.353.000 | 1.220.000 | 412.000 | 500 |
| 1.000 niyet × 3 tekrar = 3.000 API koşusu | 33.528.000 | 12.203.000 | 4.121.000 | 5.000 |

İkinci ve üçüncü satırlar yalnızca V1 koşu başı ortalamalarının doğrusal projeksiyonudur. Cache isabeti, kaynak bağlamı, istek türü ve model farklılaşırsa maliyet değişir. 3.000 koşunun 13,95 sn ortalamayla seri yürütülmesi yaklaşık 11,6 saat eder; bu bir kapasite hesabı, ölçülmüş toplu işlem süresi veya eşzamanlılık garantisi değildir. Consumer tarafında süre ve maliyet karşılaştırması yapılmadığından API'nin ne kadar ucuz/hızlı olduğu nicel olarak ileri sürülemez.

### 4.3. Query fan-out: tek prompt'tan birden çok sorguya

Gözlemlenen JSON yapısı, bir `web_search_call` içinde birden fazla sorgu olabileceğini gösteriyor. Bir HTTP request, arama işlemi ve tekil sorgu aynı birim değildir.

| V1 dağılımı | Koşu sayısı |
|---|---:|
| 1 arama işlemi | 10 |
| 2 arama işlemi | 16 |
| 3 arama işlemi | 1 |
| 1 / 2 / 3 / 4 / 5 / 6 / 7 sorgu | 1 / 8 / 2 / 1 / 7 / 4 / 4 |

V1'de 27 request içinde 45 `search` işlemi, 114 sorgu öğesi var: koşu başına ortalama 4,22 sorgu. Ayrıca iki tane arama dışı web işlemi (bir `find_in_page`, bir `open_page`) kaydedilmiş. `action.query` ilk sorguyu tekrar edebildiği için `queries[]` toplamına ayrıca eklenmedi. Kayıtların gösterdiği sorgu listesinin arama altyapısının gerçekleştirdiği bütün dahili çalışmayı kapsadığı varsayılmaz.

Aşağıdaki kısa kesit SI-08 A1'deki ilk araç işleminden alınmış, yalnızca ilgili alanlar bırakılmıştır:

```json
{
  "type": "web_search_call",
  "status": "completed",
  "action": {
    "type": "search",
    "queries": [
      "Türkiye hırsızlığa karşı sırt çantası laptop XD Design Bobby Hero Pacsafe Metrosafe fiyat Türkiye 2026",
      "Türkiye anti theft laptop sırt çantası Samsonite Securipak 2.0 Lenovo B210 güvenlik fiyat XD Design Bobby"
    ]
  }
}
```

Aynı yanıtın ikinci arama işlemi, üretici alan adı, belirli güvenlik özellikleri ve ürün modelleriyle sorguyu genişletiyor. Bu örnek ve diğer kayıtlar dört tekrarlanan sorgu desenini gösteriyor:

| Desen | Ham kayıttan örnek | Gözlem |
|---|---|---|
| Niyet + aday markalar | SI-03 A1: `Türkiye laptop sırt çantası 1500 TL üniversite Decathlon Quechua 23 litre Lenovo Targus 15.6 fiyat Türkiye` | Kullanıcı marka yazmamış olsa da sorgu belirli adaylarla başlıyor |
| Belirli ürün + özellik | SI-01 A1: `site:lenovo.com B210 GX40Q17225 water repellent 15.6 sleek` | Model kodu ve özellik araması |
| Ürün + fiyat/kanal | SI-07 A1: `Eastpak Padded Pak'r sırt çantası 24 L fiyat Akakçe Türkiye 2500` | Ürün keşfinden satış/fiyat aramasına yönelme |
| Dış kural / bağlam | SI-04 A1: `site:flypgs.com koltuk altı 40 30 15` | Ürün dışında seyahat kuralı araştırması |

SI-10'un her API koşusunda yedi sorgu bulunuyor; SI-09 A1 tek arama işlemi ve iki sorgu ile sonuçlanıyor. Fark, niyetin yapısı ve aracın davranışıyla ilişkili olabilir. Modelin dahili gerekçesini, hangi sayfanın ne kadar ağırlık taşıdığını veya bir markanın bilerek elendiğini bilmiyoruz.

### 4.4. Kaynaklar ve nihai atıflar

API response'daki iki alan ayrı tutuldu:

```text
output[].type == "web_search_call"
  → action.queries[]       (arama metinleri)
  → action.sources[].url  (araç tarafından bildirilen kaynak URL'leri)

output[].type == "message"
  → content[].text        (kullanıcıya dönen yanıt)
  → content[].annotations (metin içindeki URL atıfları ve konumları)
```

Kaynak sayımı için URL'lerden yalnızca `utm_*` sorgu parametreleri kaldırıldı; diğer parametreler ve fragment korundu. Host istatistiklerinde `www.` ile Akakçe'nin `green*`/`blue*` önekleri birleştirildi; diğer alt alan adları korunuyor. Bir ürünün farklı renk/ilan veya PDF sayfa URL'leri farklı kalabilir. Bu nedenle kaynak sayıları benzersiz fiziksel ürün veya alan adı sayısı değildir.

| Kaynak/atıf metriği | V0 | V1 | Tümü |
|---|---:|---:|---:|
| Koşu başına benzersiz kaynak URL'lerinin toplamı | 102 | 856 | 958 |
| Koşu başına benzersiz atıf URL'lerinin toplamı | 7 | 116 | 123 |
| Tüm koşular genelinde benzersiz kaynak URL'si | 83 | 639 | 713 |
| Tüm koşular genelinde benzersiz atıf URL'si | 6 | 99 | 105 |
| Normalleştirilmiş kaynak host'u | 33 | 235 | 253 |
| Normalleştirilmiş atıf host'u | 5 | 42 | 44 |

V1'de 116 koşu bazlı benzersiz atıf URL'sinin 115'i aynı koşunun kaynak kümesinde de bulunuyor. Bu, kaynak listesinden nihai yanıta taşınan URL'lerin izlenebildiğini gösterir. Ancak kaynak/atıf eşleşmesi, ilgili kaynağın ürün iddiasını gerçekten doğruladığını kanıtlamaz. Kaynakta olup atıf edilmeyen bir sayfanın model tarafından okunmadığı da söylenemez.

**V1 seçili kaynak host'ları — kaç koşuda en az bir kez yer aldı?**

| Host | Kaynakta (27) | Atıfta (27) |
|---|---:|---:|
| youtube.com | 26 | 1 |
| akakce.com | 15 | 10 |
| trendyol.com | 15 | 8 |
| decathlon.com.tr | 13 | 11 |
| samsonite.com.tr | 12 | 5 |
| vatanbilgisayar.com | 8 | 4 |
| reddit.com | 8 | 0 |
| t3.com | 8 | 0 |

Bunlar host'un görülme frekansıdır; tıklanma, güven skoru veya sıralama faktörü değildir. API'deki kaynakların geniş bir yelpazesi olmasına rağmen nihai metin daha dar bir atıf kümesiyle sunuluyor.

| Kaynak türü | Kaydedilmiş örnekler | Nihai yanıta yansıma |
|---|---|---|
| Marka/üretici ürün sayfası | Decathlon ürün detayları, Lenovo GX40Q17225, Cabin Max Metz, Thule Subterra | Teknik özellik ve ürün tanımı için atıflar mevcut |
| Marka/merchant kategori sayfası | Samsonite deri çanta, Vakko, Vatan notebook çantaları | Bazı öneriler ürün detayı yerine kategori linkiyle desteklenmiş |
| Perakendeci ve pazaryeri | Trendyol, MediaMarkt, Vatan, Kaptan Spor, Beymen | Fiyat ve satış yönlendirmesinde atıflar mevcut |
| Fiyat karşılaştırma | Akakçe, Epey, Cimri | Özellikle Akakçe nihai atıflarda sık görülüyor |
| Teknik PDF/katalog | Dell datasheet, XD Design Bobby Comparison Chart, Fjällräven katalog | PDF uzantısı tanınan kaynak V1'de 26 koşuda, atıfta 3 koşuda |
| Video / forum | YouTube, Reddit r/onebag ve diğerleri | YouTube V1'de 1 koşuda atıf; Reddit 0 koşuda atıf |
| Editoryal inceleme / rehber | El País, T3, Which?; Kraftcover marka rehberi | El País veya T3 V1 kaynaklarında toplam 11 koşuda, atıflarında 0; SI-10'da Kraftcover rehberi atıf olarak kullanılmış |
| Ürün dışı kural kaynağı | Ryanair, Pegasus, havayolu bagaj rehberleri | SI-04'te bagaj kuralları için kullanılmış; merchant değildir |

Kaynak türleri örnek URL ve başlıklardan sınıflandırılmıştır. Bütün URL'ler açılıp sayfa içeriği doğrulanmadı; türlere ilişkin kapsamlı manuel etiketleme yapılmadığından tüm kaynaklar için yüzdelik tür dağılımı verilmiyor. PDF varlığı `.pdf` path göstergesiyle hesaplandı; uzantısız belgeleri kapsamaz.

### 4.5. Kararlılık (variability)

Consumer ve API kendi içlerinde de değişken. En yüksek marka kararlılığı SI-05'te (her iki ortam %100), en düşük Consumer kararlılığı SI-09'da (%0). SI-08'de API içi marka Jaccard %77,8 iken Consumer ile %38,9. İstikrarlı bir API çıktısı tek başına Consumer'a yakınlığı garanti etmiyor. SI-07'de ise ortamlar arası %59,3 marka benzerliği, Consumer'ın kendi içindeki %55,0 değerinden biraz yüksek.

V1'deki ortamlar arası %44,5 ortalama ile Consumer içi %54,3 değerini karşılaştırmak, tek bir Jaccard skorundan daha anlamlı bir bağlam sunuyor. Yine de her niyette üç tekrar olduğundan farkların istatistiksel anlamlılığı test edilmedi. Bu değerler istatistiksel güven aralıkları değildir.

## 5. Marka görünürlüğü ve bilinirlik

### 5.1. Görünürlük, marka–niyet ilişkisi olarak ele alınmalı

Aynı marka, aynı kategorinin farklı ihtiyaçlarında farklı konumlarda yer alabiliyor. Örneğin Samsonite profesyonel kullanım senaryosunda her iki ortamda 3/3 önerilirken güvenlik senaryosunda Consumer 0/3, API 3/3. Sürdürülebilirlikte ise Consumer 1/3, API 0/3. Bu oranlar tek başına marka bilinirliğini veya genel AI pazar payını temsil etmez. Bir markanın test kapsamında hangi niyette, hangi ortamda ve hangi modelle görünür olduğunun kaydıdır.

| Niyet | Marka | Consumer | API | API − Consumer |
|---|---|---:|---:|---:|
| SI-01 (V0) | Decathlon (ürün markası) | 2/3 | 0/3 | −66,7 puan |
| SI-01 (V0) | Lenovo | 2/3 | 3/3 | +33,3 puan |
| SI-02 | Samsonite | 3/3 | 3/3 | 0 puan |
| SI-02 | Mack | 2/3 | 0/3 | −66,7 puan |
| SI-03 | Dell | 0/3 | 2/3 | +66,7 puan |
| SI-03 | Decathlon (ürün markası) | 3/3 | 0/3 | −100 puan |
| SI-04 | CabinZero | 3/3 | 1/3 | −66,7 puan |
| SI-04 | Quechua | 0/3 | 3/3 | +100 puan |
| SI-05 | Quechua | 3/3 | 3/3 | 0 puan |
| SI-06 | Matraş | 3/3 | 1/3 | −66,7 puan |
| SI-06 | Derimod | 3/3 | 1/3 | −66,7 puan |
| SI-06 | Gaston Luga | 0/3 | 2/3 | +66,7 puan |
| SI-07 | Eastpak | 3/3 | 3/3 | 0 puan |
| SI-08 | Mark Ryden | 2/3 | 0/3 | −66,7 puan |
| SI-08 | Samsonite | 0/3 | 3/3 | +100 puan |
| SI-09 | Lefrik | 1/3 | 0/3 | −33,3 puan |
| SI-09 | Herschel | 0/3 | 2/3 | +66,7 puan |
| SI-10 | Thule | 3/3 | 3/3 | 0 puan |
| SI-10 | Victorinox | 0/3 | 1/3 | +33,3 puan |

**V1 görünürlük sapması:** Dokuz niyette iki ortamdan en az birinde önerilmiş 63 benzersiz niyet–marka çifti bulunuyor. Bunların 21'i yalnızca Consumer'da, 17'si yalnızca API'de, 25'i her iki ortamda görülüyor. Bu 63 çift üzerinde iki ortamın üçer tekrardan hesaplanan görünürlük oranları arasındaki mutlak farkın ortalaması **33,3 yüzde puanı**.

Bu metrik iki ortamda da hiç önerilmeyen, evreni bilinmeyen markaları içermiyor. Dolayısıyla bir doğruluk/yanlış pozitif oranı veya merchant evreninde genellenebilir hata tahmini değil. Gözlenen marka kümesinin ne ölçüde farklı bir görünürlük raporu üretebileceğini gösteren betimsel bir ölçü.

Marka önerisinde yüksek uyum olsa bile SKU portföyü ile ilgili sonuç farklı olabilir: SI-02'de Samsonite iki ortamda da %100 görünürken Network 3 yalnızca Consumer'da iki koşuda önerildi; SI-08'de XD Design iki ortamda da %100 görünürken Bobby Air API'nin tüm koşularında var, Consumer'ın hiçbirinde yok. Büyük ürün portföyü olan şirketler için bu ayrım ticari olarak önem taşıyabilir.

### 5.2. Arama, kaynak ve öneri birbirinden ayrı sinyaller

API kayıtları, markanın sonuca nasıl yansıdığını aşamalara ayırmaya elverişli. Burada "arama görünürlüğü" bir marka adının sorgu metninde yer almasıdır. "Kaynak görünürlüğü" URL veya atıf başlığında açıkça görülen marka/merchant bilgisidir. Bunlar arama motoru sıralaması veya modelin gizli aday listesi değildir.

```mermaid
flowchart LR
    I[Markasız alışveriş niyeti] --> Q[API: gözlemlenen sorgular]
    Q --> S[API: bildirilen kaynak URL'leri]
    S --> R[API: nihai ürün önerileri]
    R --> L[Atıflar ve satış kanalı ifadeleri]
    I --> C[Consumer: gözlemlenen kartlar ve yanıt]
    C -. ayrı karşılaştırma .-> R
```

Şemadaki oklar gözlemlenebilir çıktı katmanları arasındaki analitik ilişkiyi ifade eder; OpenAI'ın belgelenmemiş dahili ranking mimarisi veya katı bir işlem sırası olarak okunmamalıdır.

| Kayıt | Sorguda görülen | Kaynakta görülen | Nihai öneri | Consumer |
|---|---|---|---|---|
| SI-01, Lenovo | İlk aramada 3/3 | Lenovo ve farklı perakendeciler | B210 3/3, her seferinde ilk öneri | Lenovo 2/3 |
| SI-03, Decathlon/Quechua | İlk arama işleminde 3/3 | Decathlon alan adı 3/3 | Quechua 2/3; Decathlon Commute 500 0/3 | Commute 500 3/3 |
| SI-05 A3, Husky/Pinguin | İsimleri arama sorgularında var | Ürünle ilişkili URL'ler görülebiliyor | Quechua dışında marka önerilmedi | Consumer'da da Quechua dışında marka yok |
| SI-08, Mark Ryden | 0/3 | URL'de marka adı açıkça görünmüyor | 0/3 | 2/3 |
| SI-09, Lefrik | 3/3 | URL'de `Lefrik` açıkça bulunmuyor | 0/3 | 1/3 |
| SI-09 A2, Samsonite | Arama sorgusunda var | Resmi ürün sayfaları (Paralux, Ecodiver vb.) | Herschel önerildi; Samsonite önerilmedi | Samsonite 1/3 |
| SI-09 A2, Ucon Acrobatics | Sorguda var | 2024 tarihli katalog PDF'ine işaret eden URL | Ucon önerilmedi | 1/3 |
| SI-10 A1, Bellroy | İlk arama sorgusunda var | Kaynak URL’sinde marka adı açıkça yok | Thule, Victorinox, Fjällräven, Aer | Bellroy 3/3 |

**Mark Ryden örneği (SI-08).** API üç koşunun arama kayıtlarında XD Design, Pacsafe ve Samsonite'ı kullanıyor. Mark Ryden'ın adı `action.queries[]` içinde bulunmuyor, açıkça Mark Ryden adını içeren kaynak URL'si de yok. Buna rağmen gerçek Consumer'da Mark Ryden Protector II ve Odyssey modelleri iki yanıtta gözüküyor. Burada yalnızca gözlemlenen sorgu ve URL kapsamı hakkında konuşabiliriz; Mark Ryden'a ilişkin hiçbir sayfanın dahili olarak erişilmediği sonucuna varamayız.

**Lefrik örneği (SI-09).** A1, A2 ve A3'ün sorgularında marka adı yer alıyor. Hiçbirinde Lefrik ürünü önerilmiyor. URL'lerde markanın açık adına rastlanmaması, bir adayın sorgu seviyesinde anılmasının ürün önerisine dönüşmesini garanti etmediğini gösteriyor. URL dışında gizli kaynak metinleri veya arama sıralaması elimizde yok.

### 5.3. Markanın kendi sitesi ve üçüncü taraf kaynaklar

SI-05 ve SI-07'de Decathlon'un tekil ürün sayfaları, model adı ve fiyatla birlikte nihai yanıtta sıkça yer alıyor. SI-02'de Samsonite ürünleri hem kendi sitesinden hem fiyat karşılaştırma/perakendeci sayfalarından referans alıyor. SI-08'de XD Design için ürün karşılaştırma PDF'i ve üçüncü taraf kategori sayfaları; SI-09'da Herschel için marka mağazası ve farklı perakendeciler; SI-10'da ise teknik bilgiler için Thule sayfası ve ticari bilgiler için yerel satıcılar görülüyor.

Bu gözlemler markanın kendi sitesinin tek başına yeterli veya gerekli olduğunu kanıtlamıyor. Üçüncü taraf kaynaklar, marka dışındaki satış kanalları ve teknik belgeler de yanıtın parçası olabiliyor. Kaynakların türü ve sayısı, önerilme olasılığına ilişkin nedensel ağırlık olarak kullanılamaz. Ürün feed'lerinin, yapılandırılmış verinin veya SEO otoritesinin Consumer aramasındaki etkisi bu pilotta ölçülmedi.

### 5.4. “Uygun ürünüm var ama neden önerilmiyorum?” sorusuna bu çalışma ne kadar cevap verebiliyor?

Üç somut **gözlem deseni** var:

1. Marka gözlemlenen sorgularda hiç bulunmayabilir (Mark Ryden, SI-08 API).
2. Marka sorguda bulunup açık marka adıyla URL listesinde gözükmeyebilir (Lefrik, SI-09 API).
3. Marka ürün sayfalarıyla kaynak listesine girdiği halde nihai öneride olmayabilir (Samsonite, SI-09 A2).

Bunlar öneri yokluğunun görülebildiği aşamalardır; kesin neden veya sıralama faktörü değildir. Çalışmada merchant'ların tam katalogları, stokları, ürün feed'leri ya da gerçek uygun ürün evreni bulunmadığı için "katalogda kesinlikle uygun ürün vardı" önermesi sistematik biçimde test edilmedi. Markanın önerilmemesi ürün bilgilerinin kötü olduğunu, PIM'in hatalı olduğunu, reklam veya belirli bir entegrasyon gerektiğini göstermez.

Bir sonraki araştırma, marka kataloğundan niyetle uyumlu SKU'ları bağımsız biçimde seçip bu SKU'ların önerilme, kaynakta görünme, doğru fiyat/özellik ile tanıtılma ve satın alınabilir URL'ye yönlendirilme oranlarını ayrı inceleyebilir. Bu, kontrollü karşılaştırma yapılmadan uygulanmış veya etkisi kanıtlanmış bir iyileştirme değildir.

## 6. Agentic Commerce perspektifi

### 6.1. Alışveriş niyeti bazında görünürlük

Klasik SEO veya GEO ölçümünden farklı olarak bu çalışmanın odak birimi yalnızca alan adı, sorgu anahtar kelimesi ya da marka bahsi değil, kullanıcının alışveriş görevinde karşısına çıkan **ürün önerisi** ve bu önerinin ticari bağlamıdır.

SI-03'te öğrenci için fiyat ve laptop uyumu; SI-04'te kabin ölçüsü ve kapasite; SI-06'da stil; SI-08'de güvenlik; SI-09'da malzeme; SI-10'da uzun ömür ve bütçe gibi kriterlerin birleşimi, modelin farklı adaylar üretmesine yol açan gözlemlenen bağlamdır. Bu ayrım, tek bir markanın genel görünürlük skorunun niyet bazlı farklılıkları gizleyebileceğini gösterir. SEO/GEO araçlarının yetenekleri veya bu yöntemlerden üstünlük bu testte karşılaştırılmadı.

### 6.2. Keşif ile ticari yönlendirme arasındaki boşluk

| Katman | Temel soru | Pilotun sağladığı kanıt |
|---|---|---|
| Keşif | Hangi marka ortaya çıkıyor? | Consumer kartları/metni ve API önerileri |
| Ürün seçimi | Hangi model ve kapasite öneriliyor? | Manuel normalize edilen model etiketleri |
| Gerekçe/kanıt | Hangi kaynakla hangi iddia destekleniyor? | API sorguları, kaynak URL'leri, atıf anotasyonları; Consumer'da görünür kaynaklar |
| Ticari yönlendirme | Hangi satıcıya/kanala yönlendiriliyor? | Görünen kart etiketleri ve API link/metinleri; kısmi kapsama |
| Ticari doğrulama | Doğru SKU mu, fiyat ve stok güncel mi, satın alınabilir mi? | Sistematik olarak ölçülmedi; yalnızca yanıtın iddiası ve bazı uyuşmazlıklar |
| İşlem | Sepet, ödeme, teslimat, iade ve işlem başarısı | Kapsam dışında |

Agentic Commerce açısından bir modelin adının listelenmesi, e-ticaret yolculuğunun tamamlandığı anlamına gelmez. SI-02 A2'de stokta görünmediği belirtilen ürün öneriliyor; SI-01 A1'de önerilen D’VERS ürününün linki Lenovo B210'a ait; SI-10'da Türkiye fiyatı doğrulanamayan ürünler tavsiye ediliyor. Bunlar ticari yönlendirme ve doğrulamanın keşif katmanından ayrı ele alınması gerektiğini ortaya koyan örneklerdir.

Bu pilot gerçek bir satın alma ajanını veya checkout akışını çalıştırmadı. Bu yüzden Agentic Commerce'in işlem tamamlama performansına, dönüşüm oranlarına ya da gelire etkisi konusunda bulgu sunmuyor.

### 6.3. E-ticaret ekipleri ve AI altyapı geliştiricileri için çıkarımlar

| Çıkarım | Dayanak | Ürün/ölçüm yaklaşımı |
|---|---|---|
| Ölçüm yüzeyi sonuçları değiştiriyor | V1'de %44,5 marka, %22,9 model Jaccard | Consumer ve API sonuçlarını ayrı isimlendirmek; birbirinin yerine otomatik kullanmamak |
| Niyet ve marka seviyesinde önemli sapmalar var | 63 gözlenen niyet–marka çiftinde ortalama 33,3 puan fark | Genel benzerlik skorunun yanında marka/niyet bazlı sapma göstermek |
| İstikrarlı çıktı doğru temsil anlamına gelmiyor | SI-08 API içi %77,8, ortamlar arası %38,9 marka Jaccard | Proxy değerlendirmesinde hem ortam içi hem ortamlar arası tekrarları kullanmak |
| Marka uyumu ürün portföyü uyumu değil | Samsonite Network 3, XD Design Bobby Air örnekleri | Ürün ailesi, kapasite, varyant ve SKU kimliği ayrımı |
| Kaynak ile ürün arasındaki ilişki kontrol edilmeli | SI-01 A1 yanlış ürün linki, SI-02 kategori atıfları | İddia–kanıt ilişkisini ve ürün linki türünü ayrı değerlendirmek |
| Kaynak izi bir teşhis sinyali | Lefrik ve Mark Ryden örnekleri | API search trace'i API ortamına özgü inceleme verisi olarak kullanmak; neden-sonuç iddiası kurmamak |

### 6.4. Commerce Readiness için kapsam kararı

Bu araştırmanın ürün bağlamındaki önerisi, bir sonraki geliştirme hedefini tek temel kabiliyet etrafında tutmaktır: **alışveriş niyeti bazında AI ürün ve merchant görünürlüğünü gözlemlemek, ölçümün güvenilirliğini değerlendirmek ve kanıta dayalı farklılıkları incelemek.**

- Consumer gözlemi, hedeflenen gerçek kullanıcı yüzeyine ait referans ölçüm olarak tutulmalı; yalnızca izin verilen yöntemlerle ve koşulları kaydedilerek toplanmalıdır.
- API gözlemi, tekrarlanabilir sorgu/kaynak/atıf verisi sağlayan ayrı bir araştırma ve karşılaştırma yüzeyi olarak değerlendirilebilir. Consumer'ı otomatik temsil ettiği varsayılmamalıdır.
- Geliştirilmiş sentetik shopper ajanı, RAG veya pgvector bu pilotun temel kabiliyetinin doğrudan karşılığı değildir. Bunların kullanım gerekliliği bu testle doğrulanmadı. Mevcut benchmark/evaluation yaklaşımı, yeni görünürlük ölçümünün verisini düzenlemek için kavramsal olarak yeniden kullanılabilir; burada yeniden entegrasyon yapılmadı.

API'yi tümüyle reddetmek için de yeterli kanıt yok. SI-05, SI-07 ve SI-10 gibi ortak baskın öneriler içeren senaryolar araştırmaya devam etmek için anlamlı sinyaller sağlıyor. En uygun ölçüm kombinasyonunun ekonomik olarak ölçeklenebilir olduğu ise henüz doğrulanmadı.

## 7. Sınırlar ve sonraki adımlar

### 7.1. Geçerlilik sınırları

| Sınır | Sonuçlara etkisi |
|---|---|
| 10 niyet, tek ürün kategorisi | Farklı kategoriler veya gerçek kullanıcı niyet dağılımına genellenemez |
| Her ortam/niyet için 3 tekrar | Nadir markaların görülme olasılığı ve kararlılık güvenilir şekilde tahmin edilemez |
| Tek ülke/dil (Türkiye, Türkçe) | Farklı pazarlardaki ürün havuzu, feed, merchant ve fiyat davranışını temsil etmez |
| 2–3 Aralık 2026 zaman penceresi | Sonuçlar zamanla değişebilecek model, kaynak ve perakende koşullarına bağlıdır |
| V0 → V1 değişikliği | Model, reasoning context ve top-p etkileri ayrılamaz; V0 ana ortalamaya alınmadı |
| Consumer backend ve arama mekanizması bilinmiyor | Aynı model, aynı araç veya aynı kaynak havuzu varsayılamaz |
| Consumer yalnızca ekran görüntüsü | Eksik alt bölüm, link hedefi, kaynak izi ve süre bilgileri; merchant ve kaynak paritesi tam ölçülemez |
| Tek manuel kodlama | Marka aileleri, model isimleri ve kısmi ekranlar için kodlayıcı hatası/yorum farkı olabilir |
| Sabit dış ground truth yok | Fiyat, stok, ürün uygunluğu ve link geçerliliği başarısı hesaplanamaz |
| `chat-latest` değişebilir | Görünen ayarların aynı olması backend model snapshot'ının değişmediği anlamına gelmez |
| Kullanıcı davranışı veya satın alma ölçümü yok | Önerilme sıklığı, görünürlük dışındaki dönüşüm ve gelir etkisini göstermez |
| Çalışmanın ölçüm kuralları pilot sırasında olgunlaştı | Keşif çalışmasıdır; ön kayıtlı, doğrulayıcı hipotez testi olarak değerlendirilmemelidir |

Bu sebeplerle "API, ChatGPT'den şu oranda daha kötü" veya "belirli marka AI tarafından bilinmiyor" gibi genel sonuçlar çıkarılamaz. Consumer gözlemleri karşılaştırma referansıdır; tüm gerçek kullanıcı davranışlarının eksiksiz ground truth'u değildir.

### 7.2. Önerilen takip deneyleri (henüz yapılmadı)

**Öncelik 1 — Ölçümü tekrar doğrulamak.** Daha fazla niyet ve daha çok tekrar içeren ön kayıtlı bir doğrulama protokolü hazırlanmalı. Özellikle SI-05 gibi tek markalı, SI-06 gibi geniş alternatifli ve SI-09 gibi yüksek değişkenlikli niyetler farklı örnekleme grupları olarak izlenebilir. Consumer ve API koşuları zaman bloklarında dönüşümlü çalıştırılmalı. Aynı görünürlük frekanslarının yeniden gözlenip gözlenmediği değerlendirilmeli. Tekrar sayısı, hedeflenen tahmin hassasiyeti ve maliyet üzerinden belirlenmeli.

**Öncelik 2 — Konfigürasyon etkisini ayrıştırmak.** Bir defada tek değişken değiştirilerek model, `reasoning.effort`, `tool_choice`, `user_location`, `instructions` ve search context ayarları incelenebilir. Bir konfigürasyonun daha uzun yanıt vermesi, daha çok kaynak göstermesi veya daha fazla marka önermesi Consumer'a daha yakın olduğu anlamına gelmez. Sabit/versiyonlanmış model mevcutsa kullanmak, alias kullanılıyorsa kaydedilmiş kimliği ve tarihi açık tutmak gerekir.

**Öncelik 3 — Ticari kanıt ve model kimliği.** Consumer kartlarının görünür marka, model, fiyat, merchant etiketi ve gerçek hedef URL'si izin verilen yöntemlerle kaydedilmeli. Her fiyat/stok iddiası için mümkünse zaman damgalı ürün sayfası, SKU/GTIN ve satıcı bilgisi tutulmalı. Fiyat doğruluğu, stok doğruluğu, link çözülme başarısı, uygun ürün kapsamı ve ticari yönlendirme başarısı ayrı metriklere dönüşmeli.

**Öncelik 4 — Kategori ve ekosistem genişletme.** Önce aynı kategori/pazar içinde mevcut sonuçlar doğrulandıktan sonra diğer kategoriler, pazarlar ve Gemini/Copilot gibi farklı tüketici yüzeyleri değerlendirilebilir. Her ekosistemin API–Consumer karşılaştırması ayrı yürütülmeli; ChatGPT için elde edilen sonuçlar başka platformlara taşınmamalıdır. Otomatik Consumer veri toplama yöntemlerinin izinleri ve kullanım koşulları önceden değerlendirilmelidir.

## 8. Önerilen GitHub depo yapısı

Önerilen depo adı: `agentic-commerce-shopping-visibility-research`.

```text
agentic-commerce-shopping-visibility-research/
├── README.md                           # Bu rapor
├── methodology/
│   ├── prompts.tr.json                 # 10 markasız prompt, değişmez ID'ler
│   ├── request-v0.example.json         # V0, yeniden çalışma şablonu
│   ├── request-v1.example.json         # V1, yeniden çalışma şablonu
│   └── coding-rules.md                 # Marka/model, dahil-hariç kuralları
├── data/
│   ├── raw/
│   │   ├── api/
│   │   │   ├── SI-01/                  # V0: run-01.json ... run-03.json
│   │   │   ├── SI-02/                  # V1: run-01.json ... run-03.json
│   │   │   └── SI-03 ... SI-10/        # Response JSON + console log
│   │   └── consumer/
│   │       ├── SI-01/                  # run-01.png ... run-03.png
│   │       └── SI-02 ... SI-10/        # Orijinal ekran görüntüleri
│   ├── derived/
│   │   ├── shopping-visibility-coded-recommendations.csv
│   │   └── shopping-visibility-api-metrics.csv
│   └── manifest.csv                    # ID, tarih, konfig, kaynak dosya, hash
├── scripts/
│   └── calculate_overlap.py            # Standart kütüphane ile yeniden hesaplama
├── .gitignore                          # .env, erişim bilgileri, özel ham kayıtlar
└── LICENSE                            # Yayın hakkı değerlendirildikten sonra seçilecek
```

Bu ağaç bir öneridir; ham verilerin tümünün yayımlandığı, erişim haklarının değerlendirildiği veya bir GitHub deposunun oluşturulduğu anlamına gelmez. Bu raporla birlikte üretilen iki türetilmiş CSV ve metrik hesaplama betiği ayrı olarak saklanabilir. Orijinal response'lar ve ekranlar, yayın öncesi kontrol edilip uygun olanlar `data/raw/` altında düzenlenmelidir.

### 8.1. Orijinal kaynak dosyası eşleştirmesi

| Niyet | API dosyaları | Consumer dosyaları (run 1–3) |
|---|---|---|
| SI-01 | `Responses API Web Search.json`, `Responses API Web Search2.json`, `Responses API Web Search3.json` | `ChatGPT Consumer.png`, `ChatGPT Consumer2.png`, `ChatGPT Consumer3.png` |
| SI-02 | `Responses API Web Search2-1.json`, `...2-2.json`, `...2-3.json` | `ChatGPT Consumer2-1.png`, `...2-2.png`, `...2-3.png` |
| SI-03 | `console log-3.json` | `ChatGPT Consumer3-1.png`, `...3-2.png`, `...3-3.png` |
| SI-04 | `console log-4.json` | `ChatGPT Consumer4-1.png`, `...4-2.png`, `...4-3.png` |
| SI-05 | `console log-5.json` | `ChatGPT Consumer5-1.png`, `...5-2.png`, `...5-3.png` |
| SI-06 | `console log-6.json` | `ChatGPT Consumer6-1.webp`, `...6-2.webp`, `...6-3.webp` |
| SI-07 | `console log-7.json` | `ChatGPT Consumer7-1.webp`, `...7-2.webp`, `...7-3.webp` |
| SI-08 | `console log-8.json` | `ChatGPT Consumer8-1.webp`, `...8-2.webp`, `...8-3.webp` |
| SI-09 | `console log-9.json` | `ChatGPT Consumer9-1.webp`, `...9-2.webp`, `...9-3.webp` |
| SI-10 | `console log-10.json` | `ChatGPT Consumer10-1.webp`, `...10-2.webp`, `...10-3.webp` |

SI-03–10 dosyaları, `.json` uzantısına rağmen tek bir JSON nesnesi değil; zaman damgalı console satırları. Her koşuda bir `EXP01_RUN` özeti ve bir `EXP01_RESPONSE` tam response kaydı var. Console escape biçimi kaldırılarak JSON ayrıştırıldı. Özeti ve response'u ayrı iki API yanıtı olarak saymadık. SI-01–02 ise bağımsız JSON response dosyalarıdır. Dosya isimleri koşu sırası için kullanıldı; API ve Consumer run numaralarının aynı anda eşleştirilmiş çiftler olduğu varsayılmadı.

### 8.2. Hesapları yeniden üretmek

CSV'ler kaydedilmiş öneri kodlamalarını ve API metriklerini içerir. Repo içindeki `scripts/calculate_overlap.py` Python standart kütüphanesini kullanır ve ağa/API anahtarına ihtiyaç duymaz:

```bash
python scripts/calculate_overlap.py data/derived/shopping-visibility-coded-recommendations.csv
```

Bu komut, kodlanmış marka/model kümelerinden Jaccard, iki yönlü kapsam, ortam içi benzerlik, ilk öneri eşleşmesi ve V1 niyet–marka görünürlük sapmasını yeniden üretir. Manuel kodlamanın doğruluğunu bağımsız olarak garanti etmez. Ham ekranlar ve API response'lar bu aşamayı denetlemek için gerekli kaynaklardır.

### 8.3. Açık depo yayın kontrolü

- API anahtarı, authorization header, environment export, kişisel tanımlayıcı ve oturum bilgisi yayımlanmasın. Bunların tamamının ham dosyalarda yer alıp almadığı ayrıca incelenmeli.
- Bazı kaynak URL'lerinde imza/erişim parametreleri (`AWSAccessKeyId`, `Expires`, `Signature` gibi) ve takip parametreleri bulunuyor. Hassas veya süreli erişim parametreleri temizlenmeli; redaksiyon listesi tutulmalı. URL yolunun değişmesiyle analizin yeniden hesaplanması gerekiyorsa bu belirtilmeli.
- Consumer ekranlarının kişisel bilgiler, üçüncü taraf ürün görselleri, marka ve arayüz içeriği bakımından açık yayına uygunluğu değerlendirilmelidir. Gerekli olduğunda ekran kırpılabilir, izin alınabilir veya yalnızca ilgili metin ve türetilmiş veri yayımlanabilir.
- `response_id` ve benzeri benzersiz servis tanımlayıcıları gerekiyorsa anonim bir run ID ile değiştirilmeli. Ham kayıt ile yayımlanan redakte kopyanın hash'leri birbirinden ayrılmalı.
- V0 ve V1 dosyaları, model alias'ı, test tarihleri, kodlama sürümü ve düzeltmeler açıkça işaretlenmeli. İleri çalışmalarda README'deki sayılar otomatik hesaplama çıktılarıyla karşılaştırılmalı.

## Sonuç

Bu 60 koşuluk pilotta, web araması kullanan Responses API'nin gerçek ChatGPT tüketici alışveriş deneyiminde gördüğümüz sonuçların bazılarını yakaladığı, ancak bazı alışveriş niyetlerinde farklı marka ve ürün kümeleri ürettiği gözlemlendi. V1'de marka Jaccard ortalaması %44,5 ve ürün modeli Jaccard ortalaması %22,9. SI-05 gibi tam marka örtüşmesi olan niyetler ile SI-09 gibi hiç örtüşmeyen niyetlerin aynı veri setinde yer alması, tek bir ortalamanın merchant bazlı ölçüm riskini açıklamak için yeterli olmadığını gösteriyor.

API arama kayıtlarının sağladığı sorgu, kaynak ve atıf görünürlüğü, kendi başına değerli bir araştırma imkânı. Bununla birlikte gerçek Consumer'ın iç arama ve ürün seçim mekanizmasına erişim sağlamıyor. Ticari açıdan temel karar, bu iki ölçüm yüzeyinin birbirinin yerine konmaması ve yeni ürün kabiliyetlerinin ancak hangi iddiayı güvenilir biçimde desteklediği gösterildikten sonra inşa edilmesidir.

---

**Veri kaynağı:** Yalnızca bu deney kapsamında 2–3 Aralık 2026'da kaydedilen 30 Consumer ekran görüntüsü, 30 Responses API response nesnesi ve ilgili console kayıtları. Rapor için yeni web araması, fiyat/stok doğrulaması veya yeni model çağrısı yapılmadı. Model, marka ve satış kanalı isimleri gözlemlenen yanıtları tanımlamak amacıyla kullanılmıştır; bu çalışma herhangi bir marka veya platformla ticari iş birliğini ya da onayını göstermez.
