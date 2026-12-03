# ChatGPT hangi sırt çantasını öneriyor? Aynı soruyu bir de API’ye sorduk

Bir müşteri ChatGPT’ye “Toplu taşımada laptopumu güvenle taşıyabileceğim bir sırt çantası önerir misin?” diye soruyor. Bir çanta markasının e-ticaret ekibi için doğal soru şu: Müşterinin önüne bizim ürünlerimiz mi çıkıyor, rakiplerimizinkiler mi? Bunu düzenli takip etmek için aynı soruyu yazılımla tekrar tekrar sormak mümkün. OpenAI’ın **Responses API** adlı hizmeti bunu sağlıyor. Peki yazılımın aldığı yanıt, müşterinin ekranında gördüklerini ne kadar yansıtıyor?

2–3 Aralık 2026’da Türkiye’den sırt çantası almak isteyen birinin karşılaşabileceği **10 alışveriş senaryosunu** denedik. Her soruyu hem gerçek ChatGPT uygulamasında (son kullanıcının gördüğü ekran) hem de web’de arama yapabilen API ile üçer kez sorduk. Toplam 30 ekran görüntüsünü ve 30 API yanıtını inceledik.

**Aynı ayarlarla denediğimiz dokuz senaryoda markaların yarıdan azı ortaktı (%44,5). Belirli ürün modellerine indiğimizde örtüşme %23,5’e düştü.** Bunlar yanıt çiftlerindeki ortak önerilerin ortalama payı. Toplu taşıma sorusunda bu farkın bir marka için ne anlama geldiği görüldü: Mark Ryden uygulamadaki üç ekranın ikisinde önerildi, API’nin üç yanıtında da görünmedi. Yalnızca API’yi izleyen bir ekip, bu iki öneriyi kaçıracaktı.

## Aynı soruyu sorunca listeler ne kadar benziyor?

| Alışveriş senaryosu | Ortak markaların payı | Ortak modellerin payı |
| --- | ---: | ---: |
| Takım elbiseyle kullanılacak laptop çantası | %38,5 | %13,9 |
| Üniversite için dayanıklı, bütçeye uygun çanta | %38,9 | %16,5 |
| Avrupa seyahatinde uçak koltuğunun altına sığacak çanta | %37,0 | %23,3 |
| Hafta sonu doğa yürüyüşü için çanta | %100,0 | %57,4 |
| Günlük kıyafetle uyumlu, sportif görünmeyen çanta | %24,9 | %9,9 |
| Sağlam fermuar ve dikiş, 2.500 TL altı | %59,3 | %32,4 |
| Toplu taşımada laptop ve hırsızlığa karşı koruma | %38,9 | %18,5 |
| Geri dönüştürülmüş malzemeden modern çanta | %0,0 | %0,0 |
| Uzun ömürlü premium şehir çantası | %62,8 | %39,2 |
| **Dokuz senaryonun ortalaması** | **%44,5** | **%23,5** |

Tablodaki yüzdeleri bir örnekle okuyalım. Toplu taşıma sorusunun ilk uygulama ekranında XD Design, Mark Ryden ve Pacsafe vardı. İlk API yanıtı XD Design, Pacsafe ve Samsonite önerdi. İki listede toplam dört farklı marka vardı ve ikisi ortaktı: bu karşılaştırmada örtüşme %50. Tabloda aynı soruya verilen üçer yanıtın bütün eşleşmelerini ortaladık. İlk denememiz olan “İstanbul’da yağmurlu havada işe gidiş” sorusunu farklı bir API modeliyle sorduğumuz için ayrı değerlendirdik.

**Doğa yürüyüşünde marka aynı, çanta seçimi farklıydı.** Altı yanıtın tamamında önerilen tek marka Quechua’ydı. Uygulama üç seferde de MH100 20L ve MH500 25L modellerini gösterdi. API’nin ilk yanıtında listenin başında Escape 500 23L vardı. Quechua’nın listede yer aldığını ölçmek kolaydı. Hangi modelinin öne çıktığını söylemek için ürün düzeyine bakmak gerekti.

