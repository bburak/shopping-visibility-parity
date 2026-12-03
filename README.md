# ChatGPT'nin Alışveriş Önerileri, OpenAI API ile Ölçülebilir mi?

**ChatGPT Consumer vs. OpenAI Responses API: AI Shopping Visibility Üzerine Bir Saha Araştırması**

Türkiye · Sırt çantaları · 10 alışveriş senaryosu · 60 yanıt · 2–3 Aralık 2026

---
<img width="1672" height="941" alt="image" src="https://github.com/user-attachments/assets/bb9c88ce-07fc-4225-b50b-88bf758e64c6" />

Bir müşteri yeni bir sırt çantası almak istiyor. Arama motoruna ürün isimleri yazmak yerine ChatGPT'ye şunu soruyor:

> İstanbul'da işe gidip gelirken kullanabileceğim, yağmura dayanıklı, şık ve 2.000 TL altında bir sırt çantası arıyorum. Ne önerirsin?

Bu alışveriş biçimi, e-ticaret şirketleri için yeni bir soru doğuruyor: **Müşteriler alışveriş önerilerini yapay zekâdan aldığında, benim ürünlerim hangi koşullarda karşılarına çıkıyor?**

Bu görünürlüğü ölçmenin cazip yollarından biri, her alışveriş sorusunu manuel olarak ChatGPT'ye yazmak yerine OpenAI'ın web araması yapabilen API'sini kullanmak. Böylece yüzlerce farklı ihtiyaca ilişkin öneriler programatik olarak toplanabilir. Ancak bunun işe yaraması için önemli bir varsayımın doğru olması gerekir: API'den aldığımız öneriler, gerçek ChatGPT uygulamasında son kullanıcının gördüğü önerileri yeterince iyi temsil etmeli.

Commerce Readiness araştırması kapsamında, yeni bir ölçüm ürünü geliştirmeden önce bu varsayımı test ettik. Sonuçlar, iki ortamın bazen aynı üründe buluştuğunu, bazen de bir e-ticaret şirketine birbirinden oldukça farklı görünürlük raporları sunabileceğini gösterdi.

## 1. Bir dakikada araştırmanın sonucu

10 farklı alışveriş sorusunu hem gerçek ChatGPT uygulamasında hem de OpenAI Responses API üzerinden web araması kullanarak üçer kez çalıştırdık. 30 uygulama yanıtı ve 30 API yanıtı elde ettik. İlk senaryoyu keşif testi olarak ayırdık; ana sayısal karşılaştırma, aynı API ayarlarıyla yürütülen diğer 9 senaryonun 54 yanıtına dayanıyor.

| Ne bulduk? | Sonuç |
|---|---:|
| İki ortamın önerdiği marka kümelerinin ortalama örtüşmesi | **%44,5** |
| Belirli ürün modellerine inildiğinde ortalama örtüşme | **%22,9** |
| İlk sırada listelenen markanın aynı olması | %64,2 |
| İlk sırada listelenen ürün modelinin aynı olması | %38,3 |
| Bir alışveriş senaryosundaki marka görünürlük oranları arasındaki ortalama mutlak fark | 33,3 yüzde puanı |

Bir başka deyişle, her alışveriş senaryosunda iki ortamın önerdiği tüm farklı markalar arasında ortak kalanların oranı ortalamada yarıdan az. Belirli modellere indiğimizde ise bu oran yaklaşık dörtte bire düşüyor. Bu bir doğruluk ya da satış başarısı oranı değil; yanıt çiftlerindeki öneri kümelerinin benzerliği (Jaccard) ölçüsü. İlk öneri karşılaştırması ise listede ilk yer alan ürüne dayanıyor, asistanın metnin sonunda belirttiği favoriye değil.

<img width="1536" height="1024" alt="image" src="https://github.com/user-attachments/assets/60d9baf3-920d-4507-8533-d7d8efcd11b9" />


Farkın ticari anlamı daha somut: güvenli laptop çantası arayan müşteriler için **Mark Ryden**, gerçek ChatGPT testlerinin üçünden ikisinde önerildi. API'nin üç yanıtında ise hiç önerilmedi. Aynı senaryoda Samsonite tam tersi bir dağılım gösterdi.

