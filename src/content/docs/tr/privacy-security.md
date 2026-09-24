---
title: "Gizlilik ve Güvenlik"
description: "Fluxa'nın yerelde sakladıkları, üçüncü taraf servislerin gördükleri ve addon güven modeli."
section: how-it-works
icon: "shield-check"
order: 4
badges: ["Gizlilik", "Güvenlik"]
---

## Yerel veriler

Fluxa uygulama ayarlarını, profilleri, kurulu addon URL'lerini, kütüphane girişlerini, koleksiyonları ve oynatma ilerlemesini cihazınızda saklar. Platform yolları için [Veri Konumları](/docs/data-locations) sayfasına bakın.

## Üçüncü taraf servisler

Addon'lar katalog, metadata, akış veya altyazı sağlamak için gereken istekleri görür. Takip servisleri eşitlediğiniz başlıkları görür. Nuvio, Fluxa cihazlar arası eşitlemesi için gereken hesap verilerini görür. Debrid ve Usenet sağlayıcıları, yapılandırdığınız addon'un onlar adına yaptığı API isteklerini görür.

## Addon güven modeli

:::warning
**Yalnızca güvendiğiniz addon'ları kurun.** Addon'lar uzak servislerdir. Fluxa onları çağırabilir ancak ne kaydettiklerini, ne kadar süre çevrim içi kalacaklarını veya hangi kaynakları döndüreceklerini kontrol edemez.
:::

Tanıdığınız geliştirici veya toplulukların addon bağlantılarını tercih edin. Bir addon API anahtarı istiyorsa bu anahtarın hangi servise gönderildiğini anlayın.

## Token'lar ve API anahtarları

Servis token'ları ve API anahtarları parola gibi korunmalıdır. Bunları rastgele sayfalara yapıştırmayın. Bir anahtar sızarsa sağlayıcı panelinden iptal edip yenisini oluşturun.