**Geri dönüştürülmüş çanta sorusunda tek bir ortak marka çıkmadı.** Uygulamanın ilk yanıtında Samsonite ve Loadingbag, ikincisinde Ucon Acrobatics ve Lefrik, üçüncüsünde Gaston Luga vardı. API ise ilk seferinde Adidas, sonraki iki seferde Herschel önerdi. Burada uygulama da kendi listesini hiç tekrarlamadı. Tek bir ekran görüntüsünden “ChatGPT bu soruda şu markaları öneriyor” sonucuna varmak da aynı ölçüde yanıltıcı olabilir.

## Bir marka aramada bulunup öneri listesinin dışında kalabiliyor

Geri dönüştürülmüş çanta sorusunda API üç seferde de **Lefrik** adını içeren aramalar yaptı. Son yanıtların hiçbirinde Lefrik çanta önermedi. **Samsonite** ise bir tekrarda hem arama metninde hem de kendi sitesinden üç kaynak kaydında yer aldı. O yanıtın önerisi Herschel Little America’ydı.

Bu ayrım bir marka ekibinin sorabileceği iki farklı soruyu cevaplıyor. “API ürünlerimi ararken markamı anıyor mu?” sorusunun yanıtı arama kayıtlarında. “Müşteri ekranda ürünümü gördü mü?” sorusunun yanıtı ise uygulamanın gösterdiği listede. Kayıtlardan, bir markanın son listeye neden alınmadığını ya da OpenAI’ın sıralamayı nasıl yaptığını çıkaramıyoruz.

## Ürünü önermekten satın almaya kadar neyi doğrulayabildik?

Ofiste kullanılacak çanta sorusunda uygulama, Samsonite Network 3 için Akakçe’de 4.285 TL gösterdi. Aynı ekranda Lenovo B515’in altında Vatan Bilgisayar, Samsonite Qibyte’ın altında ise “n11 – Cimri üzerinden” yazıyordu. Bir kartta üretici markasını, fiyatı karşılaştıran hizmeti ve ürünü satan mağazayı ayrı ayrı kaydetmek gerekiyor.

İşe gidiş sorusundaki bir API yanıtı bunun nedenini gösteriyor. Yanıt önce Lenovo B210’u önerdi, ardından daha büyük laptop taşıyanlar için D’VERS’i alternatif gösterdi. **D’VERS paragrafındaki bağlantı da Lenovo B210 ilanına gidiyordu.** Geri dönüştürülmüş çanta sorusunun bir uygulama ekranında ise Hajo Medium kartında 4.235 TL, aynı yanıtın alt metninde 3.850 TL yazıyordu. Ödeme adımını gözlemlemediğimiz için hangi fiyatın geçerli olduğunu bilmiyoruz.

## Bu pilot bir e-ticaret ekibinin kararını nasıl değiştirir?

Bir markaya “ChatGPT’de görünmüyorsunuz” demeden önce hangi sorunun kaç kez sorulduğunu ve ürünün hangi ekranda arandığını belirtirdik. **Uygulamadaki görünürlüğü raporlamak için uygulamanın kendisinden örnek toplardık.** API’yi de markanın hangi aramalarda geçtiğini, hangi sitelerin kaynak gösterildiğini ve yanıtın hangi modelleri önerdiğini takip etmek için kullanırdık. Satışa yönlendirmeyi ölçmek için bunlara hedef sayfadaki model, satıcı, fiyat ve stok kontrolünü eklerdik.

Bu sonuçlar iki güne, tek ürün kategorisine ve Türkçe sorulara dayanıyor. Her ortamda üç tekrar, yanıtların değişebildiğini görmemizi sağladı. Bir sonraki deneyde aynı soruları farklı gün ve saatlerde tekrarlamak ve karttaki ürünle mağazadaki ürünü aynı anda karşılaştırmak, hem görünürlüğün ne kadar kalıcı olduğunu hem de müşterinin önerilen ürünü satın alıp alamadığını sınamayı sağlar.

## Metodoloji ve Kodlama Kuralları

On senaryonun tamamı, marka ve model eşleştirme kararları, örtüşme formülleri, model ayarları, arama ve atıf kayıtları, token tüketimi, yanıt süreleri ve tabloları yeniden üretme adımları teknik ekte yer alıyor. [Teknik eki oku](METHODOLOGY.md) · [Tekrar bazında veriyi incele](data/runs.json) · [Rapor, veri ve betikleri birlikte indir](Commerce-Readiness-Experiment-01.zip)
