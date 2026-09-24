---
title: "Veri Konumları"
description: "Fluxa'nın verileri nerede sakladığı ve nasıl yedeklenip taşınacağı."
section: operations
icon: "database"
order: 2
badges: ["Yedekleme", "Masaüstü", "Android"]
---

## Masaüstü yolları

| Platform | Tipik yol |
| --- | --- |
| Windows | `%APPDATA%\fluxa-desktop` |
| macOS | `~/Library/Application Support/fluxa-desktop` |
| Linux | `~/.local/share/fluxa-desktop` |

## Android depolaması

Android uygulama verilerini Android yönetir. Normal kullanıcılar uygulama depolamasını elle düzenlemek yerine Nuvio eşitlemesini veya uygulama içindeki dışa aktarma akışlarını kullanmalıdır.

## Yedekleme ve geri yükleme

1. Fluxa'yı tamamen kapatın.
2. Platformunuzdaki uygulama veri klasörünü kopyalayın.
3. Yeni cihaza Fluxa'yı kurun.
4. Fluxa'yı kapatın, yeni veri klasörünü yedeğinizle değiştirin ve uygulamayı yeniden açın.

Yalnızca koleksiyonları taşımak için tüm uygulama klasörünü kopyalamak yerine koleksiyon dışa/içe aktarmayı kullanın.

## Nuvio ne zaman kullanılmalı?

Cihazlar arasında sürekli eşitleme istiyorsanız Nuvio kullanın. Tek bir kurulumu taşımak veya değişiklik öncesi anlık yedek almak için manuel yedekleme uygundur.
