---
title: "Platform Kurulum Notları"
description: "Windows, macOS, Linux, Android ve webOS için kurulum ve platforma özel notlar."
section: operations
icon: "monitor-smartphone"
order: 4
badges: ["Windows", "macOS", "Linux", "Android", "webOS"]
---

## Windows

Sürümler sayfasındaki EXE yükleyiciyi kullanın. Windows SmartScreen gösterirse yalnızca resmi sürümden indirdiğinizden eminseniz çalıştırmayı onaylayın. Kaldırmayı Windows Ayarları'ndan yapabilirsiniz; uygulama verileri ayrıca kalabilir.

## macOS

DMG'yi açıp Fluxa'yı Applications klasörüne sürükleyin. İlk açılış engellenirse Sistem Ayarları → Gizlilik ve Güvenlik bölümünde Fluxa için **Yine de Aç** seçeneğini kullanın.

## Linux

Fluxa 64-bit x86 Linux için üç formatta yayınlanır. Birini [son sürümden](https://github.com/FluxaMedia/fluxa/releases/latest) indirin:

- **.deb**: Debian, Ubuntu, Linux Mint ve Pop!_OS için. Yazılım merkezinde açın veya `sudo apt install ./fluxa*.deb` çalıştırın.
- **.rpm**: Fedora, RHEL ve openSUSE için.
- **AppImage**: her dağıtım için. `chmod +x` ile çalıştırılabilir yapıp açın. Hiçbir şey kurulmaz.

Fluxa kendini günceller, yani yalnızca bir kez kurmanız yeterli.

### Terminalden kurulum

Kurulum betiği dağıtımınızı algılar ve doğru paketi kurar. İsterseniz çalıştırmadan önce [betiği okuyun](https://fluxamedia.github.io/fluxa-web/install.sh).

```bash
curl -fsSL https://fluxamedia.github.io/fluxa-web/install.sh | sh
```

**Arch Linux**: Fluxa AUR'da [fluxa-desktop-bin](https://aur.archlinux.org/packages/fluxa-desktop-bin) adıyla bulunur.

```bash
yay -S fluxa-desktop-bin
```

Video çıkışı siyahsa Wayland ve X11 arasında geçiş yapıp oynatma sorun giderme notlarını kontrol edin.

## Android

APK'yı resmi sürümler sayfasından indirin. Android, tarayıcı veya dosya yöneticiniz için bilinmeyen uygulama yükleme izni isteyebilir. İsterseniz kurulumdan sonra bu izni yeniden kapatın.

## webOS

Fluxa aynı web kodundan oluşturulan yerel bir LG webOS TV uygulaması olarak da çalışır. TV'deki LG Developer Mode uygulamasından Developer Mode'u açın, gösterilen IP adresi ve parolayı not edin, ardından en son `.ipk` paketini yan yükleyin.

Developer Mode kurulumu belirli bir süre sonra sona erebilir. Uygulama kaybolursa Developer Mode ile yeniden kurun.
