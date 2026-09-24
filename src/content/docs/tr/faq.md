---
title: "SSS"
description: "En sık sorulan Fluxa sorularının yanıtları."
section: reference
icon: "help-circle"
order: 7
badges: ["Yanıtlar"]
---

:::faq[Fluxa ücretsiz mi?]
Evet. Fluxa'yı indirmek ve kullanmak tamamen ücretsizdir. Bağlayabileceğiniz Trakt, MyAnimeList, Simkl ve Nuvio gibi üçüncü taraf servislerin kendi hesapları ve ücretleri olabilir; Fluxa'nın aboneliği veya ücretli özelliği yoktur.
:::

:::faq[Fluxa yasal mı?]
Fluxa kendi başına yasal ve açık kaynaklı bir uygulamadır. Herhangi bir içeriği barındırmaz veya sağlamaz. Ne izleyebileceğiniz tamamen kurduğunuz addon'lara bağlıdır. Addon geliştiricilerinin sunduğu içerikten Fluxa sorumlu değildir; kullandığınız addon'lardan ve eriştiğiniz içerikten siz sorumlusunuz.
:::

:::faq[Hesap oluşturmam gerekiyor mu?]
Hayır. Fluxa herhangi bir hesap olmadan tamamen çalışır. Trakt, MAL, Simkl ve Nuvio isteğe bağlı üçüncü taraf servislerdir. Hiçbirine bağlanmadan içerik oynatabilir, kütüphane ve koleksiyon oluşturabilir, profil kullanabilirsiniz.
:::

:::faq[Uygulamayı kurduktan sonra ana ekran neden boş?]
Fluxa hazır içerikle gelmez; önce bir addon kurmanız gerekir. **Ayarlar → Addon'lar** bölümüne gidip bir addon bağlantısı yapıştırın. Ana ekran kısa süre içinde dolar. Ayrıntılar için [Başlarken](/docs/getting-started) rehberine bakın.
:::

:::faq[Addon bağlantılarını nerede bulabilirim?]
Fluxa, Stremio ile aynı addon biçimini kullanır. “Stremio addon list” araması yaptığınızda topluluk tarafından hazırlanan listeler bulabilirsiniz. Her addon'un Fluxa'ya yapıştıracağınız ve `/manifest.json` ile biten bir bağlantısı vardır.
:::

:::faq[Katalog addon'u ile akış addon'u arasındaki fark nedir?]
Katalog addon'ları ana ekranınızı ve arama sonuçlarını dolduran film ve dizi listelerini sağlar. Akış addon'ları Oynat'a bastığınızda gerçek video kaynaklarını sağlar. Birçok addon ikisini birden yapar; içerik izlemek için en az bir akış addon'u gerekir.
:::

:::faq[Oynatma başlamadan önce neden uzun süre “Trying…” yazıyor?]
Fluxa, akış kaynakları için addon'larınıza istek gönderiyor. Süre addon'ların yanıt hızına bağlıdır. Bazı addon'lar yavaş veya çevrim dışıysa bekleme uzar. **Ayarlar → Addon'lar** bölümünden kullanmadığınız addon'ları kapatmak bu süreyi azaltabilir.
:::

:::faq[Video kalitesi neden düşük?]
**Manual** kaynak seçiminde listeden daha yüksek kaliteli bir kaynak seçebilirsiniz. **Auto** modunda **Regex** seçip `1080p` gibi bir desen girin; Fluxa adı buna uyan kaynakları öne alır. Bu seçenekler **Ayarlar → Oynatma → Stream Source Selection** bölümündedir.
:::

:::faq[Harici bir video oynatıcı kullanabilir miyim?]
Evet. **Ayarlar → Oynatma → Default Player** bölümünden harici bir uygulama seçin. Oynat'a bastığınızda Fluxa akış bağlantısını seçtiğiniz uygulamaya gönderir.
:::

