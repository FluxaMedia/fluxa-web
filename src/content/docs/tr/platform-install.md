---
title: "Fluxa'yı kur"
description: "Cihazını seç ve adımları izle. Tüm indirmeler resmi sürüm sayfasındadır."
section: start
icon: "download"
order: 2
badges: ["Windows", "macOS", "Linux", "Android", "iPhone", "TV"]
---

Tüm dosyalar [son sürüm sayfasında](https://github.com/FluxaMedia/fluxa/releases/latest), **Assets** listesindedir. Aşağıdaki dosya adlarında `X.Y.Z` sürüm numarasının yerini tutar.

| Cihazın | İndireceğin dosya |
| --- | --- |
| [Windows](#windows) | `fluxa-X.Y.Z-windows-x86_64-setup.exe` |
| [Mac](#macos) | `fluxa-X.Y.Z-macos-arm64.dmg` |
| [Linux](#linux) | `.deb`, `.rpm` veya `.AppImage` |
| [Android telefon veya tablet](#android-telefon-veya-tablet) | `fluxa-X.Y.Z-android-mobile-arm64-v8a.apk` |
| [Android TV veya Google TV](#android-tv-ve-google-tv) | `fluxa-X.Y.Z-android-tv-….apk` |
| [iPhone veya iPad](#iphone-ve-ipad) | `fluxa-X.Y.Z-ios-unsigned.ipa` |
| [Apple TV](#apple-tv) | `fluxa-X.Y.Z-tvos-unsigned.ipa` |
| [LG TV](#lg-tv-webos) | `fluxa-X.Y.Z-webos.ipk` |
| [Samsung TV](#samsung-tv-tizen) | `fluxa-X.Y.Z-tizen-armv7.tpk` |

:::tip
**Önce bir göz atmak ister misin?** Bu wiki'deki uygulama görsellerinin altında **Canlı dene** düğmesine bas. Gerçek arayüz, örnek içeriklerle tarayıcında açılır.
:::

## Windows

64 bit Windows gerekir. Yönetici izni gerekmez.

1. `fluxa-X.Y.Z-windows-x86_64-setup.exe` dosyasını indir.
2. Dosyayı aç ve kurulumu izle.
3. Windows mavi bir **Windows kişisel bilgisayarınızı korudu** kutusu gösterirse, dosyayı resmi sürüm sayfasından indirdiğini kontrol et, sonra **Ek bilgi** → **Yine de çalıştır** seç. Bu kutu, kurulum dosyası ücretli bir sertifikayla imzalanmadığı için çıkar.
4. Fluxa'yı Başlat menüsünden aç.

Kurulum yapmak istemiyor musun? `windows-x86_64-portable.zip` dosyasını indir, klasöre çıkar ve Fluxa'yı oradan çalıştır.

## macOS

Apple Silicon (M1 veya üstü) bir Mac ve macOS 12 veya üstü gerekir. Intel Mac'ler desteklenmez.

1. `fluxa-X.Y.Z-macos-arm64.dmg` dosyasını indir ve aç.
2. **Fluxa**'yı **Uygulamalar** klasörüne sürükle.
3. Fluxa'yı aç. Uygulama Apple tarafından onaylanmadığı için macOS ilk seferde büyük olasılıkla engeller.
4. **Sistem Ayarları → Gizlilik ve Güvenlik** bölümünde aşağı in ve Fluxa'nın yanındaki **Yine de Aç** seçeneğine bas. Bunu yalnızca bir kez yaparsın.

## Linux

64 bit x86 işlemcili bir bilgisayar gerekir.

### Terminalden kurulum

Tek komut; Debian, Ubuntu, Mint, Pop!_OS, Fedora, RHEL, openSUSE ve Arch için doğru paketi seçer ve kurmadan önce indirmeyi doğrular:

```bash
curl -fsSL https://fluxamedia.pages.dev/install.sh | sh
```

İstersen önce [betiği oku](https://fluxamedia.pages.dev/install.sh). Arch'ta [fluxa-desktop-bin](https://aur.archlinux.org/packages/fluxa-desktop-bin) paketini `yay` veya `paru` ile kurar.

### Elle kurulum

| Sistemin | Yapman gereken |
| --- | --- |
| Debian, Ubuntu, Mint, Pop!_OS | `.deb` dosyasını indir, `sudo apt install ./fluxa-*.deb` çalıştır |
| Fedora, RHEL | `.rpm` dosyasını indir, `sudo dnf install ./fluxa-*.rpm` çalıştır |
| Diğerleri | `.AppImage` dosyasını indir, `chmod +x fluxa-*.AppImage` çalıştır, sonra aç |

## Android telefon veya tablet

Android 8.0 veya üstü gerekir.

1. Telefonunda [sürüm sayfasını](https://github.com/FluxaMedia/fluxa/releases/latest) aç ve `android-mobile-arm64-v8a.apk` dosyasını indir. Neredeyse tüm telefonlara bu uyar.
2. İndirdiğin dosyayı aç.
3. Android bilinmeyen uygulama yükleyemeyeceğini söylerse **Ayarlar**'a dokun, tarayıcın için **Bu kaynaktan izin ver** seçeneğini aç ve geri dön.
4. **Yükle**'ye, ardından **Aç**'a dokun.

:::note
**"Uygulama yüklenmedi" mi diyor?** Eski telefonlar `armeabi-v7a` dosyasını isteyebilir. `x86_64` dosyası emülatörler ve bazı Chromebook'lar içindir.
:::

## Android TV ve Google TV

Android 8.0 veya üstü gerekir. Adında `android-tv` geçen dosyaları kullan. `mobile` olanlar dokunmatik ekran içindir.

1. `android-tv` APK dosyasını indir. Çoğu kutu ve çubuk `armeabi-v7a`, yeni olanlar `arm64-v8a` kullanır. Biri kurulmazsa diğerini dene.
2. Dosyayı USB bellekle veya bir dosya aktarma uygulamasıyla TV'ye taşı.
3. TV'deki bir dosya yöneticisiyle aç ve sorulduğunda yükleme izni ver.
4. **Yükle**'yi seç.

## iPhone ve iPad

iOS 18.5 veya üstü gerekir. Fluxa App Store'da yok, bu yüzden [SideStore](https://sidestore.io) veya [AltStore](https://altstore.io) ile eklenir. Önce kendi rehberini izleyerek birini kur.

1. SideStore veya AltStore'da **Sources** bölümünü aç ve şu adresi ekle:

```text
https://raw.githubusercontent.com/FluxaMedia/fluxa/HEAD/store.json
```

2. Kaynakta **Fluxa**'yı bul ve yükle.

Yeni sürümler de aynı yerde görünür. Ücretsiz Apple hesabıyla yüklenen uygulamalar, SideStore veya AltStore yenilemezse 7 gün sonra açılmaz. O uygulamayı da silme.

## Apple TV

tvOS 17 veya üstü gerekir. `tvos-unsigned.ipa` imzasızdır ve SideStore Apple TV'yi desteklemez. Dosyayı, tvOS destekleyen bir araçla bilgisayardan imzalayıp yüklemen gerekir. Bunu daha önce yapmadıysan bir Android TV cihazı çok daha kolaydır.

## LG TV (webOS)

:::warning
LG sürümü yeni ve çok sayıda modelde denenmedi. Sende bir şey çalışmazsa lütfen [bildir](https://github.com/FluxaMedia/fluxa/issues).
:::

1. Ücretsiz bir LG geliştirici hesabı aç ve TV'deki LG Content Store'dan **Developer Mode** uygulamasını yükle.
2. Uygulamada giriş yap, **Dev Mode Status** ve **Key Server** seçeneklerini aç. TV'nin IP adresini ve parolayı (passphrase) not et.
3. Bilgisayarına `fluxa-X.Y.Z-webos.ipk` dosyasını indir.
4. [LG'nin webOS komut satırı araçlarını](https://webostv.developer.lge.com/develop/tools/cli-installation) kur, TV'ni `ares-setup-device` ile ekle ve şunu çalıştır:

```bash
ares-install --device TV_ADIN fluxa-X.Y.Z-webos.ipk
```

LG, Developer Mode'u bir süre sonra kapatır ve bu yolla yüklenen uygulamaları siler. Süre dolmadan Developer Mode uygulamasından uzat.

## Samsung TV (Tizen)

:::warning
Samsung sürümü deneyseldir. Tizen 6.0 çalışan tek bir 32 bit (armv7) TV'de denendi. Başka modellerde çalışmayabilir.
:::

1. TV'de **Apps** bölümünü aç, kumandada `12345` yaz, **Developer mode**'u aç ve bilgisayarının IP adresini gir. TV'yi yeniden başlat.
2. `sdb` aracı için bilgisayarına [Tizen Studio](https://developer.tizen.org/development/tizen-studio/download) kur.
3. `fluxa-X.Y.Z-tizen-armv7.tpk` dosyasını indir ve TV'nin IP adresiyle şu komutları çalıştır:

```bash
sdb connect 192.168.1.50:26101
```

```bash
sdb install fluxa-X.Y.Z-tizen-armv7.tpk
```

## İndirmenin gerçek olduğunu doğrula

Her sürümde, tüm dosyaların parmak izini içeren `SHA256SUMS` dosyası bulunur. Linux'ta bunu indirdiğin dosyanın yanına koy ve çalıştır:

```bash
sha256sum -c SHA256SUMS --ignore-missing
```

## Sonraki adım

Uygulamayı aç ve [İlk açılış](/docs/getting-started) ile devam et.
