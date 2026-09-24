---
title: "Kavramlar"
description: "Fluxa kullanırken karşılaşacağınız terimlerin ve fikirlerin sade açıklamaları."
section: start
icon: "library"
order: 4
badges: ["Addon'lar", "Stremio", "Nuvio"]
---

## Addon'lar

Addon, Fluxa'nın arka planda bağlandığı küçük bir çevrim içi servistir. `/manifest.json` ile biten adresini Fluxa'ya eklediğinizde uygulama addon'la iletişim kurmaya başlar.

Addon'ların farklı görevleri vardır. Katalog addon'ları başlık listeleri sağlar; akış addon'ları Oynat'a bastığınızda video bağlantısı döndürür; metadata addon'ları oyuncu, özet ve bölüm bilgileri sağlar; altyazı addon'ları altyazı dosyaları sunar. Bir addon bunların birkaçını aynı anda sağlayabilir.

### Katalog addon'u

Ana ekrandaki trend, en yüksek puanlı, yeni çıkan veya türe göre içerik satırlarını sağlar. Fluxa'ya neyin mevcut olduğunu söyler, videonun kendisini sağlamaz.

### Akış addon'u

Oynat'a bastığınızda gerçek video bağlantısını sağlar. Fluxa tüm akış addon'larına aynı anda sorar ve dönen kaynakları birleştirir. İçerik izlemek için en önemli addon türüdür.

### Metadata addon'u

Ayrıntı sayfasındaki oyuncular, özet, bölümler, fragmanlar ve görselleri sağlar.

### Altyazı addon'u

Oynattığınız içerik için altyazı dosyaları sağlar. Oynatıcının altyazı menüsünde görünür.

:::note
**Addon'ları nerede bulabilirim?** Fluxa, Stremio ile aynı addon biçimini kullanır. “Stremio addon list” araması yaparak topluluk listelerindeki manifest URL'lerini bulabilirsiniz.
:::

## Debrid servisleri

Debrid servisi, torrent veya desteklenen bağlantıları daha hızlı doğrudan akışa dönüştüren ücretli üçüncü taraf bir servistir. Birçok akış addon'u Debrid entegrasyonu sunar.

### Nasıl çalışır?

Bir akış addon'u torrent bağlantısı döndürdüğünde Debrid servisi dosyayı kendi sunucularına indirir ve size normal bir HTTP akışı verir. Böylece eşler arası ağdan değil, veri merkezinden akış alırsınız. Popüler içerikler önbelleğe alınmışsa oynatma çok hızlı başlar.

### Fluxa ile Debrid nasıl kullanılır?

Debrid entegrasyonunu Fluxa değil, akış addon'u yönetir. Addon'un yapılandırma sayfasında Debrid hesabınızdan aldığınız API anahtarını girin. Ardından oluşturulan manifest URL'sini Fluxa'ya kurun. Oynatma sırasında addon önbelleğe alınmış bağlantıyı döndürür.

:::note
Fluxa Debrid hesabınızı doğrudan bilmez; hesabınızla konuşan addon'dur. Fluxa yalnızca addon'un döndürdüğü bağlantıyı kullanır.
:::

## Usenet

Usenet, eski ve merkezi olmayan bir haber grupları ağıdır. Bazı akış addon'ları Usenet kaynaklarını doğrudan kullanarak indirme yapmadan oynatılabilir bağlantı sağlayabilir.

### Nasıl çalışır?

Usenet dosyaları birçok küçük makaleye bölünür. Bu makaleleri gösteren NZB dosyası torrent dosyasına benzer ancak eşler yerine sağlayıcının sunucularına işaret eder. Genellikle ücretli bir sağlayıcıya ve doğru NZB'yi bulmak için bir indexer'a ihtiyacınız olur.

Usenet yüksek hız, eşler arası ağ olmaması ve uzun saklama süresi sunabilir. Sağlayıcı için genellikle aylık ücret, bazen de ayrı bir indexer aboneliği gerekir.

### Fluxa ile Usenet nasıl kullanılır?

Usenet de Debrid gibi tamamen akış addon'ları tarafından yönetilir. Easynews doğrudan kendi sunucularından akış sağlayabilir; diğer servisler SABnzbd gibi bir NZB indexer ve indirici bekleyebilir. Destek varsa addon yapılandırma sayfasında Usenet/NZB alanlarını bulabilirsiniz.

## Manifest URL'si

Her addon'un `/manifest.json` ile biten bir manifest URL'si vardır. Bu URL'yi **Ayarlar → Addon'lar** bölümüne yapıştırarak kurarsınız. Manifest, addon'un adını ve katalog, akış, metadata veya altyazı gibi neler sağladığını tanımlar.

Addon'un yapılandırma seçenekleri varsa yapılandırma sayfası genellikle `/manifest.json` kısmı çıkarılmış aynı adrestir.

## Stremio uyumluluğu

Fluxa, Stremio ile aynı addon protokolünü kullanır. Bu nedenle Stremio uyumlu addon'lar değişiklik yapılmadan Fluxa'da da çalışır; manifest URL'sini Ayarlar → Addon'lar bölümüne yapıştırmanız yeterlidir.

## Kaynak türleri

- **Doğrudan HTTP/HTTPS:** Oynatması genellikle hemen başlayan normal video dosyası bağlantısıdır.
- **Torrent:** Fluxa'nın yerleşik indirme motoru eşler arası ağa bağlanır; başlamak daha uzun sürebilir.

Debrid kaynaklarında torrent dosyası **önbelleğe alınmışsa** hemen oynatılabilir, önbelleğe alınmamışsa sağlayıcının önce dosyayı getirmesi gerekir.

## mpv

mpv, Fluxa'nın masaüstünde kullandığı ücretsiz ve açık kaynaklı video oynatıcısıdır. Video codec'lerini çözer ve görüntüyü oluşturur. MKV, MP4, H.264, H.265/HEVC, AV1, Dolby Vision ve HDR gibi birçok biçimi destekler.

İleri düzey kullanıcılar **Ayarlar → Oynatma → MPV Options** alanına ham mpv seçenekleri girebilir. Ne yaptığınızı bilmiyorsanız bu ayarları değiştirmeyin.