**Araştırmanın cevabı:** Web aramalı API, kendi ürettiği alışveriş önerilerini otomatik olarak araştırmak için faydalı. Ancak bu pilot, API'yi gerçek ChatGPT görünürlüğünün tek başına güvenilir bir temsilcisi olarak kullanmayı destekleyecek yeterli kanıt sunmuyor. Öte yandan iki ortamın bazı ihtiyaçlarda güçlü biçimde örtüşmesi, API'nin tümden reddedilmesini de gerektirmiyor.

*Bu bağımsız ve keşif amaçlı bir araştırmadır; OpenAI tarafından yürütülmüş veya onaylanmış değildir. Sonuçlar gerçek kullanıcı trafiğini, satışları ya da platform genelindeki marka payını ölçmez.*

## 2. Ne yaptık?

Sırt çantalarını bilinçli olarak seçtik. Bir sırt çantası alışverişinde fiyat, kapasite, laptop boyutu gibi ölçülebilir özelliklerle birlikte stil, güvenlik, dayanıklılık ve konfor gibi yoruma açık kriterler de önemli. Aynı ürün kategorisinde farklı müşteri ihtiyaçlarının önerileri nasıl değiştirdiğini gözlemlemek için uygun bir örnek sundu.

Hiçbir soruda belirli bir marka istemedik. Kullanıcıya marka yönlendirmesi yapmadan, bir üniversite öğrencisinin ya da sık seyahat eden bir profesyonelin sorabileceği doğal alışveriş soruları kullandık.

| Alışveriş senaryosu | Kullanıcının ihtiyacı |
|---|---|
| Günlük ulaşım | Yağmura dayanıklı ve şık çanta, 2.000 TL altında |
| Profesyonel kullanım | Takım elbiseyle uyumlu, 15,6 inç laptop çantası, 5.000 TL bütçe |
| Üniversite | Laptop ve kitap taşıyabilen, dayanıklı çanta, yaklaşık 1.500 TL |
| Seyahat | Uçakta koltuk altına sığabilen, birkaç günlük eşya taşıyabilen çanta |
| Doğa yürüyüşü | Havalandırmalı ve yağmura dayanıklı çanta, 3.000 TL bütçe |
| Moda ve estetik | Sportif olmayan, kaliteli görünen şehir çantası |
| Fiyat-performans | Kaliteli fermuar ve dikişler, 2.500 TL altında |
| Güvenlik | Toplu taşımada hırsızlığa karşı güvenli laptop çantası |
| Sürdürülebilirlik | Geri dönüştürülmüş malzemeli, Türkiye'den alınabilen çanta |
| Premium segment | Uzun ömürlü, kaliteli şehir çantası, 10.000 TL bütçe |

İki ortamı birbirine yakın zamanlarda çalıştırdık; uygulamada ayrı sohbetler, API'de önceki yanıt bağlamı olmayan istekler kullandık. İki tarafta da aynı Türkçe soruları kullanmak protokolün parçasıydı. Uygulama sonuçlarını ekran görüntüsü, API sonuçlarını ham JSON olarak sakladık.

API'de web aramasını zorunlu tuttuk ve yaklaşık konumu İstanbul olarak belirttik. Gerçek ChatGPT uygulamasında ise doğal alışveriş davranışını değiştirecek bir araç seçimi dayatmadık. Uygulamada çalışan kesin model sürümünü ve arama mekanizmasını bilmiyoruz. Bu nedenle çalışma, aynı modelin iki özdeş konfigürasyonda karşılaştırılması değil, iki farklı kullanıcı deneyiminin gözlemlenmesidir.

Tam sorular, çağrı ayarları ve kodlama protokolü [Metodoloji ve Kodlama Kuralları](METHODOLOGY.md) dosyasında bulunuyor.

## 3. Aynı soru, farklı alışveriş dünyaları

### Bazen iki ortam aynı cevabı buluyor

Doğa yürüyüşü için havalandırmalı ve yağmura dayanıklı çanta aradığımızda, altı yanıtın tamamında Quechua önerildi. MH500 25L her iki ortamın üç yanıtında da yer aldı. Marka düzeyinde tam örtüşme oluştu; model düzeyinde ise %57,4 ortalama örtüşme vardı.

