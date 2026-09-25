---
title: "Platform Install Notes"
description: "Install and platform-specific notes for Windows, macOS, Linux, Android, and webOS."
section: operations
icon: "monitor-smartphone"
order: 4
badges: ["Windows", "macOS", "Linux", "Android", "webOS"]
---

## Windows

Use the EXE installer from the release page. If Windows SmartScreen appears, confirm the publisher/source and choose to run anyway only if you downloaded from the official release.

Uninstall from Windows Settings like any other app. App data may remain unless you remove it manually.

## macOS

Open the DMG and drag Fluxa into Applications. If macOS blocks first launch, go to System Settings -> Privacy & Security and choose Open Anyway for Fluxa.

## Linux

Fluxa ships for 64-bit x86 Linux in three formats. Download one from the [latest release](https://github.com/FluxaMedia/fluxa/releases/latest):

- **.deb** for Debian, Ubuntu, Linux Mint, and Pop!_OS. Open it in your software center or run `sudo apt install ./fluxa*.deb`.
- **.rpm** for Fedora, RHEL, and openSUSE.
- **AppImage** for any distribution. Make it executable with `chmod +x` and run it. Nothing is installed.

Fluxa updates itself, so you only install once.

### Install from the terminal

The install script detects your distribution and installs the right package. [Read the script](https://fluxamedia.github.io/fluxa-web/install.sh) before running it if you like.

```bash
curl -fsSL https://fluxamedia.github.io/fluxa-web/install.sh | sh
```

### Package repositories

Adding the repository lets your system package manager handle Fluxa like any other app.

**Debian / Ubuntu**

```bash
curl -fsSL https://fluxamedia.github.io/fluxa-desktop/apt/fluxa-archive-keyring.gpg \
  | sudo tee /usr/share/keyrings/fluxa-archive-keyring.gpg > /dev/null
echo 'deb [signed-by=/usr/share/keyrings/fluxa-archive-keyring.gpg] https://fluxamedia.github.io/fluxa-desktop/apt stable main' \
  | sudo tee /etc/apt/sources.list.d/fluxa-desktop.list
sudo apt update
sudo apt install fluxa-desktop
```

**Fedora / RHEL**

```bash
sudo rpm --import https://fluxamedia.github.io/fluxa-desktop/rpm/RPM-GPG-KEY-fluxa
sudo tee /etc/yum.repos.d/fluxa-desktop.repo <<'REPOEOF'
[fluxa-desktop]
name=Fluxa Desktop
baseurl=https://fluxamedia.github.io/fluxa-desktop/rpm/x86_64
enabled=1
gpgcheck=1
gpgkey=https://fluxamedia.github.io/fluxa-desktop/rpm/RPM-GPG-KEY-fluxa
REPOEOF
sudo dnf install fluxa-desktop
```

**openSUSE**

```bash
sudo rpm --import https://fluxamedia.github.io/fluxa-desktop/rpm/RPM-GPG-KEY-fluxa
sudo zypper addrepo --refresh https://fluxamedia.github.io/fluxa-desktop/rpm/x86_64 fluxa-desktop
sudo zypper refresh
sudo zypper install fluxa-desktop
```

**Arch Linux**: Fluxa is in the AUR as [fluxa-desktop-bin](https://aur.archlinux.org/packages/fluxa-desktop-bin).

```bash
yay -S fluxa-desktop-bin
```

If video output is black, try switching between Wayland and X11 and see the playback troubleshooting notes.

## Android

Download the APK from official releases. Android may ask for permission to install unknown apps for your browser or file manager. Disable that permission again after installing if you prefer a stricter setup.

## webOS

Fluxa also runs as a native app on LG webOS TVs, built from the same web codebase. Enable Developer Mode on your TV through the LG Developer Mode app, note the IP address and passphrase it shows, then use it to sideload the `.ipk` package from the latest release.

Developer Mode installs expire after a set number of days unless the TV stays signed in with a paired LG developer account. Reinstall if the app disappears.
