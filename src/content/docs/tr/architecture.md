---
title: "Mimari"
description: "Fluxa Desktop, Android, Web/webOS, fluxa-core, addon'lar, oynatma ve eşitlemenin nasıl birlikte çalıştığı."
section: how-it-works
icon: "git-branch"
order: 1
badges: ["Core", "Masaüstü", "Android"]
---

## Depolar ve sorumluluklar

Fluxa uygulama kabukları ve ortak mantık olarak ayrılır. **fluxa-desktop** masaüstü arayüzünü, pencereleri, yükleyicileri ve işletim sistemi entegrasyonunu yönetir. **fluxa-android** Android arayüzünü ve platform entegrasyonunu yönetir. **fluxa-web** tarayıcı arayüzünü ve LG webOS TV için yerel paketi sağlar. **fluxa-core** addon çözümleme, kütüphane durumu, arama, kaynak yönetimi ve oynatma politikası için ortak Rust katmanıdır.

Bu ayrım platform kodunu ilgili uygulamaya yakın tutarken medya mantığının platformlar arasında aynı kalmasını sağlar.

## Yerelde ve uzakta çalışanlar

| Bölüm | Nerede çalışır? | Görevi |
| --- | --- | --- |
| Fluxa uygulaması | Cihazınızda | Arayüz, profiller, ayarlar, oynatma kontrolleri ve kütüphane |
| fluxa-core | Cihazınızda | Addon istekleri, kaynak seçimi, yerel durum ve oynatma kararları |
| Addon'lar | Uzak sunucularda | Katalog, metadata, akış ve altyazılar |
| Nuvio | Uzak eşitleme servisi | İsteğe bağlı cihazlar arası hesap eşitlemesi |
| Takip servisleri | Üçüncü taraf servislerde | İsteğe bağlı izleme geçmişi ve liste eşitlemesi |

## Veri akışı

1. Katalog addon'u satırları veya arama sonuçlarını sağlar.
2. Metadata ayrıntı sayfalarını poster, özet, oyuncu, bölüm ve fragmanlarla doldurur.
3. Oynat'a bastığınızda akış addon'ları doğrudan bağlantı, torrent veya addon'a özel kaynak etiketi döndürür.
4. Fluxa kaynak ayarlarınızı uygular, oynatmayı başlatır ve ilerlemeyi yerel olarak kaydeder.
5. Nuvio, Trakt, MyAnimeList veya Simkl gibi isteğe bağlı servisler eşitleme güncellemelerini alır.

## Hata sınırları

:::info
**Boş veya eksik içerik sorunlarının çoğu addon kaynaklıdır.** Katalog, akış, görsel veya altyazı yoksa Fluxa yalnızca kurulu addon'ların döndürdüğünü gösterebilir.
:::

Fluxa birden fazla addon'dan gelen sonuçları birleştirerek birçok addon hatasından kurtulabilir; ancak kapalı bir addon sunucusunu yanıt vermeye veya addon'un sağlamadığı içeriği oluşturmaya zorlayamaz.