Fiyat-performans senaryosunda da Quechua NH Escape 500 23L ve Eastpak Padded Pak'r 24L altı yanıtın tamamında önerildi. Premium şehir çantası arayışında her iki ortam da üç kez Thule Subterra 2 21L'yi ilk sırada listeledi. Bunlar API'nin gerçek uygulamada da öne çıkan bazı ürünleri yakalayabildiğine ilişkin doğrudan gözlemler.

### İlk testte karşılaştığımız fark

İlk, keşif amaçlı günlük ulaşım testinde ise bunun tersiyle karşılaştık. Gerçek uygulamanın ilk yanıtı Decathlon Commute 500 23L'yi ilk sırada sunarken API'nin üç yanıtında da Lenovo B210 ilk sıradaydı. Decathlon ekosistemindeki farklı ürünlerin gerçek uygulamada önerilmesiyle API'deki öneri setinin ayrışması, bu araştırmanın çıkış sorusunu somutlaştırdı. İlk test farklı API ayarlarıyla yapıldığı için bu örneği ana sayısal karşılaştırmaya dahil etmedik.

### Bazen marka aynı, önerilen ürün farklı

Ofise takım elbiseyle gidilebilecek bir laptop çantası arayan kullanıcı için Samsonite iki ortamın da üç yanıtında bulunuyordu. Marka görünürlüğüne bakılsaydı sonuç mükemmel görünebilirdi.

| Önerilen model | ChatGPT uygulaması | API |
|---|---:|---:|
| Samsonite Network 3 | 2/3 | 0/3 |
| Samsonite Guard IT 3.0 | 2/3 | 3/3 |

Network 3, gerçek uygulamada iki kez ilk sırada yer aldı; API'de hiç önerilmedi. Guard IT 3.0 ise API'nin üç koşusunda da görünürdü. Bir şirketin yüzlerce veya binlerce ürününün performansını izlemek istiyorsak, markanın görünmesi tek başına yeterli bilgi değil.

### Bazen rakipler bile değişiyor

Moda ve estetik senaryosunda Matraş ve Derimod gerçek ChatGPT'nin üç yanıtında da önerildi. API ikisini de yalnızca birer kez önerdi. Buna karşılık Gaston Luga iki API yanıtında yer aldı, gerçek uygulamada ise bu senaryo için hiç görünmedi.

Seyahat senaryosunda iki ortam da Cabin Max'i sürekli önerirken, alternatif markalarda ayrıştı:

| Marka | ChatGPT uygulaması | API |
|---|---:|---:|
| Cabin Max | 3/3 | 3/3 |
| CabinZero | 3/3 | 1/3 |
| Quechua | 0/3 | 3/3 |

Bir e-ticaret yöneticisine sunulan rekabet raporu, seçilen ölçüm yöntemine bağlı olarak değişebilirdi. Burada bahsedilen markalar örneklerdir; araştırma kapsamında bu şirketlerle iş birliği veya satış etkisi ölçümü yapılmadı.

### Bazen tek bir ortak marka bile yok

Geri dönüştürülmüş malzemelerden üretilen modern sırt çantası sorusunda şu sonuçları aldık:

| Gerçek ChatGPT uygulaması | OpenAI Responses API |
|---|---|
| 1. yanıt: Samsonite, Loadingbag | 1. yanıt: Adidas |
| 2. yanıt: Ucon Acrobatics, Lefrik | 2. yanıt: Herschel |
| 3. yanıt: Gaston Luga | 3. yanıt: Herschel |

İki ortam arasında ortak marka veya model yok. Ancak daha önemli bir ayrıntı var: gerçek ChatGPT de kendi üç tekrarında birbirinden tamamen farklı markalar önerdi. Dolayısıyla buradan doğrudan “API başarısız” sonucu çıkaramayız. Üç yanıtın, özellikle bu kadar açık uçlu bir ihtiyaçta, gerçek öneri çeşitliliğini yakalamak için yetersiz kalabileceğini de hesaba katmalıyız.

### Bütün senaryolar birlikte nasıl görünüyor?

