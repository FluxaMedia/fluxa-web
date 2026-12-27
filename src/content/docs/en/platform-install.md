---
title: "Install Fluxa"
description: "Pick your device and follow the steps. Every download comes from the official release page."
section: start
icon: "download"
order: 2
badges: ["Windows", "macOS", "Linux", "Android", "iPhone", "TV"]
---

All downloads are on the [latest release page](https://github.com/FluxaMedia/fluxa/releases/latest), in the list called **Assets**. In the file names below, `X.Y.Z` stands for the version number.

| Your device | File to download |
| --- | --- |
| [Windows](#windows) | `fluxa-X.Y.Z-windows-x86_64-setup.exe` |
| [Mac](#macos) | `fluxa-X.Y.Z-macos-arm64.dmg` |
| [Linux](#linux) | `.deb`, `.rpm` or `.AppImage` |
| [Android phone or tablet](#android-phone-or-tablet) | `fluxa-X.Y.Z-android-mobile-arm64-v8a.apk` |
| [Android TV or Google TV](#android-tv-and-google-tv) | `fluxa-X.Y.Z-android-tv-….apk` |
| [iPhone or iPad](#iphone-and-ipad) | `fluxa-X.Y.Z-ios-unsigned.ipa` |
| [Apple TV](#apple-tv) | `fluxa-X.Y.Z-tvos-unsigned.ipa` |
| [LG TV](#lg-tv-webos) | `fluxa-X.Y.Z-webos.ipk` |
| [Samsung TV](#samsung-tv-tizen) | `fluxa-X.Y.Z-tizen-armv7.tpk` |

:::tip
**Just want a look first?** Press **Try it live** under any app picture in this wiki. It runs the real interface in your browser, with demo titles.
:::

## Windows

You need 64-bit Windows. Administrator rights are not required.

1. Download `fluxa-X.Y.Z-windows-x86_64-setup.exe`.
2. Open the file and follow the installer.
3. If Windows shows a blue **Windows protected your PC** box, check that you downloaded the file from the official release page, then choose **More info** → **Run anyway**. The box appears because the installer isn't signed with a paid certificate.
4. Open Fluxa from the Start menu.

Prefer not to install anything? Download `windows-x86_64-portable.zip`, extract it, and run Fluxa from the folder.

## macOS

You need a Mac with Apple Silicon (M1 or newer) and macOS 12 or later. Intel Macs are not supported.

1. Download `fluxa-X.Y.Z-macos-arm64.dmg` and open it.
2. Drag **Fluxa** into **Applications**.
3. Open Fluxa. macOS will probably block it the first time, because the app isn't notarised by Apple.
4. Go to **System Settings → Privacy & Security**, scroll down, and choose **Open Anyway** next to Fluxa. You only do this once.

## Linux

You need a 64-bit x86 computer.

### Install from the terminal

One command picks the right package for Debian, Ubuntu, Mint, Pop!_OS, Fedora, RHEL, openSUSE and Arch, and checks the download before installing it:

```bash
curl -fsSL https://fluxamedia.pages.dev/install.sh | sh
```

You can [read the script](https://fluxamedia.pages.dev/install.sh) first. On Arch it uses `yay` or `paru` to install [fluxa-desktop-bin](https://aur.archlinux.org/packages/fluxa-desktop-bin).

### Install by hand

| Your system | Do this |
| --- | --- |
| Debian, Ubuntu, Mint, Pop!_OS | Download the `.deb`, then run `sudo apt install ./fluxa-*.deb` |
| Fedora, RHEL | Download the `.rpm`, then run `sudo dnf install ./fluxa-*.rpm` |
| Anything else | Download the `.AppImage`, run `chmod +x fluxa-*.AppImage`, then open it |

## Android phone or tablet

You need Android 8.0 or later.

1. On your phone, open the [release page](https://github.com/FluxaMedia/fluxa/releases/latest) and download `android-mobile-arm64-v8a.apk`. This one fits almost every phone.
2. Open the downloaded file.
3. If Android says it can't install unknown apps, tap **Settings**, turn on **Allow from this source** for your browser, and go back.
4. Tap **Install**, then **Open**.

:::note
**"App not installed"?** Older phones may need the `armeabi-v7a` file. The `x86_64` file is for emulators and some Chromebooks.
:::

## Android TV and Google TV

You need Android 8.0 or later. Use the files with `android-tv` in the name. The `mobile` ones are made for touch.

1. Download the `android-tv` APK. Most boxes and sticks use `armeabi-v7a`; newer ones use `arm64-v8a`. If one doesn't install, try the other.
2. Get the file onto the TV with a USB stick or a file-transfer app.
3. Open it with a file manager on the TV and allow installing from that app when asked.
4. Choose **Install**.

## iPhone and iPad

You need iOS 18.5 or later. Fluxa isn't in the App Store, so you add it with [SideStore](https://sidestore.io) or [AltStore](https://altstore.io). Set one of them up first by following its own guide.

1. In SideStore or AltStore, open **Sources** and add this address:

```text
https://raw.githubusercontent.com/FluxaMedia/fluxa/HEAD/store.json
```

2. Find **Fluxa** in the source and install it.

New versions then show up in the same place. Apps installed with a free Apple ID stop opening after 7 days unless SideStore or AltStore refreshes them, so keep that app installed too.

## Apple TV

You need tvOS 17 or later. The `tvos-unsigned.ipa` file isn't signed, and SideStore doesn't support Apple TV, so you have to sign the file and install it from a computer with a sideloading tool that supports tvOS. If you haven't done that before, an Android TV device is much easier to set up.

## LG TV (webOS)

:::warning
The LG version is young and hasn't been tested on many models. If something doesn't work on yours, please [report it](https://github.com/FluxaMedia/fluxa/issues).
:::

1. Create a free LG developer account and install the **Developer Mode** app from the LG Content Store on the TV.
2. Sign in to that app and turn on **Dev Mode Status** and **Key Server**. Note the TV's IP address and the passphrase.
3. Download `fluxa-X.Y.Z-webos.ipk` on your computer.
4. Install [LG's webOS command line tools](https://webostv.developer.lge.com/develop/tools/cli-installation), add your TV with `ares-setup-device`, then run:

```bash
ares-install --device YOUR_TV_NAME fluxa-X.Y.Z-webos.ipk
```

LG ends Developer Mode after a while and removes apps installed this way. Extend the session in the Developer Mode app before it runs out.

## Samsung TV (Tizen)

:::warning
The Samsung version is experimental. It has been tried on one 32-bit (armv7) TV with Tizen 6.0. Other models may not work.
:::

1. On the TV, open **Apps**, type `12345` on the remote, turn on **Developer mode** and enter your computer's IP address. Restart the TV.
2. Install [Tizen Studio](https://developer.tizen.org/development/tizen-studio/download) on your computer to get the `sdb` tool.
3. Download `fluxa-X.Y.Z-tizen-armv7.tpk`, then run these commands with your TV's IP address:

```bash
sdb connect 192.168.1.50:26101
```

```bash
sdb install fluxa-X.Y.Z-tizen-armv7.tpk
```

## Check that a download is genuine

Every release includes a file called `SHA256SUMS` with a fingerprint for each download. On Linux, put it beside your download and run:

```bash
sha256sum -c SHA256SUMS --ignore-missing
```

## Next step

Open the app and continue with [First launch](/docs/getting-started).
