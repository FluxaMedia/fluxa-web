---
title: "Addon'lara Derinlemesine Bakış"
description: "Manifest yapısı, endpoint türleri, uyumluluk ve yaygın addon sorunları."
section: how-it-works
icon: "blocks"
order: 2
badges: ["Addon'lar", "Stremio"]
---

## Manifest temelleri

Her addon `/manifest.json` ile biten bir URL ile başlar. Manifest; addon adını, kaynak türlerini, içerik türlerini, katalogları, ID öneklerini ve yapılandırma gerekip gerekmediğini Fluxa'ya bildirir.

```json
{
  "id": "example.addon",
  "name": "Example Addon",
  "resources": ["catalog", "meta", "stream", "subtitles"],
  "types": ["movie", "series"]
}
```

## Endpoint türleri

| Endpoint | Görevi |
| --- | --- |
| catalog | Başlık satırları, tür listeleri, keşif sayfaları ve ana ekran bölümleri |
| meta | Başlık ayrıntıları, sezonlar, bölümler, posterler, oyuncular ve fragmanlar |
| stream | Oynat'a bastıktan sonra kullanılabilir akış kaynakları |
| subtitles | Seçilen video için altyazı parçaları |

## Stremio uyumluluğu

Fluxa, Stremio addon protokolünü anlar; Stremio uyumlu manifest'lerin çoğu doğrudan çalışır. Yapılandırma gerekiyorsa önce addon'un yapılandırma sayfasını açın, seçenekleri ayarlayın ve oluşturulan manifest URL'sini Fluxa'ya kurun.

## Yaygın addon sorunları

- **Manifest'e erişilemiyor:** URL yanlış veya addon sunucusu kapalı olabilir.
- **Katalog satırı yok:** Addon katalog sağlamıyor veya satırlar kapalı olabilir.
- **Akış yok:** Addon bu başlık için kaynak sağlamıyor veya gerekli hesap/API ayarları eksik olabilir.
- **Yanlış metadata:** Katalog ve metadata sağlayıcılarının ID'leri farklı olabilir.
- **Yavaş açılış:** Bir veya daha fazla addon başlatma ya da arama sırasında zaman aşımına uğruyor olabilir.