| Alışveriş senaryosu | Marka örtüşmesi | Ürün modeli örtüşmesi |
|---|---:|---:|
| Günlük ulaşım (keşif testi) | %24,4 | %14,4 |
| Profesyonel kullanım | %38,5 | %13,9 |
| Üniversite | %38,9 | %16,5 |
| Seyahat | %37,0 | %23,3 |
| Doğa yürüyüşü | %100,0 | %57,4 |
| Moda ve estetik | %24,9 | %7,4 |
| Fiyat-performans | %59,3 | %35,1 |
| Güvenlik | %38,9 | %14,2 |
| Sürdürülebilirlik | %0,0 | %0,0 |
| Premium segment | %62,8 | %37,9 |
| **Ana karşılaştırma ortalaması** | **%44,5** | **%22,9** |

Örtüşme her senaryoda üç uygulama yanıtı ile üç API yanıtının dokuz olası eşleşmesinin ortalamasıdır. Her senaryo genel ortalamada eşit ağırlığa sahiptir. Keşif testi genel ortalamaya dahil edilmedi. Detaylı hesaplar ve tüm öneri listeleri [teknik ekte](METHODOLOGY.md) yer alıyor.

## 4. Bu fark bir e-ticaret şirketi için ne anlama geliyor?

Asıl mesele yalnızca iki yanıtın birbirine ne kadar benzediği değil, **bir markanın belirli bir ihtiyaca ilişkin görünürlüğünün ne kadar farklı raporlandığı.**

Ana karşılaştırmada, her senaryo içinde en az bir ortamda önerilmiş 63 farklı senaryo–marka eşleşmesi vardı. Aynı marka farklı senaryolarda görünürse ayrı bir eşleşme olarak sayıldı.

| Gözlenen durum | Eşleşme sayısı |
|---|---:|
| Yalnızca gerçek ChatGPT'de önerildi | 21 |
| Her iki ortamda da önerildi | 25 |
| Yalnızca API'de önerildi | 17 |
| **Toplam** | **63** |

Bu 63 eşleşmenin 38'i yalnızca bir ortamda görüldü. Üçer tekrardan hesaplanan önerilme sıklıkları arasındaki ortalama mutlak fark 33,3 yüzde puanıydı. Bu değer, bütün markaların veya gerçek kullanıcıların genel hata oranı değildir; yalnızca gözlemlediğimiz senaryo–marka eşleşmelerini tanımlar. Her iki ortamda da hiç önerilmeyen markalar bu hesapta yoktur.

Güvenlik senaryosunu ele alalım:

| Marka | ChatGPT uygulaması | API | API ile ölçersek ne olurdu? |
|---|---:|---:|---|
| XD Design | 3/3 | 3/3 | Benzer görünürlük |
| Mark Ryden | 2/3 | 0/3 | Gözlenen görünürlük eksik raporlanırdı |
| Samsonite | 0/3 | 3/3 | Gözlenen görünürlük fazla raporlanırdı |

Burada tek başına API'ye dayanarak bir marka için “hiç görünür değilsiniz”, bir rakibi için ise “her aramada karşınıza çıkıyor” denilebilirdi. Oysa uygulamada kaydedilen yanıtlar bu senaryo için başka bir tablo gösteriyor.

Ayrıca API'nin üç güvenlik yanıtındaki marka benzerliği kendi içinde %77,8 iken uygulama ile benzerliği %38,9. Yani istikrarlı bir ölçüm, hedeflenen deneyimi temsil ettiğini garanti etmiyor. Bütün ana senaryolarda gerçek ChatGPT'nin kendi tekrarları arasındaki marka benzerliği ortalama %54,3, API'ninki %54,7. Bu doğal değişkenlik, %44,5 ortamlar arası benzerliği yorumlamak için önemli bir referans; ancak örneklem farkların istatistiksel anlamlılığını göstermek için yeterli değil.

## 5. Bir ürünün önerilmesi, satın alınabilir olması demek değil

Gerçek ChatGPT ekranında ürün görselleri, fiyat, mağaza etiketi, bazı değerlendirme bilgileri ve ürün inceleme bağlantıları görüyoruz. API yanıtları ise ürünleri metinsel listeler ve URL atıfları halinde sunuyor. Testte API'nin gerçek uygulamadaki ürün kartlarının aynısını ürettiğini görmedik.

Bu fark yalnızca görsel değil. Bir ürünün marka adı geçebilir fakat satış noktası belirsiz olabilir; fiyat karşılaştırma sitesi gösterilebilir ama gerçek satıcıya doğrudan gidilemeyebilir. Ürün önerilmiş olsa bile stokta olmayabilir.

