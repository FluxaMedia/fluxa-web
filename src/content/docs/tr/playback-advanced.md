---
title: "Gelişmiş Oynatma"
description: "mpv seçenekleri, donanım çözme, HDR, altyazılar ve harici oynatıcılar için gelişmiş notlar."
section: core-workflows
icon: "sliders"
order: 4
badges: ["mpv", "HDR", "Altyazılar"]
---

## mpv seçenekleri

Masaüstü sürümleri arka planda mpv kullanır. İleri düzey kullanıcılar **Ayarlar → Oynatma → MPV Options** alanına ham mpv seçenekleri girebilir.

```text
video-sync=display-resample
hwdec=auto-safe
sub-font-size=44
```

:::warning
**mpv seçeneklerini dikkatli kullanın.** Geçersiz seçenekler kaldırılana kadar oynatmayı bozabilir.
:::

## Donanım çözme

Donanım çözme, özellikle 4K, H.265/HEVC ve AV1 içeriklerde CPU kullanımını azaltabilir. Oynatma takılıyor veya ekran siyah görünüyorsa önce farklı bir kaynak deneyin, ardından decoder ayarlarını değiştirin.

## HDR ve Dolby Vision

HDR veya Dolby Vision dosyaları desteklenmeyen ekranlarda soluk görünebilir. HDR olmayan bir kaynak deneyin, Dolby Vision fallback ayarını değiştirin veya bu biçimi destekleyen bir ekran kullanın.

## Harici oynatıcı kurulumu

Yerleşik oynatıcı kurulumunuza uygun değilse **Ayarlar → Oynatma** bölümünde varsayılan oynatıcıyı harici bir uygulama yapın. Fluxa seçilen akış URL'sini bu uygulamaya aktarır.

## Altyazı biçimlendirme

Tercih edilen dil, metin rengi, kenarlık rengi, opaklık ve boyut için **Ayarlar → Altyazılar** bölümünü kullanın. Karakterler hatalı görünüyorsa altyazı addon'undan başka bir parça deneyin.
