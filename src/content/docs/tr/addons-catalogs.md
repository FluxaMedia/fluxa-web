---
title: "Addon'lar ve Kataloglar"
description: "Addon'lar Fluxa'daki her şeyin kaynağıdır; nasıl çalıştıklarını ve neler yapabileceğinizi öğrenin."
section: core-workflows
icon: "puzzle"
order: 1
badges: ["Addon'lar", "Stremio"]
---

## Addon'lar ne yapar?

Addon, Fluxa'nın arka planda bağlandığı küçük bir çevrim içi servistir. Bazı addon'lar film ve dizi katalogları getirir, bazıları Oynat'a bastığınızda video akışları sağlar, bazıları da altyazı ekler. Bir addon bunların birkaçını aynı anda sunabilir.

İstediğiniz kadar addon kurabilirsiniz. Addon'lar birlikte çalışır: biri ne izleyeceğinizi gösterirken diğeri oynatma sırasında akış sağlayabilir.

## Addon kurma

Her addon'un `/manifest.json` ile biten bir bağlantısı vardır. Kurmak için **Ayarlar → Addon'lar** bölümüne gidin, bağlantıyı alana yapıştırın ve onaylayın. Addon listenizde görünür ve içeriği hemen ana ekrana gelir.

Bir addon'u kaldırmak için Ayarlar'daki addon listesinden kaldırma düğmesine basın. Kaldırmadan geçici olarak durdurmak için aynı listeden kapatın.

### Akışlarda addon sırası önemlidir

Bir başlığı oynattığınızda Fluxa tüm akış addon'larına aynı anda sorar ve dönen kaynakları birleştirir. Ayarlar → Addon'lar bölümünde sürükleyerek değiştirebileceğiniz sıra, kaynak listesinin sıralanmasını etkiler. Öncelikli bir addon'unuz varsa onu en üste taşıyın.

## Kataloglar

Katalog, bir addon'un sunduğu adlandırılmış içerik listesidir. Örneğin “Trend Filmler” veya “En İyi Anime”. Tek bir addon birçok katalog sağlayabilir.

Katalogların hangilerinin ana ekranda görüneceğini ve sırasını **Ayarlar → Ana Sayfa Katalogları** bölümünden seçebilirsiniz. Bir satırı kapatmak addon'u kaldırmaz; yalnızca o listeyi ana ekrandan gizler.

### Öne çıkan banner

Ana ekranın üstündeki büyük banner, **Ayarlar → Hero Katalogları** bölümünde seçtiğiniz kataloglardan içerik alır. Aynı bölümden tamamen kapatabilirsiniz.

## Arama

Arama ekranı tüm addon'larınızı aynı anda sorgular ve sonuçları birleştirir. Sonuçları Film veya Dizi filtresi ve tür düğmeleriyle daraltabilirsiniz.

## Keşfet

Keşfet, filtrelerle tek bir kataloğu ayrıntılı gezmenizi sağlar. Üstteki listeden kataloğu seçin, ardından tür ve tür filtresini kullanın.

## Ayrıntı sayfası

Bir başlığa dokunduğunuzda özet, çıkış yılı, türler, puan, oyuncular ve fragmanların bulunduğu ayrıntı sayfası açılır. Bu bilgiler metadata addon'larından gelir. Addon'lar sağlamıyorsa **Ayarlar → Metadata** bölümüne ücretsiz bir TMDB API anahtarı ekleyebilirsiniz.

Dizilerde sezon ve bölümler de listelenir. Bu sayfadan bölüm oynatabilir, diziyi kütüphaneye ekleyebilir veya bölümleri izlendi olarak işaretleyebilirsiniz.

:::note
**Oyuncu fotoğrafları veya fragmanlar görünmüyor mu?** Önce kurulu addon'ların metadata sağlayıp sağlamadığını kontrol edin. Sağlamıyorsa [TMDB](https://www.themoviedb.org/settings/api) üzerinden ücretsiz API anahtarı alıp **Ayarlar → Metadata** bölümüne ekleyin.
:::