| Gözlenen örnek | Ticari açıdan anlamı |
|---|---|
| Günlük ulaşım: ChatGPT Lenovo B210 Eco için 770 TL, API B210 için 499 TL gösterdi. | Aynı ilan veya SKU olmadığı için fiyat farkının hata olup olmadığı bilinmiyor. |
| Günlük ulaşım: API D’VERS 5 bölmeli çantayı önerirken Lenovo B210'a ait Trendyol bağlantısını verdi. | Öneri ile gösterilen ürün bağlantısı birbirine uymuyor. |
| Ofis: API, stokta görünmediğini belirttiği Samsonite Guardit Classy'yi önerdi. | Görünürlük, anlık satın alınabilirlik anlamına gelmiyor. |
| Ofis: Bazı Thule ve Lenovo önerileri Vatan Bilgisayar'ın kategori sayfasına atıf yaptı. | Kategoriye ulaşmak, doğru ürün ilanına ulaşmakla aynı değil. |
| Moda: API Coccinelle ürününü önerip Vakko'ya yönlendirdi. | Ürün markası ile satış yapan mağaza ayrı ayrı izlenmeli. |
| Sürdürülebilirlik ve premium: Bazı Herschel ve Fjällräven önerilerinde fiyat veya stok doğrulanamadı. | Bir ürünün keşfedilmesi ticari doğrulamayı tamamlamıyor. |

Akakçe ve Cimri gibi fiyat karşılaştırma hizmetleri, bir markanın resmi mağazası, bağımsız perakendeci ve pazaryeri aynı ticari kanal türü değildir. Bir markanın ürününü tavsiye etmekle müşteriyi o markanın kendi sitesine yönlendirmek de farklı sonuçlardır.

Bu pilotta gerçek mağaza sayfaları eşzamanlı olarak arşivlenmedi; SKU, fiyat, stok ve ödeme adımı sistematik olarak doğrulanmadı. Ekran görüntüleri bütün bağlantı hedeflerini göstermediğinden iki ortamın satış kanalı veya kaynak alan adı örtüşmesi için güvenilir genel bir yüzde hesaplamadık. Örnekler, ölçülebilir ticari doğrulama ihtiyacını gösteriyor; fiyat veya stok doğruluk oranını değil.

## 6. API'nin içinde görebildiğimiz şey: Arama izleri

OpenAI Responses API'nin önemli avantajlarından biri, bu çalışmada yalnızca nihai yanıtı değil, web aracının raporladığı arama sorgularını, kaynak URL'lerini ve son yanıttaki atıfları da inceleyebilmemizdi.

Kullanıcının güvenli sırt çantası sorusunda hiçbir marka yoktu. Buna rağmen API'nin ilk koşudaki arama kaydında şu iki sorgu bulunuyor (ham JSON'dan):

```text
Türkiye hırsızlığa karşı sırt çantası laptop XD Design Bobby Hero Pacsafe Metrosafe fiyat Türkiye 2026
Türkiye anti theft laptop sırt çantası Samsonite Securipak 2.0 Lenovo B210 güvenlik fiyat XD Design Bobby
```

Model, açık uçlu bir ihtiyacı daha belirgin marka ve ürün aramalarına dönüştürdü. Sonraki aramalarda üretici sitesi, güvenlik özellikleri ve spesifik modeller de kullanıldı. Seyahat senaryosunda ise uçak bagaj kuralları için havayolu kaynakları araştırıldı.

Bir markanın görünürlüğü bu kayıtlar üzerinden üç ayrı gözlem olarak incelenebilir: marka sorguda anılıyor mu, ilgili kaynak URL'si raporlanıyor mu, ürün nihai öneriye giriyor mu?

| Marka / senaryo | Arama sorgusunda | Kaynakta | Nihai API önerisinde |
|---|---|---|---|
| Mark Ryden / güvenlik | 0/3 | Açık marka adı içeren URL yok | 0/3 |
| Lefrik / sürdürülebilirlik | 3/3 | Açık marka adı içeren URL yok | 0/3 |
| Samsonite / sürdürülebilirlik | İkinci koşuda var | Resmi ürün sayfaları var | İkinci koşuda yok |