:::faq[Fluxa'yı anime için nasıl ayarlarım?]
Başlıkları keşfetmek için bir anime katalog addon'u ve kaynak sağlamak için en az bir akış addon'u kurun. İzlediklerinizi takip etmek için **Ayarlar → Hesap** bölümünden MyAnimeList veya Simkl'i bağlayın. **Ayarlar → Oynatma** içindeki **Skip Recap** seçeneği de anime için kullanışlıdır.
:::

:::faq[Neden oyuncu fotoğraflarını veya fragmanları göremiyorum?]
Oyuncu fotoğrafları ve fragmanlar metadata addon'larından gelebilir. Kurulu addon'lar bunları sağlamıyorsa **Ayarlar → Metadata** bölümüne ücretsiz bir TMDB API anahtarı ekleyin. Anahtarı [themoviedb.org](https://www.themoviedb.org/settings/api) üzerinden alabilirsiniz.
:::

:::faq[Trakt veya MAL izleme geçmişimi Fluxa'ya aktarabilir miyim?]
Evet. Trakt veya MyAnimeList'i ilk bağladığınızda mevcut izleme geçmişiniz otomatik olarak Fluxa Kütüphanesi'ne aktarılır.
:::

:::faq[Fluxa'yı nasıl güncellerim?]
**Ayarlar → Genel → Check for updates** bölümüne gidin. Uygulama sürümünüzü gösterir ve en yeni sürümü otomatik olarak indirir. İsterseniz sürümler sayfasından manuel olarak da indirebilirsiniz.
:::

:::faq[İçerikleri indirip çevrim dışı izleyebilir miyim?]
Hayır. Fluxa çevrim dışı indirmeyi desteklemez; içerikler çevrim içi kaynaklardan canlı oynatılır. Oynatma sırasında bazı veriler önbelleğe alınabilir ancak içeriği daha sonra izlemek üzere kaydedemezsiniz.
:::

:::faq[Fluxa hangi video biçimlerini destekler?]
Fluxa video oynatmak için mpv kullanır. MKV, MP4, AVI, H.264, H.265/HEVC, AV1 ve daha birçok biçim desteklenir. Bir video mpv'de oynuyorsa Fluxa'da da oynar.
:::

:::faq[Fluxa ile VPN kullanabilir miyim?]
Evet, VPN'ler Fluxa ile normal şekilde çalışır. VPN, bazı addon'ların ve kaynakların hızını veya erişilebilirliğini etkileyebilir ancak uygulamanın kendisi VPN açıkken çalışır.
:::

:::faq[Klavye kısayolları nasıl çalışır?]
Oynatıcıda Space oynatır veya duraklatır, sol ve sağ oklar ileri/geri sarar, yukarı ve aşağı oklar sesi değiştirir, F tam ekranı açar. Ok tuşlarının atlama miktarı **Ayarlar → Oynatma → Skip Amount** bölümünden değiştirilebilir.
:::

:::faq[İzlerken altyazı veya ses dilini değiştirebilir miyim?]
Evet. Oynatıcı araç çubuğundaki altyazı ve ses menüleri her zaman kullanılabilir. Oynatmayı duraklatmadan parça değiştirebilir veya altyazıyı kapatabilirsiniz.
:::

:::faq[Bazı dizilerde bölüm numaraları neden yanlış?]
Farklı addon'lar özellikle bölünmüş sezonlu animelerde farklı bölüm numaralandırmaları kullanabilir. Sayılar eşleşmiyorsa başka bir akış addon'u deneyin; katalog addon'u ile akış addon'u farklı yöntemler kullanıyor olabilir.
:::

:::faq[Nuvio nedir, kullanmam gerekiyor mu?]
Nuvio, Fluxa'nın parçası olmayan isteğe bağlı üçüncü taraf bir eşitleme servisidir. Masaüstü ve Android arasında kütüphanenizi, izleme ilerlemenizi ve ayarlarınızı eşitleyebilir. Tek cihaz kullanıyorsanız veya cihazları ayrı ayarlamak sorun değilse Nuvio'ya ihtiyacınız yoktur.
:::

:::faq[Aynı bilgisayarda birden fazla kişi Fluxa kullanabilir mi?]
Evet. Her biri ayrı kütüphane, addon listesi ve hesaplara sahip beş profile kadar oluşturabilirsiniz. Bir profili PIN ile koruyabilirsiniz.
:::

:::faq[Her profilin ayarları ve addon'ları farklı olabilir mi?]
Evet. Her profil bağımsızdır; addon'ları, görünüm ayarları, hesapları ve kütüphanesi ayrıdır. İsterseniz ikinci bir profilin ana profilinizin addon listesini paylaşmasını sağlayabilirsiniz.
:::

:::faq[Verilerimi yeni bir cihaza nasıl taşırım?]
Nuvio eşitlemesini kullanıyorsanız yeni cihazda oturum açmanız yeterlidir. Nuvio olmadan koleksiyonlarınızı dosya olarak dışa aktarıp yeni cihazda içe aktarabilirsiniz. Trakt veya MAL'ı yeniden bağlayarak izleme geçmişinizi geri getirebilirsiniz.
:::

:::faq[Fluxa verilerimi nerede saklar?]
Veriler işletim sisteminin standart uygulama veri klasöründe saklanır:

Windows: `%APPDATA%\fluxa-desktop`

macOS: `~/Library/Application Support/fluxa-desktop`

Linux: `~/.local/share/fluxa-desktop`
:::

:::faq[Fluxa'yı internet bağlantısı olmadan kullanabilir miyim?]
Uygulama çevrim dışı açılır; kayıtlı kütüphanenizi ve koleksiyonlarınızı okuyabilirsiniz. Ancak izlemek için bağlantı gerekir. Akışlar çevrim içi kaynaklardan gelir ve kataloglar addon'lardan canlı alınır.
:::

:::faq[Fluxa Desktop ile Fluxa Android arasındaki fark nedir?]
İkisi farklı platformlara uyarlanmış aynı uygulamadır. Özellikler, addon desteği ve eşitleme aynıdır. Nuvio veya aynı takip hesaplarını bağlarsanız izleme ilerlemesi ve kütüphane iki platform arasında eşitlenebilir.
:::

:::faq[Bir sorunu nasıl bildirir veya öneri gönderirim?]
[GitHub'da bir issue açın](https://github.com/FluxaMedia/fluxa-desktop/issues). İşletim sisteminizi, Fluxa sürümünüzü (**Ayarlar → Advanced → Version**) ve sorunun açık açıklamasını ekleyin. Oynatma sorunlarında hangi addon'u ve kaynağı kullandığınızı yazmanız çok yardımcı olur.
:::

:::faq[Stremio addon'larını kullanabilir miyim?]
Evet. Fluxa, Stremio addon protokolünü destekler; Stremio uyumlu manifest URL'lerini Fluxa'ya kurabilirsiniz. Addon'un yapılandırma sayfası varsa önce onu ayarlayın, ardından oluşturulan manifest URL'sini kurun.
:::

:::faq[Bazı addon'lar neden kayboluyor veya çalışmayı bırakıyor?]
Addon'lar üçüncü taraf uzak servislerdir. Çevrim dışı kalabilir, adreslerini değiştirebilir, yeni yapılandırma isteyebilir, sağlayıcı desteğini kaybedebilir veya hız sınırına takılabilirler. Fluxa yalnızca addon'un döndürdüğü yanıtı kullanabilir.
:::

:::faq[Bir profil neden diğerinden farklı içerik gösteriyor?]
Profiller ayrıdır. Her profilin addon'ları, katalog satırları, ayarları, hesapları ve kütüphane durumu farklı olabilir. Etkin profili kontrol edin; ardından **Ayarlar → Addon'lar** ve **Ayarlar → Home Catalogs** bölümlerini karşılaştırın.
:::

:::faq[Nuvio çalışmıyorsa ne olur?]
Yerel Fluxa kullanımı devam eder. Kurulu addon'lara göz atabilir ve yerel kütüphanenizi kullanabilirsiniz ancak cihazlar arası eşitleme Nuvio tekrar erişilebilir olana kadar bekleyebilir. Eşitleme yokken aynı koleksiyonu birden fazla cihazda değiştirmemeye çalışın.
:::

:::faq[Stremio'dan geçiş yapabilir miyim?]
Stremio uyumlu addon manifest URL'lerini yeniden kullanabilirsiniz. Stremio hesap verileri ayrıdır; yalnızca belirli bir Fluxa hesabı veya addon entegrasyonu içe aktarmayı destekliyorsa taşınabilir. İzleme geçmişi için Trakt, MyAnimeList veya Simkl'i kullanmak en iyi seçenektir.
:::

:::faq[Önce hangi hesabı oluşturmalıyım?]
Tek cihaz kullanıyorsanız hesapsız başlayın. Masaüstü ve Android kullanacaksanız Fluxa eşitlemesi için Nuvio hesabı oluşturun. Trakt, MyAnimeList veya Simkl'i yalnızca harici izleme takibi istiyorsanız ekleyin.
:::
