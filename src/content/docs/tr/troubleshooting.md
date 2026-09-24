---
title: "Sorun Giderme"
description: "Oynatma, addon, hesap, eşitleme ve uygulama sorunları için hızlı çözümler."
section: operations
icon: "life-buoy"
order: 3
badges: ["Sorun giderme"]
---

## Hızlı kontrol

Bir sorun yaşadığınızda önce Fluxa'nın güncel olduğundan, internet bağlantınızın çalıştığından ve kullandığınız addon'ların erişilebilir olduğundan emin olun. Ardından aynı başlık için farklı bir kaynak deneyin.

## Oynat'a bastığımda hiçbir şey olmuyor

En az bir akış addon'unun kurulu ve açık olduğunu kontrol edin. **Ayarlar → Addon'lar** bölümünde addon'un etkin olduğundan emin olun. Kaynaklar dönüyor ancak hiçbiri başlamıyorsa başka bir kaynak deneyin veya ilgili addon'un yapılandırmasını kontrol edin.

## Oynatma duruyor veya “try another source” diyor

Kaynak listesinde başka bir akış seçin. Bazı kaynaklar geçici olarak çevrim dışı olabilir veya yalnızca belirli bölgelerden çalışabilir. Sorun tüm kaynaklarda devam ediyorsa akış addon'unu kapatıp tekrar açın.

## Torrent uzun süre yükleniyor

Torrent oynatma, yeterli eş bulunana ve videonun başlangıcı indirilene kadar bekler. Kaynak uzun süre başlamazsa yeterli eş olmayabilir; başka bir kaynak veya doğrudan akış deneyin.

## Ana ekran boş

Henüz addon kurmamış olabilir veya kurulu addon'ların tümü kapalı ya da erişilemez olabilir. **Ayarlar → Addon'lar** bölümünden en az bir addon'un açık olduğunu ve **Ayarlar → Home Catalogs** bölümünde bazı satırların etkin olduğunu kontrol edin.

## Video takılıyor veya kare atlıyor

Farklı bir akış kaynağı deneyin ve internet hızınızı kontrol edin. Sorun tüm kaynaklarda varsa **Ayarlar → Buffer & Cache** bölümünü veya **Ayarlar → Decoder** seçeneklerini deneyin. Düşük özellikli cihazlarda H.265/HEVC veya AV1 takılabilir; varsa H.264 kaynak seçin.

## Oynatma sırasında ses yok

Sistem sesini ve oynatıcının ses çubuğunu kontrol edin. Oynatıcıdaki ses menüsünden başka bir ses parçası deneyin. Bazı dosyalarda **Ayarlar → Decoder → FFmpeg Audio Decoder** seçeneğini açmak sorunu çözer.

## Altyazılar otomatik görünmüyor

**Ayarlar → Altyazılar** bölümünde tercih edilen dilin ayarlı olduğunu kontrol edin. O dilde parça yoksa altyazı menüsünü açıp mevcut parçalar arasından manuel seçim yapın.

## Altyazı karakterleri bozuk

Bu durum Latin dışı metin içeren eski SRT dosyalarında görülebilir. Başka bir altyazı parçası veya farklı bir altyazı addon'u deneyin.

## Oyuncu fotoğrafları ve fragmanlar görünmüyor

Kurulu metadata addon'larının bu bilgileri sağlayıp sağlamadığını kontrol edin. Sağlamıyorsa [TMDB](https://www.themoviedb.org/settings/api) API anahtarı alıp **Ayarlar → Metadata** bölümüne ekleyin.

## Trakt / MAL / Simkl eşitlemesi durdu

Bağlantı belirteci süresi dolmuş olabilir. **Ayarlar → Hesap** bölümünden servisin bağlantısını kaldırıp yeniden bağlayın. Servisteki verileriniz silinmez; yalnızca Fluxa bağlantısı yenilenir.

## Girişten sonra Fluxa'ya geri dönmüyor

Bu durum, işletim sisteminde Fluxa'ya geri dönüş bağlantısı kayıtlı değilse oluşabilir. Windows ve macOS'ta uygulamayı yeniden kurmak genellikle yeterlidir. Linux'ta Fluxa'yı terminalden bir kez çalıştırıp giriş akışını tekrar deneyin.

## Bölüm numaraları yanlış

Farklı addon'lar özellikle bölünmüş sezonlu animelerde farklı numaralandırma kullanabilir. Katalog addon'u ile akış addon'u farklı sayıyorsa aynı başlık için başka bir akış addon'u deneyin.

## İzlemeye devam yanlış konumu gösteriyor

Başlığın ayrıntı sayfasından ilerlemeyi temizleyip izlemeyi yeniden başlatın. Nuvio veya başka bir eşitleme servisi açıksa yanlış konum başka bir cihazdan gelmiş olabilir.

## Arama sonuç vermiyor

Her katalog addon'u aramayı desteklemez; bazıları yalnızca ana ekran satırları sağlar. Aramayı destekleyen en az bir addon kurulu olduğundan emin olun ve daha geniş bir arama terimi deneyin.

## Uygulama açılışta çöküyor

Sürümler sayfasından en son sürümü yeniden kurun. Sorun güncellemeden sonra başladıysa [GitHub Issues](https://github.com/FluxaMedia/fluxa-desktop/issues) sayfasında benzer raporları kontrol edin.

## Uygulama yavaş açılıyor

Çok sayıda addon'un bazıları geç yanıt veriyor olabilir. **Ayarlar → Addon'lar** bölümünden kullanmadığınız addon'ları tek tek kapatıp açılış hızını karşılaştırın.

## Nuvio eşitlemesi çalışmıyor

İnternet bağlantınızı kontrol edin. **Ayarlar → Hesap** bölümünde Nuvio durumuna bakın. Geçici sorunlarda çıkış yapıp tekrar giriş yapmak genellikle yeterlidir.

:::note
**Sorun devam ederse** işletim sisteminiz, Fluxa sürümünüz ve yaşadığınız sorunun açıklamasıyla [GitHub'da issue açın](https://github.com/FluxaMedia/fluxa-desktop/issues).
:::