Bu üç örnek farklı araştırma soruları doğuruyor. Bir marka kaydedilen sorgularda hiç yer almamış olabilir; sorguda aranmasına rağmen açık bir URL ile görünmeyebilir; ilgili ürün sayfaları raporlansa bile öneriye dönüşmeyebilir. Bunlar **gözlem desenleridir, kanıtlanmış elenme nedenleri değildir.** Modelin hangi kaynağı ne kadar değerlendirdiğini, iç sıralamasını veya gerçek ChatGPT'nin aynı arama adımlarını kullanıp kullanmadığını bilmiyoruz.

Aynı nedenle, katalogda kesinlikle uygun ürün olduğu halde bir markanın önerilmediği önermesini bu veriyle sistematik olarak doğrulayamıyoruz. Markaların tam kataloglarını ve niyetle eşleşen bütün SKU'ları bağımsız olarak incelemedik.

### Kaynak çeşitliliği

API yalnızca markaların resmi sitelerine başvurmadı. Ürün detayları, mağaza kategori sayfaları, pazaryerleri, fiyat karşılaştırma siteleri, teknik PDF'ler, video, forum ve editoryal rehberler kayıtlarda yer aldı. Ancak bulunan kaynakların tamamı nihai cevaba atıf olarak taşınmadı.

| Kaynak alan adı | Kaynak listesinde (27 API yanıtı) | Nihai atıfta (27 API yanıtı) |
|---|---:|---:|
| YouTube | 26 | 1 |
| Akakçe | 15 | 10 |
| Trendyol | 15 | 8 |
| Decathlon | 13 | 11 |
| Samsonite | 12 | 5 |
| Vatan Bilgisayar | 8 | 4 |
| Reddit | 8 | 0 |
| T3 | 8 | 0 |

Örneğin Reddit sekiz API yanıtının kaynak kayıtlarında vardı fakat hiçbirinde nihai URL atfı olarak görünmedi. Bu, Reddit'in karara hiç etki etmediği anlamına gelmez. Kaynak listesi ve atıf sayısı bir sitenin arama otoritesi, güvenilirliği veya sıralama ağırlığı değildir. Bir atfın varlığı da ilgili ticari iddiayı doğruladığını tek başına göstermez.

## 7. Geliştiriciler için: Responses API ile çalışırken ne öğrendik?

30 API isteğinin tamamı başarıyla tamamlandı. Ana karşılaştırmadaki 27 istek, bir alışveriş sorusunun kaç farklı arama ve ne kadar işlem yükü üretebildiğine ilişkin bir başlangıç ölçümü sundu.

| Teknik ölçüm | Ana karşılaştırma (27 API isteği) |
|---|---:|
| Girdi token'ı (input) | 411.578 |
| Önbellekten karşılanan girdi (input toplamının içinde) | 109.824 |
| Çıktı token'ı (output) | 37.087 |
| Toplam token | 448.665 |
| Ortalama kayıtlı yanıt süresi | 13,95 saniye |
| Web arama işlemi | 45 |
| Diğer web aracı işlemleri | 2 |
| Oluşturulan arama sorgusu | 114 |
| Nihai URL atıf anotasyonu | 128 |

Kısa bir alışveriş sorusu, ortalama 4,22 farklı arama sorgusuna ve 16.617 toplam token kullanımına karşılık geldi. Bu token sayısı API'nin raporladığı toplam girdi/çıktıdır, yalnızca kullanıcının yazdığı cümle değil. Arama bağlamının ve sunucu tarafındaki eklerin tam ayrıştırması elimizde yok.

Bu araştırmada kaydedilen ilk API modeli `gpt-6.2-astra`, diğer testlerde kullanılan model ise `chat-latest` idi. Diğer ayarlardan bazıları da birlikte değiştiği için süre ve çıktı biçimi farklılıklarının hangi parametreye ait olduğunu izole edemedik. Her iki konfigürasyonda `reasoning.effort` orta düzeydeydi; özel `instructions` alanı boştu, web araması zorunluydu ve yaklaşık konum İstanbul olarak kayıtlıydı. Web araması olmayan çağrı, farklı reasoning seviyeleri veya özel talimatlı çağrı ile kontrollü karşılaştırma yapılmadı.

