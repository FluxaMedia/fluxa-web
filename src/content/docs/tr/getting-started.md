---
title: "Başlarken"
description: "İndirmeden ilk akışınıza kadar Fluxa kurulumu adım adım."
section: start
icon: "rocket"
order: 3
badges: ["Masaüstü", "Android", "Web", "Windows", "macOS", "Linux", "webOS"]
---

:::tip
**Kısa yol:** Fluxa'yı kurun, bir profil oluşturun, Stremio uyumlu bir manifest URL'si ekleyin ve Ana Sayfa veya Arama'dan bir başlığı oynatın.
:::

## İndirme ve kurulum

Platformunuza uygun dosyayı [sürümler sayfasından](https://github.com/FluxaMedia/fluxa-desktop/releases/latest) indirin ve kurun.

| Platform | Dosya |
| --- | --- |
| Windows | `Fluxa_x.x.x_x64-setup.exe` |
| macOS | `Fluxa_x.x.x_universal.dmg` |
| Ubuntu / Debian | `fluxa_x.x.x_amd64.deb` |
| Fedora / RHEL | `fluxa-x.x.x-1.x86_64.rpm` |
| Taşınabilir Linux | `fluxa_x.x.x_amd64.AppImage` |
| Android | `fluxa-x.x.x.apk` |
| LG webOS TV | `fluxa-x.x.x.ipk` |

**Windows, macOS, Linux:** Kurulum dosyasını çalıştırın. macOS engellerse Sistem Ayarları → Gizlilik ve Güvenlik bölümünden **Yine de Aç** seçeneğini kullanın. Linux'ta `.deb` veya `.rpm` paketini paket yöneticinizle kurabilir ya da AppImage'ı doğrudan çalıştırabilirsiniz. mpv oynatıcı uygulamaya dahildir.

**Android:** APK'yı [Android sürümleri sayfasından](https://github.com/KhooLy/Fluxa/releases/latest) indirin. Gerekirse tarayıcınız veya dosya yöneticiniz için bilinmeyen uygulama yükleme iznini açın.

**Web / webOS:** Web uygulaması kurulum gerektirmez; tarayıcıda açmanız yeterlidir. LG TV için yerel uygulamayı [webOS sürümler sayfasından](https://github.com/FluxaMedia/fluxa-web/releases/latest) indirip Developer Mode ile yan yükleyin.

## İlk çalıştırma

Fluxa'yı ilk açtığınızda bir profil oluşturmanız istenir. Profilinize bir ad ve avatar verin. Daha sonra başka profiller oluşturabilirsiniz; her profilin kütüphanesi ve ayarları ayrıdır.

Profilinizi oluşturduktan sonra ana ekran ilk başta büyük ölçüde boş görünebilir. Bu normaldir: içerik görmek için önce bir addon eklemeniz gerekir.

## İlk addon'unuzu ekleme

Addon'lar Fluxa'ya içerik getirir. Her addon'un `/manifest.json` ile biten bir web adresi vardır. Bu adresi **Ayarlar → Addon'lar** bölümündeki alana yapıştırın ve onaylayın.

```text
https://example-addon.example/manifest.json
```

İstediğiniz kadar addon kurabilirsiniz. Addon'lar katalog, akış veya altyazı sağlayabilir.

:::info
**Addon bağlantılarını nerede bulabilirim?** “Stremio addon list” araması yapın. Fluxa aynı addon biçimini kullandığı için topluluk listelerinde bulunan uyumlu manifest URL'lerini kullanabilirsiniz.
:::

## İzleyecek bir şey bulma

Ana ekrandaki satırlara göz atın, belirli bir başlığı bulmak için **Arama** ekranını kullanın veya tür ve filtrelerle **Keşfet** bölümünü açın. Bir postere dokunarak ayrıntı sayfasına gidin; burada özeti, oyuncuları ve oynatma seçeneğini görebilirsiniz.

## Bir şeyi oynatma

Oynat'a bastığınızda Fluxa addon'larınızdaki kullanılabilir kaynakları sorar. Ayarlarınıza göre bir kaynak listesi gösterilir veya oynatma otomatik başlar. Bir kaynak çalışmazsa oynatıcı içindeki kaynak düğmesinden başka bir kaynağa geçebilirsiniz.

## Ekranlara hızlı bakış

| Ekran | Görevi |
| --- | --- |
| Ana Sayfa | Kurduğunuz addon'lardaki içerik satırları |
| Arama | Tüm addon'larda aynı anda başlık arama |
| Keşfet | Tür ve tür filtresiyle katalog gezme |
| Kütüphane | Kaydettiğiniz başlıklar, izlemeye devam ve koleksiyonlar |
| Takvim | İzleme listenizdeki dizilerin yaklaşan bölüm tarihleri |
| Ayarlar | Oynatma, görünüm, hesaplar ve addon seçenekleri |
