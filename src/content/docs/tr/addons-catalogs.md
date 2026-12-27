---
title: "Kaynaklarını ekle"
description: "Ana Sayfa'nın dolması için eklenti veya kendi medya sunucunu bağla."
section: start
icon: "blocks"
order: 4
---

Fluxa, kaynaklarının verdiğini gösterir ve oynatır. Eklenti, kendi medya sunucun veya ikisini birden kullanabilirsin.

## Eklentiler ne yapar?

Eklenti, bağlantısı `/manifest.json` ile biten çevrimiçi bir hizmettir. Bir eklenti şu işlerden birini veya birkaçını yapar:

| İş | Fluxa'da gördüğün |
| --- | --- |
| **Katalog** | Ana Sayfa'daki satırlar ve arama sonuçları |
| **Ayrıntı** | Açıklamalar, görseller ve bölüm listeleri |
| **Yayın** | Oynat'a bastığında oynatılacak kaynak |
| **Altyazı** | Oynatıcıda ek altyazılar |

Hem gezinmek **hem** oynatmak için katalog ve yayın işlerinin ikisi de gerekir. Bunu tek eklenti veya birkaç eklenti sağlayabilir. Fluxa, Stremio ile aynı eklenti biçimini kullanır; o biçim için yapılan eklentiler burada da çalışır.

:::info
Fluxa eklenti içermez, önermez ve incelemez. Bağlantıları yalnızca güvendiğin kişi ve hizmetlerden, yalnızca izleme hakkın olan içerikler için al.
:::

## Eklenti kurma

::preview[Ayarlar → İçerik → Eklentiler. Bağlantıyı yapıştır ve Eklentiyi kur'a bas. Görsel İngilizce arayüzdendir.]{screen="settings" still="settings-addons"}

1. Eklentinin bağlantısını kopyala. Şuna benzer:

```text
https://example.com/manifest.json
```

2. Fluxa'da **Ayarlar → İçerik → Eklentiler** bölümünü aç.
3. Bağlantıyı **Eklenti manifest URL'si** alanına yapıştır.
4. **Eklentiyi kur**'a bas.
5. **Ana Sayfa**'ya dön. Eklentinin kataloğu varsa yeni satırlar görünür.

:::tip
**TV mi kuruyorsun?** Uzun bir bağlantıyı kumandayla yazmak yavaştır. Nuvio hesabı kullanıyorsan bağlantıyı telefonda veya bilgisayarda ekle, TV'de aynı hesapla giriş yap.
:::

## Eklentileri yönetme

Kurulu her eklentinin aynı yerde kendi düğmeleri vardır:

- **Kapatma:** eklentiyi silmeden kullanmayı bırakırsın.
- **Yukarı veya aşağı taşıma:** birden çok eklentin varsa sırasını değiştirir.
- **Yapılandırma:** varsa eklentinin kendi ayar sayfasını açar.
- **Yenileme:** son bilgilerini yükler.
- **Yeniden adlandırma:** gördüğün adı değiştirir.
- **Silme:** eklentiyi kaldırır.

**İzleme etkinliğimi bu eklentiyle paylaş** seçeneği, eklentiye ne izlediğini bildirir. Eklentinin buna ihtiyacı yoksa ve ona güvenmiyorsan kapalı bırak.

## Kendi medya sunucunu bağlama

Jellyfin, Emby veya Plex kullanıyorsan **Ayarlar → İçerik → Sunucular** bölümünü aç.

**Jellyfin veya Emby**

1. Sunucu adresini gir, örneğin `192.168.1.10:8096`.
2. O sunucudaki kullanıcı adını ve şifreni gir.
3. **Bağlan**'a bas.

**Plex**

1. **Giriş yap**'a bas.
2. Fluxa'nın gösterdiği kodu Plex sayfasına gir.

## Pluginler

Pluginler eklentilerden farklıdır: Fluxa'nın **içinde** çalışan üçüncü taraf kodlardır. Depo bağlantısı **Ayarlar → İçerik → Pluginler** bölümünden eklenir.

:::warning
Yalnızca güvendiğin kişilerin pluginlerini ekle. Fluxa bir pluginin yapabileceklerini sınırlar ama riskin tamamını ortadan kaldıramaz. Çoğu kişinin plugine ihtiyacı yoktur.
:::

## Sonraki adım

[Bir şey bul ve oynat](/docs/watching).