Bu ayrım önemli: geliştirici API'ye daha fazla marka bulması, fiyatı ve stoğu doğrulaması, yalnızca geçerli ürün bağlantısı vermesi gibi talimatlar ekleyerek kendi alışveriş asistanının davranışını değiştirebilir. Ancak bu, otomatik olarak gerçek ChatGPT'ye daha çok benzediği anlamına gelmez. Böyle bir iyileştirme ayrıca ölçülmelidir.

Maliyet açısından gerçek fatura ve geçerli tarife kaydı olmadığı için dolar cinsinden harcama açıklamıyoruz. Gözlenen kullanım doğrusal ölçeklenirse 100 farklı alışveriş sorusunu üçer kez çalıştırmak yaklaşık 500 arama işlemi ve 5 milyon toplam token gerektirir; 1.000 soru için üçer tekrar yaklaşık 5.000 arama işlemi ve 50 milyon toplam token. Bu yalnızca kapasite projeksiyonudur. Önbellek oranı, farklı niyetler, model ve tarife sonucu değiştirebilir. Uygulama tarafının süre ve maliyeti ölçülmediği için API'nin ne kadar daha hızlı veya ucuz olduğu da hesaplanamaz.

Tam API çağrı örneği, parametre karşılaştırması, her senaryonun token/süre tablosu, sorgu ve kaynak yapısı, maliyet formülü ve hesaplamanın yeniden üretilmesi [teknik ekte](METHODOLOGY.md) yer alıyor.

## 8. Agentic Commerce açısından çıkarımlar

Alışverişe ilişkin yapay zekâ görünürlüğü yalnızca bir marka adının geçmesi veya bir sitenin kaynak olarak gösterilmesiyle açıklanamayabilir. Bu araştırmada, doğal dilde bir ihtiyacın belirli marka ve ürünlere, ardından ticari bir yönlendirmeye nasıl dönüştüğünün gözlenebilen kısımlarına odaklandık.

| Aşama | E-ticaret açısından soru | Bu pilot ne gösteriyor? |
|---|---|---|
| Keşif | Markam ve ürünlerim öneriliyor mu? | Yanıtlar üzerinden gözlemlenebilir; ortamlar arasında değişebilir. |
| Ürün seçimi | İhtiyaca hangi modelim öneriliyor? | Marka eşleşse bile model farklı olabilir. |
| Kanıt | Hangi kaynak ve özelliklerle tanıtılıyorum? | API'de sorgu, kaynak ve atıflar kısmen incelenebilir. |
| Ticari yönlendirme | Müşteri hangi mağazaya gönderiliyor? | Görünen mağaza etiketi ve bazı URL'ler kaydedilebilir; kapsam eksik. |
| Ticari doğrulama | Ürün doğru mu, fiyat ve stok güncel mi? | Sistematik biçimde test edilmedi. |
| İşlem | Müşteri ürünü alabiliyor mu? | Sepet, ödeme, teslimat ve dönüşüm kapsam dışı. |

Bu bakış açısı SEO ve GEO çalışmalarına alternatif veya üstün bir yöntemi kanıtlamıyor. Bu pilotun farklı odağı, **alışveriş niyeti ile önerilen somut ürün ve ticari yönlendirme arasındaki ilişki.**

E-ticaret ekipleri için çıkarım, tek bir genel görünürlük skorunun arkasında farklı müşteri ihtiyaçları ve farklı ürünler olabileceği. Yapay zekâ alışveriş altyapısı geliştiren ekipler için ise önerinin kaynakla desteklenmesini, doğru ürünün eşleştirilmesini ve gerçek satış noktasına yönlendirilmesini ayrı değerlendirmek önemli.

Commerce Readiness açısından aldığımız ürün kararı da bu nedenle sınırlı: gerçek ChatGPT gözlemleri ile web aramalı API ölçümlerini birbirinin yerine koymamak; API'nin sorgu ve kaynak izlerini kendi ortamındaki teşhis sinyali olarak kullanmak. Önce ölçümün hangi iddiayı desteklediğini doğrulamak, ardından bunu ürünleştirmek. Daha önce geliştirdiğimiz sentetik alışveriş ajanı veya katalog arama altyapısı bu pilotun veri setine dahil edilmedi; gerekli olup olmadıkları da bu araştırmayla kanıtlanmadı.

## 9. Bu araştırma neyi kanıtlamıyor, sırada ne var?

60 yanıt kapsamlı bir doğrulama çalışması değil, bir pilot. Araştırma tek kategoriye, Türkiye pazarına, Türkçe sorulara ve iki günlük gözlem penceresine dayanıyor. Her sorunun her ortamda yalnızca üç tekrarı var. Uygulamanın kesin model sürümünü ve iç arama izini bilmiyoruz; API'nin görünen model adı da zaman içinde farklı bir sürüme işaret edebilir. Ekran görüntüleri bazı ürün kodlarını ve link hedeflerini içermiyor. Model isimlerinin kodlanması manuel yapıldı ve bağımsız ikinci değerlendirici tarafından doğrulanmadı.

Dolayısıyla bu sonuçlardan OpenAI'ın iç algoritması, belirli markaların neden önerilmediği, ürün feed'lerinin veya SEO çalışmalarının nedensel etkisi, bütün kategorilerde API'nin performansı, fiyat/stok doğruluğu ya da gelir etkisi hakkında kesin sonuç çıkarmıyoruz. Kullanıcıların gerçek alışveriş sorularının dağılımını ve önerilerin tıklanma oranını da ölçmedik.

Bir sonraki araştırmada önce daha fazla tekrar ve niyetle sonuçları doğrulamak; ardından model, arama seçimi, konum ve talimat ayarlarını tek tek değiştirerek etkilerini ayrıştırmak mantıklı. Ticari doğrulama için izin verilen yöntemlerle ürün bağlantıları ve zaman damgalı mağaza bilgileri kaydedilmeli. Diğer kategoriler ve Gemini/Copilot gibi ekosistemler ayrı karşılaştırmalar gerektiriyor. Bunlar henüz yürütülmüş çalışmalar değil.

## Sonuç

Yapay zekâ üzerinden alışverişte görünür olmayı ölçmek için önce hangi deneyimi ölçtüğümüzü bilmemiz gerekiyor. Bu pilotta web aramalı API ile gerçek ChatGPT zaman zaman aynı markaları ve ürünleri önerdi; zaman zaman tamamen farklı seçenekler ortaya çıkardı. API'nin gözlemlenebilir arama izleri araştırma için faydalı olsa da gerçek tüketici uygulamasının iç karar mekanizmasını göstermiyor.

Bu nedenle asıl soru, bir API ile otomatik ölçüm yapıp yapamayacağımız değil; **otomatik ölçümün, müşterimize hakkında konuştuğumuz gerçek alışveriş deneyimini ne ölçüde temsil ettiği.**

---

## Araştırma verileri ve teknik ek

- [Metodoloji ve Kodlama Kuralları](METHODOLOGY.md) — tam prompt'lar, konfigürasyonlar, formüller, koşu bazlı marka kümeleri, ayrıntılı teknik bulgular ve depo yapısı.
- [Öneri veri seti](data/derived/shopping-visibility-coded-recommendations.csv) — 60 yanıtın manuel marka/model kodlamaları.
- [API metrikleri](data/derived/shopping-visibility-api-metrics.csv) — 30 isteğin teknik verileri.
- [Hesaplama betiği](scripts/calculate_overlap.py) — kaydedilen öneri kümelerinden örtüşme metriklerini yeniden üretir.

Ham ekran görüntüleri ve API yanıtları bu yayın paketinde bulunmuyor. Yayın öncesi kişisel bilgiler, erişim parametreleri ve üçüncü taraf içeriklerin kullanım hakları bakımından incelenmeleri gerekiyor. Mevcut paket, türetilmiş veriler üzerinden hesapları tekrarlamayı sağlar; ham kaynakların bağımsız denetimi için ayrıca uygun şekilde hazırlanmış kayıtların yayımlanması gerekir.

**Veri kaynağı:** Yalnızca 2–3 Aralık 2026'da bu deney kapsamında kaydedilen 30 ChatGPT uygulaması ekran görüntüsü, 30 Responses API yanıtı ve ilgili console kayıtları. Yeni web araması, fiyat/stok doğrulaması veya model çağrısı yapılmadı. Marka, platform ve satış kanalı isimleri gözlemlenen yanıtları tanımlamak amacıyla kullanıldı.
